// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 7247.
export default {
    sums: ['6 x 20 = 120', '2 x 20 = 40', '120 + 40 = 160', '120 : 2 = 60', '2 x 40 = 80', '60 + 80 = 140', '160 - 140 = 20'],
    en: {
        text: 'On 6 days of the week a big bell rings 20 times a day. On Sunday it rings twice as often. A small bell rings half as often as the big bell on the 6 days. On Sunday it rings twice as often as the big bell on Sunday. How many more times does the big bell ring in the whole week?',
        steps: ['Big bell on the 6 days', 'Big bell on Sunday', 'Big bell in the week', 'Small bell on the 6 days', 'Small bell on Sunday', 'Small bell in the week', 'The difference'],
        unit: 'times',
    },
    zh: {
        text: '一口大钟一周有6天每天响20次，星期天响的次数是平时一天的两倍。一口小钟在那6天响的次数是大钟的一半，星期天响的次数是大钟星期天的两倍。一整周大钟比小钟多响多少次？',
        steps: ['大钟6天响的次数', '大钟星期天响的次数', '大钟一周的次数', '小钟6天响的次数', '小钟星期天响的次数', '小钟一周的次数', '相差多少'],
        unit: '次',
    },
    es: {
        text: 'Una campana grande suena 20 veces al día 6 días de la semana. El domingo suena el doble que un día normal. Una campana pequeña suena la mitad que la grande en esos 6 días. El domingo suena el doble que la grande ese domingo. ¿Cuántas veces más suena la grande en toda la semana?',
        steps: ['La grande en los 6 días', 'La grande el domingo', 'La grande en la semana', 'La pequeña en los 6 días', 'La pequeña el domingo', 'La pequeña en la semana', 'La diferencia'],
        unit: 'veces',
    },
    hi: {
        text: 'एक बड़ी घंटी हफ़्ते के 6 दिन रोज़ 20 बार बजती है। रविवार को वह दुगुनी बार बजती है। एक छोटी घंटी उन 6 दिनों में बड़ी घंटी से आधी बार बजती है। रविवार को वह बड़ी घंटी के रविवार से दुगुनी बार बजती है। पूरे हफ़्ते में बड़ी घंटी कितनी बार ज़्यादा बजती है?',
        steps: ['बड़ी घंटी 6 दिनों में', 'बड़ी घंटी रविवार को', 'बड़ी घंटी पूरे हफ़्ते में', 'छोटी घंटी 6 दिनों में', 'छोटी घंटी रविवार को', 'छोटी घंटी पूरे हफ़्ते में', 'दोनों का अंतर'],
        unit: 'बार',
    },
    ro: {
        text: 'Un clopot mare bate de 20 de ori pe zi în 6 zile din săptămână. Duminica bate de două ori mai mult decât într-o zi obișnuită. Un clopot mic bate în cele 6 zile de două ori mai rar decât cel mare. Duminica bate de două ori mai mult decât cel mare duminica. De câte ori bate mai mult clopotul mare în toată săptămâna?',
        steps: ['Cel mare în cele 6 zile', 'Cel mare duminica', 'Cel mare în săptămână', 'Cel mic în cele 6 zile', 'Cel mic duminica', 'Cel mic în săptămână', 'Diferența'],
        unit: 'ori',
    },
    de: {
        text: 'An 6 Tagen der Woche läutet eine große Glocke 20-mal am Tag. Am Sonntag läutet sie doppelt so oft. Eine kleine Glocke läutet an den 6 Tagen halb so oft wie die große. Am Sonntag läutet sie doppelt so oft wie die große am Sonntag. Wie viele Male läutet die große Glocke in der ganzen Woche mehr?',
        steps: ['Große Glocke an den 6 Tagen', 'Große Glocke am Sonntag', 'Große Glocke in der Woche', 'Kleine Glocke an den 6 Tagen', 'Kleine Glocke am Sonntag', 'Kleine Glocke in der Woche', 'Der Unterschied'],
        unit: 'Mal',
    },
};
