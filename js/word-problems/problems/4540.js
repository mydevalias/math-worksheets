// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4540.
export default {
    sums: ['8 x 2 = 16', '13 - 8 = 5', '5 x 3 = 15', '16 + 15 = 31'],
    en: {
        text: 'A hotel has 13 rooms. 8 rooms have 2 beds each. All the other rooms have 3 beds each. How many beds are there in the hotel?',
        steps: ['Beds in the rooms with 2 beds', 'The other rooms', 'Beds in the other rooms', 'All the beds'],
        unit: 'beds',
    },
    zh: {
        text: '一家旅馆有13个房间。其中8个房间每间有2张床，其余的房间每间有3张床。旅馆里一共有多少张床？',
        steps: ['两张床的房间里的床', '其余的房间', '其余房间里的床', '所有的床'],
        unit: '张床',
    },
    es: {
        text: 'Un hotel tiene 13 habitaciones. 8 habitaciones tienen 2 camas cada una. Todas las demás tienen 3 camas cada una. ¿Cuántas camas hay en el hotel?',
        steps: ['Camas en las habitaciones de 2 camas', 'Las otras habitaciones', 'Camas en las otras habitaciones', 'Todas las camas'],
        unit: 'camas',
    },
    hi: {
        text: 'एक होटल में 13 कमरे हैं। 8 कमरों में 2-2 बिस्तर हैं। बाकी सब कमरों में 3-3 बिस्तर हैं। होटल में कुल कितने बिस्तर हैं?',
        steps: ['2 बिस्तर वाले कमरों के बिस्तर', 'बाकी कमरे', 'बाकी कमरों के बिस्तर', 'सारे बिस्तर'],
        unit: 'बिस्तर',
    },
    ro: {
        text: 'Un hotel are 13 camere. 8 camere au câte 2 paturi. Toate celelalte au câte 3 paturi. Câte paturi sunt în hotel?',
        steps: ['Paturile din camerele cu 2 paturi', 'Celelalte camere', 'Paturile din celelalte camere', 'Toate paturile'],
        unit: 'paturi',
    },
    de: {
        text: 'Ein Hotel hat 13 Zimmer. 8 Zimmer haben je 2 Betten. Alle anderen Zimmer haben je 3 Betten. Wie viele Betten hat das Hotel?',
        steps: ['Betten in den Zimmern mit 2 Betten', 'Die anderen Zimmer', 'Betten in den anderen Zimmern', 'Alle Betten'],
        unit: 'Betten',
    },
};
