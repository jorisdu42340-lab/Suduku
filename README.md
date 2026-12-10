# Quiz de culture générale

Un quiz de culture générale en français, en HTML/CSS/JavaScript sans dépendance.

## Jouer

Ouvrez `index.html` dans un navigateur.

## Fonctionnalités

- 260 questions réparties en 13 catégories de 20 questions : Histoire, Géographie, Sciences, Arts & Littérature, Sport, Divers, Cinéma, Musique, Gastronomie, Nature & Animaux, Technologie, Mythologie, BD & Jeux vidéo
- Accueil interactif (`interface.js`) : tuiles de catégories animées au clic (onde, rebond, emojis qui jaillissent), boutons à curseur glissant pour la difficulté et le nombre de questions, interrupteurs pour les options ; chaque catégorie a sa couleur, qui teinte toute l'interface et le fond animé
- 3 niveaux de difficulté (⭐ facile, ⭐⭐ moyen, ⭐⭐⭐ difficile), environ 7 / 7 / 6 questions par catégorie
- Choix de la catégorie, du niveau et du nombre de questions (5, 10 ou 20)
- Pas de répétition : le quiz retient les questions déjà posées et propose d'abord celles jamais vues, puis les plus anciennes ; l'accueil indique combien de nouvelles questions restent, avec un bouton pour tout remettre à neuf
- Ordre des réponses mélangé à chaque partie
- Chronomètre optionnel de 20 secondes par question
- Explication après chaque réponse et récapitulatif final
- Records personnels par catégorie et par niveau, gardés dans le navigateur, avec un tableau « Mes records »
- Classement partagé entre joueurs sur la page publiée sur claude.ai (`classement.js`) : chaque joueur a une fiche qu'il est seul à modifier (le propriétaire peut faire le ménage) ; on n'y stocke que son identifiant, son nom est retrouvé à l'affichage. En local, seuls les records personnels sont disponibles
- Raccourcis clavier : touches 1-4 ou A-D pour répondre
- Effets visuels : apparition animée des questions, rebond sur la bonne réponse, secousse sur une erreur, « +1 » qui s'envole, chronomètre qui palpite, score final qui défile et confettis pour les bons scores (désactivés si le système demande de réduire les animations)
- Bruitages synthétisés dans le navigateur (aucun fichier audio), désactivables depuis l'accueil : bulles qui jouent une mélodie sur les tuiles, sifflet sur les curseurs, compte à rebours au départ, carillons qui montent avec les séries de bonnes réponses (🔥), trombone de dessin animé pour les erreurs, ressort quand le temps est écoulé, fanfare avec roulement de tambour, mélodie de record

## Ajouter des questions

Ajoutez des entrées au tableau `QUESTIONS` dans `questions.js` :

```js
{ categorie: "Sport", niveau: 2, question: "…", choix: ["A", "B", "C", "D"], reponse: 0, explication: "…" }
```

`niveau` vaut 1 (facile), 2 (moyen) ou 3 (difficile). `reponse` est l’indice (à partir de 0) de la bonne réponse dans `choix`.

## Jeu « Évolution » (`evolution/`)

