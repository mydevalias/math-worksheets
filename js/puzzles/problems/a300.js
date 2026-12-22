// Retold from "Amusements in Mathematics" by H. E. Dudeney (1917), puzzle 300. Public domain.
export default {
    answer: 92,
    en: {
        text: 'In how many ways can you put 8 queens on a chessboard so that no queen attacks another? (A queen attacks along her row, her column and both diagonals.) Count turned and mirrored boards as different.',
        unit: 'ways',
        steps: [
            'There must be exactly one queen in every row and every column, and at most one on every diagonal.',
            'Place them row by row, and go back whenever a new queen would be attacked.',
            'There are 12 really different solutions; turning and mirroring the board makes most of them into 8 (one of them only into 4): 11 x 8 + 4 = 92.',
            '92 ways.',
        ],
    },
    zh: {
        text: '在国际象棋棋盘上放8个后，使任何两个后都不能互相攻击，有多少种放法？（后攻击它所在的行、列和两条斜线。）把棋盘转过来或镜像后得到的算不同的放法。',
        unit: '种',
        steps: [
            '每一行和每一列都必须正好有一个后，每条斜线上最多一个。',
            '一行一行地放，新放的后会被攻击时就退回去重试。',
            '本质不同的解有12个；旋转和镜像让其中大多数变成8个（有一个只变成4个）：11 x 8 + 4 = 92。',
            '92种。',
        ],
    },
    es: {
        text: '¿De cuántas formas puedes poner 8 reinas en un tablero de ajedrez sin que ninguna ataque a otra? (Una reina ataca por su fila, su columna y sus dos diagonales). Cuenta como distintos los tableros girados o reflejados.',
        unit: 'formas',
        steps: [
            'Tiene que haber exactamente una reina en cada fila y cada columna, y como mucho una en cada diagonal.',
            'Colócalas fila a fila y vuelve atrás cuando una nueva reina quede atacada.',
            'Hay 12 soluciones de verdad distintas; girar y reflejar el tablero convierte la mayoría en 8 (una solo en 4): 11 x 8 + 4 = 92.',
            '92 formas.',
        ],
    },
    hi: {
        text: 'शतरंज की बिसात पर 8 वज़ीर कितने तरीकों से रखे जा सकते हैं कि कोई वज़ीर दूसरे पर हमला न करे? (वज़ीर अपनी पंक्ति, अपने स्तंभ और दोनों तिरछी लाइनों में हमला करता है।) घुमाई या उलटी बिसात को अलग गिनो।',
        unit: 'तरीके',
        steps: [
            'हर पंक्ति और हर स्तंभ में ठीक एक वज़ीर, और हर तिरछी लाइन में ज़्यादा से ज़्यादा एक।',
            'पंक्ति-दर-पंक्ति रखो, और जब नए वज़ीर पर हमला हो तो पीछे लौटो।',
            'सच में अलग हल 12 हैं; बिसात घुमाने और उलटने से उनमें से ज़्यादातर 8 बनते हैं (एक सिर्फ़ 4): 11 x 8 + 4 = 92।',
            '92 तरीके।',
        ],
    },
    ro: {
        text: 'În câte feluri poți pune 8 regine pe o tablă de șah astfel încât nicio regină să nu atace alta? (O regină atacă pe rândul ei, pe coloana ei și pe ambele diagonale.) Socotește tablele rotite sau oglindite ca diferite.',
        unit: 'feluri',
        steps: [
            'Trebuie să fie exact o regină pe fiecare rând și pe fiecare coloană, și cel mult una pe fiecare diagonală.',
            'Așază-le rând cu rând și întoarce-te ori de câte ori o regină nouă ar fi atacată.',
            'Sunt 12 soluții cu adevărat diferite; rotirea și oglindirea tablei fac din cele mai multe 8 (dintr-una doar 4): 11 x 8 + 4 = 92.',
            '92 de feluri.',
        ],
    },
    de: {
        text: 'Auf wie viele Arten kann man 8 Damen so auf ein Schachbrett stellen, dass keine Dame eine andere angreift? (Eine Dame greift entlang ihrer Reihe, ihrer Spalte und beider Diagonalen an.) Zähle gedrehte und gespiegelte Bretter als verschieden.',
        unit: 'Arten',
        steps: [
            'In jeder Reihe und jeder Spalte muss genau eine Dame stehen, und auf jeder Diagonale höchstens eine.',
            'Stelle sie Reihe für Reihe auf und geh zurück, sobald eine neue Dame angegriffen würde.',
            'Es gibt 12 wirklich verschiedene Lösungen; Drehen und Spiegeln macht aus den meisten 8 (aus einer nur 4): 11 x 8 + 4 = 92.',
            '92 Arten.',
        ],
    },
};
