/** CSV parser that handles quoted fields, commas inside quotes and embedded newlines. */
export function parseCsv(content: string): Record<string, string>[] {
  const rows: string[][] = []
  let row: string[] = []
  let field = ''
  let inQuotes = false

  const text = content.replace(/^\uFEFF/, '')
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (inQuotes) {
      if (c === '"' && text[i + 1] === '"') {
        field += '"'
        i++
      } else if (c === '"') inQuotes = false
      else field += c
    } else if (c === '"') inQuotes = true
    else if (c === ',') {
      row.push(field.trim())
      field = ''
    } else if (c === '\n') {
      row.push(field.trim())
      rows.push(row)
      row = []
      field = ''
    } else if (c !== '\r') field += c
  }
  if (field || row.length) {
    row.push(field.trim())
    rows.push(row)
  }

  const [headers, ...body] = rows.filter((r) => r.some(Boolean))
  if (!headers) return []
  return body.map((values) => Object.fromEntries(headers.map((h, i) => [h, values[i] ?? ''])))
}
