import {
  Children,
  cloneElement,
  isValidElement,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentProps,
  type ReactElement,
  type ReactNode,
} from 'react';
import DataGrid, {
  Column,
  ColumnChooser,
  FilterRow,
  GroupItem,
  GroupPanel,
  HeaderFilter,
  Pager,
  Paging,
  Summary,
  TotalItem,
  Toolbar,
  Item as ToolbarItem,
  type DataGridRef,
} from 'devextreme-react/data-grid';
import type { CellPreparedEvent, ContextMenuPreparingEvent } from 'devextreme/ui/data_grid';
import type dxDataGrid from 'devextreme/ui/data_grid';
import type { BuildPlatformHeadersInput } from '../../http/headers';
import { useGridI18n } from '../../i18n/useGridI18n';
import { useMenuProcessPermissions } from '../../menu/MenuAuthContext';
import {
  enrichGridTotalItems,
  inferGridColumnDataType,
  isGridTotalItemActive,
  resolveAllowedGridSummaryTypes,
  toggleGridTotalItem,
  type GridSummaryType,
  type ProcessGridTotalItem,
} from './gridSummaryTypes';
import {
  GridLayoutSaveAsDialog,
  GridLayoutsToolbarControls,
  type GridLayoutsToolbarLabels,
} from './GridLayoutsToolbarControls';
import { useGridLayouts } from './useGridLayouts';
import { LoadingOverlay } from '../states/LoadingOverlay';
import { GridExportButton } from './GridExportButton';
import { GridRefreshButton } from './GridRefreshButton';
import { resolveGridPageSizes, type GridPageSizeParams } from './pageSizes';
import {
  exportDataGridExcel,
  hasGridExportableData,
  type GridExportMode,
} from './exportDataGridExcel';
import { resolveDxComponentInstance } from '../dx/resolveDxComponentInstance';
import { renderPsBoolReadonlyGridCell } from '../professional/psBoolGridCell';
import {
  applyPsBoolColumnDefaults,
  paintPsBoolCaptionCell,
  resolvePsBoolCellCaption,
  resolvePsBoolCellTone,
  shouldApplyPsBoolCaption,
  type DxColumnLike,
} from './applyPsBoolColumnDefaults';

function isDxColumnElement(child: ReactElement): boolean {
  const type = child.type as { displayName?: string; name?: string } | string;
  if (type === Column) {
    return true;
  }
  if (typeof type === 'string') {
    return false;
  }
  const name = type.displayName ?? type.name ?? '';
  return name === 'Column' || name.endsWith('Column');
}

/** React: `cellRender` en `<Column>` (customizeColumns no admite templates). */
function enhancePsBoolColumnChildren(children: ReactNode): ReactNode {
  return Children.map(children, (child) => {
    if (!isValidElement(child)) {
      return child;
    }
    if (!isDxColumnElement(child)) {
      return child;
    }
    const props = child.props as DxColumnLike;
    if (!shouldApplyPsBoolCaption(props)) {
      return child;
    }
    const caption = resolvePsBoolCellCaption(props);
    const tone = resolvePsBoolCellTone(props);
    const cssClass = [props.cssClass, 'ps-bool-cell'].filter(Boolean).join(' ');
    return cloneElement(child, {
      allowEditing: false,
      showEditorAlways: false,
      cssClass,
      cellRender: ({ value }: { value?: unknown }) =>
        renderPsBoolReadonlyGridCell(value, caption, tone),
    } as never);
  });
}

function getGridInstance(
  ref: DataGridRef | null,
  cached?: dxDataGrid | null
): dxDataGrid | undefined {
  return cached ?? resolveDxComponentInstance<dxDataGrid>(ref);
}

