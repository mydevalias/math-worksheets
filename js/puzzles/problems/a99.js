// Retold from "Amusements in Mathematics" by H. E. Dudeney (1917), puzzle 99. Public domain.
export default {
    answer: 3000,
    en: {
        text: 'A string has 33 pearls. The middle one is the biggest. Starting from one end, each pearl is worth 100 dollars more than the one before, up to the middle pearl. From the other end, each is worth 150 dollars more than the one before, up to the middle pearl. The whole string is worth 65000 dollars. What is the middle pearl worth?',
        unit: 'dollars',
        steps: [
            'There are 16 pearls on each side of the middle one. Call the middle pearl\'s value P.',
            'On one side the pearls are worth P - 100, P - 200, ..., P - 1600: 16 x P - 100 x 136. On the other side: 16 x P - 150 x 136. (1 + 2 + ... + 16 = 136.)',
            'All 33: 33 x P - 250 x 136 = 33 x P - 34000 = 65000, so 33 x P = 99000.',
            'P = 99000 : 33 = 3000 dollars.',
        ],
    },
    zh: {
        text: '一串项链有33颗珍珠，中间那颗最大。从一端开始，每颗珍珠比前一颗贵100元，一直到中间那颗。从另一端开始，每颗比前一颗贵150元，也到中间那颗。整串项链值65000元。中间那颗珍珠值多少元？',
        unit: '元',
        steps: [
            '中间那颗两边各有16颗。设中间那颗值 P。',
            '一边的珍珠值 P - 100、P - 200……P - 1600：16 x P - 100 x 136。另一边：16 x P - 150 x 136。（1 + 2 + ... + 16 = 136。）',
            '全部33颗：33 x P - 250 x 136 = 33 x P - 34000 = 65000，所以 33 x P = 99000。',
            'P = 99000 : 33 = 3000 元。',
        ],
    },
    es: {
        text: 'Un collar tiene 33 perlas. La del medio es la más grande. Desde un extremo, cada perla vale 100 euros más que la anterior, hasta la del medio. Desde el otro extremo, cada una vale 150 euros más que la anterior, hasta la del medio. Todo el collar vale 65000 euros. ¿Cuánto vale la perla del medio?',
        unit: 'euros',
        steps: [
            'Hay 16 perlas a cada lado de la del medio. Llama P al valor de la perla del medio.',
            'En un lado las perlas valen P - 100, P - 200, ..., P - 1600: 16 x P - 100 x 136. En el otro: 16 x P - 150 x 136. (1 + 2 + ... + 16 = 136).',
            'Las 33: 33 x P - 250 x 136 = 33 x P - 34000 = 65000, así que 33 x P = 99000.',
            'P = 99000 : 33 = 3000 euros.',
        ],
    },
    hi: {
        text: 'एक माला में 33 मोती हैं। बीच वाला सबसे बड़ा है। एक सिरे से शुरू करें तो हर मोती पिछले से 100 रुपये महँगा है, बीच वाले तक। दूसरे सिरे से हर मोती पिछले से 150 रुपये महँगा है, बीच वाले तक। पूरी माला 65000 रुपये की है। बीच वाला मोती कितने का है?',
        unit: 'रुपये',
        steps: [
            'बीच वाले के दोनों ओर 16-16 मोती हैं। बीच वाले मोती की क़ीमत P कहो।',
            'एक ओर मोती P - 100, P - 200, ..., P - 1600 के हैं: 16 x P - 100 x 136। दूसरी ओर: 16 x P - 150 x 136। (1 + 2 + ... + 16 = 136।)',
            'सारे 33: 33 x P - 250 x 136 = 33 x P - 34000 = 65000, तो 33 x P = 99000।',
            'P = 99000 : 33 = 3000 रुपये।',
        ],
    },
    ro: {
        text: 'Un șirag are 33 de perle. Cea din mijloc e cea mai mare. Începând de la un capăt, fiecare perlă valorează cu 100 de lei mai mult decât cea dinainte, până la perla din mijloc. De la celălalt capăt, fiecare valorează cu 150 de lei mai mult decât cea dinainte, tot până la perla din mijloc. Tot șiragul valorează 65000 de lei. Cât valorează perla din mijloc?',
        unit: 'lei',
        steps: [
            'Sunt câte 16 perle de fiecare parte a celei din mijloc. Numește P valoarea perlei din mijloc.',
            'Pe o parte perlele valorează P - 100, P - 200, ..., P - 1600: 16 x P - 100 x 136. Pe cealaltă: 16 x P - 150 x 136. (1 + 2 + ... + 16 = 136.)',
            'Toate 33: 33 x P - 250 x 136 = 33 x P - 34000 = 65000, deci 33 x P = 99000.',
            'P = 99000 : 33 = 3000 de lei.',
        ],
    },
    de: {
        text: 'Eine Kette hat 33 Perlen. Die mittlere ist die größte. Von einem Ende aus ist jede Perle 100 Euro mehr wert als die vorige, bis zur mittleren. Vom anderen Ende aus ist jede 150 Euro mehr wert als die vorige, bis zur mittleren. Die ganze Kette ist 65000 Euro wert. Was ist die mittlere Perle wert?',
        unit: 'Euro',
        steps: [
            'Auf jeder Seite der mittleren Perle liegen 16 Perlen. Nenne den Wert der mittleren Perle P.',
            'Auf einer Seite sind die Perlen P - 100, P - 200, ..., P - 1600 wert: 16 x P - 100 x 136. Auf der anderen: 16 x P - 150 x 136. (1 + 2 + ... + 16 = 136.)',
            'Alle 33: 33 x P - 250 x 136 = 33 x P - 34000 = 65000, also 33 x P = 99000.',
            'P = 99000 : 33 = 3000 Euro.',
        ],
    },
};
