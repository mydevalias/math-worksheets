// Retold from "Amusements in Mathematics" by H. E. Dudeney (1917), puzzle 391. Public domain.
export default {
    answer: 13,
    en: {
        text: 'Cars race round and round a circular track. Someone asks how many cars are in the race. The answer: "A third of the cars in front of the white car plus three quarters of the cars behind it." How many cars are in the race?',
        unit: 'cars',
        steps: [
            'On a circular track every other car is both in front of the white car and behind it.',
            'If there are N cars, N - 1 are in front and the same N - 1 are behind: (N - 1) : 3 + 3 x (N - 1) : 4 = N.',
            'Try N - 1 = 12: 12 : 3 + 3 x 12 : 4 = 4 + 9 = 13 = N.',
            '13 cars.',
        ],
    },
    zh: {
        text: '汽车在一条环形跑道上一圈圈地比赛。有人问比赛有几辆车。回答是：“白车前面的车的三分之一，加上白车后面的车的四分之三。”比赛有几辆车？',
        unit: '辆',
        steps: [
            '在环形跑道上，每一辆其他的车既在白车前面，也在白车后面。',
            '如果有 N 辆车，前面有 N - 1 辆，后面也是这 N - 1 辆：(N - 1) : 3 + 3 x (N - 1) : 4 = N。',
            '试 N - 1 = 12：12 : 3 + 3 x 12 : 4 = 4 + 9 = 13 = N。',
            '13辆。',
        ],
    },
    es: {
        text: 'Unos coches dan vueltas y vueltas en una pista circular. Alguien pregunta cuántos coches hay en la carrera. La respuesta: «Un tercio de los coches que van delante del coche blanco más tres cuartos de los que van detrás». ¿Cuántos coches hay en la carrera?',
        unit: 'coches',
        steps: [
            'En una pista circular, cada uno de los otros coches está a la vez delante y detrás del coche blanco.',
            'Si hay N coches, N - 1 van delante y los mismos N - 1 detrás: (N - 1) : 3 + 3 x (N - 1) : 4 = N.',
            'Prueba N - 1 = 12: 12 : 3 + 3 x 12 : 4 = 4 + 9 = 13 = N.',
            '13 coches.',
        ],
    },
    hi: {
        text: 'गाड़ियाँ एक गोल ट्रैक पर चक्कर पर चक्कर लगा रही हैं। कोई पूछता है कि दौड़ में कितनी गाड़ियाँ हैं। जवाब: "सफ़ेद गाड़ी के आगे वाली गाड़ियों का एक-तिहाई और उसके पीछे वाली गाड़ियों का तीन-चौथाई।" दौड़ में कितनी गाड़ियाँ हैं?',
        unit: 'गाड़ियाँ',
        steps: [
            'गोल ट्रैक पर हर दूसरी गाड़ी सफ़ेद गाड़ी के आगे भी है और पीछे भी।',
            'अगर N गाड़ियाँ हैं, तो N - 1 आगे हैं और वही N - 1 पीछे: (N - 1) : 3 + 3 x (N - 1) : 4 = N।',
            'N - 1 = 12 आज़माओ: 12 : 3 + 3 x 12 : 4 = 4 + 9 = 13 = N।',
            '13 गाड़ियाँ।',
        ],
    },
    ro: {
        text: 'Niște mașini se întrec tură după tură pe o pistă circulară. Cineva întreabă câte mașini sunt în cursă. Răspunsul: „O treime din mașinile din fața mașinii albe plus trei sferturi din cele din spatele ei.” Câte mașini sunt în cursă?',
        unit: 'mașini',
        steps: [
            'Pe o pistă circulară, fiecare dintre celelalte mașini e și în fața mașinii albe, și în spatele ei.',
            'Dacă sunt N mașini, N - 1 sunt în față și aceleași N - 1 în spate: (N - 1) : 3 + 3 x (N - 1) : 4 = N.',
            'Încearcă N - 1 = 12: 12 : 3 + 3 x 12 : 4 = 4 + 9 = 13 = N.',
            '13 mașini.',
        ],
    },
    de: {
        text: 'Autos fahren Runde um Runde auf einer kreisförmigen Strecke. Jemand fragt, wie viele Autos im Rennen sind. Die Antwort: „Ein Drittel der Autos vor dem weißen Auto plus drei Viertel der Autos hinter ihm.“ Wie viele Autos sind im Rennen?',
        unit: 'Autos',
        steps: [
            'Auf einer Kreisstrecke ist jedes andere Auto zugleich vor dem weißen Auto und hinter ihm.',
            'Bei N Autos sind N - 1 vorne und dieselben N - 1 hinten: (N - 1) : 3 + 3 x (N - 1) : 4 = N.',
            'Probiere N - 1 = 12: 12 : 3 + 3 x 12 : 4 = 4 + 9 = 13 = N.',
            '13 Autos.',
        ],
    },
};
