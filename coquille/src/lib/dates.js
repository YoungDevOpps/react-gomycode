// "2026-12-03" -> "3 déc." (le T12:00 évite un décalage de jour)
export function formaterDate(date, langue) {
  return new Date(`${date}T12:00`).toLocaleDateString(langue, { day: 'numeric', month: 'short' })
}
