// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 6770.
export default {
    sums: ['2 x 30 = 60', '60 - 3 = 57', '57 + 30 = 87'],
    en: {
        text: 'Eva catches 30 fish. Ben catches twice as many, but he puts 3 fish back into the lake. How many fish do they bring home together?',
        steps: ['Fish Ben catches', 'Fish Ben brings home', 'Both together'],
        unit: 'fish',
    },
    zh: {
        text: '伊娃钓到30条鱼，本钓到的是伊娃的两倍，但他把3条放回湖里。他们一共带回家多少条鱼？',
        steps: ['本钓到的鱼', '本带回家的鱼', '两人一共'],
        unit: '条鱼',
    },
    es: {
        text: 'Eva pesca 30 peces. Ben pesca el doble, pero devuelve 3 peces al lago. ¿Cuántos peces llevan a casa entre los dos?',
        steps: ['Peces que pesca Ben', 'Peces que Ben lleva a casa', 'Los dos juntos'],
        unit: 'peces',
    },
    hi: {
        text: 'ईवा 30 मछलियाँ पकड़ती है। बेन दुगुनी पकड़ता है, पर 3 मछलियाँ झील में वापस छोड़ देता है। दोनों मिलाकर कितनी मछलियाँ घर लाते हैं?',
        steps: ['बेन की पकड़ी मछलियाँ', 'बेन जो घर लाता है', 'दोनों मिलाकर'],
        unit: 'मछलियाँ',
    },
    ro: {
        text: 'Eva prinde 30 de pești. Ben prinde de două ori mai mulți, dar pune 3 pești înapoi în lac. Câți pești aduc acasă împreună?',
        steps: ['Peștii prinși de Ben', 'Peștii aduși acasă de Ben', 'Amândoi împreună'],
        unit: 'pești',
    },
    de: {
        text: 'Eva fängt 30 Fische. Ben fängt doppelt so viele, aber er wirft 3 Fische zurück in den See. Wie viele Fische bringen sie zusammen nach Hause?',
        steps: ['Fische, die Ben fängt', 'Fische, die Ben mitbringt', 'Beide zusammen'],
        unit: 'Fische',
    },
};
