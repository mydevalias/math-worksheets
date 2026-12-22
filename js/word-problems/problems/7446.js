// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 7446.
export default {
    sums: ['50 - 15 = 35', '35 - 8 = 27', '27 + 2 = 29', '29 - 4 = 25', '25 + 3 = 28'],
    en: {
        text: '50 people are on a bus. At the first stop 15 people get off. At the second stop 8 people get off and 2 get on. At the third stop 4 people get off and 3 get on. How many people are on the bus now?',
        steps: ['After the first stop', 'Second stop: 8 get off', 'Second stop: 2 get on', 'Third stop: 4 get off', 'Third stop: 3 get on'],
        unit: 'people',
    },
    zh: {
        text: '公共汽车上有50人。第一站下去15人；第二站下去8人，上来2人；第三站下去4人，上来3人。现在车上有多少人？',
        steps: ['第一站以后', '第二站：下去8人', '第二站：上来2人', '第三站：下去4人', '第三站：上来3人'],
        unit: '人',
    },
    es: {
        text: 'En un autobús van 50 personas. En la primera parada bajan 15. En la segunda bajan 8 y suben 2. En la tercera bajan 4 y suben 3. ¿Cuántas personas hay ahora en el autobús?',
        steps: ['Después de la primera parada', 'Segunda parada: bajan 8', 'Segunda parada: suben 2', 'Tercera parada: bajan 4', 'Tercera parada: suben 3'],
        unit: 'personas',
    },
    hi: {
        text: 'एक बस में 50 लोग हैं। पहले स्टॉप पर 15 लोग उतरते हैं। दूसरे पर 8 उतरते हैं और 2 चढ़ते हैं। तीसरे पर 4 उतरते हैं और 3 चढ़ते हैं। अब बस में कितने लोग हैं?',
        steps: ['पहले स्टॉप के बाद', 'दूसरा स्टॉप: 8 उतरे', 'दूसरा स्टॉप: 2 चढ़े', 'तीसरा स्टॉप: 4 उतरे', 'तीसरा स्टॉप: 3 चढ़े'],
        unit: 'लोग',
    },
    ro: {
        text: 'Într-un autobuz sunt 50 de persoane. La prima stație coboară 15. La a doua coboară 8 și urcă 2. La a treia coboară 4 și urcă 3. Câte persoane sunt acum în autobuz?',
        steps: ['După prima stație', 'A doua stație: coboară 8', 'A doua stație: urcă 2', 'A treia stație: coboară 4', 'A treia stație: urcă 3'],
        unit: 'persoane',
    },
    de: {
        text: 'In einem Bus sind 50 Leute. An der ersten Haltestelle steigen 15 Leute aus. An der zweiten Haltestelle steigen 8 Leute aus und 2 ein. An der dritten Haltestelle steigen 4 Leute aus und 3 ein. Wie viele Leute sind jetzt im Bus?',
        steps: ['Nach der ersten Haltestelle', 'Zweite Haltestelle: 8 steigen aus', 'Zweite Haltestelle: 2 steigen ein', 'Dritte Haltestelle: 4 steigen aus', 'Dritte Haltestelle: 3 steigen ein'],
        unit: 'Leute',
    },
};
