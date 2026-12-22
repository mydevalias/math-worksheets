// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 3290.
export default {
    sums: ['9 x 6 = 54', '54 x 32 = 1728', '7 x 9 = 63', '63 x 40 = 2520', '1728 + 2520 = 4248'],
    en: {
        text: 'A very big hotel has two parts. The first part has 9 floors with 6 halls each and 32 rooms in each hall. The second part has 7 floors with 9 halls each and 40 rooms in each hall. How many rooms does the hotel have?',
        steps: ['Halls in the first part', 'Rooms in the first part', 'Halls in the second part', 'Rooms in the second part', 'All the rooms'],
        unit: 'rooms',
    },
    zh: {
        text: '一家很大的酒店有两部分。第一部分有9层，每层6条走廊，每条走廊32个房间。第二部分有7层，每层9条走廊，每条走廊40个房间。酒店一共有多少个房间？',
        steps: ['第一部分的走廊', '第一部分的房间', '第二部分的走廊', '第二部分的房间', '所有的房间'],
        unit: '个房间',
    },
    es: {
        text: 'Un hotel muy grande tiene dos partes. La primera tiene 9 pisos con 6 pasillos cada uno y 32 habitaciones por pasillo. La segunda tiene 7 pisos con 9 pasillos cada uno y 40 habitaciones por pasillo. ¿Cuántas habitaciones tiene el hotel?',
        steps: ['Pasillos de la primera parte', 'Habitaciones de la primera', 'Pasillos de la segunda parte', 'Habitaciones de la segunda', 'Todas las habitaciones'],
        unit: 'habitaciones',
    },
    hi: {
        text: 'एक बहुत बड़े होटल के दो हिस्से हैं। पहले हिस्से में 9 मंज़िलें हैं, हर मंज़िल पर 6 गलियारे और हर गलियारे में 32 कमरे। दूसरे हिस्से में 7 मंज़िलें हैं, हर मंज़िल पर 9 गलियारे और हर गलियारे में 40 कमरे। होटल में कुल कितने कमरे हैं?',
        steps: ['पहले हिस्से के गलियारे', 'पहले हिस्से के कमरे', 'दूसरे हिस्से के गलियारे', 'दूसरे हिस्से के कमरे', 'सारे कमरे'],
        unit: 'कमरे',
    },
    ro: {
        text: 'Un hotel foarte mare are două părți. Prima are 9 etaje cu câte 6 holuri și câte 32 de camere pe fiecare hol. A doua are 7 etaje cu câte 9 holuri și câte 40 de camere pe fiecare hol. Câte camere are hotelul?',
        steps: ['Holurile din prima parte', 'Camerele din prima parte', 'Holurile din a doua parte', 'Camerele din a doua parte', 'Toate camerele'],
        unit: 'camere',
    },
    de: {
        text: 'Ein sehr großes Hotel hat zwei Teile. Der erste Teil hat 9 Stockwerke mit je 6 Fluren und 32 Zimmern in jedem Flur. Der zweite Teil hat 7 Stockwerke mit je 9 Fluren und 40 Zimmern in jedem Flur. Wie viele Zimmer hat das Hotel?',
        steps: ['Flure im ersten Teil', 'Zimmer im ersten Teil', 'Flure im zweiten Teil', 'Zimmer im zweiten Teil', 'Alle Zimmer'],
        unit: 'Zimmer',
    },
};