Un jeu incrémental qui suit l'évolution de l'Homme, de Toumaï (il y a 7 millions d'années) jusqu'à l'être cosmique, en choisissant sa branche. On y accède depuis l'accueil du quiz (« 🧬 Nouveau jeu : Évolution ») ou en ouvrant `evolution/index.html`.

- Clique sur ton ancêtre pour récolter de l'ADN
- Achète des mutations : chaque stade apporte les siennes, l'une augmente l'ADN par clic, l'autre en produit automatiquement chaque seconde (le prix augmente de 15 % à chaque achat)
- Dépense de l'ADN pour évoluer : 11 stades, chacun avec son décor et +50 % sur tous les gains
- Tronc commun : Toumaï, Australopithèque (Lucy), puis Homo habilis et Homo erectus, qui maîtrise le feu
- Branches d'évolution au choix : quatre embranchements mènent à 6 lignées (40 étapes), qui se rejoignent dans l'Être cosmique. Les premières branches suivent les vraies espèces humaines ; ensuite, chaque lignée imagine ce qu'elle serait devenue en traversant l'Histoire
  - 🦍 Forêt : paranthrope, géant des forêts, peuple de la canopée, jardiniers de la forêt, druides, cités-arbres, botanistes, Planète-jardin
  - 🧔 Néandertal (s'il avait survécu) : chasseurs de mammouths, royaume des neiges, forgerons du Nord, cités de la banquise, colons de Mars
  - 🧝 Homme de Florès : peuple des pirogues, navigateurs des étoiles, royaume des îles, cités flottantes, océanautes
  - 🧑 Homo sapiens, puis 🌾 premiers paysans : 🔺 bâtisseurs de pyramides, de cathédrales, révolution industrielle, mégapoles du futur
  - 🌾 … ou 📜 philosophes, savants et copistes, scientifiques, humanité numérique
  - 🐎 Homo sapiens, puis cavaliers des steppes : marchands de la route de la soie, grands explorateurs, aviateurs, astronautes
- Chaque stade appartient à une époque (🦴 Préhistoire, 🏛️ Antiquité, 🏰 Moyen Âge, 🏭 Ère moderne ou 🚀 Futur), affichée dans le décor, sur les cartes de choix et dans l'arbre
- Les anciennes parties (arbre du vivant) repartent de Toumaï en gardant fossiles, succès et statistiques
- Aide pour les dernières formes : après 3 extinctions, l'« Élan final » double tous les gains à partir du stade 8, jusqu'à l'Être cosmique (annoncé un stade avant)
- Conseiller : la mutation la plus rentable pour son prix est marquée ⭐ et un message dit quoi faire (acheter, économiser pour une nouvelle mutation avec le temps estimé, ou évoluer d'abord) ; le bouton « ⭐ Acheter les conseils » achète les meilleures mutations d'un coup (en gardant de quoi évoluer si c'est déjà possible) ; les mutations des prochains stades sont affichées 🔒 avec le stade qui les débloque ; le temps restant avant la prochaine évolution est estimé
- Chaque choix de branche donne un atout permanent (plus d'ADN par clic ou par seconde)
- L'arbre de l'évolution humaine montre les 40 étapes, découvertes ou encore inconnues (❓) ; il est conservé quand on recommence, pour explorer les autres branches
- Des bonus ✨ apparaissent de temps en temps dans l'habitat
- Événements aléatoires toutes les une à deux minutes environ, qui teintent l'habitat et modifient temporairement les gains selon ta lignée :
  - ☄️ Météorite : clique 10 fois dessus pour la dévier ; sinon l'impact frappe fort les îles de Florès, moins Néandertal et la forêt, et les astronautes la pulvérisent
  - 🧊 Ère glaciaire (Néandertal en profite), 🌋 éruption volcanique (un régal pour les forgerons), 🌧️ saison des pluies (les paysans adorent), 💡 bouillonnement d'idées, 🌑 éclipse, 🤒 épidémie (défi : développe des anticorps ; gare à la peste au temps des cathédrales), 🌞 tempête solaire (gare à l'humanité numérique), 🌠 comète porteuse de vie
- Extinction : à partir de 100 000 ADN récoltés dans une partie, tu peux provoquer une grande extinction. Tu repars de Toumaï sans ADN ni mutations, mais tu gagnes des fossiles 🦴 (racine carrée de l'ADN récolté ÷ 100 000) ; chacun ajoute +10 % à tous les gains, pour toujours. Les étapes découvertes, les succès et les fossiles survivent à l'extinction ; « Tout effacer », en bas de page, remet vraiment tout à zéro
- Mode difficile au choix (section « 💀 Mode difficile ») : stagnation (−4 % de gains par minute passée au même stade, jusqu'à −60 %, remise à zéro à chaque évolution), dangers de l'époque (tigre à dents de sabre, barbares, peste, pollution, IA rebelle…) toutes les 45 à 90 s qui divisent les gains par 2 pendant 40 s (8 clics pour les repousser), mais fossiles ×2 à l'extinction. Le mode s'active tout de suite en tout début de partie, sinon à la partie suivante (après une extinction)
- 42 succès à débloquer (clics, ADN récolté, mutations, lignées, événements, extinctions…), dont 7 secrets ; chacun ajoute +2 % à tous les gains, pour toujours
- Classement partagé entre joueurs sur la page publiée sur claude.ai (`evolution/classement.js`), trié au choix par ADN récolté, stade le plus évolué atteint, fossiles, étapes découvertes ou succès. Chaque joueur a une fiche qu'il est seul à modifier (le propriétaire peut faire le ménage) ; on n'y stocke que son identifiant, son nom est retrouvé à l'affichage. En local, le classement est indisponible
- Progression sauvegardée dans le navigateur, avec des gains hors ligne (la moitié de la production, jusqu'à 2 h)

Les événements se trouvent dans le tableau `EVENEMENTS` du même fichier : chacun a un effet par défaut et des `variantes` par stade de la lignée (le format est décrit en commentaire).

Les succès sont dans le tableau `SUCCES` : chacun a une fonction `test` qui reçoit un résumé de la progression (décrit en commentaire).

### Ajouter des étapes

Ajoutez un stade au tableau `ETAPES` dans `evolution/donnees.js` et citez son `id` dans les `suivantes` du stade précédent (plusieurs `suivantes` créent un embranchement). La puissance et le prix de ses deux mutations se calculent automatiquement d'après sa profondeur dans l'arbre :

```js
{ id: "chasseurs", type: "prehistoire", nom: "Chasseurs", emoji: "🏹", milieu: "Savane", ciel: "#ca8a04", sol: "#713f12",
  decor: ["🌾", "☀️"], texte: "…", atout: { clic: 1.3, texte: "Arc : +30 % d'ADN par clic" },
  suivantes: ["…"], mutations: [["fleches", "Flèches", "🏹", "clic"], ["sechage", "Viande séchée", "🍖", "auto"]] }
```
