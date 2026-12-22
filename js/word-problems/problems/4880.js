// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4880.
export default {
    sums: ['8 : 2 = 4', '2 x 3 = 6', '3 + 8 = 11', '4 + 6 = 10', '5 x 11 = 55', '5 x 10 = 50', '55 - 50 = 5'],
    en: {
        text: 'In a story, a green robot has 3 arms and 8 legs. A blue robot has half as many legs and twice as many arms. How many more arms and legs do 5 green robots have than 5 blue robots?',
        steps: ['Legs of a blue robot', 'Arms of a blue robot', 'One green robot in total', 'One blue robot in total', '5 green robots', '5 blue robots', 'The difference'],
        unit: 'arms and legs',
    },
    zh: {
        text: '故事里，绿机器人有3条胳膊和8条腿。蓝机器人的腿是绿机器人的一半，胳膊是两倍。5个绿机器人的胳膊和腿比5个蓝机器人一共多多少条？',
        steps: ['蓝机器人的腿', '蓝机器人的胳膊', '一个绿机器人一共', '一个蓝机器人一共', '5个绿机器人', '5个蓝机器人', '相差多少'],
        unit: '条',
    },
    es: {
        text: 'En un cuento, un robot verde tiene 3 brazos y 8 piernas. Uno azul tiene la mitad de piernas y el doble de brazos. ¿Cuántos brazos y piernas más tienen 5 robots verdes que 5 azules?',
        steps: ['Piernas de uno azul', 'Brazos de uno azul', 'Uno verde en total', 'Uno azul en total', '5 robots verdes', '5 robots azules', 'La diferencia'],
        unit: 'brazos y piernas',
    },
    hi: {
        text: 'एक कहानी में हरे रोबोट के 3 हाथ और 8 पैर हैं। नीले रोबोट के आधे पैर और दुगुने हाथ हैं। 5 हरे रोबोटों के हाथ और पैर मिलाकर 5 नीले रोबोटों से कितने ज़्यादा हैं?',
        steps: ['नीले रोबोट के पैर', 'नीले रोबोट के हाथ', 'एक हरा रोबोट कुल', 'एक नीला रोबोट कुल', '5 हरे रोबोट', '5 नीले रोबोट', 'दोनों का अंतर'],
        unit: 'हाथ और पैर',
    },
    ro: {
        text: 'Într-o poveste, un robot verde are 3 brațe și 8 picioare. Un robot albastru are jumătate din numărul de picioare și de două ori mai multe brațe. Cu câte brațe și picioare au mai mult 5 roboți verzi decât 5 roboți albaștri?',
        steps: ['Picioarele unuia albastru', 'Brațele unuia albastru', 'Un robot verde în total', 'Un robot albastru în total', '5 roboți verzi', '5 roboți albaștri', 'Diferența'],
        unit: 'brațe și picioare',
    },
    de: {
        text: 'In einer Geschichte hat ein grüner Roboter 3 Arme und 8 Beine. Ein blauer Roboter hat halb so viele Beine und doppelt so viele Arme. Wie viele Arme und Beine haben 5 grüne Roboter mehr als 5 blaue Roboter?',
        steps: ['Beine eines blauen Roboters', 'Arme eines blauen Roboters', 'Ein grüner Roboter insgesamt', 'Ein blauer Roboter insgesamt', '5 grüne Roboter', '5 blaue Roboter', 'Der Unterschied'],
        unit: 'Arme und Beine',
    },
};
