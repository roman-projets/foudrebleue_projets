function reload(reload) {
    if (reload === "dragon") {
        window.location.reload()
    }
}

let etat = 0

function texte() {
    const descipt = document.querySelector("#texte");
    if (etat === 0) {
        descipt.innerHTML = "<h1>Liste de mes mangas</h1><br> Bienvenue dans ma collection de mangas 😉📚 <br><br>  Ce projet développé en HTML regroupe tous les mangas que je possède actuellement. <br> Fan de Shônen, Shôjo, Seinen et bien d’autres univers ✨, <br>je lis un peu de tout selon mon humeur,<br> avec une petite préférence pour certains BL 👀.<br><br> Pour faciliter la navigation dans la collection, le site propose un moteur de recherche permettant de retrouver rapidement une série grâce à son titre. Tu peux également utiliser de nombreux systèmes de tri et de filtres afin d'afficher uniquement les mangas qui t'intéressent : <ul> <li>📖 Mangas lus, en cours de lecture ou à lire;</li> <li>🏷️ Tri par type(Shônen, Seinen, Shôjo, BL, Manhwa, etc.);</li> <li>🔠 Recherche et filtres complémentaires pour parcourir facilement toute la collection.</li> </ul> <br> Le site affiche également un compteur dynamique qui s'adapte automatiquement aux mangas visibles après chaque recherche ou filtre appliqué. Tu peux ainsi connaître en un coup d'œil le nombre de séries affichées ainsi que l'état de ta sélection. <br> <br>Tous les mangas que je possède sont répertoriés ici. Les séries affichées en gris correspondent aux mangas actuellement prêtés à des camarades. 🩶 <br> <br> Enfin, parce qu'une collection évolue constamment, une section est également dédiée aux mangas proposés à la vente, afin de suivre les séries dont je souhaite me séparer. 💸📚";
        etat = 0
    }
}

