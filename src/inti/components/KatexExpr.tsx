import { useMemo } from 'react'
import katex from 'katex'

/**
 * Wrapper tipis di atas katex.renderToString untuk rumus satu baris
 * (mis. "V' = V + P"). Rumus bertingkat tidak dibutuhkan peraga.
 */
export interface KatexExprProps {
  readonly expr: string
  readonly display?: boolean
}

export function KatexExpr({ expr, display = false }: KatexExprProps) {
  const html = useMemo(
    () => katex.renderToString(expr, { throwOnError: false, displayMode: display }),
    [expr, display],
  )
  // eslint-disable-next-line react/no-danger -- output berasal dari katex.renderToString, bukan input siswa
  return <span data-katex-expr dangerouslySetInnerHTML={{ __html: html }} />
}