export type ProcessDataGridProps = ComponentProps<typeof DataGrid> & {
  /** Abre el alta (modal). Si falta, no se muestra el «+». */
  onCreate?: () => void;
  /**
   * Override explícito. Si se omite, se usa `permissions.create` del proceso de menú
   * de la ruta actual (`MenuAuthProvider`).
   */
  allowCreate?: boolean;
  /** Ruta de menú a resolver si no es `location.pathname` (p. ej. tests). */
  menuRouteName?: string;
  /** Traducción GEN-02 (prioridad sobre catálogo SDK). */
  t?: (key: string) => string;
  /** Locale activo — remonta textos al cambiar idioma. */
  locale?: string;
  createHint?: string;
  createTestId?: string;
  /** Barra superior para arrastrar columnas y agrupar. Default true. */
  groupPanelVisible?: boolean;
  /** Fila de filtro bajo títulos. Default true. */
  filterRowVisible?: boolean;
  /** Filtro por encabezado (DX HeaderFilter). Default true. */
  headerFilterVisible?: boolean;
  /** Selector agregar/quitar columnas. Default true. */
  columnChooserEnabled?: boolean;
  /** Pie + menú contextual de totalizadores. Default true. */
  summaryEnabled?: boolean;
  /** Totalizadores iniciales (el usuario puede agregar más por menú contextual). */
  defaultTotalItems?: ProcessGridTotalItem[];
  /** Totalizadores en filas agrupadas. Default false para evitar duplicar el pie. */
  groupSummaryEnabled?: boolean;
  /**
   * Formateadores de valor de pie/grupo por columna (p. ej. minutos → HH:mm).
   * Se aplican si el TotalItem no trae customizeText propio.
   */
  columnSummaryFormatters?: Record<string, (value: unknown) => string>;
  emptyGroupPanelText?: string;
  summaryTypeLabels?: Partial<Record<GridSummaryType, string>>;
  columnChooserTitle?: string;
  /**
   * Clave de proceso para plantillas GEN-11. Con `gridId` habilita el toolbar de layouts
   * (salvo `layoutsEnabled={false}`).
   */
  proceso?: string;
  gridId?: string;
  /** Default: true si hay `proceso` + `gridId`. */
  layoutsEnabled?: boolean;
  accessToken?: string | null;
  platform?: BuildPlatformHeadersInput;
  layoutLabels?: Partial<GridLayoutsToolbarLabels>;
  /**
   * Fetch inicial / refresh bloqueante del proceso (regla BASE 30).
   * Muestra `LoadingOverlay` con «Cargando…».
   */
  loading?: boolean;
  loadingLabel?: string;
  /**
   * Contenido extra a la izquierda del toolbar integrado (`location="before"`).
   * Uso típico: toggle Pivot / volver a grilla.
   * Orden derecha: plantillas → Excel → column chooser — ver SPEC-001-11 §3.3.
   */
  toolbarLeading?: ReactNode;
  /**
   * Export Excel (Básico / Formateado). Default `true`.
   * Va entre plantillas y column chooser.
   */
  exportEnabled?: boolean;
  exportTitle?: string;
  exportBasicLabel?: string;
  exportFormattedLabel?: string;
  exportNoDataHint?: string;
  /**
   * Re-ejecuta la carga de datos del proceso (toolbar: **antes** de plantillas).
   * El host **Must** invocar el mismo pipeline que el fetch inicial (filtros zona 2 + API),
   * actualizar `dataSource` / filas y **no** resetear estado DX (filter row, columnas, layout activo).
   * No usar solo `instance.refresh()` de DevExtreme como sustituto.
   * Si se omite, no se muestra el botón Actualizar (`data-testid` `gridRefresh` cuando está presente).
   */
  onRefresh?: () => void | Promise<void>;
  refreshLabel?: string;
  /** Tamaños de página desde parámetros GridPageSize1..3. */
  pageSizes?: GridPageSizeParams;
};

/**
 * DataGrid estándar PaqSuite (regla BASE 29 / SPEC-001-11 §2–§5):
 * group panel, filter row, column chooser, pie/totalizadores, plantillas y «+» si hay alta.
 */
