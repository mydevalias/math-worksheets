// Retold from "Amusements in Mathematics" by H. E. Dudeney (1917), puzzle 345. Public domain.
export default {
    answer: 2100,
    en: {
        text: 'Two pawns stand on different columns of a chessboard. Each must go 6 squares forward to reach the end. A pawn\'s first move may be 1 or 2 squares; after that it moves 1 square at a time. You may move either pawn on any turn. In how many different orders of moves can both pawns reach the end?',
        unit: 'ways',
        steps: [
            'Each pawn needs 6 moves, or 5 if its first move is 2 squares.',
            'Both need 6: choose which 6 of the 12 moves belong to the first pawn: 924 ways. One needs 6 and the other 5: 462 ways, and that happens twice.',
            'Both need 5: choose 5 of 10 moves: 252 ways.',
            '924 + 462 + 462 + 252 = 2100 ways.',
        ],
    },
    zh: {
        text: '国际象棋棋盘上两个兵在不同的列。每个兵都要向前走6格才到头。兵的第一步可以走1格或2格；以后每次走1格。每一步可以走任何一个兵。两个兵都走到头，一共有多少种不同的走法顺序？',
        unit: '种',
        steps: [
            '每个兵要走6步，如果第一步走2格就是5步。',
            '两个都走6步：从12步里选出哪6步属于第一个兵：924种。一个6步一个5步：462种，这种情况有两次。',
            '两个都走5步：从10步里选5步：252种。',
            '924 + 462 + 462 + 252 = 2100 种。',
        ],
    },
    es: {
        text: 'Dos peones están en columnas distintas de un tablero de ajedrez. Cada uno tiene que avanzar 6 casillas para llegar al final. El primer movimiento de un peón puede ser de 1 o 2 casillas; después avanza de 1 en 1. En cada turno puedes mover cualquiera de los dos. ¿En cuántos órdenes distintos de movimientos pueden llegar los dos al final?',
        unit: 'formas',
        steps: [
            'Cada peón necesita 6 movimientos, o 5 si el primero es de 2 casillas.',
            'Los dos necesitan 6: elige cuáles 6 de los 12 movimientos son del primer peón: 924 formas. Uno necesita 6 y el otro 5: 462 formas, y eso pasa dos veces.',
            'Los dos necesitan 5: elige 5 de 10 movimientos: 252 formas.',
            '924 + 462 + 462 + 252 = 2100 formas.',
        ],
    },
    hi: {
        text: 'शतरंज की बिसात पर दो प्यादे अलग-अलग स्तंभों में हैं। हर एक को अंत तक पहुँचने के लिए 6 खाने आगे जाना है। प्यादे की पहली चाल 1 या 2 खाने की हो सकती है; उसके बाद वह 1-1 खाना चलता है। किसी भी बारी में तुम कोई भी प्यादा चला सकते हो। दोनों प्यादे कितने अलग चाल-क्रमों में अंत तक पहुँच सकते हैं?',
        unit: 'तरीके',
        steps: [
            'हर प्यादे को 6 चालें चाहिए, या 5 अगर पहली चाल 2 खाने की हो।',
            'दोनों को 6: 12 चालों में से कौन-सी 6 पहले प्यादे की हैं, चुनो: 924 तरीके। एक को 6 और दूसरे को 5: 462 तरीके, और ऐसा दो बार होता है।',
            'दोनों को 5: 10 चालों में से 5 चुनो: 252 तरीके।',
            '924 + 462 + 462 + 252 = 2100 तरीके।',
        ],
    },
    ro: {
        text: 'Doi pioni stau pe coloane diferite ale unei table de șah. Fiecare trebuie să înainteze 6 pătrate ca să ajungă la capăt. Prima mutare a unui pion poate fi de 1 sau 2 pătrate; după aceea merge câte 1. La fiecare mutare poți muta oricare pion. În câte ordini diferite de mutări pot ajunge amândoi la capăt?',
        unit: 'feluri',
        steps: [
            'Fiecare pion are nevoie de 6 mutări, sau de 5 dacă prima e de 2 pătrate.',
            'Amândoi au nevoie de 6: alege care 6 din cele 12 mutări sunt ale primului pion: 924 de feluri. Unul are nevoie de 6, celălalt de 5: 462 de feluri, și asta se întâmplă de două ori.',
            'Amândoi au nevoie de 5: alege 5 din 10 mutări: 252 de feluri.',
            '924 + 462 + 462 + 252 = 2100 de feluri.',
        ],
    },
    de: {
        text: 'Zwei Bauern stehen auf verschiedenen Spalten eines Schachbretts. Jeder muss 6 Felder vorrücken, um ans Ende zu kommen. Der erste Zug eines Bauern darf 1 oder 2 Felder weit sein, danach zieht er je 1 Feld. Du darfst in jedem Zug einen beliebigen der beiden ziehen. In wie vielen verschiedenen Zugfolgen können beide ans Ende kommen?',
        unit: 'Arten',
        steps: [
            'Jeder Bauer braucht 6 Züge, oder 5, wenn sein erster Zug 2 Felder weit ist.',
            'Beide brauchen 6: Wähle, welche 6 der 12 Züge dem ersten Bauern gehören: 924 Arten. Einer braucht 6, der andere 5: 462 Arten, und das zweimal.',
            'Beide brauchen 5: Wähle 5 von 10 Zügen: 252 Arten.',
            '924 + 462 + 462 + 252 = 2100 Arten.',
        ],
    },
};