function defiler_droite() {
    const icône = document.querySelector("#icone")
    const lien = document.querySelector("#lien")
    const descipt = document.querySelector("#texte");
    if (etat === 0) {
        icône.src = "Symbole Alestia.jpg"
        lien.href = "https://roman-projets.github.io/foudrebleue_royaume_alestia/"
        descipt.innerHTML = "<h1>Royaume d'Alestia</h1> <br>Ce projet est le fruit d’un long travail 😮‍💨, que je continue encore aujourd’hui à affiner pleinement. <br> <br> Tout est parti d’une idée simple: générer un personnage dans un style Cyberpunk. Le résultat m’a immédiatement marqué (un design stylé, une ambiance forte, un fond et des vêtements qui semblaient déjà raconter quelque chose 😊). <br> <br> Sans grande conviction au départ, j’ai commencé à lui donner une identité. Une version civile. Un passé. Puis, petit à petit, tout a dérapé dans le bon sens: l’imagination a pris le dessus. <br> <br> Une organisation criminelle est apparue. Des conflits ont commencé à se dessiner. Des enjeux plus grands, plus sombres, plus complexes aussi. Et sans m’en rendre compte, une branche entière d’un projet bien plus vaste (celui dont je suis le plus fier 😉) a commencé à prendre vie sous le nom d’un royaume: ''Alestia''. <br> <br> À partir de là, tout s’est construit presque naturellement: une histoire globale, un monde détaillé, des cartes, des lieux, des protagonistes, ainsi que des mystères qui pèsent sur Alestia et son équilibre fragile. <br> <br> Aujourd’hui encore, je continue à façonner cet univers, qui ne cesse d’évoluer.Un monde plein de potentiel, mêlant Cyber Punk et Monde Médiéval.  <br> <br> Identifiant : Valantin.Latin <br> Mot de Passe : 18/04/1999";
        etat = 1;
    }
    else if (etat === 1) {
        icône.src = "scene_harcelement.png"
        lien.href = "Montage-Milésime K-Harcèlement.mp4"
        descipt.innerHTML = "<h1>Lutte contre le Harcèlement</h1> <h2>Harcèlement - Milésime-K</h2> <br>Il s’agit d’un montage vidéo que j’ai entièrement réalisé 📼. <br> <br> Comment m’est venue l’idée ? 💡 <br> J’écoute énormément de musique et 🎧, lorsque l’inspiration vient, je me lance dans le montage en me laissant guider uniquement par le son et les émotions qu’elle transmet.J’y ajoute ensuite les images, les vidéos, les textes et les effets afin de donner vie à ce que je ressens. <br> <br> La chanson utilisée est ''Harcèlement'' de Milésime K, sortie en 2023. Ce morceau engagé aborde le thème du harcèlement sous plusieurs formes, notamment scolaire et en ligne, à travers un ton introspectif et percutant.Il s’inscrit dans la démarche de l’artiste d’utiliser le rap comme vecteur de sensibilisation sociale. <br> <br> La production se distingue par une instrumentation sobre, dominée par des nappes de piano et des percussions feutrées, afin de mettre en avant le texte et le message.La chanson décrit les mécanismes du harcèlement et ses conséquences psychologiques, tout en appelant à une prise de conscience collective.Milésime K.alterne des passages narratifs et des phases plus percutantes, donnant une voix à ceux qui se sentent réduits au silence. <br> <br>Ce qui m’a particulièrement marqué avec cette musique, c’est justement le choix du rap pour traiter un sujet aussi lourd et triste.Je trouve cette approche assez originale et peu commune, car ce style musical est souvent associé à des thèmes très différents.Ici, le contraste entre l’énergie du rap et la gravité du sujet rend le message encore plus fort et marquant. <br> <br> À travers ce montage, j’ai voulu retranscrire ces émotions de la manière la plus sincère et immersive possible, en laissant la musique guider le rythme, les images et l’atmosphère générale de la vidéo.";
        etat = 2;
    }
    else if (etat === 2) {
        icône.src = "Tokyo Ghoul.jpg"
        lien.href = "https://foudrebleue-tokyo-ghoul.netlify.app"
        descipt.innerHTML = "<h1>Tokyo Ghoul - Ken Kaneki</h1> <br> J’ai découvert Tokyo Ghoul peu de temps après avoir commencé à regarder des animes 📺. J’ai immédiatement beaucoup apprécié cet univers, malgré les nombreuses critiques que l’anime reçoit souvent en comparaison du manga. N’ayant jamais lu ce dernier, je ne peux cependant pas réellement juger ces différences. 🤷🏼‍♂️ <br> <br> Même sans être particulièrement attaché au personnage de Ken Kaneki ou à son histoire, que l’on peut parfois considérer comme complexe voire floue, j’ai surtout été captivé par l’univers de l’œuvre, ses concepts et son ambiance. <br> <br> C’est dans cette optique que je me suis lancé dans la création d’un diaporama sous Microsoft PowerPoint regroupant différentes informations sur l’univers de Tokyo Ghoul 🖥️ 🖱️ ⌨️ 🎧. Celui-ci présente notamment plusieurs personnages importants, des concepts clés comme le CCG, les kagunes ou encore les rangs des goules, tout en intégrant également des vidéos et contenus multimédias autour des caractéristiques du héros et d’autres personnages. <br> <br> Le projet contient aussi des musiques, des présentations de formes de Ken Kaneki, ainsi que divers éléments permettant de mieux comprendre et explorer l’univers sombre et complexe de Tokyo Ghoul 🎼. Je tiens également à préciser que ce diaporama n’a en rien la prétention d’être exhaustif tant l’univers de Tokyo Ghoul est vaste et complexe. Il s’agit avant tout d’un projet personnel visant à présenter certains personnages, concepts et éléments marquants de l’œuvre. 📚 📖 <br> <br> Par ailleurs, le diaporama a été conçu de manière entièrement automatisée. Une fois le mode présentation lancé, il suffit simplement d’appuyer une première fois  sur une touche d’action depuis la diapositive noire d’introduction pour que l’ensemble du diaporama se déroule automatiquement, sans intervention supplémentaire de l’utilisateur.";
        etat = 3;
    }
    else if (etat === 3) {
        icône.src = "Couverture.webp"
        lien.href = "Montage Mon Idole BlamS.mp4"
        descipt.innerHTML = "<h1>Mon Idole - Blam'S </h1> <br> Il s’agit d’un montage vidéo que j’ai entièrement réalisé autour de Blam'S, un artiste dont j’apprécie particulièrement la musique. 🎬 <br><br> Comment m’est venue l’idée ? 💡 <br><br> Écoutant régulièrement ses morceaux, j’ai eu envie de réaliser un montage autour de son univers musical, en associant des extraits vidéo, des paroles et différents effets visuels. <br><br> Mon approche créative 🎨 <br><br> Pour ce projet, j’ai travaillé sur les transitions, les animations du texte et la synchronisation des éléments visuels avec la musique, afin de créer un montage dynamique et agréable à regarder. <br><br> Ce projet m’a permis de laisser libre cours à ma créativité tout en associant mon intérêt pour la musique à ma passion pour le montage vidéo.";
        etat = 4
    }
    else if (etat === 4) {
        icône.src = "kaien-haru.png"
        lien.href = "https://roman-projets.github.io/foudrebleue_kaienxharu/"
        descipt.innerHTML = "<h1>Kaien × Haru — Entre l'ombre et l'aube</h1> <br> <br>Entre l'ombre et l'aube est un projet de création d'un univers romantique inspiré de l'esthétique anime et du genre BL (Boys' Love). Il raconte l'histoire de Kaien, un jeune homme charismatique et protecteur, et de Haru, un garçon plus réservé et sensible. À travers leurs rencontres, leurs sentiments et les obstacles qui se dressent sur leur chemin, leur relation évolue entre tendresse, tensions et promesses. <br> <br> Ce projet associe narration originale, illustrations générées par IA et scènes animées afin de donner vie aux personnages et de proposer une expérience immersive. Le site web présente leur univers, leurs personnalités, leurs moments marquants et plusieurs scènes vidéo qui illustrent les étapes de leur histoire. <br> <br> Objectif : créer une expérience narrative interactive mêlant création artistique, storytelling et développement web, tout en explorant les possibilités de l'intelligence artificielle dans la conception d'un univers fictif.";
        etat = 5
    }
    else if (etat === 5) {
        icône.src = "Sora & Kurohachi.png"
        lien.href = "https://roman-projets.github.io/foudrebleue_univers_sora_kurohachi/"
        descipt.innerHTML = "<h1>Univers de Sora & Kurohachi</h1> <br> <br> 🌙 L'Univers de Sora & Kurohachi est un projet créatif que je développe et fais évoluer au fil du temps, mêlant narration, création visuelle et développement web. À travers les aventures de Sora, Kurohachi, Axiom et de nombreux autres personnages, cet univers explore des thèmes tels que l’attachement 🤝, la confiance 💙, la vérité 🕊️, la liberté 🪽 et le courage ⚔️ face à ses propres faiblesses. <br> <br> ✨ Les illustrations présentes dans cet univers sont générées à l’aide de l’intelligence artificielle. Elles ne sont pas de simples images, mais participent à donner vie aux personnages, aux lieux et aux histoires qui composent ce monde en constante évolution. Chaque personnage possède son identité, ses convictions, ses forces et ses faiblesses, contribuant à enrichir un récit où les relations et les événements façonnent progressivement l’avenir de cet univers. <br> <br> 🌌 Entre récits, illustrations, nouvelles idées et expérimentations, chaque ajout représente une nouvelle pierre à l’édifice. L’Univers de Sora & Kurohachi continue ainsi de grandir et d’évoluer, porté par l’imagination, les émotions 🌠, les mystères ✨ et les nombreuses histoires qui restent encore à raconter. 🐾🌙.";
        etat = 6
    }
    else if (etat === 6) {
        icône.src = "Ken.kaneki.jpg"
        lien.href = "Kaneki Ken Le Temps BlamS.mp4"
        descipt.innerHTML = "<h1>Le Temps - Blam'S</h1> <br> <br> Ce montage vidéo est ma toute première réalisation. À l'époque, je venais de découvrir Tokyo Ghoul, un anime qui m'avait particulièrement marqué, notamment à travers le parcours de Ken Kaneki. <br> <br>Son histoire m'avait profondément touché : sa torture, les souffrances physiques et psychologiques qu'il endure, puis sa transformation progressive après ces événements. Le passage d'un personnage initialement ordinaire à quelqu'un de profondément changé, jusqu'à rejoindre Aogiri, le camp de ceux qu'il considérait autrefois comme ses ennemis, m'avait particulièrement marqué. <br> <br> J'ai voulu retranscrire cette évolution à travers un montage mêlant images, musique et paroles, en mettant l'accent sur sa douleur, ses contradictions et la perte progressive de son ancienne identité. <br> <br> Au-delà de ma découverte du montage vidéo, ce projet représente surtout ma première tentative de donner une dimension émotionnelle à des images et de raconter une histoire à travers le rythme et la musique.";
        etat = 7
    }
    else if (etat === 7) {
        icône.src = "ken-kaneki.avif"
        lien.href = "Ken Kaneki Allo BlamS.mp4"
        descipt.innerHTML = "<h1>Allo - Blam'S</h1> <br> <br> Dans la continuité de mon premier montage consacré à Ken Kaneki, cette seconde réalisation prolonge mon exploration de l'univers de Tokyo Ghoul et de la psychologie de son personnage principal. <br> <br>Après avoir été marqué par les souffrances et la transformation de Kaneki, j'ai voulu aller plus loin en mettant en avant sa personnalité tourmentée, son rapport aux autres et les contradictions qui l'habitent. Entre douleur, solitude, colère et perte de repères, ce montage cherche à retranscrire une facette plus sombre et introspective du personnage. <br> <br> À travers un travail de montage associant illustrations, effets visuels, musique et citations, j'ai cherché à donner davantage de profondeur à cette représentation de Kaneki, notamment autour de son masque, symbole de ce qu'il laisse paraître et de ce qu'il dissimule. <br> <br> Ce deuxième projet marque une nouvelle étape dans mon apprentissage du montage vidéo, avec l'envie de développer davantage mon style visuel et ma manière de transmettre des émotions à travers l'image et le son.";
        etat = 8
    }
    else if (etat === 8) {
        icône.src = "Chef gang.jpeg"
        lien.href = "URBAN RIDERS – L'IDENTITÉ DUN GANG.mp4"
        descipt.innerHTML = "<h1>URBAN RIDERS – L'IDENTITÉ D'UN GANG </h1> <br> <br> <strong>Création audiovisuelle et animation par intelligence artificielle</strong> <br> <br> <strong>Présentation</strong><br> <br> Urban Riders est un projet de création audiovisuelle mettant en scène un gang de riders évoluant dans un environnement urbain. <br> <br> Le projet s'articule autour d'un personnage principal: un jeune chef de gang charismatique, reconnaissable à son style vestimentaire sombre et à sa maîtrise du roller.Accompagné de ses membres, il évolue dans une ville où chaque quartier possède sa propre identité. <br> <br> <strong>Direction artistique</strong > <br> <br> L'univers repose sur une esthétique inspirée de l'animation japonaise, mêlant culture urbaine, streetwear, graffiti et sports de glisse. <br> <br></br>Une attention particulière est portée à la cohérence visuelle des personnages, à leur apparence et à l'ambiance des différents environnements. <br> <br> <strong>Réalisation</strong> <br> <br> Le projet repose sur plusieurs étapes : <ul> <li>Conception du personnage principal et de son groupe.</li> <li>Création des différentes scènes et illustrations.</li> <li>Animation des séquences à l'aide de PixVerse.</li> <li>Construction d'une narration visuelle à travers plusieurs scènes.</li> <li>Assemblage des séquences pour former une vidéo cohérente.</li> </ul> <br> <br> <strong>Objectif</strong> Développer un univers visuel original à travers une succession de scènes animées, en expérimentant les possibilités de création audiovisuelle offertes par les outils d'intelligence artificielle. <br> <br> <strong>Résultat</strong> <br> <br> Une séquence animée présentant progressivement le personnage principal, son gang, son quartier général et sa confrontation avec un groupe rival.";
        etat = 9
    }
    else if (etat === 9) {
        icône.src = "generateur_de_mots_de_passe.webp"
        lien.href = "https://roman-projets.github.io/foudrebleue_generateur_de_mot_de_passe/"
        descipt.innerHTML = "<h1>Générateur de mots de passe </h1> <br> <br>J’ai développé en Python générateur de mots de passe à partir d’un tutoriel vidéo de la chaîne YouTube Comment Coder. J’ai ensuite fait évoluer mon programme en une application web accessible depuis un navigateur grâce à GitHub Pages. <br> <br> La logique originale de génération aléatoire a été conservée et adaptée en JavaScript. La rematérialisation du projet en application web, notamment la création de l’interface HTML, du style CSS et l’adaptation du code JavaScript, a été réalisée avec l’aide de l’intelligence artificielle."
        etat = 10
    }
    else {
        icône.src = "Listes de mes mangas.avif"
        lien.href = "https://roman-projets.github.io/foudrebleue_manga/"
        descipt.innerHTML = `<h1>Liste de mes mangas</h1><br> Bienvenue dans ma collection de mangas 😉📚 <br><br>  Ce projet développé en HTML regroupe tous les mangas que je possède actuellement. <br> Fan de Shônen, Shôjo, Seinen et bien d’autres univers ✨, <br>je lis un peu de tout selon mon humeur,<br> avec une petite préférence pour certains BL 👀.<br><br> Pour faciliter la navigation dans la collection, le site propose un moteur de recherche permettant de retrouver rapidement une série grâce à son titre. Tu peux également utiliser de nombreux systèmes de tri et de filtres afin d'afficher uniquement les mangas qui t'intéressent : <ul> <li>📖 Mangas lus, en cours de lecture ou à lire;</li> <li>🏷️ Tri par type(Shônen, Seinen, Shôjo, BL, Manhwa, etc.);</li> <li>🔠 Recherche et filtres complémentaires pour parcourir facilement toute la collection.</li> </ul> <br> Le site affiche également un compteur dynamique qui s'adapte automatiquement aux mangas visibles après chaque recherche ou filtre appliqué. Tu peux ainsi connaître en un coup d'œil le nombre de séries affichées ainsi que l'état de ta sélection. <br> <br>Tous les mangas que je possède sont répertoriés ici. Les séries affichées en gris correspondent aux mangas actuellement prêtés à des camarades. 🩶 <br> <br> Enfin, parce qu'une collection évolue constamment, une section est également dédiée aux mangas proposés à la vente, afin de suivre les séries dont je souhaite me séparer. 💸📚";`
        etat = 0
    }

}