export function ProcessDataGrid({
  onCreate,
  allowCreate,
  menuRouteName,
  t,
  locale,
  createHint: createHintOverride,
  createTestId = 'processDataGrid.create',
  groupPanelVisible = true,
  filterRowVisible = true,
  headerFilterVisible = true,
  columnChooserEnabled = true,
  summaryEnabled = true,
  defaultTotalItems,
  groupSummaryEnabled = false,
  columnSummaryFormatters,
  emptyGroupPanelText: emptyGroupPanelTextOverride,
  summaryTypeLabels,
  columnChooserTitle: columnChooserTitleOverride,
  proceso,
  gridId,
  layoutsEnabled,
  accessToken,
  platform,
  layoutLabels,
  loading = false,
  loadingLabel: loadingLabelOverride,
  toolbarLeading,
  exportEnabled = true,
  exportTitle: exportTitleOverride,
  exportBasicLabel: exportBasicLabelOverride,
  exportFormattedLabel: exportFormattedLabelOverride,
  exportNoDataHint: exportNoDataHintOverride,
  onRefresh,
  refreshLabel: refreshLabelOverride,
  pageSizes,
  children,
  onContextMenuPreparing,
  onCellPrepared,
  customizeColumns,
  ...gridProps
}: ProcessDataGridProps) {
  const gridI18n = useGridI18n({ locale, t });
  const createHint = createHintOverride ?? gridI18n.createHint;
  const emptyGroupPanelText = emptyGroupPanelTextOverride ?? gridI18n.groupPanelEmptyText;
  const columnChooserTitle = columnChooserTitleOverride ?? gridI18n.columnChooserTitle;
  const loadingLabel = loadingLabelOverride ?? gridI18n.loadingLabel;
  const refreshLabel = refreshLabelOverride ?? gridI18n.refreshLabel;
  const exportTitle = exportTitleOverride ?? gridI18n.exportTitle;
  const exportBasicLabel = exportBasicLabelOverride ?? gridI18n.exportBasicLabel;
  const exportFormattedLabel = exportFormattedLabelOverride ?? gridI18n.exportFormattedLabel;
  const exportNoDataHint = exportNoDataHintOverride ?? gridI18n.exportNoDataHint;
  const mergedLayoutLabels = { ...gridI18n.layoutsToolbarLabels, ...layoutLabels };
  const gridRef = useRef<DataGridRef>(null);
  const gridInstanceRef = useRef<dxDataGrid | null>(null);
  const menuPermissions = useMenuProcessPermissions(menuRouteName);
  const canCreate =
    allowCreate !== undefined ? allowCreate : Boolean(menuPermissions?.create);
  const showCreate = Boolean(onCreate) && canCreate;
  const [totalItems, setTotalItems] = useState<ProcessGridTotalItem[]>(
    () => defaultTotalItems ?? []
  );
  const [footerAnchorColumn, setFooterAnchorColumn] = useState<string | undefined>();
  const [saveAsOpen, setSaveAsOpen] = useState(false);
  /** Plantilla activa recibida antes de que el DataGrid exponga `state()` (CC host Partes #22). */
  const pendingLayoutStateRef = useRef<unknown | null | undefined>(undefined);

  const showLayouts =
    layoutsEnabled !== false && Boolean(proceso && gridId && accessToken);

  const captureState = useCallback(() => {
    const instance = getGridInstance(gridRef.current, gridInstanceRef.current);
    const dxState = (instance?.state?.() ?? {}) as Record<string, unknown>;
    return {
      ...dxState,
      pqTotalItems: totalItems,
    };
  }, [totalItems]);

  const shouldRefreshAfterLayoutState = Boolean(gridProps.remoteOperations);

  const resetDxGridLayoutBaseline = useCallback((instance: dxDataGrid) => {
    instance.beginUpdate();
    try {
      if (typeof instance.clearFilter === 'function') {
        instance.clearFilter();
      }
      if (typeof instance.clearGrouping === 'function') {
        instance.clearGrouping();
      }
      instance.state(null);
    } finally {
      instance.endUpdate();
    }
  }, []);

  const repaintDxGridAfterLayout = useCallback(
    (instance: dxDataGrid) => {
      if (shouldRefreshAfterLayoutState) {
        instance.refresh();
        return;
      }
      if (typeof instance.repaint === 'function') {
        instance.repaint();
      } else {
        instance.updateDimensions();
      }
    },
    [shouldRefreshAfterLayoutState]
  );

  const syncDxGridPageSize = useCallback((instance: dxDataGrid, pageSize: number) => {
    if (pageSize <= 0) {
      return;
    }
    instance.pageSize(pageSize);
    const dataSource = instance.getDataSource?.();
    if (dataSource && typeof dataSource.pageSize === 'function') {
      dataSource.pageSize(pageSize);
    }
  }, []);

  const commitDxLayoutState = useCallback(
    (instance: dxDataGrid, dxState: Record<string, unknown>) => {
      instance.beginUpdate();
      try {
        instance.state(dxState);
        const paging = dxState.paging as { pageSize?: number } | undefined;
        if (typeof paging?.pageSize === 'number' && paging.pageSize > 0) {
          syncDxGridPageSize(instance, paging.pageSize);
        }
      } finally {
        instance.endUpdate();
      }
      // `refresh()` tras `state()` en grillas locales revierte columnas/filtros (CC PQ #22).
      if (shouldRefreshAfterLayoutState) {
        instance.refresh();
      }
    },
    [shouldRefreshAfterLayoutState, syncDxGridPageSize]
  );

  const flushPendingLayoutState = useCallback(
    (instance: dxDataGrid | undefined) => {
      if (pendingLayoutStateRef.current === undefined || !instance) {
        return;
      }
      const pending = pendingLayoutStateRef.current;
      pendingLayoutStateRef.current = undefined;
      if (pending === null) {
        resetDxGridLayoutBaseline(instance);
        setTotalItems(defaultTotalItems ?? []);
        repaintDxGridAfterLayout(instance);
        return;
      }
      const record = pending as Record<string, unknown>;
      const { pqTotalItems, ...dxState } = record;
      if (typeof instance.state === 'function') {
        resetDxGridLayoutBaseline(instance);
        commitDxLayoutState(instance, dxState);
        repaintDxGridAfterLayout(instance);
      } else {
        const paging = dxState.paging as { pageSize?: number } | undefined;
        if (typeof paging?.pageSize === 'number') {
          syncDxGridPageSize(instance, paging.pageSize);
          repaintDxGridAfterLayout(instance);
        }
      }
      if (Array.isArray(pqTotalItems)) {
        setTotalItems(
          enrichGridTotalItems(pqTotalItems as ProcessGridTotalItem[], defaultTotalItems)
        );
      }
    },
    [commitDxLayoutState, defaultTotalItems, repaintDxGridAfterLayout, resetDxGridLayoutBaseline]
  );

  const applyState = useCallback(
    (state: unknown | null) => {
      const instance = getGridInstance(gridRef.current, gridInstanceRef.current);
      if (!instance) {
        pendingLayoutStateRef.current = state;
        return;
      }
      pendingLayoutStateRef.current = undefined;
      if (state == null) {
        resetDxGridLayoutBaseline(instance);
        syncDxGridPageSize(instance, initialPageSizeRef.current);
        setTotalItems(defaultTotalItems ?? []);
        repaintDxGridAfterLayout(instance);
        return;
      }
      const record = state as Record<string, unknown>;
      const { pqTotalItems, ...dxState } = record;
      resetDxGridLayoutBaseline(instance);
      commitDxLayoutState(instance, dxState);
      repaintDxGridAfterLayout(instance);
      if (Array.isArray(pqTotalItems)) {
        setTotalItems(
          enrichGridTotalItems(pqTotalItems as ProcessGridTotalItem[], defaultTotalItems)
        );
      }
    },
    [
      commitDxLayoutState,
      defaultTotalItems,
      flushPendingLayoutState,
      repaintDxGridAfterLayout,
      resetDxGridLayoutBaseline,
      syncDxGridPageSize,
    ]
  );

  const layouts = useGridLayouts({
    proceso: proceso ?? '',
    gridId: gridId ?? '',
    accessToken,
    platform,
    enabled: showLayouts,
    ownerSuffix: mergedLayoutLabels.ownerSuffix,
    originalLabel: mergedLayoutLabels.originalLabel,
    captureState,
    applyState,
  });

  useEffect(() => {
    if (pendingLayoutStateRef.current === undefined) {
      return;
    }
    flushPendingLayoutState(getGridInstance(gridRef.current, gridInstanceRef.current));
  }, [flushPendingLayoutState, layouts.busy, layouts.selectedValue]);

  const labels = { ...gridI18n.summaryTypeLabels, ...summaryTypeLabels };

  const canExport = hasGridExportableData(gridProps.dataSource, loading);
  const exportProceso = proceso || gridId || 'grid';
  const resolvedPageSizes = resolveGridPageSizes(pageSizes);
  const initialPageSizeRef = useRef(resolvedPageSizes[0]);
  const pagingConfigNode = useMemo(
  () => <Paging defaultPageSize={initialPageSizeRef.current} />,
  []
);

  const handleExport = useCallback(
    (mode: GridExportMode) => {
      const instance = getGridInstance(gridRef.current, gridInstanceRef.current);
      if (!instance || !canExport) {
        return;
      }
      void exportDataGridExcel({
        proceso: exportProceso,
        component: instance,
        mode,
      }).catch((error: unknown) => {
        const message = error instanceof Error ? error.message : 'gridExportFailed';
        console.error('[gridExport]', message);
        if (typeof window !== 'undefined') {
          window.dispatchEvent(
            new CustomEvent('paq-grid-export-error', { detail: { message } })
          );
        }
      });
    },
    [canExport, exportProceso]
  );

  const resolveSummaryCustomizeText = useCallback(
    (item: ProcessGridTotalItem) => {
      if (item.customizeText) {
        return item.customizeText;
      }
      const formatter = columnSummaryFormatters?.[item.column];
      if (!formatter) {
        return undefined;
      }
      return (info: { value?: string | number | Date; valueText?: string }) => {
        const formatted = formatter(info.value);
        const template = item.displayFormat ?? `${labels[item.summaryType]}: {0}`;
        return template.replace('{0}', formatted);
      };
    },
    [columnSummaryFormatters, labels]
  );

  const handleCustomizeColumns = useCallback(
    (columns: DxColumnLike[]) => {
      applyPsBoolColumnDefaults(columns);
      customizeColumns?.(columns as never);
    },
    [customizeColumns]
  );

  const handleCellPrepared = useCallback(
    (event: CellPreparedEvent) => {
      onCellPrepared?.(event);
      if (event.rowType !== 'data' || !event.cellElement) {
        return;
      }
      if (event.cellElement.querySelector('.ps-bool-tag')) {
        return;
      }
      const column = event.column as DxColumnLike | undefined;
      if (!column?.__psBoolCaptionApplied) {
        return;
      }
      paintPsBoolCaptionCell(
        event.cellElement,
        event.value,
        column.__psBoolCaption ?? resolvePsBoolCellCaption(column),
        column.__psBoolTone ?? resolvePsBoolCellTone(column)
      );
    },
    [onCellPrepared]
  );

  const handleContextMenuPreparing = useCallback(
    (e: ContextMenuPreparingEvent) => {
      onContextMenuPreparing?.(e);
      if (!summaryEnabled || layouts.busy || e.target !== 'footer') {
        return;
      }
      const column = e.column;
      const dataField = column?.dataField;
      const columnType = column?.type;
      if (!dataField || columnType === 'buttons' || columnType === 'selection') {
        return;
      }

      let dataType = column.dataType as string | undefined;
      if (!dataType && e.component) {
        const rows = e.component.getVisibleRows?.() ?? [];
        const sample = rows.find((row) => row.rowType === 'data')?.data as
          | Record<string, unknown>
          | undefined;
        if (sample && dataField in sample) {
          dataType = inferGridColumnDataType(sample[dataField]);
        }
      }

      const allowed = resolveAllowedGridSummaryTypes(dataType);
      const items = e.items ?? [];
      items.push({ beginGroup: true, text: gridI18n.summaryMenuSection, disabled: true } as never);
      for (const summaryType of allowed) {
        const active = isGridTotalItemActive(totalItems, dataField, summaryType);
        items.push({
          text: `${active ? '✓ ' : ''}${labels[summaryType]}`,
          onItemClick: () => {
            setTotalItems((prev) =>
              enrichGridTotalItems(
                toggleGridTotalItem(prev, dataField, summaryType),
                defaultTotalItems
              )
            );
          },
        });
      }
      e.items = items;
    },
    [
      defaultTotalItems,
      gridI18n.summaryMenuSection,
      labels,
      layouts.busy,
      onContextMenuPreparing,
      summaryEnabled,
      totalItems,
    ]
  );

  return (
    <div
      className="pqProcessDataGridRoot"
      style={{ position: 'relative', minHeight: loading ? 160 : 0 }}
    >
      <LoadingOverlay visible={loading} label={loadingLabel} />
      <DataGrid
        ref={gridRef}
        showBorders
        showRowLines
        showColumnLines
        hoverStateEnabled
        allowColumnReordering
        allowColumnResizing
        columnAutoWidth
        {...gridProps}
        customizeColumns={handleCustomizeColumns}
        onCellPrepared={handleCellPrepared}
        onContentReady={(event) => {
          gridInstanceRef.current = event.component;
          gridProps.onContentReady?.(event);
          flushPendingLayoutState(event.component);
          if (!summaryEnabled) {
            return;
          }
          const columns = event.component.getVisibleColumns?.() ?? [];
          const nextColumn = columns.find(
            (column) =>
              Boolean(column.dataField) &&
              column.type !== 'buttons' &&
              column.type !== 'selection' &&
              column.visible !== false,
          );
          const dataField = nextColumn?.dataField;
          if (!dataField) {
            return;
          }
          setFooterAnchorColumn((current) => {
            const currentVisible = columns.some(
              (column) => column.dataField === current && column.visible !== false,
            );
            return current && currentVisible ? current : dataField;
          });
        }}
        onContextMenuPreparing={handleContextMenuPreparing}
        elementAttr={{
          'data-testid': 'processDataGrid',
          ...(gridProps.elementAttr ?? {}),
        }}
      >
        {groupPanelVisible ? (
          <GroupPanel visible emptyPanelText={emptyGroupPanelText} />
        ) : null}
        {filterRowVisible ? <FilterRow visible applyFilter="auto" /> : null}
        {headerFilterVisible ? <HeaderFilter visible /> : null}
        {columnChooserEnabled ? (
          <ColumnChooser enabled mode="select" title={columnChooserTitle} />
        ) : null}
        {pagingConfigNode}
        <Pager
          visible
          displayMode="full"
          showNavigationButtons
          showPageSizeSelector
          allowedPageSizes={[...resolvedPageSizes]}
          showInfo
          infoText={gridI18n.pagerInfoText}
          pageSizeText={gridI18n.pagerPageSizeText}
        />

        <Toolbar>
          {toolbarLeading ? (
            <ToolbarItem
              location="before"
              locateInMenu="auto"
              render={() => <>{toolbarLeading}</>}
            />
          ) : null}
          {onRefresh ? (
            <ToolbarItem
              location="after"
              locateInMenu="auto"
              render={() => (
                <GridRefreshButton
                  onRefresh={onRefresh}
                  disabled={loading}
                  label={refreshLabel}
                />
              )}
            />
          ) : null}
          {showLayouts ? (
            <ToolbarItem
              location="after"
              locateInMenu="auto"
              render={() => (
                <GridLayoutsToolbarControls
                  layouts={layouts}
                  labels={mergedLayoutLabels}
                  onOpenSaveAs={() => setSaveAsOpen(true)}
                />
              )}
            />
          ) : null}
          {exportEnabled ? (
            <ToolbarItem
              location="after"
              locateInMenu="auto"
              render={() => (
                <GridExportButton
                  onExport={handleExport}
                  disabled={!canExport}
                  title={exportTitle}
                  basicLabel={exportBasicLabel}
                  formattedLabel={exportFormattedLabel}
                  noDataHint={exportNoDataHint}
                />
              )}
            />
          ) : null}
          {columnChooserEnabled ? (
            <ToolbarItem name="columnChooserButton" locateInMenu="auto" location="after" />
          ) : null}
          {showCreate ? (
            <ToolbarItem
              location="after"
              widget="dxButton"
              options={{
                icon: 'plus',
                hint: createHint,
                onClick: onCreate,
                elementAttr: { 'data-testid': createTestId },
              }}
            />
          ) : null}
        </Toolbar>

        {summaryEnabled ? (
          <Summary>
            {totalItems.length === 0 && footerAnchorColumn ? (
              <TotalItem
                name="pqFooterAnchor"
                column={footerAnchorColumn}
                summaryType="count"
                customizeText={() => '\u00a0'}
              />
            ) : null}
            {totalItems.map((item) => (
              <TotalItem
                key={item.name ?? `${item.column}-${item.summaryType}`}
                name={item.name}
                column={item.column}
                summaryType={item.summaryType}
                displayFormat={item.displayFormat ?? `${labels[item.summaryType]}: {0}`}
                valueFormat={item.valueFormat}
                customizeText={resolveSummaryCustomizeText(item)}
                showInColumn={item.showInColumn}
              />
            ))}
            {groupSummaryEnabled
              ? totalItems.map((item) => (
                  <GroupItem
                    key={`group-${item.name ?? `${item.column}-${item.summaryType}`}`}
                    column={item.column}
                    summaryType={item.summaryType}
                    displayFormat={item.displayFormat ?? `${labels[item.summaryType]}: {0}`}
                    valueFormat={item.valueFormat}
                    customizeText={resolveSummaryCustomizeText(item)}
                    alignByColumn
                  />
                ))
              : null}
          </Summary>
        ) : null}

        {enhancePsBoolColumnChildren(children)}
      </DataGrid>

      {showLayouts ? (
        <GridLayoutSaveAsDialog
          visible={saveAsOpen}
          busy={layouts.busy}
          errorMessage={gridI18n.resolveLayoutErrorMessage(layouts.errorMessage)}
          labels={mergedLayoutLabels}
          onHiding={() => setSaveAsOpen(false)}
          onConfirm={async (layoutName) => layouts.saveAs(layoutName)}
        />
      ) : null}
    </div>
  );
}

export type { ProcessGridTotalItem, GridSummaryType };
