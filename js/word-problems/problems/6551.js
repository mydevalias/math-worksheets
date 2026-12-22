// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 6551.
export default {
    sums: ['600 x 60 : 100 = 360', '360 x 40 : 100 = 144', '360 - 144 = 216'],
    en: {
        text: 'A shop has 600 bikes. 60% of them are for children. 40% of the children\'s bikes have only one light. The other children\'s bikes have two. How many children\'s bikes have two lights?',
        steps: ['Bikes for children', 'Children\'s bikes with one light', 'Children\'s bikes with two lights'],
        unit: 'bikes',
    },
    zh: {
        text: '商店有600辆自行车，60%是儿童车。儿童车中有40%只有一盏灯，其余的有两盏灯。有两盏灯的儿童车有多少辆？',
        steps: ['儿童车', '一盏灯的儿童车', '两盏灯的儿童车'],
        unit: '辆自行车',
    },
    es: {
        text: 'Una tienda tiene 600 bicicletas. El 60% son para niños. El 40% de las de niños tiene solo una luz. Las otras de niños tienen dos. ¿Cuántas bicicletas de niños tienen dos luces?',
        steps: ['Bicicletas para niños', 'De niños con una luz', 'De niños con dos luces'],
        unit: 'bicicletas',
    },
    hi: {
        text: 'एक दुकान में 600 साइकिलें हैं। 60% बच्चों की हैं। बच्चों की साइकिलों में से 40% में केवल एक बत्ती है। बच्चों की बाकी साइकिलों में दो हैं। बच्चों की कितनी साइकिलों में दो बत्तियाँ हैं?',
        steps: ['बच्चों की साइकिलें', 'एक बत्ती वाली', 'दो बत्तियों वाली'],
        unit: 'साइकिलें',
    },
    ro: {
        text: 'Un magazin are 600 de biciclete. 60% sunt pentru copii. 40% din cele pentru copii au doar un far. Celelalte pentru copii au două. Câte biciclete pentru copii au două faruri?',
        steps: ['Bicicletele pentru copii', 'Cele cu un far', 'Cele cu două faruri'],
        unit: 'biciclete',
    },
    de: {
        text: 'Ein Laden hat 600 Fahrräder. 60% davon sind für Kinder. 40% der Kinderräder haben nur eine Lampe. Die anderen Kinderräder haben zwei. Wie viele Kinderräder haben zwei Lampen?',
        steps: ['Kinderräder', 'Kinderräder mit einer Lampe', 'Kinderräder mit zwei Lampen'],
        unit: 'Fahrräder',
    },
};
