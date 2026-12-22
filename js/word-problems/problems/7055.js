// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 7055.
export default {
    sums: ['3 x 48 = 144', '37 + 52 + 49 = 138', '144 - 138 = 6'],
    en: {
        text: 'A bakery bakes bread 3 times a day, 48 loaves each time. Today it sells 37 loaves, then 52, then 49. How many loaves are left?',
        steps: ['Loaves it bakes', 'Loaves it sells', 'Loaves that are left'],
        unit: 'loaves',
    },
    zh: {
        text: '一家面包店每天烤3次面包，每次48个。今天先卖出37个，又卖出52个，再卖出49个。还剩多少个面包？',
        steps: ['烤好的面包', '卖出的面包', '剩下的面包'],
        unit: '个面包',
    },
    es: {
        text: 'Una panadería hornea pan 3 veces al día, 48 panes cada vez. Hoy vende 37 panes, luego 52 y luego 49. ¿Cuántos panes quedan?',
        steps: ['Panes que hornea', 'Panes que vende', 'Panes que quedan'],
        unit: 'panes',
    },
    hi: {
        text: 'एक बेकरी दिन में 3 बार ब्रेड बनाती है, हर बार 48 ब्रेड। आज वह पहले 37, फिर 52 और फिर 49 ब्रेड बेचती है। कितनी ब्रेड बचीं?',
        steps: ['बनी हुई ब्रेड', 'बिकी हुई ब्रेड', 'बची हुई ब्रेड'],
        unit: 'ब्रेड',
    },
    ro: {
        text: 'O brutărie coace pâine de 3 ori pe zi, câte 48 de pâini de fiecare dată. Azi vinde 37 de pâini, apoi 52, apoi 49. Câte pâini rămân?',
        steps: ['Pâinile coapte', 'Pâinile vândute', 'Pâinile rămase'],
        unit: 'pâini',
    },
    de: {
        text: 'Eine Bäckerei backt 3-mal am Tag Brot, jedes Mal 48 Brote. Heute verkauft sie 37 Brote, dann 52, dann 49. Wie viele Brote sind übrig?',
        steps: ['Gebackene Brote', 'Verkaufte Brote', 'Brote, die übrig sind'],
        unit: 'Brote',
    },
};