function defiler_gauche() {
    const icône = document.querySelector("#icone")
    const lien = document.querySelector("#lien")
    const descipt = document.querySelector("#texte");
    if (etat === 0) {
        icône.src = "generateur_de_mots_de_passe.webp"
        lien.href = "https://roman-projets.github.io/foudrebleue_generateur_de_mot_de_passe/"
        descipt.innerHTML = "<h1>Générateur de mots de passe </h1> <br> <br>J’ai développé en Python générateur de mots de passe à partir d’un tutoriel vidéo de la chaîne YouTube Comment Coder. J’ai ensuite fait évoluer mon programme en une application web accessible depuis un navigateur grâce à GitHub Pages. <br> <br> La logique originale de génération aléatoire a été conservée et adaptée en JavaScript. La rematérialisation du projet en application web, notamment la création de l’interface HTML, du style CSS et l’adaptation du code JavaScript, a été réalisée avec l’aide de l’intelligence artificielle."
        etat = 10
    }
    else if (etat === 10) {
        icône.src = "Chef gang.jpeg"
        lien.href = "URBAN RIDERS – L'IDENTITÉ DUN GANG.mp4"
        descipt.innerHTML = "<h1>URBAN RIDERS – L'IDENTITÉ D'UN GANG </h1> <br> <br> <strong>Création audiovisuelle et animation par intelligence artificielle</strong> <br> <br> <strong>Présentation</strong><br> <br> Urban Riders est un projet de création audiovisuelle mettant en scène un gang de riders évoluant dans un environnement urbain. <br> <br> Le projet s'articule autour d'un personnage principal: un jeune chef de gang charismatique, reconnaissable à son style vestimentaire sombre et à sa maîtrise du roller.Accompagné de ses membres, il évolue dans une ville où chaque quartier possède sa propre identité. <br> <br> <strong>Direction artistique</strong > <br> <br> L'univers repose sur une esthétique inspirée de l'animation japonaise, mêlant culture urbaine, streetwear, graffiti et sports de glisse. <br> <br></br>Une attention particulière est portée à la cohérence visuelle des personnages, à leur apparence et à l'ambiance des différents environnements. <br> <br> <strong>Réalisation</strong> <br> <br> Le projet repose sur plusieurs étapes : <ul> <li>Conception du personnage principal et de son groupe.</li> <li>Création des différentes scènes et illustrations.</li> <li>Animation des séquences à l'aide de PixVerse.</li> <li>Construction d'une narration visuelle à travers plusieurs scènes.</li> <li>Assemblage des séquences pour former une vidéo cohérente.</li> </ul> <br> <br> <strong>Objectif</strong> Développer un univers visuel original à travers une succession de scènes animées, en expérimentant les possibilités de création audiovisuelle offertes par les outils d'intelligence artificielle. <br> <br> <strong>Résultat</strong> <br> <br> Une séquence animée présentant progressivement le personnage principal, son gang, son quartier général et sa confrontation avec un groupe rival.";
        etat = 9
    }
    else if (etat === 9) {
        icône.src = "ken-kaneki.avif"
        lien.href = "Ken Kaneki Allo BlamS.mp4"
        descipt.innerHTML = "<h1>Allo - Blam'S</h1> <br> <br> Dans la continuité de mon premier montage consacré à Ken Kaneki, cette seconde réalisation prolonge mon exploration de l'univers de Tokyo Ghoul et de la psychologie de son personnage principal. <br> <br>Après avoir été marqué par les souffrances et la transformation de Kaneki, j'ai voulu aller plus loin en mettant en avant sa personnalité tourmentée, son rapport aux autres et les contradictions qui l'habitent. Entre douleur, solitude, colère et perte de repères, ce montage cherche à retranscrire une facette plus sombre et introspective du personnage. <br> <br> À travers un travail de montage associant illustrations, effets visuels, musique et citations, j'ai cherché à donner davantage de profondeur à cette représentation de Kaneki, notamment autour de son masque, symbole de ce qu'il laisse paraître et de ce qu'il dissimule. <br> <br> Ce deuxième projet marque une nouvelle étape dans mon apprentissage du montage vidéo, avec l'envie de développer davantage mon style visuel et ma manière de transmettre des émotions à travers l'image et le son.";
        etat = 8
    }
    else if (etat === 8) {
        icône.src = "Ken.kaneki.jpg"
        lien.href = "Kaneki Ken Le Temps BlamS.mp4"
        descipt.innerHTML = "<h1>Le Temps - Blam'S</h1> <br> <br> Ce montage vidéo est ma toute première réalisation. À l'époque, je venais de découvrir Tokyo Ghoul, un anime qui m'avait particulièrement marqué, notamment à travers le parcours de Ken Kaneki. <br> <br>Son histoire m'avait profondément touché : sa torture, les souffrances physiques et psychologiques qu'il endure, puis sa transformation progressive après ces événements. Le passage d'un personnage initialement ordinaire à quelqu'un de profondément changé, jusqu'à rejoindre Aogiri, le camp de ceux qu'il considérait autrefois comme ses ennemis, m'avait particulièrement marqué. <br> <br> J'ai voulu retranscrire cette évolution à travers un montage mêlant images, musique et paroles, en mettant l'accent sur sa douleur, ses contradictions et la perte progressive de son ancienne identité. <br> <br> Au-delà de ma découverte du montage vidéo, ce projet représente surtout ma première tentative de donner une dimension émotionnelle à des images et de raconter une histoire à travers le rythme et la musique.";
        etat = 7
    }
    else if (etat === 7) {
        icône.src = "Sora & Kurohachi.png"
        lien.href = "https://roman-projets.github.io/foudrebleue_univers_sora_kurohachi/"
        descipt.innerHTML = "<h1>Univers de Sora & Kurohachi</h1> <br> <br> 🌙 L'Univers de Sora & Kurohachi est un projet créatif que je développe et fais évoluer au fil du temps, mêlant narration, création visuelle et développement web. À travers les aventures de Sora, Kurohachi, Axiom et de nombreux autres personnages, cet univers explore des thèmes tels que l’attachement 🤝, la confiance 💙, la vérité 🕊️, la liberté 🪽 et le courage ⚔️ face à ses propres faiblesses. <br> <br> ✨ Les illustrations présentes dans cet univers sont générées à l’aide de l’intelligence artificielle. Elles ne sont pas de simples images, mais participent à donner vie aux personnages, aux lieux et aux histoires qui composent ce monde en constante évolution. Chaque personnage possède son identité, ses convictions, ses forces et ses faiblesses, contribuant à enrichir un récit où les relations et les événements façonnent progressivement l’avenir de cet univers. <br> <br> 🌌 Entre récits, illustrations, nouvelles idées et expérimentations, chaque ajout représente une nouvelle pierre à l’édifice. L’Univers de Sora & Kurohachi continue ainsi de grandir et d’évoluer, porté par l’imagination, les émotions 🌠, les mystères ✨ et les nombreuses histoires qui restent encore à raconter. 🐾🌙.";
        etat = 6
    }
    else if (etat === 6) {
        icône.src = "kaien-haru.png"
        lien.href = "https://roman-projets.github.io/foudrebleue_kaienxharu/"
        descipt.innerHTML = "<h1>Kaien × Haru — Entre l'ombre et l'aube</h1> <br> <br>Entre l'ombre et l'aube est un projet de création d'un univers romantique inspiré de l'esthétique anime et du genre BL (Boys' Love). Il raconte l'histoire de Kaien, un jeune homme charismatique et protecteur, et de Haru, un garçon plus réservé et sensible. À travers leurs rencontres, leurs sentiments et les obstacles qui se dressent sur leur chemin, leur relation évolue entre tendresse, tensions et promesses. <br> <br> Ce projet associe narration originale, illustrations générées par IA et scènes animées afin de donner vie aux personnages et de proposer une expérience immersive. Le site web présente leur univers, leurs personnalités, leurs moments marquants et plusieurs scènes vidéo qui illustrent les étapes de leur histoire. <br> <br> Objectif : créer une expérience narrative interactive mêlant création artistique, storytelling et développement web, tout en explorant les possibilités de l'intelligence artificielle dans la conception d'un univers fictif.";
        etat = 5
    }
    else if (etat === 5) {
        icône.src = "Couverture.webp"
        lien.href = "Montage Mon Idole BlamS.mp4"
        descipt.innerHTML = "<h1>Mon Idole - Blam'S </h1> <br> Il s’agit d’un montage vidéo que j’ai entièrement réalisé autour de Blam'S, un artiste dont j’apprécie particulièrement la musique. 🎬 <br><br> Comment m’est venue l’idée ? 💡 <br><br> Écoutant régulièrement ses morceaux, j’ai eu envie de réaliser un montage autour de son univers musical, en associant des extraits vidéo, des paroles et différents effets visuels. <br><br> Mon approche créative 🎨 <br><br> Pour ce projet, j’ai travaillé sur les transitions, les animations du texte et la synchronisation des éléments visuels avec la musique, afin de créer un montage dynamique et agréable à regarder. <br><br> Ce projet m’a permis de laisser libre cours à ma créativité tout en associant mon intérêt pour la musique à ma passion pour le montage vidéo.";
        etat = 4;
    }
    else if (etat === 4) {
        icône.src = "Tokyo Ghoul.jpg"
        lien.href = "https://foudrebleue-tokyo-ghoul.netlify.app"
        descipt.innerHTML = "<h1>Tokyo Ghoul - Ken Kaneki</h1> <br> J’ai découvert Tokyo Ghoul peu de temps après avoir commencé à regarder des animes 📺. J’ai immédiatement beaucoup apprécié cet univers, malgré les nombreuses critiques que l’anime reçoit souvent en comparaison du manga. N’ayant jamais lu ce dernier, je ne peux cependant pas réellement juger ces différences. 🤷🏼‍♂️ <br> <br> Même sans être particulièrement attaché au personnage de Ken Kaneki ou à son histoire, que l’on peut parfois considérer comme complexe voire floue, j’ai surtout été captivé par l’univers de l’œuvre, ses concepts et son ambiance. <br> <br> C’est dans cette optique que je me suis lancé dans la création d’un diaporama sous Microsoft PowerPoint regroupant différentes informations sur l’univers de Tokyo Ghoul 🖥️ 🖱️ ⌨️ 🎧. Celui-ci présente notamment plusieurs personnages importants, des concepts clés comme le CCG, les kagunes ou encore les rangs des goules, tout en intégrant également des vidéos et contenus multimédias autour des caractéristiques du héros et d’autres personnages. <br> <br> Le projet contient aussi des musiques, des présentations de formes de Ken Kaneki, ainsi que divers éléments permettant de mieux comprendre et explorer l’univers sombre et complexe de Tokyo Ghoul 🎼. Je tiens également à préciser que ce diaporama n’a en rien la prétention d’être exhaustif tant l’univers de Tokyo Ghoul est vaste et complexe. Il s’agit avant tout d’un projet personnel visant à présenter certains personnages, concepts et éléments marquants de l’œuvre. 📚 📖 <br> <br> Par ailleurs, le diaporama a été conçu de manière entièrement automatisée. Une fois le mode présentation lancé, il suffit simplement d’appuyer une première fois  sur une touche d’action depuis la diapositive noire d’introduction pour que l’ensemble du diaporama se déroule automatiquement, sans intervention supplémentaire de l’utilisateur.";
        etat = 3;
    }
    else if (etat === 3) {
        icône.src = "scene_harcelement.png"
        lien.href = "Montage-Milésime K-Harcèlement.mp4"
        descipt.innerHTML = "<h1>Lutte contre le Harcèlement</h1> <h2>Harcèlement - Milésime-K</h2> <br>Il s’agit d’un montage vidéo que j’ai entièrement réalisé 📼. <br> <br> Comment m’est venue l’idée ? 💡 <br> J’écoute énormément de musique et 🎧, lorsque l’inspiration vient, je me lance dans le montage en me laissant guider uniquement par le son et les émotions qu’elle transmet.J’y ajoute ensuite les images, les vidéos, les textes et les effets afin de donner vie à ce que je ressens. <br> <br> La chanson utilisée est ''Harcèlement'' de Milésime K, sortie en 2023. Ce morceau engagé aborde le thème du harcèlement sous plusieurs formes, notamment scolaire et en ligne, à travers un ton introspectif et percutant.Il s’inscrit dans la démarche de l’artiste d’utiliser le rap comme vecteur de sensibilisation sociale. <br> <br> La production se distingue par une instrumentation sobre, dominée par des nappes de piano et des percussions feutrées, afin de mettre en avant le texte et le message.La chanson décrit les mécanismes du harcèlement et ses conséquences psychologiques, tout en appelant à une prise de conscience collective.Milésime K.alterne des passages narratifs et des phases plus percutantes, donnant une voix à ceux qui se sentent réduits au silence. <br> <br>Ce qui m’a particulièrement marqué avec cette musique, c’est justement le choix du rap pour traiter un sujet aussi lourd et triste.Je trouve cette approche assez originale et peu commune, car ce style musical est souvent associé à des thèmes très différents.Ici, le contraste entre l’énergie du rap et la gravité du sujet rend le message encore plus fort et marquant. <br> <br> À travers ce montage, j’ai voulu retranscrire ces émotions de la manière la plus sincère et immersive possible, en laissant la musique guider le rythme, les images et l’atmosphère générale de la vidéo.";
        etat = 2;
    }
    else if (etat === 2) {
        icône.src = "Symbole Alestia.jpg"
        lien.href = "https://roman-projets.github.io/foudrebleue_royaume_alestia/"
        descipt.innerHTML = "<h1>Royaume d'Alestia</h1> <br>Ce projet est le fruit d’un long travail 😮‍💨, que je continue encore aujourd’hui à affiner pleinement. <br> <br> Tout est parti d’une idée simple: générer un personnage dans un style Cyberpunk. Le résultat m’a immédiatement marqué (un design stylé, une ambiance forte, un fond et des vêtements qui semblaient déjà raconter quelque chose 😊). <br> <br> Sans grande conviction au départ, j’ai commencé à lui donner une identité. Une version civile. Un passé. Puis, petit à petit, tout a dérapé dans le bon sens: l’imagination a pris le dessus. <br> <br> Une organisation criminelle est apparue. Des conflits ont commencé à se dessiner. Des enjeux plus grands, plus sombres, plus complexes aussi. Et sans m’en rendre compte, une branche entière d’un projet bien plus vaste (celui dont je suis le plus fier 😉) a commencé à prendre vie sous le nom d’un royaume: ''Alestia''. <br> <br> À partir de là, tout s’est construit presque naturellement: une histoire globale, un monde détaillé, des cartes, des lieux, des protagonistes, ainsi que des mystères qui pèsent sur Alestia et son équilibre fragile. <br> <br> Aujourd’hui encore, je continue à façonner cet univers, qui ne cesse d’évoluer.Un monde plein de potentiel, mêlant Cyber Punk et Monde Médiéval.  <br> <br> Identifiant : Valantin.Latin <br> Mot de Passe : 18/04/1999";
        etat = 1;
    }
    else if (etat === 1) {
        icône.src = "Listes de mes mangas.avif"
        lien.href = "https://roman-projets.github.io/foudrebleue_manga/"
        descipt.innerHTML = `<h1>Liste de mes mangas</h1><br> Bienvenue dans ma collection de mangas 😉📚 <br><br>  Ce projet développé en HTML regroupe tous les mangas que je possède actuellement. <br> Fan de Shônen, Shôjo, Seinen et bien d’autres univers ✨, <br>je lis un peu de tout selon mon humeur,<br> avec une petite préférence pour certains BL 👀.<br><br> Pour faciliter la navigation dans la collection, le site propose un moteur de recherche permettant de retrouver rapidement une série grâce à son titre. Tu peux également utiliser de nombreux systèmes de tri et de filtres afin d'afficher uniquement les mangas qui t'intéressent : <ul> <li>📖 Mangas lus, en cours de lecture ou à lire;</li> <li>🏷️ Tri par type(Shônen, Seinen, Shôjo, BL, Manhwa, etc.);</li> <li>🔠 Recherche et filtres complémentaires pour parcourir facilement toute la collection.</li> </ul> <br> Le site affiche également un compteur dynamique qui s'adapte automatiquement aux mangas visibles après chaque recherche ou filtre appliqué. Tu peux ainsi connaître en un coup d'œil le nombre de séries affichées ainsi que l'état de ta sélection. <br> <br>Tous les mangas que je possède sont répertoriés ici. Les séries affichées en gris correspondent aux mangas actuellement prêtés à des camarades. 🩶 <br> <br> Enfin, parce qu'une collection évolue constamment, une section est également dédiée aux mangas proposés à la vente, afin de suivre les séries dont je souhaite me séparer. 💸📚";`
        etat = 0
    }
}

const modal = document.getElementById("moi");
const dialog = document.getElementById("dialog");
const croix = document.getElementById("croix");

modal.addEventListener("click", () => {
    dialog.showModal();
});

croix.addEventListener("click", () => {
    dialog.close();
});

dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
        dialog.close();
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const annee = document.querySelector("#annee");

    if (annee) {
        const date = new Date();

        const dateComplete = date.toLocaleDateString("fr-FR", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

        annee.textContent = dateComplete.replace(/\b\p{L}/gu, lettre => lettre.toUpperCase());
    }
});