// Retold from "Amusements in Mathematics" by H. E. Dudeney (1917), puzzle 295. Public domain.
export default {
    answer: 40320,
    en: {
        text: 'In how many ways can you put 8 rooks on a chessboard so that no rook attacks another? (A rook attacks along its row and its column.)',
        unit: 'ways',
        steps: [
            'There must be exactly one rook in every row and every column.',
            'The rook in the first row can go on 8 squares, the one in the second row on the 7 columns still free, then 6, and so on.',
            '8 x 7 x 6 x 5 x 4 x 3 x 2 x 1 = 40320.',
            '40320 ways.',
        ],
    },
    zh: {
        text: '在国际象棋棋盘上放8个车，使任何两个车都不能互相攻击，有多少种放法？（车攻击它所在的行和列。）',
        unit: '种',
        steps: [
            '每一行和每一列都必须正好有一个车。',
            '第一行的车可以放8个格，第二行的车放在剩下的7列，然后6列，依此类推。',
            '8 x 7 x 6 x 5 x 4 x 3 x 2 x 1 = 40320。',
            '40320种。',
        ],
    },
    es: {
        text: '¿De cuántas formas puedes poner 8 torres en un tablero de ajedrez sin que ninguna ataque a otra? (Una torre ataca a lo largo de su fila y de su columna).',
        unit: 'formas',
        steps: [
            'Tiene que haber exactamente una torre en cada fila y en cada columna.',
            'La torre de la primera fila puede ir en 8 casillas, la de la segunda en las 7 columnas libres, luego 6, y así.',
            '8 x 7 x 6 x 5 x 4 x 3 x 2 x 1 = 40320.',
            '40320 formas.',
        ],
    },
    hi: {
        text: 'शतरंज की बिसात पर 8 हाथी कितने तरीकों से रखे जा सकते हैं कि कोई हाथी दूसरे पर हमला न करे? (हाथी अपनी पंक्ति और अपने स्तंभ में हमला करता है।)',
        unit: 'तरीके',
        steps: [
            'हर पंक्ति और हर स्तंभ में ठीक एक हाथी होना चाहिए।',
            'पहली पंक्ति का हाथी 8 खानों पर जा सकता है, दूसरी का बचे 7 स्तंभों पर, फिर 6, वगैरह।',
            '8 x 7 x 6 x 5 x 4 x 3 x 2 x 1 = 40320।',
            '40320 तरीके।',
        ],
    },
    ro: {
        text: 'În câte feluri poți pune 8 turnuri pe o tablă de șah astfel încât niciun turn să nu atace altul? (Un turn atacă pe rândul și pe coloana lui.)',
        unit: 'feluri',
        steps: [
            'Trebuie să fie exact un turn pe fiecare rând și pe fiecare coloană.',
            'Turnul de pe primul rând poate sta pe 8 pătrate, cel de pe al doilea pe cele 7 coloane libere, apoi 6 și tot așa.',
            '8 x 7 x 6 x 5 x 4 x 3 x 2 x 1 = 40320.',
            '40320 de feluri.',
        ],
    },
    de: {
        text: 'Auf wie viele Arten kann man 8 Türme so auf ein Schachbrett stellen, dass kein Turm einen anderen angreift? (Ein Turm greift entlang seiner Reihe und seiner Spalte an.)',
        unit: 'Arten',
        steps: [
            'In jeder Reihe und jeder Spalte muss genau ein Turm stehen.',
            'Der Turm in der ersten Reihe hat 8 Felder, der in der zweiten die 7 freien Spalten, dann 6 und so weiter.',
            '8 x 7 x 6 x 5 x 4 x 3 x 2 x 1 = 40320.',
            '40320 Arten.',
        ],
    },
};
