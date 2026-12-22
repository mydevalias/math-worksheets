// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1113.
export default {
    sums: ['42 : 2 = 21', '42 : 3 = 14', '21 + 14 = 35', '42 - 35 = 7'],
    en: {
        text: 'Ana picks 42 berries. Half of them are red. One third of all the berries are black. The others are blue. How many are blue?',
        steps: ['Red berries', 'Black berries', 'Red and black together', 'Blue berries'],
        unit: 'berries',
    },
    zh: {
        text: '安娜摘了42颗浆果，一半是红色的，全部浆果的三分之一是黑色的，其余是蓝色的。蓝色的有多少颗？',
        steps: ['红色的', '黑色的', '红色和黑色一共', '蓝色的'],
        unit: '颗',
    },
    es: {
        text: 'Ana recoge 42 bayas. La mitad son rojas. Un tercio de todas las bayas son negras. Las demás son azules. ¿Cuántas son azules?',
        steps: ['Bayas rojas', 'Bayas negras', 'Rojas y negras juntas', 'Bayas azules'],
        unit: 'bayas',
    },
    hi: {
        text: 'आना 42 बेर तोड़ती है। आधे लाल हैं। सारे बेरों का एक तिहाई काले हैं। बाकी नीले हैं। नीले बेर कितने हैं?',
        steps: ['लाल बेर', 'काले बेर', 'लाल और काले मिलाकर', 'नीले बेर'],
        unit: 'बेर',
    },
    ro: {
        text: 'Ana culege 42 de fructe de pădure. Jumătate sunt roșii. O treime din toate sunt negre. Celelalte sunt albastre. Câte sunt albastre?',
        steps: ['Fructele roșii', 'Fructele negre', 'Roșii și negre împreună', 'Fructele albastre'],
        unit: 'fructe',
    },
    de: {
        text: 'Ana pflückt 42 Beeren. Die Hälfte ist rot. Ein Drittel von allen Beeren ist schwarz. Die anderen sind blau. Wie viele sind blau?',
        steps: ['Rote Beeren', 'Schwarze Beeren', 'Rote und schwarze zusammen', 'Blaue Beeren'],
        unit: 'Beeren',
    },
};
