import type { ColumnDataType } from 'devextreme/ui/data_grid'

export type MaestroGridColumnDef = {
  dataField: string
  caption: string
  dataType?: ColumnDataType
}

export type MaestroGridFieldLike = {
  key: string
  type: string
}

/** TR-D-02 — prioridad `column.dataType`; si no, inferir desde `fields` type `check`. */
export function resolveMaestroGridColumnProps(
  column: MaestroGridColumnDef,
  fields: MaestroGridFieldLike[],
): MaestroGridColumnDef {
  if (column.dataType !== undefined) {
    return column
  }
  const isCheck = fields.some((f) => f.key === column.dataField && f.type === 'check')
  if (isCheck) {
    return { ...column, dataType: 'boolean' }
  }
  return column
}