// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2029.
export default {
    sums: ['200 : 2 = 100', '100 + 200 = 300', '300 : 4 x 3 = 225', '300 - 225 = 75', '75 + 300 = 375', '375 - 150 = 225'],
    en: {
        text: 'A shop buys 200 rings. That is twice as many as it already has. It sells 3/4 of all its rings. Then it buys 300 more rings and sells 150. How many rings does it have now?',
        steps: ['Rings it had at first', 'After it buys 200', 'Rings it sells first', 'Rings that are left', 'After it buys 300 more', 'Rings it has now'],
        unit: 'rings',
    },
    zh: {
        text: '一家商店买进200枚戒指，是店里原有戒指的两倍。它卖掉了所有戒指的3/4，后来又买进300枚，卖掉150枚。商店现在有多少枚戒指？',
        steps: ['原有的戒指', '买进200枚以后', '第一次卖掉的戒指', '剩下的戒指', '又买进300枚以后', '现在的戒指'],
        unit: '枚戒指',
    },
    es: {
        text: 'Una tienda compra 200 anillos. Eso es el doble de los que ya tenía. Vende 3/4 de todos sus anillos. Luego compra 300 más y vende 150. ¿Cuántos anillos tiene ahora?',
        steps: ['Anillos que tenía al principio', 'Después de comprar 200', 'Anillos que vende primero', 'Anillos que quedan', 'Después de comprar 300 más', 'Anillos que tiene ahora'],
        unit: 'anillos',
    },
    hi: {
        text: 'एक दुकान 200 अँगूठियाँ खरीदती है। यह उसके पास पहले से रखी अँगूठियों का दुगुना है। वह अपनी सारी अँगूठियों का 3/4 बेच देती है। फिर वह 300 और खरीदती है और 150 बेचती है। अब उसके पास कितनी अँगूठियाँ हैं?',
        steps: ['शुरू की अँगूठियाँ', '200 खरीदने के बाद', 'पहले बेची हुई अँगूठियाँ', 'बची हुई अँगूठियाँ', '300 और खरीदने के बाद', 'अब की अँगूठियाँ'],
        unit: 'अँगूठियाँ',
    },
    ro: {
        text: 'Un magazin cumpără 200 de inele. Asta înseamnă de două ori mai multe decât avea deja. Vinde 3/4 din toate inelele. Apoi mai cumpără 300 de inele și vinde 150. Câte inele are acum?',
        steps: ['Inelele de la început', 'După ce cumpără 200', 'Inelele vândute prima dată', 'Inelele rămase', 'După ce mai cumpără 300', 'Inelele de acum'],
        unit: 'inele',
    },
    de: {
        text: 'Ein Laden kauft 200 Ringe. Das sind doppelt so viele, wie er schon hat. Er verkauft 3/4 aller Ringe. Dann kauft er noch 300 Ringe und verkauft 150. Wie viele Ringe hat er jetzt?',
        steps: ['Ringe am Anfang', 'Nachdem er 200 gekauft hat', 'Ringe, die er zuerst verkauft', 'Ringe, die übrig sind', 'Nachdem er 300 gekauft hat', 'Ringe, die er jetzt hat'],
        unit: 'Ringe',
    },
};
