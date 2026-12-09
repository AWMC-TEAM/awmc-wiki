// AI 回答用的极简 Markdown 渲染：先整体转义 HTML，再处理代码块、表格、引用、行内代码、粗体、链接和列表。
// 只认 http(s) 与站内相对链接，回答内容里的任何 HTML 都不会被执行。

function escapeHtml(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

function renderInline(text: string) {
  const codes: string[] = []
  let out = text.replace(/`([^`\n]+)`/g, (_, code) => {
    codes.push(`<code>${code}</code>`)
    return `\u0000${codes.length - 1}\u0000`
  })
  const currentOrigin = typeof location !== 'undefined' ? location.origin : ''
  out = out
    .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]\n]+)\]\(((?:https?:\/\/|\/)[^\s)]+)\)/g, (_, label, href) => {
      const external = /^https?:/.test(href) && (!currentOrigin || !href.startsWith(currentOrigin))
      return `<a href="${href}"${external ? ' target="_blank" rel="noopener"' : ''}>${label}</a>`
    })
    .replace(/(^|[\s(（])(https?:\/\/[^\s<)）]+)/g, '$1<a href="$2" target="_blank" rel="noopener">$2</a>')
  return out.replace(/\u0000(\d+)\u0000/g, (_, i) => codes[Number(i)])
}

function parseTableCells(line: string) {
  const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '')
  return trimmed.split('|').map((cell) => cell.trim())
}

function isTableSeparator(line: string) {
  const trimmed = line.trim()
  if (!trimmed.includes('-')) return false
  return /^\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?$/.test(trimmed)
}

function looksLikeTableRow(line: string) {
  const trimmed = line.trim()
  return trimmed.includes('|') && parseTableCells(trimmed).length >= 2
}

export function renderMarkdown(source: string) {
  const escaped = escapeHtml(source.replace(/\r\n/g, '\n'))
  const blocks = escaped.split(/```[^\n]*\n?([\s\S]*?)(?:```|$)/)
  let html = ''
  blocks.forEach((block, i) => {
    if (i % 2 === 1) {
      html += `<pre><code>${block.replace(/\n$/, '')}</code></pre>`
      return
    }
    let list: 'ul' | 'ol' | null = null
    let inQuote = false
    const closeList = () => {
      if (list) html += `</${list}>`
      list = null
    }
    const closeQuote = () => {
      if (inQuote) html += '</blockquote>'
      inQuote = false
    }

    const lines = block.split('\n')
    for (let idx = 0; idx < lines.length; idx++) {
      const line = lines[idx].trimEnd()

      // 识别 Markdown 表格：表头行 + 分隔行
      if (idx + 1 < lines.length && looksLikeTableRow(line) && isTableSeparator(lines[idx + 1])) {
        closeList()
        closeQuote()
        const headers = parseTableCells(line)
        html += '<div class="ask-table-wrap"><table><thead><tr>'
        for (const h of headers) html += `<th>${renderInline(h)}</th>`
        html += '</tr></thead><tbody>'
        idx += 2
        while (idx < lines.length && looksLikeTableRow(lines[idx]) && !isTableSeparator(lines[idx])) {
          const cells = parseTableCells(lines[idx])
          html += '<tr>'
          for (let c = 0; c < headers.length; c++) {
            html += `<td>${renderInline(cells[c] ?? '')}</td>`
          }
          html += '</tr>'
          idx++
        }
        html += '</tbody></table></div>'
        idx--
        continue
      }

      const quote = line.match(/^\s*&gt;\s?(.*)$/)
      if (quote) {
        closeList()
        if (!inQuote) {
          html += '<blockquote>'
          inQuote = true
        }
        if (quote[1].trim()) html += `<p>${renderInline(quote[1])}</p>`
        continue
      }
      closeQuote()

      const ul = line.match(/^\s*[-*]\s+(.*)$/)
      const ol = line.match(/^\s*\d+[.)]\s+(.*)$/)
      const heading = line.match(/^#{1,6}\s+(.*)$/)
      if (ul || ol) {
        const kind = ul ? 'ul' : 'ol'
        if (list !== kind) {
          closeList()
          html += `<${kind}>`
          list = kind
        }
        html += `<li>${renderInline((ul || ol)![1])}</li>`
      } else if (heading) {
        closeList()
        html += `<p><strong>${renderInline(heading[1])}</strong></p>`
      } else if (line.trim()) {
        closeList()
        html += `<p>${renderInline(line)}</p>`
      } else {
        closeList()
      }
    }
    closeList()
    closeQuote()
  })
  return html
}
