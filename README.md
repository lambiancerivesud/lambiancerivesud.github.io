# L'Ambiance Rive-Sud — Portail des résidents

**Version du site : 3.10.0** · **Dernière mise à jour : 2026-12-17** · Site : https://lambiancerivesud.github.io

Site d'information des résidents des 1470 et 1500, rue Palerme, Brossard, pour le
Syndicat des copropriétaires de L'Ambiance Rive-Sud. Bilingue (français d'abord, anglais
avec le bouton EN), construit avec Jekyll et publié automatiquement par GitHub Pages.
Réalisé par DITAGIL Solutions agiles.

Historique complet : [CHANGELOG.md](CHANGELOG.md).

---

## 1. Modifier le contenu

| Quoi | Où |
|---|---|
| Publier un avis, modifier la FAQ | Éditeur en ligne https://app.pagescms.org (voir [MODELE-NOUVELLE.md](MODELE-NOUVELLE.md)) |
| Menu | `_data/nav.yml` |
| Textes des pages | `_includes/sections/` (chaque texte existe en `fr` et `en`) |
| Réglages (Google, statistiques, formulaire, portail) | `_config.yml` |
| Styles | `assets/css/theme.css` (chargé en dernier) |

## 2. Processus QE / QA (obligatoire pour toute personne ou tout Claude qui modifie le site)

**QE (qualité en amont, avant d'écrire)**
1. Lire ce README, le [CHANGELOG.md](CHANGELOG.md) et [CLAUDE.md](CLAUDE.md).
2. Travailler sur une branche, jamais directement sur `main`.
3. Respecter le ton : chaleureux, courtois, vocabulaire de portail de copropriété québécois. Pas de formulations sèches (« Choisissez votre situation », « Toute demande se fait par écrit »).
4. Tout texte visible existe en français **et** en anglais.
5. Une seule appellation par action (ex. « Demandes et urgence »).
6. Ne jamais mettre de clé secrète, mot de passe ou jeton dans le code.

**QA (vérification avant fusion)**
1. Lancer `python3 tools/qa.py` : il doit afficher **0 échec**. Il vérifie la construction, les liens internes, les textes alternatifs, les meta descriptions, le poids des images, les clés secrètes, les pages obligatoires et la concordance version / CHANGELOG / README.
2. Vérifier à l'œil sur ordinateur (1280 px) et sur mobile (390 px) : pas de défilement horizontal, rien de caché sous la barre du bas, boutons d'action visibles au premier écran.
3. Vérifier en français puis en anglais (bouton EN).
4. Vérifier le contraste (texte ≥ 4,5:1) sur toute nouvelle couleur.
5. Si un formulaire change : tester les erreurs (champs vides), l'envoi et le message de secours.
6. Repasser la checklist web 20 points (section 4).

## 3. Règles avant fusion (merge) sur `main`

- [ ] `python3 tools/qa.py` → 0 échec.
- [ ] Entrée ajoutée **en haut** de `CHANGELOG.md` (version, date, ce qui change).
- [ ] `version` dans `_config.yml` = version de cette entrée.
- [ ] Ligne « Version du site » et « Dernière mise à jour » de ce README mises à jour.
- [ ] Captures d'écran (ordinateur + mobile) montrées au responsable.
- [ ] **Accord écrit explicite du responsable (Gersom) avant de pousser sur `main`.** Sans accord, le travail reste sur la branche.
- [ ] Après la mise en ligne : noter le commit dans l'entrée du CHANGELOG.

## 4. Checklist web 20 points (à respecter sur chaque version)

1 Politique de confidentialité · 2 Conditions d'utilisation · 3 Aucune clé secrète dans le code ·
4 HTTPS forcé · 5 Consentement aux cookies (non requis : aucun témoin, indiqué dans la politique) ·
6 Titres et descriptions meta · 7 Image d'aperçu réseaux sociaux · 8 Favicon · 9 Sitemap et robots.txt ·
10 Texte alternatif sur les images · 11 Images compressées (< 300 Ko) · 12 Vitesse vérifiée ·
13 Contraste corrigé · 14 Adapté au mobile · 15 Page 404 · 16 Aucun lien cassé ·
17 Validation des formulaires · 18 Anti-pourriel (champ piège + délai) ·
19 Mesure d'audience (GoatCounter prêt, désactivé par choix) · 20 Un seul appel à l'action clair.

## 5. Aperçu local

```
gem install jekyll jekyll-sitemap jekyll-seo-tag kramdown-parser-gfm webrick
jekyll serve            # http://localhost:4000
python3 tools/qa.py     # contrôle qualité
```
