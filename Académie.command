#!/bin/bash
# Double-cliquez pour lancer l'Académie d'échecs (hors ligne).
cd "$(dirname "$0")" || exit 1
if [ ! -f dist/index.html ]; then
  echo "L'app n'est pas encore construite."
  echo "Construisez-la d'abord dans ce dossier avec : npm run build"
  read -r -p "Appuyez sur Entrée pour fermer…"
  exit 1
fi
exec python3 serveur.py --ouvrir
