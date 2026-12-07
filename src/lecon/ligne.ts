/** Navigation dans une ligne commentée : 0 = position de départ, n = après le n-ième coup. */
export type ActionLigne = 'debut' | 'precedent' | 'suivant' | 'fin';

export function naviguer(courant: number, action: ActionLigne, total: number): number {
  switch (action) {
    case 'debut':
      return 0;
    case 'fin':
      return total;
    case 'precedent':
      return Math.max(0, courant - 1);
    case 'suivant':
      return Math.min(total, courant + 1);
  }
}
