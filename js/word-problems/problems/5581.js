// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 5581.
export default {
    sums: ['10 x 6 = 60', '100 - 60 = 40', '40 x 75 : 100 = 30', '30 : 5 = 6', '10 + 6 = 16'],
    en: {
        text: 'Leo has 100 marbles and swaps them for toys. A toy car costs 5 marbles and a toy truck costs 6 marbles. He takes 10 trucks. Then he spends 75% of the marbles he has left on cars. How many toys does he get in total?',
        steps: ['Marbles for the trucks', 'Marbles that are left', '75% of these, for cars', 'Cars he gets', 'Trucks and cars together'],
        unit: 'toys',
    },
    zh: {
        text: '利奥有100颗弹珠，用来换玩具。一辆玩具小汽车要5颗弹珠，一辆玩具卡车要6颗弹珠。他先换了10辆卡车，然后用剩下弹珠的75%换小汽车。他一共换到多少个玩具？',
        steps: ['换卡车的弹珠', '剩下的弹珠', '其中的75%用来换小汽车', '换到的小汽车', '卡车和小汽车一共'],
        unit: '个玩具',
    },
    es: {
        text: 'Leo tiene 100 canicas y las cambia por juguetes. Un coche cuesta 5 canicas y un camión cuesta 6 canicas. Se lleva 10 camiones. Luego gasta en coches el 75% de las canicas que le quedan. ¿Cuántos juguetes consigue en total?',
        steps: ['Canicas por los camiones', 'Canicas que quedan', 'El 75% de esas, para coches', 'Coches que consigue', 'Camiones y coches juntos'],
        unit: 'juguetes',
    },
    hi: {
        text: 'लियो के पास 100 कंचे हैं और वह उनसे खिलौने लेता है। एक खिलौना कार 5 कंचों की और एक खिलौना ट्रक 6 कंचों का है। वह 10 ट्रक लेता है। फिर बचे हुए कंचों का 75% कारों पर खर्च करता है। उसे कुल कितने खिलौने मिलते हैं?',
        steps: ['ट्रकों के कंचे', 'बचे हुए कंचे', 'इनका 75% कारों के लिए', 'मिली हुई कारें', 'ट्रक और कारें मिलाकर'],
        unit: 'खिलौने',
    },
    ro: {
        text: 'Leo are 100 de bile și le dă la schimb pe jucării. O mașinuță costă 5 bile, iar un camion de jucărie costă 6 bile. Ia 10 camioane. Apoi dă pe mașinuțe 75% din bilele rămase. Câte jucării primește în total?',
        steps: ['Bilele pentru camioane', 'Bilele rămase', '75% din ele, pentru mașinuțe', 'Mașinuțele primite', 'Camioanele și mașinuțele împreună'],
        unit: 'jucării',
    },
    de: {
        text: 'Leo hat 100 Murmeln und tauscht sie gegen Spielzeug. Ein Spielzeugauto kostet 5 Murmeln und ein Spielzeuglaster kostet 6 Murmeln. Er nimmt 10 Laster. Dann gibt er 75% der übrigen Murmeln für Autos aus. Wie viele Spielzeuge bekommt er insgesamt?',
        steps: ['Murmeln für die Laster', 'Murmeln, die übrig sind', '75% davon, für Autos', 'Autos, die er bekommt', 'Laster und Autos zusammen'],
        unit: 'Spielzeuge',
    },
};
