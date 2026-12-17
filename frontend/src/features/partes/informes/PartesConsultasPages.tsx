import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { Column, Paging, Pager, Selection } from 'devextreme-react/data-grid'
import Button from 'devextreme-react/button'
import SelectBox from 'devextreme-react/select-box'
import { useTranslation } from 'react-i18next'
import {
  EmissionDialog,
  getEmissionProcess,
  isNativeApp,
  ProcessDataGrid,
  ProcessFiltersBar,
  ProcessPageLayout,
  useProcessGridFilters,
} from '@paqsuite/react-core'
import { getAuthSession, getAuthToken } from '../../auth/authSessionStore'
import { usePartesAuthPlatformHeaders } from '../../auth/usePartesAuthPlatformHeaders'
import { resolveAuthMessage } from '../../auth/authMessages'
import {
  dateSerializationFormat,
  DURACION_HORAS_NUMBER_FORMAT,
  enrichRowsWithDuracionHoras,
  formatMinutosAsHhMm,
} from '../carga/partesTareaDuration'
import { monthRange, currentMonthValue } from './PartesDashboardPage'
import { usePartesDuracionHorasSummaryItems, usePartesMinutosColumnSummaryItems } from '../partesGridSummary'
import { listCatalogo, listPartesResource } from '../maestros/partesMaestrosApi'
import { fetchInformeAgrupado, fetchInformeTareas } from './partesInformeApi'
import { enrichRowsWithDiaSemana } from './partesInformeDiaSemana'
import { PartesInformeGrillaPivotSection } from './PartesInformeGrillaPivotSection'
import {
  buildPartesConsultaDetalladaPivotCatalog,
  buildPartesConsultasAgrupadasPivotCatalog,
} from './partesInformePivotCatalog'
import {
  buildConsultaDetalladaHostContext,
  shouldDisableConsultaDetalladaEmit,
  shouldMountConsultaDetalladaEmit,
  type ConsultaDetalladaEstadoCerrado,
} from './consultaDetalladaHostContext'
import { setEmissionHostContextSnapshot } from './emissionHostContextBridge'
import { usePartesProcessPageChrome } from '../../auth/usePartesProcessPageChrome'
import { buildPartesTareaFiltrosFields } from '../filters/partesTareaFilterFields'
import type { ProcessFilterFieldDescriptor } from '@paqsuite/react-core'

function formatDuracionCell(cell: { value?: unknown }) {
  return formatMinutosAsHhMm(Number(cell.value ?? 0))
}

const CONSULTA_DETALLADA_ID = 'partes.consultaDetallada'
const CONSULTA_AGRUPADA_ID = 'partes.consultasAgrupadas'
const CONSULTA_DETALLADA_PROCESS = 'partes.informes.consultaDetallada'

