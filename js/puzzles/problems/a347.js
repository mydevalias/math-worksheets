// Retold from "Amusements in Mathematics" by H. E. Dudeney (1917), puzzle 347. Public domain.
export default {
    answer: 1296,
    en: {
        text: 'How many rectangles can you find on a chessboard of 8 by 8 squares, if you follow the lines? Squares count as rectangles too, and so does the whole board.',
        unit: 'rectangles',
        steps: [
            'A rectangle is fixed by choosing 2 of the 9 lines across and 2 of the 9 lines down.',
            '2 of 9 lines can be chosen in 9 x 8 : 2 = 36 ways.',
            '36 x 36 = 1296. (204 of them are squares.)',
            '1296 rectangles.',
        ],
    },
    zh: {
        text: '在8乘8格的国际象棋棋盘上，沿着格线能找到多少个长方形？正方形也算长方形，整个棋盘也算。',
        unit: '个',
        steps: [
            '一个长方形由9条横线中的2条和9条竖线中的2条决定。',
            '从9条线中选2条有 9 x 8 : 2 = 36 种。',
            '36 x 36 = 1296。（其中204个是正方形。）',
            '1296个长方形。',
        ],
    },
    es: {
        text: '¿Cuántos rectángulos puedes encontrar en un tablero de ajedrez de 8 por 8 casillas siguiendo las líneas? Los cuadrados también cuentan como rectángulos, y el tablero entero también.',
        unit: 'rectángulos',
        steps: [
            'Un rectángulo queda fijado al elegir 2 de las 9 líneas horizontales y 2 de las 9 verticales.',
            '2 de 9 líneas se pueden elegir de 9 x 8 : 2 = 36 formas.',
            '36 x 36 = 1296. (204 de ellos son cuadrados).',
            '1296 rectángulos.',
        ],
    },
    hi: {
        text: '8 गुणा 8 खानों वाली शतरंज की बिसात पर, रेखाओं के साथ-साथ चलकर कितने आयत मिल सकते हैं? वर्ग भी आयत गिने जाते हैं, और पूरी बिसात भी।',
        unit: 'आयत',
        steps: [
            'एक आयत 9 आड़ी रेखाओं में से 2 और 9 खड़ी रेखाओं में से 2 चुनने से तय होता है।',
            '9 में से 2 रेखाएँ 9 x 8 : 2 = 36 तरीकों से चुनी जा सकती हैं।',
            '36 x 36 = 1296। (उनमें से 204 वर्ग हैं।)',
            '1296 आयत।',
        ],
    },
    ro: {
        text: 'Câte dreptunghiuri poți găsi pe o tablă de șah de 8 pe 8 pătrățele, urmând liniile? Și pătratele se socotesc dreptunghiuri, la fel și toată tabla.',
        unit: 'dreptunghiuri',
        steps: [
            'Un dreptunghi e stabilit alegând 2 din cele 9 linii orizontale și 2 din cele 9 linii verticale.',
            '2 din 9 linii se pot alege în 9 x 8 : 2 = 36 de feluri.',
            '36 x 36 = 1296. (204 dintre ele sunt pătrate.)',
            '1296 de dreptunghiuri.',
        ],
    },
    de: {
        text: 'Wie viele Rechtecke findest du auf einem Schachbrett mit 8 mal 8 Feldern, wenn du den Linien folgst? Quadrate zählen auch als Rechtecke, und das ganze Brett ebenso.',
        unit: 'Rechtecke',
        steps: [
            'Ein Rechteck ist festgelegt, wenn man 2 der 9 waagrechten und 2 der 9 senkrechten Linien wählt.',
            '2 von 9 Linien kann man auf 9 x 8 : 2 = 36 Arten wählen.',
            '36 x 36 = 1296. (204 davon sind Quadrate.)',
            '1296 Rechtecke.',
        ],
    },
};
