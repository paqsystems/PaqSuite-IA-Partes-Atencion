import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Button from 'devextreme-react/button'
import DateBox from 'devextreme-react/date-box'
import { Column } from 'devextreme-react/data-grid'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import {
  ConsultaKardexList,
  DashboardContainer,
  isNativeApp,
  ProcessPageLayout,
} from '@paqsuite/react-core'
import { PartesProcessDataGrid } from '../../../shared/grid/PartesProcessDataGrid'
import { partesDefaultPageSizes } from '../../../shared/grid/partesDefaultPageSizes'
import { useRemoteGridLoading } from '../../../shared/grid/useRemoteGridLoading'
import { getAuthToken } from '../../auth/authSessionStore'
import { useProcessMenuTitle } from '../../auth/useProcessMenuTitle'
import { buildAuthPlatformHeaders } from '../../auth/platformContext'
import { resolveAuthMessage } from '../../auth/authMessages'
import { formatMinutosAsHhMm, todayIsoDate } from '../carga/partesTareaDuration'
import { fetchDashboard, fetchDashboardParametros } from './partesInformeApi'
import { mapDashboardTopToKardexItem } from '../mobile/mapPartesTareaToKardexItem'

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
  const { t } = useTranslation()
  const pageTitle = useProcessMenuTitle(t('dashboard.title'), '/partes')
  const native = isNativeApp()
  const [mes, setMes] = useState(currentMonthValue())
  const [refreshSeg, setRefreshSeg] = useState(60)
  const [totalMinutos, setTotalMinutos] = useState(0)
  const [cantidadTareas, setCantidadTareas] = useState(0)
  const [top, setTop] = useState<
    Array<{ codigo: string; descripcion: string; totalMinutos: number; cantidadTareas: number }>
  >([])
  const [error, setError] = useState<string | null>(null)
  const { loading, beginLoad, endLoad } = useRemoteGridLoading(true)
  const seqRef = useRef(0)

  const load = useCallback(async (showOverlay = true) => {
    const seq = ++seqRef.current
    if (showOverlay) {
      beginLoad()
    }
    setError(null)
    try {
      const result = await fetchDashboard({ mes })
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
    } catch {
      if (seq === seqRef.current) {
        setError(resolveAuthMessage('infra.unexpected'))
      }
    } finally {
      if (showOverlay) {
        endLoad()
      }
    }
  }, [beginLoad, endLoad, mes])

  useEffect(() => {
    void fetchDashboardParametros().then((result) => {
      if (result.kind === 'ok') {
        setRefreshSeg(result.envelope.resultado.refreshSeg)
      }
    })
  }, [])

  useEffect(() => {
    void load()
  }, [load])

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
        title={pageTitle}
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
    <ProcessPageLayout
      title={pageTitle}
      toolbar={
        <>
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
          <Button
            text={t('dashboard.refresh')}
            onClick={() => void load()}
            elementAttr={{ 'data-testid': 'partesDashboardRefresh' }}
          />
          <Link to="/partes/informes/paquete-horas" data-testid="partesDashboardLinkPaquete">
            {t('dashboard.linkPaqueteHoras')}
          </Link>
        </>
      }
    >
    <div className="pqProcessPage" data-testid="partesDashboardRoot">
      {error ? (
        <div role="alert" className="error">
          {error}
        </div>
      ) : null}

      <div className="pqProcessStats">
        <div data-testid="partesDashboardTotalMinutos">
          <strong>{t('dashboard.totalMinutos')}:</strong> {formatMinutosAsHhMm(totalMinutos)}
        </div>
        <div data-testid="partesDashboardCantidad">
          <strong>{t('dashboard.cantidadTareas')}:</strong> {cantidadTareas}
        </div>
        <div className="pqProcessMuted">
          {t('dashboard.periodo')}: {range.fechaDesde} → {range.fechaHasta}
          {!native && refreshSeg > 0
            ? ` · ${t('dashboard.autoRefresh', { seconds: refreshSeg })}`
            : ''}
        </div>
      </div>

      <h3 className="pqProcessTitle" style={{ fontSize: '1.15rem' }}>
        {t('dashboard.topClientes')}
      </h3>
      <PartesProcessDataGrid
        dataSource={top}
        keyExpr="codigo"
        showBorders
        loading={loading}
        onRefresh={() => void load()}
        proceso="partes.dashboard"
        gridId="dashboardTop"
        accessToken={getAuthToken()}
        platform={buildAuthPlatformHeaders()}
        pageSizes={partesDefaultPageSizes}
      >
        <Column dataField="codigo" caption={t('dashboard.colCodigo')} />
        <Column dataField="descripcion" caption={t('dashboard.colCliente')} />
        <Column
          dataField="totalMinutos"
          caption={t('dashboard.colMinutos')}
          dataType="number"
          customizeText={(cell) => formatMinutosAsHhMm(Number(cell.value ?? 0))}
        />
        <Column dataField="cantidadTareas" caption={t('dashboard.colTareas')} dataType="number" />
      </PartesProcessDataGrid>
    </div>
    </ProcessPageLayout>
  )
}

export { currentMonthValue, monthRange, todayIsoDate }