export function ConsultaDetalladaPage() {
  const { t, i18n } = useTranslation()
  const { layoutProps: processChrome } = usePartesProcessPageChrome(
    t('partes.informe.page.consultaDetallada'),
    '/partes/informes/consulta-detallada',
  )
  const native = isNativeApp()
  const session = getAuthSession()
  const esSupervisor = Boolean(session?.partes?.esSupervisor)
  const isCliente = session?.partes?.tipoFuncional === 'cliente'
  const accessToken = getAuthToken()
  const platform = usePartesAuthPlatformHeaders()
  const defaultRange = monthRange(currentMonthValue())
  const [fechaDesde, setFechaDesde] = useState(defaultRange.fechaDesde)
  const [fechaHasta, setFechaHasta] = useState(defaultRange.fechaHasta)
  const [filtroClienteId, setFiltroClienteId] = useState<number | null>(null)
  const [filtroUsuarioId, setFiltroUsuarioId] = useState<number | null>(null)
  const [filtroTipoTareaId, setFiltroTipoTareaId] = useState<number | null>(null)
  const [estadoCerrado, setEstadoCerrado] = useState<ConsultaDetalladaEstadoCerrado>('todas')
  const [rawRows, setRawRows] = useState<Record<string, unknown>[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [emissionEnabled, setEmissionEnabled] = useState(false)
  const [emitDialogVisible, setEmitDialogVisible] = useState(false)
  const [clientes, setClientes] = useState<Record<string, unknown>[]>([])
  const [asistentes, setAsistentes] = useState<Record<string, unknown>[]>([])
  const [tipos, setTipos] = useState<Record<string, unknown>[]>([])
  const [catalogosLoading, setCatalogosLoading] = useState(false)
  const [selectedTareaIds, setSelectedTareaIds] = useState<number[]>([])

  const rows = useMemo(
    () => enrichRowsWithDuracionHoras(enrichRowsWithDiaSemana(rawRows, t, 'fecha')),
    [rawRows, t, i18n.language]
  )

  const pivotCatalog = useMemo(
    () => buildPartesConsultaDetalladaPivotCatalog(t, i18n.language),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- locale
    [i18n.language],
  )

  const fetchDetalladaRows = useCallback(async () => {
    const query: Record<string, string> = {
      fechaDesde,
      fechaHasta,
      estadoCerrado,
      pageSize: '0',
    }
    if (filtroClienteId != null) {
      query.clienteId = String(filtroClienteId)
    }
    if (esSupervisor && filtroUsuarioId != null) {
      query.usuarioId = String(filtroUsuarioId)
    }
    if (filtroTipoTareaId != null) {
      query.tipoTareaId = String(filtroTipoTareaId)
    }
    const result = await fetchInformeTareas(query)
    if (result.kind === 'ok') {
      const items = result.envelope.resultado.items ?? []
      setRawRows(items)
      setTotal(result.envelope.resultado.total ?? 0)
      if ((result.envelope.resultado.total ?? 0) === 0) {
        setError(resolveAuthMessage('partes.consulta.empty'))
      }
      return enrichRowsWithDuracionHoras(enrichRowsWithDiaSemana(items, t, 'fecha'))
    }
    if (result.kind === 'envelopeError') {
      const message = resolveAuthMessage(result.envelope.respuesta)
      setError(message)
      setTotal(0)
      throw new Error(message)
    }
    return []
  }, [
    fechaDesde,
    fechaHasta,
    filtroClienteId,
    filtroUsuarioId,
    filtroTipoTareaId,
    estadoCerrado,
    esSupervisor,
    t,
  ])

  const loadPivotDataset = useCallback(async () => fetchDetalladaRows(), [fetchDetalladaRows])

  const syncHostContext = useCallback(() => {
    setEmissionHostContextSnapshot(
      buildConsultaDetalladaHostContext({
        fechaDesde,
        fechaHasta,
        clienteId: filtroClienteId,
        usuarioId: filtroUsuarioId,
        tipoTareaId: filtroTipoTareaId,
        estadoCerrado,
        esSupervisor,
        selectedTareaIds,
      }),
    )
  }, [
    fechaDesde,
    fechaHasta,
    filtroClienteId,
    filtroUsuarioId,
    filtroTipoTareaId,
    estadoCerrado,
    esSupervisor,
    selectedTareaIds,
  ])

  useEffect(() => {
    syncHostContext()
  }, [syncHostContext])

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    setSelectedTareaIds([])
    try {
      await fetchDetalladaRows()
    } catch {
      // envelopeError ya setea error en fetchDetalladaRows
    } finally {
      setLoading(false)
    }
  }, [fetchDetalladaRows])

  useEffect(() => {
    void load()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- solo mount
  }, [])

  useEffect(() => {
    if (native) {
      return
    }
    void getEmissionProcess(CONSULTA_DETALLADA_PROCESS).then((result) => {
      setEmissionEnabled(result.kind === 'ok')
    })
  }, [native])

  useEffect(() => {
    if (isCliente) {
      return
    }
    setCatalogosLoading(true)
    void Promise.all([
      listCatalogo('clientes'),
      listPartesResource('tipos-tarea'),
      esSupervisor ? listCatalogo('asistentes') : Promise.resolve(null),
    ]).then(([clientesResult, tiposResult, asistentesResult]) => {
      if (clientesResult.kind === 'ok') {
        setClientes(clientesResult.envelope.resultado.items ?? [])
      }
      if (tiposResult.kind === 'ok') {
        setTipos(tiposResult.envelope.resultado.items ?? [])
      }
      if (asistentesResult && asistentesResult.kind === 'ok') {
        setAsistentes(asistentesResult.envelope.resultado.items ?? [])
      }
      setCatalogosLoading(false)
    })
  }, [esSupervisor, isCliente])

  const showEmit = shouldMountConsultaDetalladaEmit(native, emissionEnabled)
  const emitDisabled = shouldDisableConsultaDetalladaEmit(loading, total, selectedTareaIds.length)

  const onConsultaDetalladaSelectionChanged = useCallback(
    (e: { selectedRowKeys?: Array<string | number> }) => {
      setSelectedTareaIds((e.selectedRowKeys ?? []).map((key) => Number(key)))
    },
    [],
  )

  const openEmitDialog = useCallback(() => {
    syncHostContext()
    setEmitDialogVisible(true)
  }, [syncHostContext])

  const emitButton = useMemo(
    () =>
      showEmit ? (
        <Button
          text={t('partes.informe.emitir')}
          disabled={emitDisabled}
          onClick={openEmitDialog}
          elementAttr={{ 'data-testid': 'partesConsultaDetalladaEmit' }}
        />
      ) : null,
    [emitDisabled, openEmitDialog, showEmit, t],
  )

  const catalogLoadingText = catalogosLoading ? t('catalog.loading') : undefined
  const estadoOptions = useMemo(
    () => [
      { id: 'todas', text: t('partes.informe.estado.todas') },
      { id: 'abiertas', text: t('partes.informe.estado.abiertas') },
      { id: 'cerradas', text: t('partes.informe.estado.cerradas') },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps -- locale
    [i18n.language],
  )
  const refreshConsulta = useCallback(() => {
    void load()
  }, [load])

  const { applyFilters, onGridRefresh } = useProcessGridFilters({
    refreshGrid: refreshConsulta,
  })

  const detalladaFiltroFields = useMemo(
    () =>
      buildPartesTareaFiltrosFields({
        t,
        fechaDesde,
        fechaHasta,
        setFechaDesde,
        setFechaHasta,
        clientes,
        filtroClienteId,
        setFiltroClienteId,
        estadoOpciones: estadoOptions,
        estadoCerrado,
        setEstadoCerrado,
        esSupervisor,
        asistentes,
        filtroUsuarioId,
        setFiltroUsuarioId,
        catalogLoading: catalogosLoading,
        catalogLoadingText,
        tiposTarea: tipos,
        filtroTipoTareaId,
        setFiltroTipoTareaId,
        hideCliente: isCliente,
      }),
    [
      asistentes,
      catalogLoadingText,
      catalogosLoading,
      clientes,
      estadoCerrado,
      estadoOptions,
      esSupervisor,
      fechaDesde,
      fechaHasta,
      filtroClienteId,
      filtroTipoTareaId,
      filtroUsuarioId,
      isCliente,
      tipos,
      t,
    ],
  )

  const duracionSummaryItems = usePartesDuracionHorasSummaryItems()

  const renderDetalladaGridView = useCallback(
    (toolbarLeading: ReactNode) => (
      <div data-testid="partesConsultaDetalladaGrid">
        <ProcessDataGrid
          key={`consultaDetallada-${i18n.language}`}
          dataSource={rows}
          keyExpr="id"
          showBorders
          loading={loading}
          onRefresh={onGridRefresh}
          proceso="partes.informes.consultaDetallada"
          gridId="consultaDetallada"
          accessToken={accessToken}
          platform={platform}
          defaultTotalItems={duracionSummaryItems}
          toolbarLeading={toolbarLeading}
          selectedRowKeys={selectedTareaIds}
          onSelectionChanged={onConsultaDetalladaSelectionChanged}
        >
          <Selection mode="multiple" showCheckBoxesMode="always" selectAllMode="allPages" />
          <Paging defaultPageSize={20} />
          <Pager visible showPageSizeSelector />
          <Column dataField="fecha" caption={t('partes.informe.field.fecha')} dataType="date" />
          <Column dataField="diaSemana" caption={t('partes.informe.field.diaSemana')} />
          <Column dataField="usuarioCode" caption={t('partes.informe.field.usuarioCode')} />
          <Column dataField="usuarioNombre" caption={t('partes.informe.field.usuarioNombre')} />
          <Column dataField="clienteCode" caption={t('partes.informe.field.clienteCode')} />
          <Column dataField="erpCliente" caption={t('partes.informe.field.erpCliente')} />
          <Column dataField="erpArticulo" caption={t('partes.informe.field.erpArticulo')} />
          <Column dataField="tipoTareaCode" caption={t('partes.informe.field.tipoTareaCode')} />
          <Column
            dataField="tipoTareaDescripcion"
            caption={t('partes.informe.field.tipoTareaDescripcion')}
          />
          <Column
            dataField="duracionHoras"
            caption={t('partes.informe.field.duracion')}
            dataType="number"
            format={DURACION_HORAS_NUMBER_FORMAT}
          />
          <Column dataField="observacion" caption={t('partes.informe.field.observacion')} />
          <Column
            dataField="sinCargo"
            caption={t('partes.informe.field.sinCargo')}
            dataType="boolean"
          />
          <Column
            dataField="presencial"
            caption={t('partes.informe.field.presencial')}
            dataType="boolean"
          />
          <Column
            dataField="cerrado"
            caption={t('partes.informe.field.cerrado')}
            dataType="boolean"
          />
        </ProcessDataGrid>
      </div>
    ),
    [
      accessToken,
      duracionSummaryItems,
      i18n.language,
      load,
      loading,
      onConsultaDetalladaSelectionChanged,
      onGridRefresh,
      platform,
      rows,
      selectedTareaIds,
      t,
    ],
  )

  return (
    <ProcessPageLayout {...processChrome}>
    <div data-testid="partesConsultaDetalladaPage" style={{ padding: 16 }}>
      <div style={{ marginBottom: 12 }}>
        <ProcessFiltersBar
          data-testid="partesConsultaDetalladaFiltros"
          searchTestId="partesConsultaDetalladaSearch"
          searchHint={t('partes.common.buscar')}
          searchDisabled={loading}
          fields={detalladaFiltroFields}
          onSearch={applyFilters}
        />
      </div>
      {error ? <div role="alert">{error}</div> : null}
      <PartesInformeGrillaPivotSection
        consultaId={CONSULTA_DETALLADA_ID}
        catalog={pivotCatalog}
        locale={i18n.language}
        native={native}
        loadPivotDataset={loadPivotDataset}
        toolbarLeadingExtras={emitButton}
        renderGridView={renderDetalladaGridView}
      />
      {showEmit && emitDialogVisible ? (
        <EmissionDialog
          processCode={CONSULTA_DETALLADA_PROCESS}
          visible={emitDialogVisible}
          onClose={() => setEmitDialogVisible(false)}
          isNative={false}
          permiteConsolidado={false}
          t={(key) => t(key)}
        />
      ) : null}
    </div>
    </ProcessPageLayout>
  )
}

