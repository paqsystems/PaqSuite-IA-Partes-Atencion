import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Button from 'devextreme-react/button'
import DateBox from 'devextreme-react/date-box'
import { Column, Paging, Pager } from 'devextreme-react/data-grid'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import {
  ConsultaKardexList,
  DashboardContainer,
  isNativeApp,
  ProcessDataGrid,
  ProcessFilterMeta,
  ProcessFiltersBar,
  ProcessPageLayout,
  useProcessGridFilters,
  type ProcessFilterFieldDescriptor,
} from '@paqsuite/react-core'
import { getAuthToken } from '../../auth/authSessionStore'
import { usePartesProcessPageChrome } from '../../auth/usePartesProcessPageChrome'
import { usePartesAuthPlatformHeaders } from '../../auth/usePartesAuthPlatformHeaders'
import { resolveAuthMessage } from '../../auth/authMessages'
import { formatMinutosAsHhMm, todayIsoDate } from '../carga/partesTareaDuration'
import { fetchDashboard, fetchDashboardParametros } from './partesInformeApi'
import { mapDashboardTopToKardexItem } from '../mobile/mapPartesTareaToKardexItem'
import './PartesDashboardPage.css'

function currentMonthValue(date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
}

function monthRange(mes: string): { fechaDesde: string; fechaHasta: string } {
  const [y, m] = mes.split('-').map(Number)
  const desde = `${mes}-01`
  const last = new Date(y, m, 0).getDate()
  return { fechaDesde: desde, fechaHasta: `${mes}-${String(last).padStart(2, '0')}` }
}

