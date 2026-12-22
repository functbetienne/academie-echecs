import os
import shutil
import sys
import tempfile
import unittest

ICI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(ICI, "..", "scripts", "en-ligne"))
sys.path.insert(0, os.path.join(ICI, ".."))

import recuperer_retours  # noqa: E402


def retour(id_, texte="Une coquille.", pseudo="Paul"):
    return {"id": id_, "texte": texte, "date": "22/12/2026", "ou": "Parcours", "route": "#/",
            "pseudo": pseudo, "recuLe": "2026-12-22T10:00:00.000Z"}


class TestRecuperer(unittest.TestCase):
    def setUp(self):
        self.dossier = tempfile.mkdtemp()

    def tearDown(self):
        shutil.rmtree(self.dossier)

    def lire(self):
        with open(os.path.join(self.dossier, "retours.md"), encoding="utf-8") as f:
            return f.read()

    def test_ajoute_les_retours_avec_le_testeur(self):
        n = recuperer_retours.recuperer([retour("R-20261222-100000-abcd"), retour("R-20261222-100001-abcd", pseudo="Anne")], self.dossier)
        self.assertEqual(n, 2)
        texte = self.lire()
        self.assertIn("## R-20261222-100000-abcd — à traiter", texte)
        self.assertIn("- Testeur : Paul", texte)
        self.assertIn("- Testeur : Anne", texte)
        self.assertIn("> Une coquille.", texte)

    def test_ignore_les_doublons_et_les_retours_invalides(self):
        recuperer_retours.recuperer([retour("R-20261222-100000-abcd")], self.dossier)
        n = recuperer_retours.recuperer([retour("R-20261222-100000-abcd"), {"id": "x", "texte": ""}], self.dossier)
        self.assertEqual(n, 0)
        self.assertEqual(self.lire().count("R-20261222-100000-abcd"), 1)

    def test_lit_la_configuration(self):
        chemin = os.path.join(self.dossier, "en-ligne.json")
        with open(chemin, "w", encoding="utf-8") as f:
            f.write('{"url": "https://exemple.pages.dev/", "cleAdmin": "k"}')
        self.assertEqual(recuperer_retours.lire_configuration(chemin), ("https://exemple.pages.dev", "k"))
        with self.assertRaises(SystemExit):
            recuperer_retours.lire_configuration(os.path.join(self.dossier, "absent.json"))


if __name__ == "__main__":
    unittest.main()
