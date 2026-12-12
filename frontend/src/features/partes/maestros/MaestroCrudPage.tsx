import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import CustomStore from 'devextreme/data/custom_store'
import DataSource from 'devextreme/data/data_source'
import type { LoadOptions } from 'devextreme/data'
import { ProcessPageLayout } from '@paqsuite/react-core'
import { Column, Paging, Pager, RemoteOperations } from 'devextreme-react/data-grid'
import { PartesProcessDataGrid } from '../../../shared/grid/PartesProcessDataGrid'
import type dxDataGrid from 'devextreme/ui/data_grid'
import Button from 'devextreme-react/button'
import TextBox from 'devextreme-react/text-box'
import CheckBox from 'devextreme-react/check-box'
import SelectBox from 'devextreme-react/select-box'
import { Popup } from 'devextreme-react/popup'
import { confirm } from 'devextreme/ui/dialog'
import { useTranslation } from 'react-i18next'
import { useProcessMenuTitle } from '../../auth/useProcessMenuTitle'
import { resolveAuthMessage } from '../../auth/authMessages'
import { getAuthToken } from '../../auth/authSessionStore'
import { buildAuthPlatformHeaders } from '../../auth/platformContext'
import {
  FormContextErrorAlert,
  shouldShowPageListError,
} from '../../../shared/ui/FormContextErrorAlert'
import {
  deletePartesResource,
  listUsuariosVinculables,
  listCatalogo,
  listPartesResource,
  savePartesResource,
} from './partesMaestrosApi'
import { maestroGridLoadOptionsToQuery } from './maestroListPaging'
import { useRemoteGridLoading } from '../../../shared/grid/useRemoteGridLoading'

const MAESTRO_PAGE_SIZE = 20

export type MaestroField =
  | { key: string; label: string; type: 'text'; maxLength?: number }
  | { key: string; label: string; type: 'check' }
  | { key: string; label: string; type: 'user' }
  | {
      key: string
      label: string
      type: 'catalog'
      catalog: string
      valueExpr?: string
      displayExpr?: string | ((item: Record<string, unknown> | null) => string)
    }

type MaestroCrudPageProps = {
  title: string
  resourcePath: string
  testIdPrefix: string
  columns: Array<{ dataField: string; caption: string; dataType?: 'string' | 'number' | 'boolean' | 'date' | 'datetime' }>
  fields: MaestroField[]
  initialForm: Record<string, unknown>
}

