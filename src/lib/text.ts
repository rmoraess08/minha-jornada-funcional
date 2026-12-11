import type { EditableText } from '../types/content'

/** Indica se um texto editável já foi preenchido. */
export function isFilled(value: EditableText | undefined): value is string {
  return typeof value === 'string' && value.trim().length > 0
}
