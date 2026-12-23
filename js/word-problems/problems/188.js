// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 188.
export default {
    sums: ['24 : 8 x 5 = 15', '2 x 15 = 30', '24 : 3 = 8', '2 x 8 = 16', '30 + 16 + 24 = 70'],
    en: {
        text: 'Mia has 5 boxes with 24 crayons in each. In 2 boxes, 5/8 of the crayons are still new. In 2 other boxes, 1/3 of the crayons are still new. In the last box, all the crayons are new. How many new crayons does Mia have?',
        steps: ['New crayons in one of the first 2 boxes', 'New crayons in both of these boxes', 'New crayons in one of the next 2 boxes', 'New crayons in both of these boxes', 'Add them, with the full box'],
        unit: 'crayons',
    },
    zh: {
        text: '米娅有5盒蜡笔，每盒24支。其中2盒，每盒有5/8的蜡笔还是新的。另外2盒，每盒有1/3还是新的。最后一盒全是新的。米娅有多少支新蜡笔？',
        steps: ['前2盒里，每盒的新蜡笔', '这2盒一共的新蜡笔', '另外2盒里，每盒的新蜡笔', '这2盒一共的新蜡笔', '加起来，再加上全新的一盒'],
        unit: '支蜡笔',
    },
    es: {
        text: 'Mia tiene 5 cajas con 24 ceras cada una. En 2 cajas, 5/8 de las ceras están nuevas. En otras 2 cajas, 1/3 de las ceras están nuevas. En la última caja, todas están nuevas. ¿Cuántas ceras nuevas tiene Mia?',
        steps: ['Ceras nuevas en una de las 2 primeras cajas', 'Ceras nuevas en esas dos cajas', 'Ceras nuevas en una de las otras 2 cajas', 'Ceras nuevas en esas dos cajas', 'Súmalas junto con la caja llena'],
        unit: 'ceras',
    },
    hi: {
        text: 'मिया के पास 5 डिब्बे हैं और हर डिब्बे में 24 क्रेयॉन हैं। 2 डिब्बों में 5/8 क्रेयॉन अब भी नए हैं। दूसरे 2 डिब्बों में 1/3 क्रेयॉन नए हैं। आखिरी डिब्बे में सारे क्रेयॉन नए हैं। मिया के पास कुल कितने नए क्रेयॉन हैं?',
        steps: ['पहले 2 में से एक डिब्बे के नए क्रेयॉन', 'इन दोनों डिब्बों के नए क्रेयॉन', 'दूसरे 2 में से एक डिब्बे के नए क्रेयॉन', 'इन दोनों डिब्बों के नए क्रेयॉन', 'सबको जोड़ो, पूरे डिब्बे के साथ'],
        unit: 'क्रेयॉन',
    },
    ro: {
        text: 'Mia are 5 cutii cu câte 24 de creioane. În 2 cutii, 5/8 din creioane sunt încă noi. În alte 2 cutii, 1/3 din creioane sunt încă noi. În ultima cutie, toate creioanele sunt noi. Câte creioane noi are Mia?',
        steps: ['Creioanele noi dintr-una din primele 2 cutii', 'Creioanele noi din aceste două cutii', 'Creioanele noi dintr-una din celelalte 2 cutii', 'Creioanele noi din aceste două cutii', 'Adună-le, împreună cu cutia plină'],
        unit: 'creioane',
    },
    de: {
        text: 'Mia hat 5 Schachteln mit je 24 Wachsstiften. In 2 Schachteln sind 5/8 der Wachsstifte noch neu. In 2 anderen Schachteln ist 1/3 der Wachsstifte noch neu. In der letzten Schachtel sind alle Wachsstifte neu. Wie viele neue Wachsstifte hat Mia?',
        steps: ['Neue Wachsstifte in einer der ersten 2 Schachteln', 'Neue Wachsstifte in diesen beiden Schachteln', 'Neue Wachsstifte in einer der nächsten 2 Schachteln', 'Neue Wachsstifte in diesen beiden Schachteln', 'Alles zusammen, mit der vollen Schachtel'],
        unit: 'Wachsstifte',
    },
};
