import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { BuildPlatformHeadersInput } from '../../http/headers';
import {
  createGridLayout,
  deleteGridLayout,
  formatGridLayoutDisplayName,
  getActiveGridLayout,
  GRID_LAYOUT_ORIGINAL_VALUE,
  listGridLayouts,
  setActiveGridLayout,
  updateGridLayout,
  type GridLayoutListItem,
} from './gridLayoutsClient';
import { computeLayoutToolbarSaveFlags } from './layoutToolbarSaveFlags';

export type GridLayoutSelectItem = {
  value: string;
  layoutId: number | null;
  layoutName: string;
  isOwner: boolean;
  isSystem: boolean;
  displayName: string;
};

export type UseGridLayoutsArgs = {
  proceso: string;
  gridId: string;
  accessToken?: string | null;
  platform?: BuildPlatformHeadersInput;
  enabled?: boolean;
  ownerSuffix?: string;
  originalLabel?: string;
  captureState: () => unknown;
  applyState: (state: unknown | null) => void;
};

export type UseGridLayoutsResult = {
  items: GridLayoutSelectItem[];
  selectedValue: string;
  canSave: boolean;
  /** true ⇔ Guardar abre Guardar como (plantilla sistema), no PUT. */
  saveOpensSaveAs: boolean;
  canDelete: boolean;
  busy: boolean;
  errorMessage: string | null;
  selectLayout: (value: string) => Promise<void>;
  save: () => Promise<'saved' | 'saveAs' | 'error'>;
  saveAs: (layoutName: string) => Promise<boolean>;
  remove: () => Promise<boolean>;
  reload: () => Promise<void>;
};

function authOptions(accessToken?: string | null, platform?: BuildPlatformHeadersInput) {
  return {
    platform,
    headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined,
  };
}

function normalizeLayoutStateJson(state: unknown): unknown | null {
  if (state == null) {
    return null;
  }
  if (typeof state === 'string') {
    const trimmed = state.trim();
    if (trimmed === '') {
      return null;
    }
    try {
      return JSON.parse(trimmed) as unknown;
    } catch {
      return null;
    }
  }
  return state;
}

function hasUsableLayoutState(state: unknown): boolean {
  const normalized = normalizeLayoutStateJson(state);
  if (normalized == null) {
    return false;
  }
  if (typeof normalized !== 'object') {
    return true;
  }
  return Object.keys(normalized as object).length > 0;
}

async function resolveActiveLayoutForApply(
  proceso: string,
  gridId: string,
  layoutId: number | null,
  putResult: { layoutId?: number | null; stateJson?: unknown },
  requestOptions: ReturnType<typeof authOptions>
): Promise<{ layoutId: number | null; stateJson: unknown | null } | null> {
  if (layoutId === null) {
    return { layoutId: null, stateJson: null };
  }
  if (hasUsableLayoutState(putResult.stateJson)) {
    return {
      layoutId: putResult.layoutId ?? layoutId,
      stateJson: normalizeLayoutStateJson(putResult.stateJson),
    };
  }
  const refetch = await getActiveGridLayout(proceso, gridId, requestOptions);
  if (refetch.kind !== 'ok') {
    return null;
  }
  const active = refetch.envelope.resultado;
  if (!hasUsableLayoutState(active.stateJson)) {
    return null;
  }
  return {
    layoutId: active.layoutId ?? layoutId,
    stateJson: normalizeLayoutStateJson(active.stateJson),
  };
}

function toSelectItem(
  layout: GridLayoutListItem,
  ownerSuffix: string
): GridLayoutSelectItem {
  return {
    value: String(layout.id),
    layoutId: layout.id,
    layoutName: layout.layoutName,
    isOwner: layout.isOwner,
    isSystem: layout.isSystem,
    displayName: formatGridLayoutDisplayName(layout.layoutName, layout.isOwner, ownerSuffix),
  };
}

/**
 * Plantillas de grilla GEN-11: listado, activo, guardar / guardar como / eliminar.
 */
