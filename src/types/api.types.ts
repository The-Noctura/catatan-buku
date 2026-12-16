import type { ImetaPagination } from './pagination.types'

export interface IResponseEntity<T> {
  code: number
  status: boolean
  message: string | string[]
  data?: T
  meta?: ImetaPagination
}
