import { useState, type ReactNode } from 'react';
import Button from 'devextreme-react/button';
import { DialogActionButton } from '../process/DialogActionButton';
import SelectBox from 'devextreme-react/select-box';
import TextBox from 'devextreme-react/text-box';
import { Popup } from 'devextreme-react/popup';
import { buildGridLayoutsToolbarLabels, translateGrid } from '../../i18n/gridI18n';
import type { UseGridLayoutsResult } from './useGridLayouts';

export type GridLayoutsToolbarLabels = {
  originalLabel: string;
  templatePrefix: string;
  originalWord: string;
  save: string;
  saveAs: string;
  delete: string;
  saveAsTitle: string;
  saveAsNameLabel: string;
  saveAsConfirm: string;
  saveAsCancel: string;
  ownerSuffix: string;
  saveAsError: string;
};

export const defaultGridLayoutsToolbarLabels: GridLayoutsToolbarLabels = buildGridLayoutsToolbarLabels(
  (key, fallback) => translateGrid('es', key, fallback)
);

export function formatGridLayoutOptionCaption(
  item: { isSystem?: boolean; layoutName?: string; displayName?: string } | null | undefined,
  labels: Pick<GridLayoutsToolbarLabels, 'templatePrefix' | 'originalWord'>,
): string {
  if (!item) {
    return '';
  }
  const name = item.isSystem ? labels.originalWord : item.layoutName || item.displayName || '';
  const prefix = labels.templatePrefix.trim();
  return prefix ? `${prefix} ${name}` : name;
}

type GridLayoutsToolbarControlsProps = {
  layouts: UseGridLayoutsResult;
  labels?: Partial<GridLayoutsToolbarLabels>;
  disabled?: boolean;
  /** Abre el diálogo (estado vive fuera del toolbar DX). */
  onOpenSaveAs: () => void;
};

/**
 * Controles de plantillas GEN-11 para toolbar de DataGrid
 * (Select + Guardar + Guardar como + Eliminar). Sin Popup interno.
 */
export function GridLayoutsToolbarControls({
  layouts,
  labels: labelsPartial,
  disabled = false,
  onOpenSaveAs,
}: GridLayoutsToolbarControlsProps) {
  const labels = { ...defaultGridLayoutsToolbarLabels, ...labelsPartial };
  const busy = disabled || layouts.busy;

  async function handleSave() {
    if (!layouts.canSave) {
      return;
    }
    if (layouts.saveOpensSaveAs) {
      onOpenSaveAs();
      return;
    }
    const outcome = await layouts.save();
    if (outcome === 'saveAs') {
      onOpenSaveAs();
    }
  }

  return (
    <div
      data-testid="gridLayoutsToolbar"
      style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}
    >
      <SelectBox
        dataSource={layouts.items}
        value={layouts.selectedValue}
        valueExpr="value"
        displayExpr={(item: { isSystem?: boolean; layoutName?: string; displayName?: string } | null) =>
          formatGridLayoutOptionCaption(item, labels)
        }
        width={240}
        disabled={busy}
        elementAttr={{ 'data-testid': 'gridLayouts.select' }}
        onValueChanged={(e) => {
          // Solo gestos de usuario: cambios programáticos del `value` no deben llamar API.
          if (!e.event) {
            return;
          }
          const raw = e.value;
          const nextValue =
            typeof raw === 'string'
              ? raw
              : typeof raw === 'number' && Number.isFinite(raw)
                ? String(raw)
                : raw && typeof raw === 'object' && 'value' in raw
                  ? String((raw as { value?: unknown }).value ?? '')
                  : '';
          if (nextValue !== '') {
            void layouts.selectLayout(nextValue);
          }
        }}
      />
      <Button
        icon="save"
        hint={labels.save}
        stylingMode="outlined"
        disabled={busy || !layouts.canSave}
        onClick={() => void handleSave()}
        elementAttr={{ 'data-testid': 'gridLayouts.save' }}
      />
      <Button
        icon="copy"
        hint={labels.saveAs}
        stylingMode="outlined"
        disabled={busy}
        onClick={onOpenSaveAs}
        elementAttr={{ 'data-testid': 'gridLayouts.saveAs' }}
      />
      <Button
        icon="trash"
        hint={labels.delete}
        stylingMode="outlined"
        disabled={busy || !layouts.canDelete}
        onClick={() => void layouts.remove()}
        elementAttr={{ 'data-testid': 'gridLayouts.delete' }}
      />
    </div>
  );
}

type GridLayoutSaveAsDialogProps = {
  visible: boolean;
  busy?: boolean;
  errorMessage?: string | null;
  labels?: Partial<GridLayoutsToolbarLabels>;
  onHiding: () => void;
  onConfirm: (layoutName: string) => Promise<boolean> | boolean;
};

/**
 * Diálogo «Guardar como» — MUST montarse fuera del toolbar del DataGrid
 * (mismo patrón PedidosWeb: `saveAsDialog` al lado de la página).
 */
export function GridLayoutSaveAsDialog({
  visible,
  busy = false,
  errorMessage = null,
  labels: labelsPartial,
  onHiding,
  onConfirm,
}: GridLayoutSaveAsDialogProps): ReactNode {
  const labels = { ...defaultGridLayoutsToolbarLabels, ...labelsPartial };
  const [saveAsName, setSaveAsName] = useState('');

  return (
    <Popup
      visible={visible}
      onHiding={onHiding}
      onShowing={() => setSaveAsName('')}
      title={labels.saveAsTitle}
      width={360}
      height="auto"
      showCloseButton
      dragEnabled
      hideOnOutsideClick
      wrapperAttr={{ class: 'pq-grid-layout-save-as-popup' }}
      container={typeof document !== 'undefined' ? document.body : undefined}
    >
      <div style={{ display: 'grid', gap: 12, padding: 8 }} data-testid="gridLayouts.saveAsForm">
        <div style={{ display: 'grid', gap: 4 }}>
          <label>{labels.saveAsNameLabel}</label>
          <TextBox
            value={saveAsName}
            onValueChanged={(e) => setSaveAsName(String(e.value ?? ''))}
            elementAttr={{ 'data-testid': 'gridLayouts.saveAsName' }}
          />
        </div>
        {errorMessage ? (
          <div role="alert" data-testid="gridLayouts.saveAsError" style={{ color: '#b42318' }}>
            {errorMessage}
          </div>
        ) : null}
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <DialogActionButton text={labels.saveAsCancel} onClick={onHiding} />
          <DialogActionButton
            text={labels.saveAsConfirm}
            type="default"
            disabled={!saveAsName.trim() || busy}
            onClick={() => {
              void Promise.resolve(onConfirm(saveAsName)).then((ok) => {
                if (ok) {
                  onHiding();
                }
              });
            }}
            elementAttr={{ 'data-testid': 'gridLayouts.saveAsConfirm' }}
          />
        </div>
      </div>
    </Popup>
  );
}
