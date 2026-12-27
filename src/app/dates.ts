/** Date en français : « 27 décembre », et « 1er janvier », que le navigateur écrit « 1 janvier ». */
export const dateFr = (d: Date, options: Intl.DateTimeFormatOptions): string =>
  d.toLocaleDateString('fr-FR', options).replace(/(^|\s)1(?=\s)/, '$11er');
