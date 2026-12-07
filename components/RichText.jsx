// Mostra o texto cadastrado no /admin: parágrafos separados por linha em
// branco e **negrito**. Sem HTML livre, então não há risco de XSS.
function renderInline(text) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') && part.length > 4 ? (
      <strong key={i}>{part.slice(2, -2)}</strong>
    ) : (
      part
    ),
  )
}

export default function RichText({ text, className = '' }) {
  if (!text?.trim()) return null
  return text
    .trim()
    .split(/\n\s*\n/)
    .map((paragraph, i) => (
      <p key={i} className={className}>
        {renderInline(paragraph.trim())}
      </p>
    ))
}

// Versão sem formatação, para meta description.
export function plainText(text = '') {
  return text.replace(/\*\*/g, '').replace(/\s+/g, ' ').trim()
}
