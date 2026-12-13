import { ProcessDataGrid, useGridI18n } from '@paqsuite/react-core'
import { forwardRef, type ComponentProps } from 'react'
import { LoadPanel, type DataGridRef } from 'devextreme-react/data-grid'
import { PartesLoadingOverlay } from '../ui/PartesLoadingOverlay'

export type PartesProcessDataGridProps = ComponentProps<typeof ProcessDataGrid>

/**
 * Grilla de proceso Partes (CC PQ #20):
 * - Overlay propio que desmonta LoadPanel al terminar (no el del SDK con visible=false).
 * - LoadPanel nativo del DataGrid desactivado (remoto).
 */
export const PartesProcessDataGrid = forwardRef<DataGridRef, PartesProcessDataGridProps>(
  function PartesProcessDataGrid(
    {
      children,
      loading = false,
      loadingLabel: loadingLabelOverride,
      locale,
      t,
      exportEnabled,
      ...gridProps
    },
    ref,
  ) {
    const gridI18n = useGridI18n({ locale, t })
    const loadingLabel = loadingLabelOverride ?? gridI18n.loadingLabel
    const exportAllowed = exportEnabled !== false && !loading

    return (
      <div
        className="partesProcessDataGridHost pqProcessDataGridRoot"
        style={{ position: 'relative', minHeight: loading ? 160 : 0 }}
      >
        <PartesLoadingOverlay visible={loading} label={loadingLabel} />
        <ProcessDataGrid
          ref={ref}
          {...gridProps}
          locale={locale}
          t={t}
          loading={false}
          exportEnabled={exportAllowed}
        >
          <LoadPanel enabled={false} />
          {children}
        </ProcessDataGrid>
      </div>
    )
  },
)