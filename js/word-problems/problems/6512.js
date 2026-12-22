// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 6512.
export default {
    sums: ['4 x 3 = 12', '5 x 2 = 10', '7 x 12 = 84', '8 x 10 = 80', '84 + 80 = 164'],
    en: {
        text: 'In a story, green monsters have 4 hands with 3 fingers on each. Blue monsters have 5 hands with 2 fingers on each. 7 green and 8 blue monsters ride on a bus. How many fingers are on the bus?',
        steps: ['Fingers of one green monster', 'Fingers of one blue monster', 'Fingers of all the green monsters', 'Fingers of all the blue monsters', 'All the fingers'],
        unit: 'fingers',
    },
    zh: {
        text: '故事里，绿怪兽有4只手，每只手有3根手指；蓝怪兽有5只手，每只手有2根手指。一辆公共汽车上坐着7只绿怪兽和8只蓝怪兽。车上一共有多少根手指？',
        steps: ['一只绿怪兽的手指', '一只蓝怪兽的手指', '所有绿怪兽的手指', '所有蓝怪兽的手指', '所有的手指'],
        unit: '根手指',
    },
    es: {
        text: 'En un cuento, los monstruos verdes tienen 4 manos con 3 dedos cada una. Los azules tienen 5 manos con 2 dedos cada una. En un autobús van 7 monstruos verdes y 8 azules. ¿Cuántos dedos hay en el autobús?',
        steps: ['Dedos de un monstruo verde', 'Dedos de un monstruo azul', 'Dedos de todos los verdes', 'Dedos de todos los azules', 'Todos los dedos'],
        unit: 'dedos',
    },
    hi: {
        text: 'एक कहानी में हरे राक्षसों के 4 हाथ हैं और हर हाथ में 3 उँगलियाँ। नीले राक्षसों के 5 हाथ हैं और हर हाथ में 2 उँगलियाँ। एक बस में 7 हरे और 8 नीले राक्षस बैठे हैं। बस में कुल कितनी उँगलियाँ हैं?',
        steps: ['एक हरे राक्षस की उँगलियाँ', 'एक नीले राक्षस की उँगलियाँ', 'सारे हरे राक्षसों की उँगलियाँ', 'सारे नीले राक्षसों की उँगलियाँ', 'सारी उँगलियाँ'],
        unit: 'उँगलियाँ',
    },
    ro: {
        text: 'Într-o poveste, monștrii verzi au 4 mâini cu câte 3 degete. Monștrii albaștri au 5 mâini cu câte 2 degete. Într-un autobuz sunt 7 monștri verzi și 8 monștri albaștri. Câte degete sunt în autobuz?',
        steps: ['Degetele unui monstru verde', 'Degetele unui monstru albastru', 'Degetele tuturor celor verzi', 'Degetele tuturor celor albaștri', 'Toate degetele'],
        unit: 'degete',
    },
    de: {
        text: 'In einer Geschichte haben grüne Monster 4 Hände mit je 3 Fingern. Blaue Monster haben 5 Hände mit je 2 Fingern. 7 grüne und 8 blaue Monster fahren in einem Bus. Wie viele Finger sind im Bus?',
        steps: ['Finger eines grünen Monsters', 'Finger eines blauen Monsters', 'Finger aller grünen Monster', 'Finger aller blauen Monster', 'Alle Finger'],
        unit: 'Finger',
    },
};
