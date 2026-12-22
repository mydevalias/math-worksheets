// Retold from "Amusements in Mathematics" by H. E. Dudeney (1917), puzzle 74. Public domain.
export default {
    answer: 80850,
    en: {
        text: '50 potatoes lie in a straight line. The gaps between them are 1 metre, 3 metres, 5 metres, 7 metres and so on, 2 metres more each time. A basket stands next to the first potato. A boy picks them up one at a time and carries each one back to the basket. How many metres does he walk?',
        unit: 'metres',
        steps: [
            'The distance from the basket to potato number 2 is 1, to number 3 is 1 + 3 = 4, to number 4 is 1 + 3 + 5 = 9: always a number times itself.',
            'Potato number k is (k - 1) x (k - 1) metres away, and he walks there and back: twice that.',
            '1 + 4 + 9 + ... + 49 x 49 = 49 x 50 x 99 : 6 = 40425.',
            'There and back: 2 x 40425 = 80850 metres.',
        ],
    },
    zh: {
        text: '50个土豆排成一条直线。它们之间的距离是1米、3米、5米、7米……每次多2米。篮子放在第一个土豆旁边。一个男孩一次捡一个土豆，每个都拿回篮子里。他一共走了多少米？',
        unit: '米',
        steps: [
            '篮子到第2个土豆是1，到第3个是 1 + 3 = 4，到第4个是 1 + 3 + 5 = 9：总是一个数乘以它自己。',
            '第 k 个土豆离篮子 (k - 1) x (k - 1) 米，他要走一个来回：两倍。',
            '1 + 4 + 9 + ... + 49 x 49 = 49 x 50 x 99 : 6 = 40425。',
            '来回：2 x 40425 = 80850 米。',
        ],
    },
    es: {
        text: '50 patatas están en línea recta. Los huecos entre ellas miden 1 metro, 3 metros, 5 metros, 7 metros y así, 2 metros más cada vez. Junto a la primera patata hay una cesta. Un niño las recoge de una en una y lleva cada una a la cesta. ¿Cuántos metros camina?',
        unit: 'metros',
        steps: [
            'De la cesta a la patata 2 hay 1, a la 3 hay 1 + 3 = 4, a la 4 hay 1 + 3 + 5 = 9: siempre un número por sí mismo.',
            'La patata número k está a (k - 1) x (k - 1) metros, y él va y vuelve: el doble.',
            '1 + 4 + 9 + ... + 49 x 49 = 49 x 50 x 99 : 6 = 40425.',
            'Ida y vuelta: 2 x 40425 = 80850 metros.',
        ],
    },
    hi: {
        text: '50 आलू एक सीधी लाइन में पड़े हैं। उनके बीच के फ़ासले 1 मीटर, 3 मीटर, 5 मीटर, 7 मीटर वगैरह हैं, हर बार 2 मीटर ज़्यादा। पहले आलू के पास एक टोकरी रखी है। एक लड़का एक-एक करके आलू उठाता है और हर एक को टोकरी में लाकर रखता है। वह कितने मीटर चलता है?',
        unit: 'मीटर',
        steps: [
            'टोकरी से आलू 2 तक 1, आलू 3 तक 1 + 3 = 4, आलू 4 तक 1 + 3 + 5 = 9: हमेशा कोई संख्या गुणा वही संख्या।',
            'आलू नंबर k, (k - 1) x (k - 1) मीटर दूर है, और वह जाकर लौटता है: उसका दोगुना।',
            '1 + 4 + 9 + ... + 49 x 49 = 49 x 50 x 99 : 6 = 40425।',
            'जाना और लौटना: 2 x 40425 = 80850 मीटर।',
        ],
    },
    ro: {
        text: '50 de cartofi stau în linie dreaptă. Distanțele dintre ei sunt de 1 metru, 3 metri, 5 metri, 7 metri și tot așa, cu 2 metri mai mult de fiecare dată. Lângă primul cartof e un coș. Un băiat îi strânge pe rând și îl duce pe fiecare la coș. Câți metri merge?',
        unit: 'metri',
        steps: [
            'De la coș la cartoful 2 e 1, la cartoful 3 e 1 + 3 = 4, la cartoful 4 e 1 + 3 + 5 = 9: mereu un număr înmulțit cu el însuși.',
            'Cartoful cu numărul k e la (k - 1) x (k - 1) metri, iar el merge dus-întors: dublul.',
            '1 + 4 + 9 + ... + 49 x 49 = 49 x 50 x 99 : 6 = 40425.',
            'Dus-întors: 2 x 40425 = 80850 de metri.',
        ],
    },
    de: {
        text: '50 Kartoffeln liegen in einer geraden Reihe. Die Abstände zwischen ihnen sind 1 Meter, 3 Meter, 5 Meter, 7 Meter und so weiter, jedes Mal 2 Meter mehr. Neben der ersten Kartoffel steht ein Korb. Ein Junge hebt sie einzeln auf und bringt jede zum Korb. Wie viele Meter läuft er?',
        unit: 'Meter',
        steps: [
            'Vom Korb bis Kartoffel 2 ist es 1, bis Kartoffel 3 sind es 1 + 3 = 4, bis Kartoffel 4 sind es 1 + 3 + 5 = 9: immer eine Zahl mal sich selbst.',
            'Kartoffel Nummer k liegt (k - 1) x (k - 1) Meter weit weg, und er läuft hin und zurück: das Doppelte.',
            '1 + 4 + 9 + ... + 49 x 49 = 49 x 50 x 99 : 6 = 40425.',
            'Hin und zurück: 2 x 40425 = 80850 Meter.',
        ],
    },
};
