// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 141.
export default {
    sums: ['120 x 20 : 100 = 24', '90 x 70 : 100 = 63', '50 : 2 = 25', '120 + 90 + 50 = 260', '24 + 63 + 25 = 112', '260 - 112 = 148'],
    en: {
        text: '3 schools go to a museum, but some children forgot their tickets. The first school has 120 children and 20% cannot go in. The second has 90 children and 70% cannot go in. The third has 50 children and half cannot go in. How many children go in?',
        steps: ['First school: cannot go in', 'Second school: cannot go in', 'Third school: cannot go in', 'All the children', 'All who cannot go in', 'Children who go in'],
        unit: 'children',
    },
    zh: {
        text: '3所学校去参观博物馆，可是有些孩子忘了带票。第一所有120个孩子，20%不能进。第二所有90个孩子，70%不能进。第三所有50个孩子，一半不能进。有多少个孩子进去了？',
        steps: ['第一所：不能进的', '第二所：不能进的', '第三所：不能进的', '所有的孩子', '所有不能进的', '能进去的孩子'],
        unit: '个孩子',
    },
    es: {
        text: '3 colegios van a un museo, pero algunos niños olvidaron la entrada. El primero tiene 120 niños y el 20% no puede entrar. El segundo tiene 90 y el 70% no puede entrar. El tercero tiene 50 y la mitad no puede entrar. ¿Cuántos niños entran?',
        steps: ['Primero: no entran', 'Segundo: no entran', 'Tercero: no entran', 'Todos los niños', 'Todos los que no entran', 'Niños que entran'],
        unit: 'niños',
    },
    hi: {
        text: '3 स्कूल एक संग्रहालय जाते हैं, पर कुछ बच्चे टिकट भूल गए। पहले स्कूल के 120 बच्चों में से 20% अंदर नहीं जा सकते। दूसरे के 90 बच्चों में से 70% अंदर नहीं जा सकते। तीसरे के 50 बच्चों में से आधे अंदर नहीं जा सकते। कितने बच्चे अंदर जाते हैं?',
        steps: ['पहला स्कूल: अंदर नहीं गए', 'दूसरा स्कूल: अंदर नहीं गए', 'तीसरा स्कूल: अंदर नहीं गए', 'सारे बच्चे', 'जो अंदर नहीं गए', 'जो अंदर गए'],
        unit: 'बच्चे',
    },
    ro: {
        text: '3 școli merg la un muzeu, dar unii copii și-au uitat biletul. Prima are 120 de copii și 20% nu pot intra. A doua are 90 de copii și 70% nu pot intra. A treia are 50 de copii și jumătate nu pot intra. Câți copii intră?',
        steps: ['Prima școală: nu intră', 'A doua școală: nu intră', 'A treia școală: nu intră', 'Toți copiii', 'Toți cei care nu intră', 'Copiii care intră'],
        unit: 'copii',
    },
    de: {
        text: '3 Schulen gehen in ein Museum, aber einige Kinder haben ihre Karten vergessen. Die erste Schule hat 120 Kinder, und 20% dürfen nicht hinein. Die zweite hat 90 Kinder, und 70% dürfen nicht hinein. Die dritte hat 50 Kinder, und die Hälfte darf nicht hinein. Wie viele Kinder gehen hinein?',
        steps: ['Erste Schule: dürfen nicht hinein', 'Zweite Schule: dürfen nicht hinein', 'Dritte Schule: dürfen nicht hinein', 'Alle Kinder', 'Alle, die nicht hineindürfen', 'Kinder, die hineingehen'],
        unit: 'Kinder',
    },
};
