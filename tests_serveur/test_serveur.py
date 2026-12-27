import datetime
import json
import os
import shutil
import sys
import tempfile
import threading
import unittest
import urllib.error
import urllib.request

sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
import serveur  # noqa: E402


class TestServeur(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.mkdtemp()
        self.app = os.path.join(self.tmp, "dist")
        self.sauvegarde = os.path.join(self.tmp, "sauvegarde")
        os.makedirs(self.app)
        with open(os.path.join(self.app, "index.html"), "w") as f:
            f.write("<html>academie</html>")
        self.srv = serveur.creer_serveur(self.app, self.sauvegarde, 0)
        self.port = self.srv.server_address[1]
        threading.Thread(target=self.srv.serve_forever, daemon=True).start()

    def tearDown(self):
        self.srv.shutdown()
        self.srv.server_close()
        shutil.rmtree(self.tmp)

    def url(self, chemin):
        return "http://127.0.0.1:%d%s" % (self.port, chemin)

    def requete(self, methode, chemin, corps=None, entetes=None):
        donnees = corps.encode() if isinstance(corps, str) else corps
        req = urllib.request.Request(self.url(chemin), data=donnees, method=methode, headers=entetes or {})
        try:
            with urllib.request.urlopen(req) as r:
                return r.status, r.read()
        except urllib.error.HTTPError as e:
            return e.code, e.read()

    def fichier(self):
        return os.path.join(self.sauvegarde, "progression.json")

    def retours(self):
        chemin = os.path.join(self.sauvegarde, "retours.md")
        if not os.path.exists(chemin):
            return None
        with open(chemin, encoding="utf-8") as f:
            return f.read()

    def poster(self, doc, entetes=None):
        corps = doc if isinstance(doc, (str, bytes)) else json.dumps(doc)
        entetes = {"Content-Type": "application/json", **(entetes or {})}
        return self.requete("POST", "/api/retours", corps, entetes)[0]

    def test_sert_le_moteur_wasm_avec_le_bon_type(self):
        os.makedirs(os.path.join(self.app, "moteur"))
        with open(os.path.join(self.app, "moteur", "stockfish.wasm"), "wb") as f:
            f.write(b"\0asm")
        with urllib.request.urlopen(self.url("/moteur/stockfish.wasm")) as r:
            self.assertEqual(r.headers.get("Content-Type"), "application/wasm")

    def test_post_retour_refuse_un_type_non_json(self):
        doc = json.dumps({"id": "R-20261206-153012-ab12", "texte": "x"})
        self.assertEqual(self.requete("POST", "/api/retours", doc, {"Content-Type": "text/plain"})[0], 415)
        self.assertIsNone(self.retours())

    def test_post_retour_refuse_une_autre_origine(self):
        doc = {"id": "R-20261206-153012-ab12", "texte": "x"}
        self.assertEqual(self.poster(doc, {"Origin": "https://evil.example"}), 403)
        self.assertIsNone(self.retours())

    def test_post_retour_accepte_sa_propre_origine(self):
        doc = {"id": "R-20261206-153012-ab12", "texte": "x"}
        self.assertEqual(self.poster(doc, {"Origin": "http://127.0.0.1:%d" % self.port}), 204)
        self.assertEqual(self.poster(dict(doc, id="R-20261206-153012-ab13"), {"Origin": "http://localhost:%d" % self.port}), 204)

    def test_refuse_un_autre_nom_ou_une_autre_origine(self):
        # Un site visité peut faire pointer son propre nom vers 127.0.0.1 : le nom demandé le trahit.
        doc = json.dumps({"version": 1, "majLe": "2026-12-27"})
        ici = "127.0.0.1:%d" % self.port
        self.assertEqual(self.requete("PUT", "/api/progression", doc)[0], 204)
        for entetes in ({"Host": "evil.example:%d" % self.port}, {"Host": "evil.example"}, {"Host": "127.0.0.1:1"},
                        {"Host": ici + ".evil.example"}, {"Origin": "https://evil.example"}, {"Origin": "null"}):
            self.assertEqual(self.requete("GET", "/api/progression", None, entetes)[0], 403, entetes)
            self.assertEqual(self.requete("PUT", "/api/progression", json.dumps({"version": 1, "majLe": "2099"}), entetes)[0], 403, entetes)
            self.assertEqual(self.poster({"id": "R-20261206-153012-ab12", "texte": "x"}, entetes), 403, entetes)
        self.assertEqual(self.requete("GET", "/", None, {"Host": "evil.example"})[0], 403)
        self.assertEqual(self.requete("HEAD", "/", None, {"Host": "evil.example"})[0], 403)
        self.assertIsNone(self.retours())
        with open(self.fichier(), encoding="utf-8") as f:
            self.assertEqual(json.load(f)["majLe"], "2026-12-27")

    def test_accepte_l_app_sous_ses_deux_noms(self):
        for nom in ("127.0.0.1", "localhost", "LocalHost"):
            hote = "%s:%d" % (nom, self.port)
            entetes = {"Host": hote, "Origin": "http://" + hote.lower()}
            self.assertEqual(self.requete("GET", "/", None, {"Host": hote})[0], 200)
            self.assertEqual(self.requete("PUT", "/api/progression", json.dumps({"version": 1}), entetes)[0], 204)
            self.assertEqual(self.requete("GET", "/api/progression", None, entetes)[0], 200)

    def test_post_retour_ecrit_une_section(self):
        doc = {"id": "R-20261206-153012-ab12", "texte": "Trop rapide",
               "ou": "Niveau 1 › Le cavalier › Théorie", "route": "#/module/n1-cavalier/theorie",
               "fenetre": "1280×800", "fenBloc": "8/8/8/8/8/8/8/K6k w - - 0 1"}
        self.assertEqual(self.poster(doc), 204)
        texte = self.retours()
        self.assertTrue(texte.startswith("# Compte rendu des retours\n"))
        self.assertIn("## R-20261206-153012-ab12 — à traiter", texte)
        self.assertIn("> - Où : Niveau 1 › Le cavalier › Théorie", texte)
        self.assertIn("> - Page : #/module/n1-cavalier/theorie", texte)
        self.assertIn("> - Position du bloc : `8/8/8/8/8/8/8/K6k w - - 0 1`", texte)
        self.assertIn("> Trop rapide", texte)

    def test_post_retour_texte_piege_reste_cite(self):
        doc = {"id": "R-20261206-153012-ab12", "texte": "## Faux titre\n- faux\n\nfin", "ou": "a\nb"}
        self.assertEqual(self.poster(doc), 204)
        texte = self.retours()
        self.assertIn("> ## Faux titre\n> - faux\n>\n> fin", texte)
        self.assertIn("> - Où : a b", texte)
        self.assertEqual(len([l for l in texte.splitlines() if l.startswith("## ")]), 1)

    def test_post_retour_sans_caracteres_de_commande(self):
        doc = {"id": "R-20261206-153012-ab12", "texte": "a\x1b[2Jb\x07\u202ec\nfin", "ou": "d\x1b[1Ae\x9b"}
        self.assertEqual(self.poster(doc), 204)
        texte = self.retours()
        self.assertIn("> a[2Jbc\n> fin", texte)
        self.assertIn("> - Où : d[1Ae\n", texte)

    def test_post_retour_doublon_ignore(self):
        doc = {"id": "R-20261206-153012-ab12", "texte": "x"}
        self.assertEqual(self.poster(doc), 204)
        self.assertEqual(self.poster(doc), 204)
        self.assertEqual(self.retours().count("## R-20261206-153012-ab12"), 1)

    def test_post_retour_invalide(self):
        bon = {"id": "R-20261206-153012-ab12", "texte": "x"}
        for corps in ["{pas du json", json.dumps([1]), json.dumps(dict(bon, texte="   ")),
                      json.dumps(dict(bon, texte="a" * 5001)), json.dumps(dict(bon, id="R-1")),
                      json.dumps(dict(bon, ou=3)), json.dumps({"texte": "x"})]:
            self.assertEqual(self.poster(corps), 400, corps[:40])
        self.assertIsNone(self.retours())

    def test_post_retours_paralleles(self):
        fils = [threading.Thread(target=self.poster, args=({"id": "R-20261206-153012-a%03d" % i, "texte": str(i)},))
                for i in range(10)]
        for f in fils:
            f.start()
        for f in fils:
            f.join()
        self.assertEqual(len([l for l in self.retours().splitlines() if l.startswith("## ")]), 10)

    def test_post_autre_chemin_404(self):
        self.assertEqual(self.requete("POST", "/api/autre", "{}")[0], 404)

    def test_get_sans_sauvegarde_renvoie_404(self):
        self.assertEqual(self.requete("GET", "/api/progression")[0], 404)

    def test_put_puis_get_renvoie_le_meme_json(self):
        doc = {"version": 1, "etapes": {"a/theorie": {"validee": True}}}
        self.assertEqual(self.requete("PUT", "/api/progression", json.dumps(doc))[0], 204)
        statut, corps = self.requete("GET", "/api/progression")
        self.assertEqual(statut, 200)
        self.assertEqual(json.loads(corps), doc)

    def test_put_json_invalide_renvoie_400_et_ne_touche_pas_au_fichier(self):
        self.requete("PUT", "/api/progression", json.dumps({"version": 1, "x": 1}))
        self.assertEqual(self.requete("PUT", "/api/progression", "{pas du json")[0], 400)
        with open(self.fichier()) as f:
            self.assertEqual(json.load(f), {"version": 1, "x": 1})

    def test_put_sans_version_renvoie_400(self):
        self.assertEqual(self.requete("PUT", "/api/progression", json.dumps({"x": 1}))[0], 400)
        self.assertFalse(os.path.exists(self.fichier()))

    def test_put_trop_gros_renvoie_413(self):
        gros = json.dumps({"version": 1, "x": "a" * (5 * 1024 * 1024 + 10)})
        self.assertEqual(self.requete("PUT", "/api/progression", gros)[0], 413)

    def test_put_cree_une_copie_du_jour(self):
        self.requete("PUT", "/api/progression", json.dumps({"version": 1, "n": 1}))
        self.requete("PUT", "/api/progression", json.dumps({"version": 1, "n": 2}))
        jour = datetime.date.today().isoformat()
        copie = os.path.join(self.sauvegarde, "copies", "progression-%s.json" % jour)
        with open(copie) as f:
            self.assertEqual(json.load(f), {"version": 1, "n": 1})

    def test_rotation_garde_30_copies(self):
        copies = os.path.join(self.sauvegarde, "copies")
        os.makedirs(copies)
        debut = datetime.date(2020, 1, 1)
        for i in range(35):
            jour = (debut + datetime.timedelta(days=i)).isoformat()
            with open(os.path.join(copies, "progression-%s.json" % jour), "w") as f:
                f.write('{"version": 1}')
        self.requete("PUT", "/api/progression", json.dumps({"version": 1, "n": 1}))
        self.requete("PUT", "/api/progression", json.dumps({"version": 1, "n": 2}))
        restantes = sorted(os.listdir(copies))
        self.assertEqual(len(restantes), 30)
        self.assertNotIn("progression-2020-01-01.json", restantes)
        self.assertIn("progression-%s.json" % datetime.date.today().isoformat(), restantes)

    def test_fichier_corrompu_renomme_et_copie_renvoyee(self):
        os.makedirs(os.path.join(self.sauvegarde, "copies"))
        with open(self.fichier(), "w") as f:
            f.write('{"vers')
        with open(os.path.join(self.sauvegarde, "copies", "progression-2026-01-01.json"), "w") as f:
            f.write('{"version": 1, "ancienne": true}')
        statut, corps = self.requete("GET", "/api/progression")
        self.assertEqual(statut, 200)
        self.assertEqual(json.loads(corps), {"version": 1, "ancienne": True})
        corrompus = [n for n in os.listdir(self.sauvegarde) if n.startswith("progression.corrompu-")]
        self.assertEqual(len(corrompus), 1)

    def test_sert_index_html_de_dist(self):
        statut, corps = self.requete("GET", "/")
        self.assertEqual(statut, 200)
        self.assertIn(b"academie", corps)

    def test_put_ancien_ne_perd_pas_une_etape_validee(self):
        recent = {"version": 1, "majLe": "2026-12-06T10:00:00Z",
                  "etapes": {"a/evaluation": {"validee": True, "meilleurScore": 1, "tentatives": 2, "derniere": "2026-12-06T10:00:00Z"}},
                  "examens": {}, "tempsParJour": {"2026-12-06": 600}}
        ancien = {"version": 1, "majLe": "2026-12-05T10:00:00Z",
                  "etapes": {"a/evaluation": {"validee": False, "meilleurScore": 0.4, "tentatives": 1, "derniere": "2026-12-05T10:00:00Z"}},
                  "examens": {}, "tempsParJour": {"2026-12-05": 300, "2026-12-06": 30}}
        self.requete("PUT", "/api/progression", json.dumps(recent))
        self.requete("PUT", "/api/progression", json.dumps(ancien))
        doc = json.loads(self.requete("GET", "/api/progression")[1])
        self.assertEqual(doc["etapes"]["a/evaluation"],
                         {"validee": True, "meilleurScore": 1, "tentatives": 2, "derniere": "2026-12-06T10:00:00Z"})
        self.assertEqual(doc["tempsParJour"], {"2026-12-05": 300, "2026-12-06": 600})
        self.assertEqual(doc["majLe"], "2026-12-06T10:00:00Z")

    def test_fusion_des_parties_et_des_erreurs(self):
        base = {"version": 1, "majLe": "2026-12-06T10:00:00Z", "etapes": {}, "examens": {}, "tempsParJour": {}}
        jouee = lambda i, maj, **o: dict({"id": i, "debut": "2026-12-01", "maj": maj, "camp": "w", "niveau": 1, "coups": "e2e4"}, **o)
        erreur = lambda n: {"id": "partie/a/%d" % n, "fen": "x", "joue": "e2e4", "acceptes": ["d2d4"], "cree": "2026-12-01T00:%02d" % n}

        def deux_sens(a, b, verifier):
            verifier(serveur.fusionner(dict(base, **a), dict(base, **b)))
            verifier(serveur.fusionner(dict(base, **b), dict(base, **a)))

        finie = jouee("a", "2026-12-03", issue="abandon")
        deux_sens({"parties": [jouee("a", "2026-12-02")]}, {"parties": [finie]},
                  lambda f: self.assertEqual(f["parties"], [finie]))
        deux_sens({"parties": [jouee("a", "2026-12-02")]}, {"parties": [jouee("b", "2026-12-04")]},
                  lambda f: self.assertEqual([p["id"] for p in f["parties"]], ["b"]))
        finies = [jouee("p%d" % n, "2026-12-02", debut="2026-12-01T00:%02d" % n, issue="nulle") for n in range(25)]
        deux_sens({"parties": finies[:15]}, {"parties": finies[10:]},
                  lambda f: self.assertEqual([p["id"] for p in f["parties"]], ["p%d" % n for n in range(24, 4, -1)]))
        e = [erreur(n) for n in range(61)]
        acquis = {e[5]["id"]: {"reussi": True, "derniere": "2026-12-20", "palier": 3}}
        deux_sens({"erreurs": e[:20]}, {"erreurs": e[10:], "exercices": acquis},
                  lambda f: self.assertEqual(f["erreurs"], e[:5] + e[6:]))
        deux_sens({"erreurs": e[:20]}, {"erreurs": e[10:]}, lambda f: self.assertEqual(f["erreurs"], e[:60]))
        un = {"parties": [finie], "erreurs": [e[1]]}
        deux_sens(un, {}, lambda f: self.assertEqual((f["parties"], f["erreurs"]), ([finie], [e[1]])))
        vide = serveur.fusionner(dict(base), dict(base))
        self.assertNotIn("parties", vide)
        self.assertNotIn("erreurs", vide)
        abimee = serveur.fusionner(dict(base, parties="x", erreurs=[3, {}]), dict(base, **un))
        self.assertEqual((abimee["parties"], abimee["erreurs"]), ([finie], [e[1]]))

        # Éléments mal formés : écartés, dans les deux sens. Mêmes cas que tests/progression/assainir.test.ts.
        sans = lambda d, cle: {k: v for k, v in d.items() if k != cle}
        moment = {"fen": "x", "demiCoup": 0, "joue": "f2f3", "acceptes": ["e2e4"], "sorte": "perte", "valeur": 200}
        for x in (None, sans(finie, "debut"), sans(finie, "maj"), sans(finie, "coups"),
                  dict(finie, camp="x"), dict(finie, niveau="1"), dict(finie, issue="autre")):
            deux_sens({"parties": [x]}, {"parties": [finie]}, lambda f: self.assertEqual(f["parties"], [finie]))
        for x in (None, sans(e[1], "cree"), sans(e[1], "fen"), dict(e[1], acceptes=[])):
            deux_sens({"erreurs": [x]}, {"erreurs": [e[1]]}, lambda f: self.assertEqual(f["erreurs"], [e[1]]))
        for m in ("x", [None], [sans(moment, "acceptes")]):
            deux_sens({"parties": [dict(finie, moments=m)]}, {}, lambda f: self.assertEqual(f["parties"], [finie]))
        analysee = dict(finie, moments=[moment], repris=[{"fen": "x", "coup": "e2e4"}])
        deux_sens({"parties": [analysee]}, {}, lambda f: self.assertEqual(f["parties"], [analysee]))
        nul = {e[5]["id"]: {"reussi": True, "derniere": "2026-12-20", "palier": None}}
        deux_sens({"erreurs": e}, {"exercices": nul}, lambda f: self.assertEqual(f["erreurs"], e[:60]))

    def test_fusion_des_vraies_parties(self):
        """Mêmes cas que tests/progression/vraies-parties.test.ts."""
        base = {"version": 1, "majLe": "2026-12-26", "etapes": {}, "examens": {}, "tempsParJour": {}}
        moment = {"fen": "x w - - 0 1", "demiCoup": 0, "joue": "f2f3", "acceptes": ["e2e4"], "sorte": "perte", "valeur": 200}
        p = lambda i, maj="1", **o: dict({"id": i, "date": "2026-12-20", "cree": "1", "maj": maj, "camp": "w", "coups": "f2f3", "issue": "defaite"}, **o)
        e = {"id": "vraie/a/0", "fen": moment["fen"], "joue": "f2f3", "acceptes": ["e2e4"], "cree": "1"}

        def deux_sens(a, b, verifier):
            verifier(serveur.fusionner(dict(base, **a), dict(base, **b)))
            verifier(serveur.fusionner(dict(base, **b), dict(base, **a)))

        self.assertNotIn("vraiesParties", serveur.fusionner(dict(base), dict(base)))
        # Une copie d'une ancienne version, sans ce champ, n'efface rien.
        deux_sens({"vraiesParties": [p("a")]}, {}, lambda f: self.assertEqual(f["vraiesParties"], [p("a")]))
        deux_sens({"vraiesParties": [p("a")]}, {"vraiesParties": [p("a", "2", moments=[moment])]},
                  lambda f: self.assertEqual(f["vraiesParties"], [p("a", "2", moments=[moment])]))
        marque = p("a", "3", coups="", retiree=True)
        avant = {"vraiesParties": [p("a", moments=[moment])], "erreurs": [e]}
        deux_sens(avant, {"vraiesParties": [marque]},
                  lambda f: self.assertEqual((f["vraiesParties"], f["erreurs"]), ([marque], [])))
        deux_sens(avant, {"vraiesParties": [marque, p("c", moments=[moment])]}, lambda f: self.assertEqual(f["erreurs"], [e]))
        beaucoup = [p("p%02d" % n, cree="%02d" % n) for n in range(55)]
        deux_sens({"vraiesParties": beaucoup[:30]}, {"vraiesParties": beaucoup[20:]},
                  lambda f: self.assertEqual([x["id"] for x in f["vraiesParties"]], ["p%02d" % n for n in range(54, 4, -1)]))
        for x in (None, p("x", camp="z"), p("x", issue="abandon"), p("x", date=None)):
            deux_sens({"vraiesParties": [x]}, {"vraiesParties": [p("b")]}, lambda f: self.assertEqual(f["vraiesParties"], [p("b")]))
        g = {"de": 0, "a": 4, "avant": 90, "apres": -300, "pire": moment}
        deux_sens({"vraiesParties": [p("a", moments=[], glissade=g)]}, {},
                  lambda f: self.assertEqual(f["vraiesParties"], [p("a", moments=[], glissade=g)]))
        for x in (None, "x", dict(g, avant="90"), dict(g, pire="x")):
            deux_sens({"vraiesParties": [p("a", moments=[], glissade=x)]}, {},
                      lambda f: self.assertEqual(f["vraiesParties"], [p("a", moments=[])]))
        mesures = {"evaluations": [20, -35, 9999], "controle": "600+5", "pendules": [600, 580]}
        deux_sens({"vraiesParties": [p("a", **mesures)]}, {}, lambda f: self.assertEqual(f["vraiesParties"], [p("a", **mesures)]))
        for x in (None, "x", [1, "2"], [None], {}, [0] * 1201):
            deux_sens({"vraiesParties": [p("a", evaluations=x, pendules=x, controle="x" * 40)]}, {},
                      lambda f: self.assertEqual(f["vraiesParties"], [p("a")]))
        deux_sens({"vraiesParties": [p("a", moments=["x"])]}, {}, lambda f: self.assertEqual(f["vraiesParties"], [p("a")]))

    def test_fusion_d_une_sauvegarde_abimee(self):
        """Mêmes défauts que tests/progression/normaliser.test.ts : rien ne se perd, dans les deux sens."""
        t = "2026-12-01T10:00:00.000Z"
        etape = {"validee": True, "meilleurScore": 1, "tentatives": 2, "derniere": t}
        pleine = {"version": 1, "majLe": t, "etapes": {"a/theorie": etape}, "examens": {"0": etape}, "tempsParJour": {"2026-12-01": 60},
                  "exercices": {"e": {"reussi": True, "derniere": t, "palier": 1}}, "rappelsVus": ["a"], "repertoire": ["b"], "repertoireMajLe": t}
        for defaut in ({"etapes": None}, {"etapes": {"x": None}}, {"etapes": {"a/theorie": {"validee": False, "meilleurScore": "a", "tentatives": None}}},
                       {"examens": []}, {"tempsParJour": None}, {"tempsParJour": {"2026-12-01": "x"}}, {"tempsParJour": {"2026-12-01": None}},
                       {"exercices": {"e": None}}, {"rappelsVus": {}}, {"rappelsVus": [{}, "a"]}, {"repertoire": [{}, "b"]}, {"positionnement": "x"}):
            abimee = dict(pleine, **defaut)
            for f in (serveur.fusionner(dict(pleine), dict(abimee)), serveur.fusionner(dict(abimee), dict(pleine))):
                self.assertEqual(f["etapes"]["a/theorie"], etape, defaut)
                self.assertEqual(f["tempsParJour"]["2026-12-01"], 60, defaut)
                self.assertTrue(f["exercices"]["e"]["reussi"], defaut)
                self.assertEqual((f["rappelsVus"], f["repertoire"]), (["a"], ["b"]), defaut)

    def test_le_positionnement_le_plus_recent_l_emporte(self):
        neuf = {"date": "2026-12-20T00:00:00.000Z", "niveauxValides": [0, 1], "niveauStockfish": 2}
        vieux = {"date": "2026-12-01T00:00:00.000Z", "niveauxValides": [0], "niveauStockfish": 1}
        base = {"version": 1, "majLe": "2026-12-06T10:00:00Z", "etapes": {}, "examens": {}, "tempsParJour": {}}
        self.assertEqual(serveur.fusionner(dict(base, positionnement=neuf), dict(base, positionnement=vieux))["positionnement"], neuf)
        self.assertEqual(serveur.fusionner(dict(base, positionnement=vieux), dict(base, positionnement=neuf))["positionnement"], neuf)
        self.assertEqual(serveur.fusionner(dict(base, positionnement=neuf), dict(base))["positionnement"], neuf)
        self.assertNotIn("positionnement", serveur.fusionner(dict(base), dict(base)))

    def test_le_depart_le_plus_recent_l_emporte(self):
        vieux = {"date": "2026-12-27T10:00:00.000Z", "porte": "joue", "test": {"niveau": 1, "questions": ["a"], "reponses": []}}
        neuf = {"date": "2026-12-27T10:05:00.000Z", "porte": "joue"}
        base = {"version": 1, "majLe": "2026-12-27T10:00:00Z", "etapes": {}, "examens": {}, "tempsParJour": {}}
        self.assertEqual(serveur.fusionner(dict(base, depart=neuf), dict(base, depart=vieux))["depart"], neuf)
        self.assertEqual(serveur.fusionner(dict(base, depart=vieux), dict(base, depart=neuf))["depart"], neuf)
        self.assertEqual(serveur.fusionner(dict(base, depart=vieux), dict(base))["depart"], vieux)
        self.assertNotIn("depart", serveur.fusionner(dict(base), dict(base, depart="x")))

    def test_la_presentation_vue_n_est_jamais_perdue(self):
        base = {"version": 1, "majLe": "2026-12-06T10:00:00Z", "etapes": {}, "examens": {}, "tempsParJour": {}}
        tot, tard = "2026-12-20T10:00:00.000Z", "2026-12-21T10:00:00.000Z"
        self.assertEqual(serveur.fusionner(dict(base, presentationVue=tot), dict(base))["presentationVue"], tot)
        self.assertEqual(serveur.fusionner(dict(base), dict(base, presentationVue=tot))["presentationVue"], tot)
        self.assertEqual(serveur.fusionner(dict(base, presentationVue=tard), dict(base, presentationVue=tot))["presentationVue"], tot)
        self.assertNotIn("presentationVue", serveur.fusionner(dict(base), dict(base)))

    def test_put_sans_rappels_vus_ne_les_efface_pas(self):
        avec = {"version": 1, "majLe": "2026-12-06T10:00:00Z", "etapes": {}, "examens": {}, "tempsParJour": {},
                "rappelsVus": ["n0-deplacements"]}
        sans = {"version": 1, "majLe": "2026-12-05T10:00:00Z", "etapes": {}, "examens": {}, "tempsParJour": {}}
        self.requete("PUT", "/api/progression", json.dumps(avec))
        self.requete("PUT", "/api/progression", json.dumps(sans))
        doc = json.loads(self.requete("GET", "/api/progression")[1])
        self.assertEqual(doc["rappelsVus"], ["n0-deplacements"])

    def test_put_garde_le_repertoire_modifie_le_plus_recemment(self):
        base = {"version": 1, "etapes": {}, "examens": {}, "tempsParJour": {}}
        recent = dict(base, majLe="2026-12-06T10:00:00Z", repertoireMajLe="2026-12-06T10:00:00Z", repertoire=["n2-italienne"])
        ancien = dict(base, majLe="2026-12-05T10:00:00Z", repertoireMajLe="2026-12-05T10:00:00Z", repertoire=["n2-italienne", "n2-sicilienne"])
        self.requete("PUT", "/api/progression", json.dumps(recent))
        self.requete("PUT", "/api/progression", json.dumps(ancien))
        doc = json.loads(self.requete("GET", "/api/progression")[1])
        self.assertEqual(doc["repertoire"], ["n2-italienne"])
        # Un autre onglet, chargé avant, envoie plus tard un exercice sans répertoire : rien ne revient.
        sans = dict(base, majLe="2026-12-07T10:00:00Z")
        self.requete("PUT", "/api/progression", json.dumps(sans))
        doc = json.loads(self.requete("GET", "/api/progression")[1])
        self.assertEqual(doc["repertoire"], ["n2-italienne"])
        self.assertEqual(doc["repertoireMajLe"], "2026-12-06T10:00:00Z")
        vieux = dict(base, majLe="2026-12-08T10:00:00Z", repertoireMajLe="2026-12-01T10:00:00Z", repertoire=["n2-sicilienne"])
        self.requete("PUT", "/api/progression", json.dumps(vieux))
        doc = json.loads(self.requete("GET", "/api/progression")[1])
        self.assertEqual(doc["repertoire"], ["n2-italienne"])

    def test_put_repertoire_meme_date_fait_l_union(self):
        base = {"version": 1, "etapes": {}, "examens": {}, "tempsParJour": {}, "repertoireMajLe": "2026-12-07T10:00:00Z"}
        self.requete("PUT", "/api/progression", json.dumps(dict(base, repertoire=["n2-sicilienne"])))
        self.requete("PUT", "/api/progression", json.dumps(dict(base, repertoire=["n2-italienne"])))
        doc = json.loads(self.requete("GET", "/api/progression")[1])
        self.assertEqual(doc["repertoire"], ["n2-italienne", "n2-sicilienne"])

    def test_put_garde_le_resultat_exercice_le_plus_recent(self):
        base = {"version": 1, "majLe": "2026-12-06T10:00:00Z", "etapes": {}, "examens": {}, "tempsParJour": {}}
        recent = dict(base, exercices={"m/evaluation/0": {"reussi": True, "derniere": "2026-12-06T10:00:00Z"}})
        ancien = dict(base, exercices={"m/evaluation/0": {"reussi": False, "derniere": "2026-12-05T10:00:00Z"},
                                       "m/evaluation/1": {"reussi": False, "derniere": "2026-12-05T10:00:00Z"}})
        self.requete("PUT", "/api/progression", json.dumps(recent))
        self.requete("PUT", "/api/progression", json.dumps(ancien))
        doc = json.loads(self.requete("GET", "/api/progression")[1])
        self.assertEqual(doc["exercices"]["m/evaluation/0"], {"reussi": True, "derniere": "2026-12-06T10:00:00Z"})
        self.assertEqual(doc["exercices"]["m/evaluation/1"]["reussi"], False)

    def test_put_vide_ne_perd_pas_la_progression(self):
        plein = {"version": 1, "majLe": "2026-12-06T10:00:00Z", "etapes": {},
                 "examens": {"0": {"validee": True, "meilleurScore": 1, "tentatives": 1, "derniere": "2026-12-06T10:00:00Z"}},
                 "tempsParJour": {}}
        vide = {"version": 1, "majLe": "1970-01-01T00:00:00.000Z", "etapes": {}, "examens": {}, "tempsParJour": {"2026-12-07": 15}}
        self.requete("PUT", "/api/progression", json.dumps(plein))
        self.requete("PUT", "/api/progression", json.dumps(vide))
        doc = json.loads(self.requete("GET", "/api/progression")[1])
        self.assertTrue(doc["examens"]["0"]["validee"])
        self.assertEqual(doc["tempsParJour"], {"2026-12-07": 15})

    def test_ecritures_concurrentes_sans_erreur(self):
        erreurs = []

        def ecrire(n):
            for i in range(30):
                doc = {"version": 1, "majLe": "2026-12-06T10:00:%02dZ" % i, "etapes": {}, "examens": {},
                       "tempsParJour": {"2026-12-0%d" % n: i}}
                statut = self.requete("PUT", "/api/progression", json.dumps(doc))[0]
                if statut != 204:
                    erreurs.append(statut)

        fils = [threading.Thread(target=ecrire, args=(n,)) for n in (1, 2, 3)]
        for f in fils:
            f.start()
        for f in fils:
            f.join()
        self.assertEqual(erreurs, [])
        doc = json.loads(self.requete("GET", "/api/progression")[1])
        self.assertEqual(doc["tempsParJour"], {"2026-12-01": 29, "2026-12-02": 29, "2026-12-03": 29})

    def test_put_sur_fichier_corrompu_le_renomme(self):
        os.makedirs(self.sauvegarde, exist_ok=True)
        with open(self.fichier(), "w") as f:
            f.write('{"vers')
        self.assertEqual(self.requete("PUT", "/api/progression", json.dumps({"version": 1, "n": 1}))[0], 204)
        corrompus = [n for n in os.listdir(self.sauvegarde) if n.startswith("progression.corrompu-")]
        self.assertEqual(len(corrompus), 1)

    def test_port_occupe_detecte_un_serveur_actif(self):
        self.assertTrue(serveur.port_occupe(self.port))
        self.srv.shutdown()
        self.srv.server_close()
        self.assertFalse(serveur.port_occupe(self.port))
        self.srv = serveur.creer_serveur(self.app, self.sauvegarde, 0)
        threading.Thread(target=self.srv.serve_forever, daemon=True).start()


if __name__ == "__main__":
    unittest.main()
