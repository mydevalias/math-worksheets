// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1339.
export default {
    sums: ['12 x 2 = 24', '12 + 10 = 22', '12 x 2 = 24', '24 x 3 = 72', '22 + 24 + 72 = 118'],
    en: {
        text: 'A house has 12 medium lamps. It has 10 more small lamps than medium ones, and twice as many large lamps as medium ones. A small lamp needs 1 bulb, a medium lamp needs 2 and a large lamp needs 3. How many bulbs does the house need?',
        steps: ['Bulbs for the medium lamps', 'Small lamps, 1 bulb each', 'Large lamps', 'Bulbs for the large lamps', 'All the bulbs'],
        unit: 'bulbs',
    },
    zh: {
        text: '一座房子有12盏中灯。小灯比中灯多10盏，大灯是中灯的两倍。一盏小灯要1个灯泡，一盏中灯要2个，一盏大灯要3个。房子一共需要多少个灯泡？',
        steps: ['中灯的灯泡', '小灯，每盏1个灯泡', '大灯', '大灯的灯泡', '所有的灯泡'],
        unit: '个灯泡',
    },
    es: {
        text: 'Una casa tiene 12 lámparas medianas. Tiene 10 pequeñas más que medianas y el doble de grandes que de medianas. Una pequeña lleva 1 bombilla, una mediana lleva 2 y una grande lleva 3. ¿Cuántas bombillas necesita la casa?',
        steps: ['Bombillas de las medianas', 'Lámparas pequeñas, 1 bombilla cada una', 'Lámparas grandes', 'Bombillas de las grandes', 'Todas las bombillas'],
        unit: 'bombillas',
    },
    hi: {
        text: 'एक घर में 12 मध्यम लैंप हैं। छोटे लैंप मध्यम से 10 ज़्यादा हैं और बड़े लैंप मध्यम के दुगुने हैं। छोटे लैंप में 1, मध्यम में 2 और बड़े में 3 बल्ब लगते हैं। घर को कुल कितने बल्ब चाहिए?',
        steps: ['मध्यम लैंपों के बल्ब', 'छोटे लैंप, हर एक में 1 बल्ब', 'बड़े लैंप', 'बड़े लैंपों के बल्ब', 'सारे बल्ब'],
        unit: 'बल्ब',
    },
    ro: {
        text: 'O casă are 12 lămpi medii. Are cu 10 mai multe lămpi mici decât medii și de două ori mai multe lămpi mari decât medii. O lampă mică are 1 bec, una medie are 2, iar una mare are 3. De câte becuri are nevoie casa?',
        steps: ['Becurile lămpilor medii', 'Lămpile mici, cu câte 1 bec', 'Lămpile mari', 'Becurile lămpilor mari', 'Toate becurile'],
        unit: 'becuri',
    },
    de: {
        text: 'Ein Haus hat 12 mittlere Lampen. Es hat 10 kleine Lampen mehr als mittlere und doppelt so viele große Lampen wie mittlere. Eine kleine Lampe braucht 1 Glühbirne, eine mittlere 2 und eine große 3. Wie viele Glühbirnen braucht das Haus?',
        steps: ['Glühbirnen für die mittleren Lampen', 'Kleine Lampen, je 1 Glühbirne', 'Große Lampen', 'Glühbirnen für die großen Lampen', 'Alle Glühbirnen'],
        unit: 'Glühbirnen',
    },
};