export function MaestroCrudPage({
  title,
  resourcePath,
  testIdPrefix,
  columns,
  fields,
  initialForm,
}: MaestroCrudPageProps) {
  const { t } = useTranslation()
  const pageTitle = useProcessMenuTitle(title)
  const gridRef = useRef<dxDataGrid | null>(null)
  const editingRowRef = useRef<Record<string, unknown> | null>(null)
  const { loading, beginLoad, endLoad } = useRemoteGridLoading(true)
  const [formOpen, setFormOpen] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [form, setForm] = useState<Record<string, unknown>>(initialForm)
  const [listError, setListError] = useState<string | null>(null)
  const [formError, setFormError] = useState<string | null>(null)
  const [users, setUsers] = useState<Array<{ id: number; codigo: string; nombre: string }>>([])
  const [usersLoading, setUsersLoading] = useState(false)
  const [catalogs, setCatalogs] = useState<Record<string, Record<string, unknown>[]>>({})

  const resourcePathRef = useRef(resourcePath)
  resourcePathRef.current = resourcePath

  const refreshGrid = useCallback(() => {
    gridRef.current?.instance()?.refresh()
  }, [])

  const beginLoadRef = useRef(beginLoad)
  beginLoadRef.current = beginLoad
  const endLoadRef = useRef(endLoad)
  endLoadRef.current = endLoad

  const loadMaestroStore = useRef(async (loadOptions: LoadOptions) => {
    beginLoadRef.current()
    setListError(null)
    try {
      const query = maestroGridLoadOptionsToQuery({
        skip: loadOptions.skip,
        take: loadOptions.take,
        filter: loadOptions.filter,
      })
      const result = await listPartesResource(resourcePathRef.current, query)
      if (result.kind === 'ok') {
        const items = result.envelope.resultado.items ?? []
        const totalCount = result.envelope.resultado.total ?? items.length
        return { data: items, totalCount }
      }
      if (result.kind === 'envelopeError') {
        setListError(resolveAuthMessage(result.envelope.respuesta))
      }
      return { data: [] as Record<string, unknown>[], totalCount: 0 }
    } catch {
      setListError(resolveAuthMessage('infra.transport'))
      return { data: [] as Record<string, unknown>[], totalCount: 0 }
    } finally {
      endLoadRef.current()
    }
  })

  const maestroDataSource = useMemo(
    () =>
      new DataSource({
        paginate: true,
        pageSize: MAESTRO_PAGE_SIZE,
        requireTotalCount: true,
        store: new CustomStore({
          key: 'id',
          load: (loadOptions) => loadMaestroStore.current(loadOptions),
        }),
      }),
    [],
  )

  const loadVinculables = useCallback((exceptoUserId?: number | null) => {
    if (!fields.some((field) => field.type === 'user')) {
      return
    }
    setUsersLoading(true)
    void listUsuariosVinculables(exceptoUserId)
      .then((result) => {
        if (result.kind === 'ok') {
          setUsers(result.envelope.resultado.items ?? [])
        }
      })
      .finally(() => setUsersLoading(false))
  }, [fields])

  useEffect(() => {
    const catalogFields = fields.filter(
      (field): field is Extract<MaestroField, { type: 'catalog' }> => field.type === 'catalog',
    )
    catalogFields.forEach((field) => {
      void listCatalogo(field.catalog).then((result) => {
        if (result.kind === 'ok') {
          setCatalogs((prev) => ({ ...prev, [field.catalog]: result.envelope.resultado.items ?? [] }))
        }
      })
    })
  }, [fields])

  function closeForm() {
    setFormOpen(false)
    setFormError(null)
    editingRowRef.current = null
  }

  function openCreate() {
    setEditingId(null)
    editingRowRef.current = null
    setForm({ ...initialForm })
    loadVinculables(null)
    setFormError(null)
    setFormOpen(true)
  }

  function openEdit(row: Record<string, unknown>) {
    editingRowRef.current = row
    setEditingId(Number(row.id))
    setForm({ ...initialForm, ...row })
    const currentUserId = Number(row.userId ?? 0)
    loadVinculables(currentUserId > 0 ? currentUserId : null)
    setFormError(null)
    setFormOpen(true)
  }

  async function handleSave() {
    setFormError(null)
    if (editingId !== null && fields.some((f) => f.type === 'user')) {
      const previous = editingRowRef.current
      if (previous && previous.userId && form.userId && previous.userId !== form.userId) {
        const ok = await confirm(
          t('partes.maestros.cambioUsuarioConfirm'),
          t('partes.maestros.cambioUsuarioTitle'),
        )
        if (!ok) {
          return
        }
      }
    }
    const result = await savePartesResource(resourcePath, form, editingId ?? undefined)
    if (result.kind === 'ok') {
      setFormOpen(false)
      refreshGrid()
      return
    }
    if (result.kind === 'envelopeError') {
      setFormError(resolveAuthMessage(result.envelope.respuesta))
    }
  }

  async function handleDelete(row: Record<string, unknown>) {
    const ok = await confirm(t('partes.maestros.eliminarRegistroConfirm'), t('admin.common.delete'))
    if (!ok) {
      return
    }
    const result = await deletePartesResource(resourcePath, Number(row.id))
    if (result.kind === 'ok') {
      refreshGrid()
    } else if (result.kind === 'envelopeError') {
      setListError(resolveAuthMessage(result.envelope.respuesta))
    }
  }

  return (
    <ProcessPageLayout title={pageTitle}>
    <div data-testid={`${testIdPrefix}Page`} style={{ padding: 16 }}>
      {shouldShowPageListError(formOpen, listError) ? (
        <FormContextErrorAlert message={listError} testId={`${testIdPrefix}ListError`} />
      ) : null}
      <div data-testid={`${testIdPrefix}Grid`}>
        <PartesProcessDataGrid
          ref={gridRef}
          dataSource={maestroDataSource}
          keyExpr="id"
          loading={loading}
          remoteOperations
          pageSizes={{
            GridPageSize1: MAESTRO_PAGE_SIZE,
            GridPageSize2: 40,
            GridPageSize3: 80,
          }}
          onRefresh={() => refreshGrid()}
          proceso={`partes.maestros.${resourcePath}`}
          gridId={testIdPrefix}
          accessToken={getAuthToken()}
          platform={buildAuthPlatformHeaders()}
          onCreate={openCreate}
          createHint={t('partes.common.agregar')}
          createTestId={`${testIdPrefix}Add`}
        >
          <RemoteOperations
            paging
            filtering
            sorting={false}
            grouping={false}
            summary={false}
          />
          <Paging defaultPageSize={MAESTRO_PAGE_SIZE} />
          <Pager visible showPageSizeSelector />
          {columns.map((column) => {
            const field = fields.find((item) => item.key === column.dataField)
            const dataType =
              column.dataType ?? (field?.type === 'check' ? 'boolean' : undefined)
            return (
              <Column
                key={column.dataField}
                dataField={column.dataField}
                caption={column.caption}
                dataType={dataType}
                allowEditing={dataType === 'boolean' ? false : undefined}
              />
            )
          })}
          <Column
            type="buttons"
            buttons={[
              {
                hint: t('admin.common.edit'),
                icon: 'edit',
                onClick: (e) => openEdit(e.row?.data as Record<string, unknown>),
              },
              {
                hint: t('admin.common.delete'),
                icon: 'trash',
                onClick: (e) => void handleDelete(e.row?.data as Record<string, unknown>),
              },
            ]}
          />
        </PartesProcessDataGrid>
      </div>

      <Popup
        visible={formOpen}
        onHiding={closeForm}
        title={
          editingId
            ? t('partes.maestros.editTitle', { title })
            : t('partes.maestros.newTitle', { title })
        }
        width={480}
        height="auto"
        showCloseButton
      >
        <div style={{ display: 'grid', gap: 12, padding: 8 }} data-testid={`${testIdPrefix}Form`}>
          <FormContextErrorAlert message={formError} testId={`${testIdPrefix}FormError`} />
          {fields.map((field) => (
            <div
              key={field.key}
              style={{ display: 'grid', gridTemplateColumns: '140px 1fr', alignItems: 'center', gap: 8 }}
            >
              <label>{field.label}</label>
              {field.type === 'text' ? (
                <TextBox
                  value={String(form[field.key] ?? '')}
                  maxLength={field.maxLength}
                  onValueChanged={(e) => setForm((prev) => ({ ...prev, [field.key]: e.value }))}
                />
              ) : null}
              {field.type === 'check' ? (
                <CheckBox
                  value={Boolean(form[field.key])}
                  onValueChanged={(e) => setForm((prev) => ({ ...prev, [field.key]: e.value }))}
                />
              ) : null}
              {field.type === 'user' ? (
                <SelectBox
                  dataSource={users}
                  value={form[field.key] ?? null}
                  valueExpr="id"
                  displayExpr={(item) =>
                    item ? `${item.codigo} — ${item.nombre}` : ''
                  }
                  searchEnabled
                  placeholder={usersLoading ? t('catalog.loading') : ''}
                  noDataText={usersLoading ? t('catalog.loading') : undefined}
                  disabled={usersLoading}
                  onValueChanged={(e) => setForm((prev) => ({ ...prev, [field.key]: e.value }))}
                  elementAttr={{ 'data-testid': `${testIdPrefix}Usuario` }}
                />
              ) : null}
              {field.type === 'catalog' ? (
                <SelectBox
                  dataSource={catalogs[field.catalog] ?? []}
                  value={form[field.key] ?? null}
                  valueExpr={field.valueExpr ?? 'id'}
                  displayExpr={field.displayExpr ?? 'code'}
                  searchEnabled
                  onValueChanged={(e) => setForm((prev) => ({ ...prev, [field.key]: e.value }))}
                />
              ) : null}
            </div>
          ))}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
            <Button text={t('parametros.modal.cancel')} onClick={closeForm} />
            <Button
              text={t('admin.common.save')}
              type="default"
              onClick={() => void handleSave()}
              elementAttr={{ 'data-testid': `${testIdPrefix}FormSave` }}
            />
          </div>
        </div>
      </Popup>
    </div>
    </ProcessPageLayout>
  )
}
