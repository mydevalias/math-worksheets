// Retold from "Amusements in Mathematics" by H. E. Dudeney (1917), puzzle 366. Public domain.
export default {
    answer: 3,
    en: {
        text: 'Can B holds some milk and can A some water (more water than milk). From A you pour into B until B holds twice as much as before. Then from B into A until A holds twice as much as before. Then from A into B until both hold the same. How many parts of water are there in can A for every part of milk?',
        unit: 'parts',
        steps: [
            'Try milk 2 and water 3. First pour: A has 1 water; B has 2 milk and 2 water.',
            'Second pour: 1 from B (half milk, half water) doubles A: 1.5 water and 0.5 milk.',
            'The last pour does not change the mix left in A: 1.5 to 0.5, which is 3 to 1. Any other amounts give the same.',
            '3 parts of water for every part of milk.',
        ],
    },
    zh: {
        text: 'B罐里装着一些牛奶，A罐里装着一些水（水比牛奶多）。先从A倒进B，直到B里的量变成原来的2倍。再从B倒进A，直到A里的量变成原来的2倍。最后从A倒进B，直到两罐一样多。A罐里每1份牛奶对应几份水？',
        unit: '份',
        steps: [
            '试试牛奶2，水3。第一次倒：A剩1水；B有2牛奶和2水。',
            '第二次倒：从B倒1（一半牛奶一半水），A变成2倍：1.5水和0.5牛奶。',
            '最后一次倒不会改变A里的比例：1.5比0.5，就是3比1。换别的量也一样。',
            '每1份牛奶对应3份水。',
        ],
    },
    es: {
        text: 'La lata B tiene algo de leche y la lata A algo de agua (más agua que leche). De A echas en B hasta que B tiene el doble que antes. Luego de B en A hasta que A tiene el doble que antes. Luego de A en B hasta que las dos tienen lo mismo. ¿Cuántas partes de agua hay en la lata A por cada parte de leche?',
        unit: 'partes',
        steps: [
            'Prueba con leche 2 y agua 3. Primer trasvase: A tiene 1 de agua; B tiene 2 de leche y 2 de agua.',
            'Segundo: 1 de B (mitad leche, mitad agua) duplica A: 1,5 de agua y 0,5 de leche.',
            'El último trasvase no cambia la mezcla que queda en A: 1,5 contra 0,5, o sea 3 a 1. Con otras cantidades sale lo mismo.',
            '3 partes de agua por cada parte de leche.',
        ],
    },
    hi: {
        text: 'डिब्बे B में कुछ दूध है और डिब्बे A में कुछ पानी (दूध से ज़्यादा पानी)। A से B में तब तक डालो जब तक B में पहले से दोगुना न हो जाए। फिर B से A में जब तक A में पहले से दोगुना न हो जाए। फिर A से B में जब तक दोनों में बराबर न हो जाए। डिब्बे A में दूध के हर 1 हिस्से पर पानी के कितने हिस्से हैं?',
        unit: 'हिस्से',
        steps: [
            'दूध 2 और पानी 3 लेकर देखो। पहली बार: A में 1 पानी बचता है; B में 2 दूध और 2 पानी।',
            'दूसरी बार: B से 1 (आधा दूध, आधा पानी) A को दोगुना करता है: 1.5 पानी और 0.5 दूध।',
            'आख़िरी बार उड़ेलने से A का मिश्रण नहीं बदलता: 1.5 और 0.5, यानी 3 और 1। किसी और मात्रा से भी यही आता है।',
            'दूध के हर हिस्से पर पानी के 3 हिस्से।',
        ],
    },
    ro: {
        text: 'Bidonul B are niște lapte, iar bidonul A niște apă (mai multă apă decât lapte). Torni din A în B până când B are de două ori cât înainte. Apoi din B în A până când A are de două ori cât înainte. Apoi din A în B până când amândouă au la fel. Câte părți de apă sunt în bidonul A la fiecare parte de lapte?',
        unit: 'părți',
        steps: [
            'Încearcă lapte 2 și apă 3. Prima turnare: A are 1 apă; B are 2 lapte și 2 apă.',
            'A doua: 1 din B (jumătate lapte, jumătate apă) dublează A: 1,5 apă și 0,5 lapte.',
            'Ultima turnare nu schimbă amestecul rămas în A: 1,5 la 0,5, adică 3 la 1. Cu alte cantități iese la fel.',
            '3 părți de apă la fiecare parte de lapte.',
        ],
    },
    de: {
        text: 'Kanne B enthält etwas Milch und Kanne A etwas Wasser (mehr Wasser als Milch). Aus A gießt du in B, bis B doppelt so viel enthält wie vorher. Dann aus B in A, bis A doppelt so viel enthält wie vorher. Dann aus A in B, bis beide gleich viel enthalten. Wie viele Teile Wasser sind in Kanne A auf jeden Teil Milch?',
        unit: 'Teile',
        steps: [
            'Probiere Milch 2 und Wasser 3. Erstes Umgießen: A hat 1 Wasser; B hat 2 Milch und 2 Wasser.',
            'Zweites: 1 aus B (halb Milch, halb Wasser) verdoppelt A: 1,5 Wasser und 0,5 Milch.',
            'Das letzte Umgießen ändert die Mischung in A nicht: 1,5 zu 0,5, also 3 zu 1. Andere Mengen ergeben dasselbe.',
            '3 Teile Wasser auf jeden Teil Milch.',
        ],
    },
};
