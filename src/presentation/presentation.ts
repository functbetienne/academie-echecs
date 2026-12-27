/** Une touche que la présentation doit laisser passer : déjà utilisée ailleurs, tapée dans un champ, ou bibliothèque ouverte. */
export function toucheIgnoree(t: { defaultPrevented: boolean; dansSaisie: boolean; bibliothequeOuverte: boolean }): boolean {
  return t.defaultPrevented || t.dansSaisie || t.bibliothequeOuverte;
}
