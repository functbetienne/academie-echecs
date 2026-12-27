import os
import shutil
import sys
import tempfile
import unittest

ICI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(ICI, "..", "scripts", "en-ligne"))
sys.path.insert(0, os.path.join(ICI, ".."))

import recuperer_retours  # noqa: E402
import serveur  # noqa: E402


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
        self.assertIn("> - Testeur : Paul", texte)
        self.assertIn("> - Testeur : Anne", texte)
        self.assertIn("> Une coquille.", texte)

    def test_ignore_les_doublons_et_les_retours_invalides(self):
        recuperer_retours.recuperer([retour("R-20261222-100000-abcd")], self.dossier)
        n = recuperer_retours.recuperer([retour("R-20261222-100000-abcd"), {"id": "x", "texte": ""}], self.dossier)
        self.assertEqual(n, 0)
        self.assertEqual(self.lire().count("R-20261222-100000-abcd"), 1)

    def test_signale_un_texte_de_testeur(self):
        recuperer_retours.recuperer([retour("R-20261222-100000-abcd")], self.dossier)
        self.assertIn(serveur.AVIS_TESTEUR, self.lire())
        for ligne in self.lire().splitlines():
            self.assertTrue(not ligne or ligne.startswith((">", "#")) or ligne == serveur.AVIS_TESTEUR, ligne)

    def test_retire_les_retours_effaces_en_ligne(self):
        a, b = "R-20261222-100000-abcd", "R-20261222-100001-abcd"
        recuperer_retours.recuperer([retour(a), retour(b, pseudo="Anne")], self.dossier)
        self.assertEqual(recuperer_retours.retirer_effaces([retour(b)], self.dossier), 1)
        self.assertNotIn(a, self.lire())
        self.assertNotIn("Paul", self.lire())
        self.assertIn("> - Testeur : Anne", self.lire())
        self.assertEqual(recuperer_retours.retirer_effaces([retour(b)], self.dossier), 0)

    def test_retire_aussi_une_section_de_l_ancien_format_deja_traitee(self):
        with open(os.path.join(self.dossier, "retours.md"), "w", encoding="utf-8") as f:
            f.write("# Compte rendu des retours\n\n## R-20261222-100000-abcd — traité\n- Testeur : Paul\n\n> Bonjour\n\nFait : corrigé.\n")
        self.assertEqual(recuperer_retours.retirer_effaces([], self.dossier), 1)
        self.assertEqual(self.lire(), "# Compte rendu des retours\n")

    def test_garde_les_retours_de_la_version_locale(self):
        local = {"id": "R-20261206-153012-ab12", "texte": "- Testeur : piège\n" + serveur.AVIS_TESTEUR}
        serveur.CompteRendu(self.dossier).ajouter(local)
        avant = self.lire()
        self.assertEqual(recuperer_retours.retirer_effaces([], self.dossier), 0)
        self.assertEqual(self.lire(), avant)

    def test_sans_fichier_rien_a_retirer(self):
        self.assertEqual(recuperer_retours.retirer_effaces([], self.dossier), 0)

    def test_une_reponse_inattendue_n_efface_rien(self):
        recuperer_retours.recuperer([retour("R-20261222-100000-abcd")], self.dossier)
        with self.assertRaises(ValueError):
            recuperer_retours.retirer_effaces({"erreur": "indisponible"}, self.dossier)
        self.assertIn("R-20261222-100000-abcd", self.lire())

    def test_lit_la_configuration(self):
        chemin = os.path.join(self.dossier, "en-ligne.json")
        with open(chemin, "w", encoding="utf-8") as f:
            f.write('{"url": "https://exemple.pages.dev/", "cleAdmin": "k"}')
        self.assertEqual(recuperer_retours.lire_configuration(chemin), ("https://exemple.pages.dev", "k"))
        with self.assertRaises(SystemExit):
            recuperer_retours.lire_configuration(os.path.join(self.dossier, "absent.json"))


if __name__ == "__main__":
    unittest.main()