export function useGridLayouts({
  proceso,
  gridId,
  accessToken,
  platform,
  enabled = true,
  ownerSuffix = ' (*)',
  originalLabel = '<Original>',
  captureState,
  applyState,
}: UseGridLayoutsArgs): UseGridLayoutsResult {
  const [layouts, setLayouts] = useState<GridLayoutListItem[]>([]);
  const [selectedValue, setSelectedValue] = useState(GRID_LAYOUT_ORIGINAL_VALUE);
  const [busy, setBusy] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const applyStateRef = useRef(applyState);
  const captureStateRef = useRef(captureState);
  const skipReloadApplyRef = useRef(false);
  /** Invalida aplicación de `reload()` si el usuario cambió plantilla en medio (CC PQ #22). */
  const layoutApplyTokenRef = useRef(0);

  applyStateRef.current = applyState;
  captureStateRef.current = captureState;

  const requestOptions = useMemo(
    () => authOptions(accessToken, platform),
    [accessToken, platform]
  );

  const items = useMemo<GridLayoutSelectItem[]>(() => {
    const original: GridLayoutSelectItem = {
      value: GRID_LAYOUT_ORIGINAL_VALUE,
      layoutId: null,
      layoutName: originalLabel,
      isOwner: false,
      isSystem: true,
      displayName: originalLabel,
    };
    return [original, ...layouts.map((layout) => toSelectItem(layout, ownerSuffix))];
  }, [layouts, originalLabel, ownerSuffix]);

  const selected = items.find((item) => item.value === selectedValue) ?? items[0];
  const canDelete = Boolean(selected?.layoutId && selected.isOwner && !selected.isSystem);
  const { canSave, saveOpensSaveAs } = computeLayoutToolbarSaveFlags({
    layoutId: selected?.layoutId ?? null,
    isOwner: Boolean(selected?.isOwner),
    isSystem: selected?.isSystem,
  });

  const reload = useCallback(async () => {
    if (!enabled || !accessToken) {
      setLayouts([]);
      return;
    }
    const reloadToken = layoutApplyTokenRef.current;
    setBusy(true);
    setErrorMessage(null);
    try {
      const listResult = await listGridLayouts(proceso, gridId, requestOptions);
      if (listResult.kind === 'ok') {
        const rawItems = listResult.envelope.resultado.items ?? [];
        setLayouts(
          rawItems.map((item) => ({
            id: item.id,
            layoutName: item.layoutName,
            isSystem: Boolean(item.isSystem),
            isOwner: item.isOwner !== undefined ? Boolean(item.isOwner) : !item.isSystem,
          }))
        );
      }

      if (skipReloadApplyRef.current || reloadToken !== layoutApplyTokenRef.current) {
        return;
      }

      const activeResult = await getActiveGridLayout(proceso, gridId, requestOptions);
      if (reloadToken !== layoutApplyTokenRef.current || skipReloadApplyRef.current) {
        return;
      }
        if (activeResult.kind === 'ok') {
        const active = activeResult.envelope.resultado;
        if (active.layoutId != null) {
          setSelectedValue(String(active.layoutId));
          const resolved = await resolveActiveLayoutForApply(
            proceso,
            gridId,
            active.layoutId,
            active,
            requestOptions
          );
          if (resolved?.stateJson != null) {
            applyStateRef.current(resolved.stateJson);
          } else {
            setErrorMessage('layouts.error');
          }
        } else {
          setSelectedValue(GRID_LAYOUT_ORIGINAL_VALUE);
          applyStateRef.current(null);
        }
      }
    } catch (error: unknown) {
      setErrorMessage(error instanceof Error ? error.message : 'layouts.error');
    } finally {
      setBusy(false);
    }
  }, [accessToken, enabled, gridId, proceso, requestOptions]);

  useEffect(() => {
    void reload();
  }, [reload]);

  const selectLayout = useCallback(
    async (value: string) => {
      if (!enabled || !accessToken) {
        return;
      }
      layoutApplyTokenRef.current += 1;
      setBusy(true);
      skipReloadApplyRef.current = true;
      setErrorMessage(null);
      try {
        const layoutId =
          value === GRID_LAYOUT_ORIGINAL_VALUE ? null : Number(value);
        const putResult = await setActiveGridLayout(
          { proceso, gridId, layoutId },
          requestOptions
        );
        if (putResult.kind !== 'ok') {
          setErrorMessage('layouts.error');
          return;
        }
        const resolved = await resolveActiveLayoutForApply(
          proceso,
          gridId,
          layoutId,
          putResult.envelope.resultado,
          requestOptions
        );
        if (layoutId == null) {
          setSelectedValue(GRID_LAYOUT_ORIGINAL_VALUE);
          applyStateRef.current(null);
          return;
        }
        if (resolved?.stateJson == null) {
          setErrorMessage('layouts.error');
          return;
        }
        setSelectedValue(String(resolved.layoutId ?? layoutId));
        applyStateRef.current(resolved.stateJson);
      } catch (error: unknown) {
        setErrorMessage(error instanceof Error ? error.message : 'layouts.error');
      } finally {
        skipReloadApplyRef.current = false;
        setBusy(false);
      }
    },
    [accessToken, enabled, gridId, proceso, requestOptions]
  );

  const saveAs = useCallback(
    async (layoutName: string) => {
      const name = layoutName.trim();
      if (!enabled || !accessToken || name === '') {
        return false;
      }
      setBusy(true);
      setErrorMessage(null);
      try {
        const stateJson = captureState();
        const result = await createGridLayout(
          { proceso, gridId, layoutName: name, stateJson },
          requestOptions
        );
        if (result.kind !== 'ok') {
          const respuesta =
            result.kind === 'envelopeError' ? result.envelope.respuesta : null;
          setErrorMessage(respuesta && respuesta !== '' ? respuesta : 'layouts.saveAsFailed');
          return false;
        }
        const created = result.envelope.resultado.item;
        setLayouts((prev) => {
          const next = prev.filter((item) => item.id !== created.id);
          next.push({
            id: created.id,
            layoutName: created.layoutName,
            isSystem: Boolean(created.isSystem),
            isOwner: true,
          });
          return next.sort((a, b) => a.layoutName.localeCompare(b.layoutName));
        });
        setSelectedValue(String(created.id));
        await setActiveGridLayout(
          { proceso, gridId, layoutId: created.id },
          requestOptions
        );
        applyState(captureState());
        return true;
      } catch (error: unknown) {
        setErrorMessage(error instanceof Error ? error.message : 'layouts.error');
        return false;
      } finally {
        setBusy(false);
      }
    },
    [accessToken, captureState, enabled, gridId, proceso, requestOptions]
  );

  const save = useCallback(async (): Promise<'saved' | 'saveAs' | 'error'> => {
    if (!selected?.layoutId || selected.isSystem || !selected.isOwner) {
      return 'saveAs';
    }
    if (!enabled || !accessToken) {
      return 'error';
    }
    setBusy(true);
    setErrorMessage(null);
    try {
      const stateJson = captureState();
      const result = await updateGridLayout(selected.layoutId, { stateJson }, requestOptions);
      if (result.kind !== 'ok') {
        setErrorMessage('layouts.saveFailed');
        return 'error';
      }
      applyState(stateJson);
      return 'saved';
    } catch (error: unknown) {
      setErrorMessage(error instanceof Error ? error.message : 'layouts.error');
      return 'error';
    } finally {
      setBusy(false);
    }
  }, [accessToken, captureState, enabled, requestOptions, selected]);

  const remove = useCallback(async () => {
    if (!canDelete || !selected?.layoutId || !accessToken) {
      return false;
    }
    setBusy(true);
    setErrorMessage(null);
    try {
      const result = await deleteGridLayout(selected.layoutId, requestOptions);
      if (result.kind !== 'ok') {
        setErrorMessage('layouts.deleteFailed');
        return false;
      }
      await setActiveGridLayout({ proceso, gridId, layoutId: null }, requestOptions);
      setLayouts((prev) => prev.filter((item) => item.id !== selected.layoutId));
      setSelectedValue(GRID_LAYOUT_ORIGINAL_VALUE);
      applyState(null);
      return true;
    } catch (error: unknown) {
      setErrorMessage(error instanceof Error ? error.message : 'layouts.error');
      return false;
    } finally {
      setBusy(false);
    }
  }, [
    accessToken,
    applyState,
    canDelete,
    gridId,
    proceso,
    requestOptions,
    selected?.layoutId,
  ]);

  return {
    items,
    selectedValue,
    canSave,
    saveOpensSaveAs,
    canDelete,
    busy,
    errorMessage,
    selectLayout,
    save,
    saveAs,
    remove,
    reload,
  };
}
