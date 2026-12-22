// Retold from "Amusements in Mathematics" by H. E. Dudeney (1917), puzzle 115. Public domain.
export default {
    answer: 2592,
    en: {
        text: 'A printer had to print "5 to the power 4 times 2 to the power 3" (5 x 5 x 5 x 5 x 2 x 2 x 2 = 5000) but printed the four digits side by side: 5423, which is wrong. Find four digits a, b, c, d where a to the power b times c to the power d equals the number abcd written side by side, so the mistake does not matter.',
        unit: '(number)',
        steps: [
            'The number abcd is at most 9999, so the powers must stay small.',
            'Try 2, 5, 9, 2: 2 x 2 x 2 x 2 x 2 = 32 and 9 x 9 = 81.',
            '32 x 81 = 2592: the same digits, side by side. It is the only answer.',
            '2592.',
        ],
    },
    zh: {
        text: '印刷工人要印“5的4次方乘2的3次方”（5 x 5 x 5 x 5 x 2 x 2 x 2 = 5000），却把四个数字并排印成了5423，这是错的。找出四个数字 a、b、c、d，使 a 的 b 次方乘 c 的 d 次方正好等于并排写的 abcd，这样印错也没关系。',
        unit: '（数）',
        steps: [
            'abcd 最多是9999，所以乘方不能太大。',
            '试试 2、5、9、2：2 x 2 x 2 x 2 x 2 = 32，9 x 9 = 81。',
            '32 x 81 = 2592：正好是这几个数字并排。这是唯一的答案。',
            '2592。',
        ],
    },
    es: {
        text: 'Un impresor tenía que imprimir «5 elevado a 4 por 2 elevado a 3» (5 x 5 x 5 x 5 x 2 x 2 x 2 = 5000), pero imprimió las cuatro cifras juntas: 5423, que está mal. Encuentra cuatro cifras a, b, c, d tales que a elevado a b por c elevado a d sea igual al número abcd escrito con las cifras juntas, para que el error no importe.',
        unit: '(número)',
        steps: [
            'El número abcd es como mucho 9999, así que las potencias tienen que ser pequeñas.',
            'Prueba 2, 5, 9, 2: 2 x 2 x 2 x 2 x 2 = 32 y 9 x 9 = 81.',
            '32 x 81 = 2592: las mismas cifras, juntas. Es la única respuesta.',
            '2592.',
        ],
    },
    hi: {
        text: 'एक छापने वाले को "5 की घात 4 गुणा 2 की घात 3" (5 x 5 x 5 x 5 x 2 x 2 x 2 = 5000) छापना था, पर उसने चारों अंक पास-पास छाप दिए: 5423, जो ग़लत है। चार अंक a, b, c, d खोजो कि a की घात b गुणा c की घात d, पास-पास लिखी संख्या abcd के बराबर हो, ताकि ग़लती से फ़र्क न पड़े।',
        unit: '(संख्या)',
        steps: [
            'संख्या abcd ज़्यादा से ज़्यादा 9999 है, तो घातें छोटी रहनी चाहिए।',
            '2, 5, 9, 2 आज़माओ: 2 x 2 x 2 x 2 x 2 = 32 और 9 x 9 = 81।',
            '32 x 81 = 2592: वही अंक, पास-पास। यही एक जवाब है।',
            '2592।',
        ],
    },
    ro: {
        text: 'Un tipograf trebuia să tipărească „5 la puterea 4 ori 2 la puterea 3” (5 x 5 x 5 x 5 x 2 x 2 x 2 = 5000), dar a tipărit cele patru cifre una lângă alta: 5423, ceea ce e greșit. Găsește patru cifre a, b, c, d astfel încât a la puterea b ori c la puterea d să fie egal cu numărul abcd scris cu cifrele alăturate, ca greșeala să nu conteze.',
        unit: '(numărul)',
        steps: [
            'Numărul abcd e cel mult 9999, deci puterile trebuie să rămână mici.',
            'Încearcă 2, 5, 9, 2: 2 x 2 x 2 x 2 x 2 = 32 și 9 x 9 = 81.',
            '32 x 81 = 2592: aceleași cifre, alăturate. E singurul răspuns.',
            '2592.',
        ],
    },
    de: {
        text: 'Ein Drucker sollte „5 hoch 4 mal 2 hoch 3“ drucken (5 x 5 x 5 x 5 x 2 x 2 x 2 = 5000), druckte aber die vier Ziffern nebeneinander: 5423, und das ist falsch. Finde vier Ziffern a, b, c, d, bei denen a hoch b mal c hoch d gleich der Zahl abcd mit nebeneinander geschriebenen Ziffern ist, sodass der Fehler keine Rolle spielt.',
        unit: '(Zahl)',
        steps: [
            'Die Zahl abcd ist höchstens 9999, also müssen die Potenzen klein bleiben.',
            'Probiere 2, 5, 9, 2: 2 x 2 x 2 x 2 x 2 = 32 und 9 x 9 = 81.',
            '32 x 81 = 2592: dieselben Ziffern nebeneinander. Das ist die einzige Lösung.',
            '2592.',
        ],
    },
};
