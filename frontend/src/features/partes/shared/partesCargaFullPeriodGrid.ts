import { minutosToHorasDecimal } from '../carga/partesTareaDuration'
import {
  listTareas,
  PARTES_TAREA_LIST_FETCH_ALL,
  type PartesTareaItem,
  type TareaListQuery,
} from '../carga/partesTareaApi'

export const PARTES_CARGA_FULL_PERIOD_COLUMNS = [
  { column: 'duracionHoras', valueSuffix: ' h' },
] as const

export function sumPartesTareasDuracionHoras(items: PartesTareaItem[]): number {
  return items.reduce(
    (acc, row) => acc + minutosToHorasDecimal(row.duracionMinutos),
    0,
  )
}

export async function fetchPartesTareasFullPeriodo(
  query: TareaListQuery,
): Promise<{ items: PartesTareaItem[]; total: number; duracionHoras: number }> {
  const result = await listTareas({
    ...query,
    page: 1,
    pageSize: PARTES_TAREA_LIST_FETCH_ALL,
  })
  if (result.kind !== 'ok') {
    return { items: [], total: 0, duracionHoras: 0 }
  }
  const items = result.envelope.resultado.items ?? []
  const total = result.envelope.resultado.total ?? items.length
  return {
    items,
    total,
    duracionHoras: sumPartesTareasDuracionHoras(items),
  }
}