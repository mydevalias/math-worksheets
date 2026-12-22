// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1476.
export default {
    sums: ['10 x 40 : 100 = 4', '10 - 4 = 6', '6 - 1 = 5', '5 x 2 = 10', '4 + 1 + 10 = 15'],
    en: {
        text: 'Max has 10 marbles. 40% of them are blue and the rest are red. A friend gives him 2 blue marbles for each red one. Max swaps all his red marbles except 1. How many marbles does he have then?',
        steps: ['Blue marbles', 'Red marbles', 'Red marbles he swaps', 'Blue marbles he gets', 'All his marbles now'],
        unit: 'marbles',
    },
    zh: {
        text: '马克斯有10颗弹珠，40%是蓝色的，其余是红色的。朋友用2颗蓝弹珠换他1颗红弹珠。马克斯留下1颗红弹珠，其余的红弹珠都换掉。现在他有多少颗弹珠？',
        steps: ['蓝弹珠', '红弹珠', '换掉的红弹珠', '换来的蓝弹珠', '现在所有的弹珠'],
        unit: '颗弹珠',
    },
    es: {
        text: 'Max tiene 10 canicas. El 40% son azules y el resto son rojas. Un amigo le da 2 azules por cada roja. Max cambia todas sus rojas menos 1. ¿Cuántas canicas tiene entonces?',
        steps: ['Canicas azules', 'Canicas rojas', 'Rojas que cambia', 'Azules que recibe', 'Todas sus canicas ahora'],
        unit: 'canicas',
    },
    hi: {
        text: 'मैक्स के पास 10 कंचे हैं। उनमें से 40% नीले हैं और बाकी लाल। एक दोस्त हर लाल कंचे के बदले 2 नीले कंचे देता है। मैक्स 1 लाल कंचा रखकर बाकी सब लाल कंचे बदल लेता है। अब उसके पास कितने कंचे हैं?',
        steps: ['नीले कंचे', 'लाल कंचे', 'बदले हुए लाल कंचे', 'मिले हुए नीले कंचे', 'अब सारे कंचे'],
        unit: 'कंचे',
    },
    ro: {
        text: 'Max are 10 bile. 40% dintre ele sunt albastre, iar restul sunt roșii. Un prieten îi dă 2 bile albastre pentru fiecare bilă roșie. Max schimbă toate bilele roșii în afară de 1. Câte bile are apoi?',
        steps: ['Bilele albastre', 'Bilele roșii', 'Bilele roșii schimbate', 'Bilele albastre primite', 'Toate bilele acum'],
        unit: 'bile',
    },
    de: {
        text: 'Max hat 10 Murmeln. 40% davon sind blau und der Rest ist rot. Ein Freund gibt ihm für jede rote Murmel 2 blaue. Max tauscht alle roten Murmeln außer 1. Wie viele Murmeln hat er dann?',
        steps: ['Blaue Murmeln', 'Rote Murmeln', 'Rote Murmeln, die er tauscht', 'Blaue Murmeln, die er bekommt', 'Alle Murmeln, die er jetzt hat'],
        unit: 'Murmeln',
    },
};
