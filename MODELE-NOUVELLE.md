# Publier un avis

**Méthode simple (recommandée)** : ouvrez https://app.pagescms.org, connectez-vous avec le courriel
qui a reçu l'invitation, choisissez **Avis aux résidents → Ajouter**, remplissez les champs puis
**Enregistrer**. Le site se met à jour seul en une ou deux minutes. Les questions fréquentes de
l'accueil se modifient au même endroit.

**Méthode GitHub (avancée)** :

1. Sur GitHub, ouvrez le dossier `_posts`, puis **Add file → Create new file**.
2. Nommez le fichier `AAAA-MM-JJ-titre-court.md`, par exemple `2027-01-15-deneigement.md`.
3. Copiez le modèle ci-dessous, remplacez les textes, puis **Commit changes**.
   Le site se met à jour tout seul en une ou deux minutes.

Les photos vont dans `assets/news/` (au plus 1200 px de large). Les PDF vont dans `docs/`.

```
---
title: "Titre en français"
title_en: "Title in English"
summary_fr: "Une phrase qui résume la nouvelle."
summary_en: "One sentence summarizing the news."
image: /assets/news/ma-photo.jpg      # facultatif
image_alt: "Ce que montre la photo"   # obligatoire si image
pdf: /docs/mon-document.pdf           # facultatif
---
<div class="fr" markdown="1">
Texte en français. **Gras**, listes avec des tirets, [liens](https://exemple.com).
</div>
<div class="en" markdown="1">
English text.
</div>
```
