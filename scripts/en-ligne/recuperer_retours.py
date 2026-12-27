#!/usr/bin/env python3
"""Récupère les retours des testeurs (version en ligne) dans sauvegarde/retours.md,
et en retire ceux qui ont été effacés du site.

Usage : npm run retours
Configuration : sauvegarde/en-ligne.json = {"url": "https://…", "cleAdmin": "…"}
"""
import json
import os
import sys
import urllib.request

RACINE = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
sys.path.insert(0, RACINE)

import serveur  # noqa: E402

# ACADEMIE_SAUVEGARDE : autre dossier (essais sans toucher à la vraie sauvegarde).
DOSSIER = os.environ.get("ACADEMIE_SAUVEGARDE") or os.path.join(RACINE, "sauvegarde")
CONFIGURATION = os.path.join(DOSSIER, "en-ligne.json")


def lire_configuration(chemin=CONFIGURATION):
    """(url sans / final, clé d'administration) ; quitte avec un message clair si le fichier manque."""
    try:
        with open(chemin, encoding="utf-8") as f:
            conf = json.load(f)
        return conf["url"].rstrip("/"), conf["cleAdmin"]
    except (OSError, ValueError, KeyError, AttributeError):
        sys.exit("Configuration absente ou illisible : %s (attendu : {\"url\": …, \"cleAdmin\": …})." % chemin)


def telecharger(url, cle, chemin="/api/admin/retours"):
    # Cloudflare refuse la signature par défaut de urllib (403) : on se présente sous un nom générique.
    requete = urllib.request.Request(url + chemin, headers={"Authorization": "Bearer " + cle, "User-Agent": "academie-retours/1.0"})
    with urllib.request.urlopen(requete, timeout=30) as r:
        return json.load(r)


def recuperer(retours, dossier=DOSSIER):
    """Ajoute à retours.md chaque retour valide pas encore présent ; renvoie le nombre de nouveaux."""
    compte_rendu = serveur.CompteRendu(dossier)
    return sum(1 for doc in retours if serveur.retour_valide(doc) and compte_rendu.ajouter(doc))


def retirer_effaces(retours, dossier=DOSSIER):
    """Retire de retours.md les retours de testeurs effacés du site (à leur demande ou après six mois)."""
    if not isinstance(retours, list):
        raise ValueError("Réponse inattendue du site : rien n'est retiré.")
    return serveur.CompteRendu(dossier).retirer_effaces({r["id"] for r in retours if isinstance(r, dict) and "id" in r})


def main():
    url, cle = lire_configuration()
    retours = telecharger(url, cle)
    retires = retirer_effaces(retours)
    if retires:
        print("%d retour%s effacé%s du site, retiré%s de sauvegarde/retours.md." % (retires, *["s" if retires > 1 else ""] * 3))
    n = recuperer(retours)
    if n == 0:
        print("Aucun nouveau retour.")
    else:
        print("%d nouveau%s retour%s ajouté%s à sauvegarde/retours.md." % (n, "x" if n > 1 else "", "s" if n > 1 else "", "s" if n > 1 else ""))


if __name__ == "__main__":
    main()
