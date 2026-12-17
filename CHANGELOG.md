# Journal des changements

Toutes les modifications du site sont notées ici, **la plus récente en haut**.
Format : [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/), versions `MAJEUR.MINEUR.CORRECTIF`.

- **MAJEUR** : nouveau design ou nouvelle structure du site.
- **MINEUR** : nouvelle section, nouvelle page ou nouvelle fonction.
- **CORRECTIF** : texte, correction, petit ajustement.

Chaque entrée indique la date (AAAA-MM-JJ, heure de Montréal), le commit mis en ligne et qui a approuvé.

## [3.10.1] - 2026-12-17

### Retiré
- Pied de page des pages légales : la phrase « Réalisé par M. Steeve Joseph, président du conseil d'administration, pour le Syndicat… » (FR et EN). La version et la date de mise à jour restent.
- Section « Installer sur votre téléphone » de la page Contact, et son lien dans le pied de page.
- Page Contact, bloc « Nous joindre » : la ligne « Steeve Joseph, président du conseil d'administration ». Le bloc commence maintenant par le nom du syndicat.

Commit `d693bb2`. Approuvé par Gersom (réponse « oui » dans le fil, 2026-12-17, 17 h 59, heure de Toronto).

## [3.10.0] - 2026-12-17

Commit `51c8978`. Approuvé par Gersom (message, 2026-12-17 14 h 38, heure de Toronto).
### Modifié
- Page « Demandes et urgence » : les demandes non urgentes se font maintenant sur le portail des résidents Kohabit. Le formulaire du site est remplacé par une courte explication (c'est rapide, quelques minutes suffisent) et un bouton « Faire une demande sur le portail » qui redirige vers le portail. Les numéros d'urgence (gardien, AKWA) restent en haut de la page.
- Accueil : l'adresse s'affiche « 1470 et 1500, rue Palerme » (ordre inversé).
- Politique de confidentialité : le site n'a plus de formulaire ; les demandes passent par Kohabit, qui applique sa propre politique.

## [3.9.0] - 2026-12-10

Commit `1a445ac`. Approuvé par Gersom (carte de décision, 2026-12-10 17 h 20, heure de Toronto).
### Ajouté
- Formulaire « Demandes et urgence » : vérification anti-robot (CAPTCHA) avant l'envoi. Par défaut, une petite question de calcul qui change à chaque visite, vérifiée dans le navigateur, sans témoin ni service tiers. Elle s'ajoute au champ piège invisible et au délai minimal déjà en place.
- Option Cloudflare Turnstile prête : mettre la clé de site publique dans `turnstile_sitekey` (`_config.yml`) et la clé secrète dans Formspree ; Turnstile remplace alors la question de calcul et Formspree vérifie chaque envoi côté serveur.
- Politique de confidentialité : paragraphe « Vérification anti-robot ».

## [3.8.1] - 2026-12-10

Commit `0466d70`. Approuvé par Gersom (carte de décision, 2026-12-10 15 h 31, heure de Toronto).
### Modifié
- Pied de page : le logo DITAGIL n'est plus un lien (plus de renvoi vers ditagil.com).

## [3.8.0] - 2026-12-10

Commit `6116db3`. Approuvé par Gersom (carte de décision, 2026-12-10 15 h 27, heure de Toronto).
### Modifié
- « Gestionnaire » devient « Gérant d'immeuble » (organigramme, rôles, politique de confidentialité).
- Page À propos, section du conseil, en style coop : ton chaleureux (« Les visages de votre conseil »), couleurs chaudes, cartes arrondies, une couleur par personne.
### Ajouté
- « Nos valeurs » : 3 valeurs (Respect, Transparence, Sécurité) pour garder la case à la même hauteur que les autres.
- Conseil d'administration : l'arbre relie directement les 3 cartes de rôles, chacune avec la photo du membre (même présentation que le gérant et le gardien) ; et photos du gérant d'immeuble et du gardien dans « L'équipe sur le terrain » (sans la mention « hors conseil »).

## [3.7.0] - 2026-12-10

Commit `0244144`. Approuvé par Gersom (carte de décision, 2026-12-10 15 h 15, heure de Toronto).
### Modifié
- Menu et pied de page : « Syndicat » devient « À propos » (page /conseil/).
- « Nos valeurs » : une courte phrase sous chaque valeur (Respect, Transparence, Écoute, Sécurité, Entraide).
- Organigramme : arbre simple « Conseil d'administration » → Présidence, Vice-présidence et secrétariat, Trésorerie (noms seulement), puis « Rôles et responsabilités » de chacun, la gestion de l'immeuble (gestionnaire, gardien) et les coordonnées.
### Ajouté
- Page À propos : section « Notre histoire » (frise 1747 → 2023, secteur P, construction des immeubles en 2003 selon le rôle d'évaluation, arrivée du REM) avec un fait cocasse (« Forgetville ») et ses sources.

## [3.6.1] - 2026-12-10

Commit `a8296b6`. Approuvé par Gersom (carte de décision, 2026-12-10 15 h 15, heure de Toronto).
### Modifié
- Accueil : le bloc « Bienvenue chez vous » ne chevauche plus la photo ; il est placé juste en dessous pour laisser la photo entièrement visible (ordinateur et mobile).

## [3.6.0] - 2026-12-10

Commit `68c8c36`. Approuvé par Gersom (carte de décision, 2026-12-10 15 h 02, heure de Toronto).
### Modifié
- Accueil : nouvelle grande photo de la cour entre les deux immeubles (tirée de l'infolettre nº 2, texte retiré), avec un léger mouvement (zoom lent et reflet de lumière, coupés si l'appareil demande moins d'animations). Le bloc « Bienvenue chez vous » chevauche la photo.
- Bouton « Demandes et urgence » : icône de téléphone rouge ; le bouton devient rouge au survol (en-tête et accueil).
- Coordonnées (pied de page et page Contact) : « Adresse : Bureau 105, 1500, rue Palerme » et lien « Cliquez ici pour nous envoyer un courriel ».
- En-tête ordinateur resserré : le menu ne touche plus « Portail Résident » (entre 1101 et 1260 px, ce bouton n'affiche que l'icône).
### Retiré
- Bouton « Appeler le 911 » (page Demandes et urgence), ligne « Danger immédiat : 911 » (pied de page) et mention du 911 sur la page 404. La mention dans les conditions d'utilisation est conservée.

## [3.5.0] - 2026-12-10

Commit `91b6805`. Approuvé par Gersom (carte de décision, 2026-12-10 14 h 45, heure de Toronto).
### Modifié
- Accueil : une seule photo d'immeuble au lieu des deux (1500 et 1470).
- Bouton « Urgence » retiré de l'en-tête : l'action principale devient « Demandes et urgence » (bouton à droite, barre du bas « Demandes »). La page commence par les 3 numéros d'urgence (911, gardien, AKWA), puis le formulaire.
- « Se connecter » devient « Portail Résident », qui mène au portail Kohabit (`portail_url: https://www.kohabit.ca/login`). Sur cellulaire, le bouton affiche « Portail » pour ne pas cacher le nom de l’immeuble.
- Menu : ajout d'« Accueil » ; « Avis » devient « Nouvelles » (menu, barre du bas, accueil, page, éditeur).
### Ajouté
- Logo DITAGIL du pied de page cliquable vers ditagil.com.
- « Notre engagement » : 4e case « Nos valeurs » (Respect, Transparence, Écoute, Sécurité, Entraide), sur l'accueil et la page Syndicat.

## [3.4.0] - 2026-12-10
Commit `0a221c0`. Approuvé par Gersom (carte « Oui, publie »).
### Modifié
- Menu à 4 entrées plus courtes : Avis · Guides · Règles & Docs · Syndicat (les mots ne peuvent plus se coller).
- Accueil : « Règlements en bref » devient « Rappels importants » ; « 2 000 000 $ » en gras ; heures de travaux en liste (« Travaux permis seulement : lun. au ven. : 8 h à 18 h / sam. : 9 h à 13 h »).
- Accueil : « Questions fréquentes » devient « Bon à savoir » (ton plus doux).

## [3.3.4] - 2026-12-10
Commit `fdddd2a`. Approuvé par Gersom (carte « Oui, publie »).
### Corrigé
- Liens vers une section (ex. Règlements → Balcons, Guides → Déménagement) : le titre s'arrête maintenant sous l'en-tête flottant au lieu d'être caché dessous, sur toutes les pages, ordinateur et mobile. Signalé par Gersom (capture iPhone).

## [3.3.3] - 2026-12-10
Commit `614cf84`. Approuvé par Gersom (carte « Oui, publie »).
### Corrigé (QA visuel complet : 19 pages × ordinateur/mobile × FR/EN, axe-core WCAG AA = 0 violation)
- Espaces insécables en français (« ? », « : », « 2 000 000 $ », « 8 h ») : plus de signe ou de chiffre seul en début de ligne.
- Numéros de téléphone jamais coupés sur deux lignes.
- Bouton ✕ de la recherche caché tant que la case est vide.
- Mobile : lien « Tous les avis » de nouveau visible dans le carrousel ; pied de page sur deux colonnes, beaucoup plus court.
- Services : vraies icônes à la place des « ? ».
- Contact : titre en double remplacé par « Nous joindre ».
- Organigramme aux couleurs du portail (fin de l'ancien doré) ; titre anglais corrigé.
- Pied de page : version et date de mise à jour automatiques (au lieu du « 7 décembre » figé).

## [3.3.2] - 2026-12-10
Commit `228be82`. Approuvé par Gersom (carte « Oui, publie »).
### Modifié
- Le site s'ouvre toujours en français. Le choix « EN » reste actif pendant la visite seulement (plus de mémoire permanente).
- Mobile : bouton de langue visible dans l'en-tête (un seul bouton, « EN » ou « FR » selon la langue affichée).

## [3.3.1] - 2026-12-10
Commit `521fd91`. Approuvé par Gersom (carte « Oui, pousse sur main »).
### Ajouté
- README avec la version du site, le processus QE/QA et les règles avant fusion.
- `CHANGELOG.md` (ce fichier), `CLAUDE.md` et le script `tools/qa.py`.
- `version` dans `_config.yml`.

## [3.3.0] - 2026-12-10
Commit `6e11a94`. Approuvé par Gersom (carte « Oui, publie »).
### Ajouté
- Photo des deux immeubles en tête de l'accueil, aussi sur mobile, avec léger zoom lent.
- Animations douces (apparition au défilement, survol des boutons), coupées si « mouvement réduit ».
- Section « Bien-être et vie en copropriété » (salle d'entraînement, bon voisinage, sécurité, environnement, bénévolat).
- Portail des résidents : bouton « Se connecter » dans l'en-tête, bandeau sur l'accueil, page `/portail/` (lien `portail_url` dans `_config.yml`, vide = « Bientôt disponible »).

## [3.2.0] - 2026-12-10
Commit `26cd7f6`. Approuvé par Gersom (« publie »).
### Modifié
- Panneaux blancs opaques à la place du verre transparent (lisibilité, contraste).
- Mobile : les 4 actions visibles au premier écran, rien caché sous la barre du bas.
- Un seul nom pour l'action principale : « Demande de service ».
- « Réserver un déménagement » devient « Planifier un déménagement » (vraie demande avec date souhaitée).
- En-tête : logo L'Ambiance Rive-Sud et nom sur deux lignes.
- Pied de page : logo DITAGIL Solutions agiles fondu dans le fond.
### Ajouté
- Formulaire : envoi Formspree prêt (`form_endpoint`) et message de secours à copier si le courriel ne s'ouvre pas.
- Éditeur en ligne Pages CMS (`.pages.yml`) pour les avis et la FAQ, sans compte GitHub.

## [3.1.0] - 2026-12-10
Commit `d000c76`. Approuvé par Gersom (« commit push et merge »).
### Modifié
- Ton chaleureux et vocabulaire de portail de copropriété sur tout le site (« Guides du résident », « Bon voisinage », « Le syndicat »).
### Ajouté
- Bloc « Notre engagement envers vous » : vision, mission, bien-être, valeurs (proposition à valider par le CA).
- « Site propulsé par DITAGIL » dans le pied de page.

## [3.0.0] - 2026-12-10
Commit `e82cc6c`. Design « verre dépoli » : accueil « Comment pouvons-nous vous aider aujourd'hui ? », carrousel des avis, FAQ, règlements en bref.

## [2.0.0] - 2026-12-10
Commit `1c2be3a`. Design « portail des résidents » : bouton Urgence, services en ligne, avis datés, barre d'onglets mobile. Checklist web 20 points appliquée.

## [1.0.0] - 2026-12-10
Commit `d1cb2fd`. Nouveau design : menu à 5 entrées, accueil par tâches, page Signaler un problème.

## [0.1.0] - avant décembre 2026
Site d'origine (page unique), puis refonte Jekyll multipage (PR #1).