export function ConsultasAgrupadasPage() {
  const { t, i18n } = useTranslation()
  const { layoutProps: processChrome } = usePartesProcessPageChrome(
    t('partes.informe.page.consultasAgrupadas'),
    '/partes/informes/consultas-agrupadas',
  )
  const native = isNativeApp()
  const accessToken = getAuthToken()
  const platform = usePartesAuthPlatformHeaders()
  const defaultRange = monthRange(currentMonthValue())
  const [fechaDesde, setFechaDesde] = useState(defaultRange.fechaDesde)
  const [fechaHasta, setFechaHasta] = useState(defaultRange.fechaHasta)
  const [eje, setEje] = useState('cliente')
  const [granularidadFecha, setGranularidadFecha] = useState('mes')
  const [rawRows, setRawRows] = useState<Record<string, unknown>[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const rows = useMemo(
    () => enrichRowsWithDiaSemana(rawRows, t, 'ejeCodigo'),
    [rawRows, t, i18n.language]
  )

  const pivotCatalog = useMemo(
    () => buildPartesConsultasAgrupadasPivotCatalog(t),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- locale
    [i18n.language],
  )

  const fetchAgrupadaRows = useCallback(async () => {
    const query: Record<string, string> = { fechaDesde, fechaHasta, eje }
    if (eje === 'fecha') {
      query.granularidadFecha = granularidadFecha
    }
    const result = await fetchInformeAgrupado(query)
    if (result.kind === 'ok') {
      const items = result.envelope.resultado.items ?? []
      setRawRows(items)
      if ((result.envelope.resultado.total ?? 0) === 0) {
        setError(resolveAuthMessage('partes.consulta.empty'))
      }
      return enrichRowsWithDiaSemana(items, t, 'ejeCodigo')
    }
    if (result.kind === 'envelopeError') {
      const message = resolveAuthMessage(result.envelope.respuesta)
      setError(message)
      throw new Error(message)
    }
    return []
  }, [fechaDesde, fechaHasta, eje, granularidadFecha, t])

  const loadPivotDataset = useCallback(async () => fetchAgrupadaRows(), [fetchAgrupadaRows])

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      await fetchAgrupadaRows()
    } catch {
      // envelopeError ya setea error
    } finally {
      setLoading(false)
    }
  }, [fetchAgrupadaRows])

  useEffect(() => {
    void load()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- solo mount
  }, [])

  const durationSummaryFormatter = useCallback(
    (value: unknown) => formatMinutosAsHhMm(Number(value ?? 0)),
    []
  )

  const ejeOptions = useMemo(
    () => [
      { id: 'cliente', text: t('partes.informe.field.clienteNombre') },
      { id: 'asistente', text: t('partes.informe.field.usuarioNombre') },
      { id: 'tipo', text: t('partes.informe.field.tipoTareaDescripcion') },
      { id: 'fecha', text: t('partes.informe.field.fecha') },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps -- locale
    [i18n.language],
  )
  const granularidadOptions = useMemo(
    () => [
      { id: 'dia', text: t('partes.informe.granularidad.dia') },
      { id: 'mes', text: t('partes.informe.granularidad.mes') },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps -- locale
    [i18n.language],
  )

  const refreshAgrupada = useCallback(() => {
    void load()
  }, [load])

  const { applyFilters, onGridRefresh } = useProcessGridFilters({
    refreshGrid: refreshAgrupada,
  })

  const agrupadaFiltroFields = useMemo((): ProcessFilterFieldDescriptor[] => {
    const fields: ProcessFilterFieldDescriptor[] = [
      {
        kind: 'date',
        id: 'fechaDesde',
        label: t('partes.common.desde'),
        value: fechaDesde,
        dateSerializationFormat,
        onValueChanged: (value) => {
          if (typeof value === 'string' && value) {
            setFechaDesde(value.slice(0, 10))
          }
        },
      },
      {
        kind: 'date',
        id: 'fechaHasta',
        label: t('partes.common.hasta'),
        value: fechaHasta,
        dateSerializationFormat,
        onValueChanged: (value) => {
          if (typeof value === 'string' && value) {
            setFechaHasta(value.slice(0, 10))
          }
        },
      },
      {
        kind: 'custom',
        id: 'partesConsultaAgrupadaEje',
        render: () => (
          <SelectBox
            dataSource={ejeOptions}
            value={eje}
            valueExpr="id"
            displayExpr="text"
            stylingMode="outlined"
            onValueChanged={(ev) => setEje(String(ev.value ?? 'cliente'))}
            elementAttr={{ 'data-testid': 'partesConsultaAgrupadaEje' }}
          />
        ),
        minWidth: 200,
      },
    ]
    if (eje === 'fecha') {
      fields.push({
        kind: 'custom',
        id: 'partesConsultaAgrupadaGranularidad',
        render: () => (
          <SelectBox
            dataSource={granularidadOptions}
            value={granularidadFecha}
            valueExpr="id"
            displayExpr="text"
            stylingMode="outlined"
            showClearButton={false}
            searchEnabled={false}
            onValueChanged={(ev) => setGranularidadFecha(String(ev.value ?? 'mes'))}
            elementAttr={{ 'data-testid': 'partesConsultaAgrupadaGranularidad' }}
          />
        ),
        minWidth: 160,
      })
    }
    return fields
  }, [
    eje,
    ejeOptions,
    fechaDesde,
    fechaHasta,
    granularidadFecha,
    granularidadOptions,
    t,
  ])

  const duracionSummaryItems = usePartesMinutosColumnSummaryItems(
    'totalMinutos',
    'pq-totalMinutos-sum',
  )

  const renderAgrupadaGridView = useCallback(
    (toolbarLeading: ReactNode) => (
      <div data-testid="partesConsultaAgrupadaGrid">
        <ProcessDataGrid
          key={`consultasAgrupadas-${i18n.language}`}
          dataSource={rows}
          keyExpr="ejeKey"
          showBorders
          loading={loading}
          onRefresh={onGridRefresh}
          proceso="partes.informes.consultasAgrupadas"
          gridId="consultasAgrupadas"
          accessToken={accessToken}
          platform={platform}
          defaultTotalItems={duracionSummaryItems}
          columnSummaryFormatters={{
            totalMinutos: durationSummaryFormatter,
          }}
          toolbarLeading={toolbarLeading}
        >
          <Paging defaultPageSize={20} />
          <Pager visible showPageSizeSelector />
          <Column dataField="ejeCodigo" caption={t('partes.informe.field.ejeCodigo')} />
          <Column dataField="ejeDescripcion" caption={t('partes.informe.field.ejeDescripcion')} />
          <Column dataField="erpCliente" caption={t('partes.informe.field.erpCliente')} />
          <Column dataField="erpArticulo" caption={t('partes.informe.field.erpArticulo')} />
          <Column dataField="diaSemana" caption={t('partes.informe.field.diaSemana')} />
          <Column
            dataField="totalMinutos"
            caption={t('partes.informe.field.duracion')}
            dataType="number"
            customizeText={formatDuracionCell}
          />
          <Column
            dataField="cantidadTareas"
            caption={t('partes.informe.field.cantidadTareas')}
            dataType="number"
          />
          <Column
            dataField="cantidadSinCargo"
            caption={t('partes.informe.field.sinCargo')}
            dataType="number"
          />
          <Column
            dataField="cantidadPresencial"
            caption={t('partes.informe.field.presencial')}
            dataType="number"
          />
        </ProcessDataGrid>
      </div>
    ),
    [
      accessToken,
      duracionSummaryItems,
      durationSummaryFormatter,
      i18n.language,
      loading,
      onGridRefresh,
      platform,
      rows,
      t,
    ],
  )

  return (
    <ProcessPageLayout {...processChrome}>
    <div data-testid="partesConsultaAgrupadaPage" style={{ padding: 16 }}>
      <div style={{ marginBottom: 12 }}>
        <ProcessFiltersBar
          data-testid="partesConsultaAgrupadaFiltros"
          searchTestId="partesConsultaAgrupadaSearch"
          searchHint={t('partes.common.buscar')}
          searchDisabled={loading}
          fields={agrupadaFiltroFields}
          onSearch={applyFilters}
        />
      </div>
      {error ? <div role="alert">{error}</div> : null}
      <PartesInformeGrillaPivotSection
        consultaId={CONSULTA_AGRUPADA_ID}
        catalog={pivotCatalog}
        locale={i18n.language}
        native={native}
        loadPivotDataset={loadPivotDataset}
        renderGridView={renderAgrupadaGridView}
      />
    </div>
    </ProcessPageLayout>
  )
}
