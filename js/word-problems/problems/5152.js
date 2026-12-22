// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 5152.
export default {
    sums: ['80 - 13 = 67', '13 + 5 = 18', '67 + 18 = 85'],
    en: {
        text: '80 cars are in a car park. 13 cars leave. Then some cars come in: 5 more than the number that left. How many cars are in the car park now?',
        steps: ['After 13 cars leave', 'Cars that come in', 'Cars that are there now'],
        unit: 'cars',
    },
    zh: {
        text: '停车场有80辆车，开走了13辆。后来又开进来一些，比开走的多5辆。现在停车场有多少辆车？',
        steps: ['开走13辆以后', '开进来的车', '现在的车'],
        unit: '辆车',
    },
    es: {
        text: 'En un aparcamiento hay 80 coches. Salen 13. Luego entran algunos: 5 más de los que salieron. ¿Cuántos coches hay ahora?',
        steps: ['Después de salir 13', 'Coches que entran', 'Coches que hay ahora'],
        unit: 'coches',
    },
    hi: {
        text: 'एक पार्किंग में 80 गाड़ियाँ हैं। 13 गाड़ियाँ चली जाती हैं। फिर कुछ गाड़ियाँ आती हैं, जाने वाली गाड़ियों से 5 ज़्यादा। अब वहाँ कितनी गाड़ियाँ हैं?',
        steps: ['13 गाड़ियों के जाने के बाद', 'आने वाली गाड़ियाँ', 'अब वहाँ गाड़ियाँ'],
        unit: 'गाड़ियाँ',
    },
    ro: {
        text: 'Într-o parcare sunt 80 de mașini. Pleacă 13. Apoi vin altele, cu 5 mai multe decât au plecat. Câte mașini sunt acum în parcare?',
        steps: ['După ce pleacă 13', 'Mașinile care vin', 'Mașinile de acum'],
        unit: 'mașini',
    },
    de: {
        text: '80 Autos stehen auf einem Parkplatz. 13 fahren weg. Dann kommen neue Autos: 5 mehr, als weggefahren sind. Wie viele Autos stehen jetzt dort?',
        steps: ['Nachdem 13 wegfahren', 'Autos, die kommen', 'Autos, die jetzt da sind'],
        unit: 'Autos',
    },
};