export function PartesDashboardPage() {
  const { t, i18n } = useTranslation()
  const platform = usePartesAuthPlatformHeaders()
  const { layoutProps: processChrome } = usePartesProcessPageChrome(t('dashboard.title'), '/partes')
  const native = isNativeApp()
  const [mes, setMes] = useState(currentMonthValue())
  const [refreshSeg, setRefreshSeg] = useState(60)
  const [totalMinutos, setTotalMinutos] = useState(0)
  const [cantidadTareas, setCantidadTareas] = useState(0)
  const [top, setTop] = useState<
    Array<{ codigo: string; descripcion: string; totalMinutos: number; cantidadTareas: number }>
  >([])
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const seqRef = useRef(0)

  const mesRef = useRef(mes)
  mesRef.current = mes

  const load = useCallback(async (showOverlay = true) => {
    const seq = ++seqRef.current
    if (showOverlay) {
      setLoading(true)
    }
    setError(null)
    try {
      const result = await fetchDashboard({ mes: mesRef.current })
      if (seq !== seqRef.current) {
        return
      }
      if (result.kind === 'ok') {
        setTotalMinutos(result.envelope.resultado.totalMinutos)
        setCantidadTareas(result.envelope.resultado.cantidadTareas)
        setTop(result.envelope.resultado.top ?? [])
      } else if (result.kind === 'envelopeError') {
        setError(resolveAuthMessage(result.envelope.respuesta))
      } else {
        setError(resolveAuthMessage('infra.transport'))
      }
    } finally {
      if (seq === seqRef.current && showOverlay) {
        setLoading(false)
      }
    }
  }, [])

  const refreshDashboardGrid = useCallback(() => {
    void load()
  }, [load])

  const { applyFilters, onGridRefresh } = useProcessGridFilters({
    refreshGrid: refreshDashboardGrid,
  })

  const dashboardFiltroFields = useMemo((): ProcessFilterFieldDescriptor[] => {
    return [
      {
        kind: 'custom',
        id: 'dashboardMes',
        label: t('dashboard.periodo'),
        minWidth: 200,
        render: () => (
          <DateBox
            value={mes}
            type="date"
            stylingMode="outlined"
            displayFormat="yyyy-MM"
            calendarOptions={{ zoomLevel: 'year', maxZoomLevel: 'year', minZoomLevel: 'century' }}
            inputAttr={{ 'data-testid': 'partesDashboardMesFilter' }}
            onValueChanged={(e) => {
              if (e.value) {
                setMes(currentMonthValue(new Date(e.value as Date)))
              }
            }}
          />
        ),
      },
    ]
  }, [mes, t])

  useEffect(() => {
    void fetchDashboardParametros().then((result) => {
      if (result.kind === 'ok') {
        setRefreshSeg(result.envelope.resultado.refreshSeg)
      }
    })
  }, [])

  useEffect(() => {
    void load()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- carga inicial
  }, [])

  useEffect(() => {
    if (native || refreshSeg <= 0) {
      return
    }
    const id = window.setInterval(() => {
      void load(false)
    }, refreshSeg * 1000)
    return () => window.clearInterval(id)
  }, [load, refreshSeg, native])

  const range = monthRange(mes)
  const showInitialLoading = loading && top.length === 0 && !error
  const gridRefreshing = loading && top.length > 0
  const topKardex = useMemo(
    () =>
      top.map((row) =>
        mapDashboardTopToKardexItem(row, (key) => t(key), formatMinutosAsHhMm),
      ),
    [top, t],
  )

  const mesPicker = (
    <DateBox
      value={mes}
      type="date"
      displayFormat="yyyy-MM"
      calendarOptions={{ zoomLevel: 'year', maxZoomLevel: 'year', minZoomLevel: 'century' }}
      onValueChanged={(e) => {
        if (e.value) {
          setMes(currentMonthValue(new Date(e.value as Date)))
        }
      }}
    />
  )

  if (native) {
    return (
      <ProcessPageLayout
        {...processChrome}
        toolbar={
          <div className="partesMobileProcessToolbar">
            {mesPicker}
            <Button
              text={t('dashboard.refresh')}
              onClick={() => void load()}
              elementAttr={{ 'data-testid': 'partesDashboardRefresh' }}
            />
            <Link
              className="partesMobileTextLink"
              to="/partes/informes/paquete-horas"
              data-testid="partesDashboardLinkPaquete"
            >
              {t('dashboard.linkPaqueteHoras')}
            </Link>
          </div>
        }
      >
      <div className="partesMobileProcess" data-testid="partesDashboardRoot">
        <DashboardContainer
          loading={loading}
          error={error}
          emptyTitle={t('dashboard.title')}
          onRefresh={() => void load()}
          widgets={[
            {
              id: 'partes-native-dashboard',
              title: t('dashboard.periodo'),
              render: () => (
                <>
                  <div className="pqProcessStats partesMobileKpiBlock">
                    <div data-testid="partesDashboardTotalMinutos">
                      <strong>{t('dashboard.totalMinutos')}:</strong>{' '}
                      {formatMinutosAsHhMm(totalMinutos)}
                    </div>
                    <div data-testid="partesDashboardCantidad">
                      <strong>{t('dashboard.cantidadTareas')}:</strong> {cantidadTareas}
                    </div>
                    <div className="pqProcessMuted">
                      {range.fechaDesde} → {range.fechaHasta}
                    </div>
                  </div>
                  <section className="partesMobileSection">
                    <h3 className="partesMobileSectionTitle">{t('dashboard.topClientes')}</h3>
                    <ConsultaKardexList
                      items={topKardex}
                      onItemTap={() => undefined}
                      t={(key) => t(key)}
                    />
                  </section>
                </>
              ),
            },
          ]}
        />
      </div>
      </ProcessPageLayout>
    )
  }

  return (
    <ProcessPageLayout {...processChrome}>
    <div className="partes-dashboard pqProcessPage" data-testid="partesDashboardRoot">
      <div style={{ marginBottom: 12 }}>
        <ProcessFiltersBar
          data-testid="partesDashboardFiltros"
          searchTestId="partesDashboardSearch"
          searchHint={t('dashboard.refresh')}
          searchDisabled={loading}
          fields={dashboardFiltroFields}
          onSearch={applyFilters}
          afterCard={
            <ProcessFilterMeta>
              <Link to="/partes/informes/paquete-horas" data-testid="partesDashboardLinkPaquete">
                {t('dashboard.linkPaqueteHoras')}
              </Link>
              {refreshSeg > 0 ? (
                <span>
                  {t('dashboard.autoRefresh', { seconds: refreshSeg })}
                </span>
              ) : null}
            </ProcessFilterMeta>
          }
        />
      </div>
      {error ? (
        <div role="alert" className="error">
          {error}
        </div>
      ) : null}

      {showInitialLoading ? (
        <div className="partes-dashboard__loading" role="status" data-testid="partesDashboardLoading">
          {t('dashboard.loading')}
        </div>
      ) : (
        <>
          <p className="partes-dashboard__meta">
            {t('dashboard.periodo')}: {range.fechaDesde} → {range.fechaHasta}
          </p>

          <div className="ps-kpis">
            <article className="ps-kpi" data-testid="partesDashboardTotalMinutos">
              <div className="ps-kpi-icon ps-kpi-icon--hours" aria-hidden>
                <i className="dx-icon-clock" />
              </div>
              <div>
                <div className="ps-kpi-label">{t('dashboard.totalMinutos')}</div>
                <div className="ps-kpi-value">{formatMinutosAsHhMm(totalMinutos)}</div>
                <p className="ps-kpi-note">{mes}</p>
              </div>
            </article>
            <article className="ps-kpi" data-testid="partesDashboardCantidad">
              <div className="ps-kpi-icon ps-kpi-icon--tasks" aria-hidden>
                <i className="dx-icon-check" />
              </div>
              <div>
                <div className="ps-kpi-label">{t('dashboard.cantidadTareas')}</div>
                <div className="ps-kpi-value">{cantidadTareas}</div>
                <p className="ps-kpi-note">{t('dashboard.topClientes')}</p>
              </div>
            </article>
          </div>

          <h3 className="partes-dashboard__section-title">{t('dashboard.topClientes')}</h3>
        </>
      )}

      {!showInitialLoading ? (
      <ProcessDataGrid
        key={`dashboardTop-${i18n.language}`}
        dataSource={top}
        keyExpr="codigo"
        showBorders
        loading={gridRefreshing}
        onRefresh={onGridRefresh}
        proceso="partes.dashboard"
        gridId="dashboardTop"
        accessToken={getAuthToken()}
        platform={platform}
      >
        <Paging defaultPageSize={20} />
        <Pager visible showPageSizeSelector />
        <Column dataField="codigo" caption={t('dashboard.colCodigo')} />
        <Column dataField="descripcion" caption={t('dashboard.colCliente')} />
        <Column
          dataField="totalMinutos"
          caption={t('dashboard.colMinutos')}
          dataType="number"
          customizeText={(cell) => formatMinutosAsHhMm(Number(cell.value ?? 0))}
        />
        <Column dataField="cantidadTareas" caption={t('dashboard.colTareas')} dataType="number" />
      </ProcessDataGrid>
      ) : null}
    </div>
    </ProcessPageLayout>
  )
}

export { currentMonthValue, monthRange, todayIsoDate }
