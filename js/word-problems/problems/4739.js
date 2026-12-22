// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4739.
export default {
    sums: ['2000 x 20 : 100 = 400', '2 x 400 = 800', '2000 - 400 - 800 = 800', '800 x 25 : 100 = 200', '800 - 200 = 600'],
    en: {
        text: 'There are 2000 pine cones in a forest. Deer eat 20% of them. Squirrels eat twice as many as the deer. People take 25% of the rest home. How many pine cones are left in the forest?',
        steps: ['Eaten by deer', 'Eaten by squirrels', 'Left after the animals', 'Taken by people', 'Left in the forest'],
        unit: 'pine cones',
    },
    zh: {
        text: '森林里有2000个松果。鹿吃了20%，松鼠吃的是鹿的两倍。人们把剩下的25%带回家。森林里还剩多少个松果？',
        steps: ['鹿吃的', '松鼠吃的', '动物吃完剩下的', '人们带走的', '森林里剩下的'],
        unit: '个松果',
    },
    es: {
        text: 'En un bosque hay 2000 piñas. Los ciervos comen el 20%. Las ardillas comen el doble que los ciervos. La gente se lleva a casa el 25% del resto. ¿Cuántas piñas quedan en el bosque?',
        steps: ['Las que comen los ciervos', 'Las que comen las ardillas', 'Quedan después de los animales', 'Las que se lleva la gente', 'Quedan en el bosque'],
        unit: 'piñas',
    },
    hi: {
        text: 'एक जंगल में ज़मीन पर 2000 फल पड़े हैं। हिरण उनका 20% खाते हैं। गिलहरियाँ हिरणों से दुगुने खाती हैं। लोग बाकी का 25% घर ले जाते हैं। जंगल में कितने फल बचे?',
        steps: ['हिरणों के खाए', 'गिलहरियों के खाए', 'जानवरों के बाद बचे', 'लोगों के लिए हुए', 'जंगल में बचे'],
        unit: 'फल',
    },
    ro: {
        text: 'Într-o pădure sunt 2000 de conuri de brad. Cerbii mănâncă 20% din ele. Veverițele mănâncă de două ori mai multe decât cerbii. Oamenii iau acasă 25% din rest. Câte conuri rămân în pădure?',
        steps: ['Mâncate de cerbi', 'Mâncate de veverițe', 'Rămase după animale', 'Luate de oameni', 'Rămase în pădure'],
        unit: 'conuri',
    },
    de: {
        text: 'In einem Wald liegen 2000 Tannenzapfen. Rehe fressen 20% davon. Eichhörnchen fressen doppelt so viele wie die Rehe. Leute nehmen 25% vom Rest mit nach Hause. Wie viele Tannenzapfen bleiben im Wald?',
        steps: ['Von Rehen gefressen', 'Von Eichhörnchen gefressen', 'Nach den Tieren übrig', 'Von Leuten mitgenommen', 'Im Wald übrig'],
        unit: 'Tannenzapfen',
    },
};
