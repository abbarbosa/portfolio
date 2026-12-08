// Junta classes do Tailwind ignorando valores vazios.
export function cn(...classes) {
  return classes.flat().filter(Boolean).join(' ')
}
