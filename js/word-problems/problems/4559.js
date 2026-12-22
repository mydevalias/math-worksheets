// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4559.
export default {
    sums: ['16 : 4 = 4', '16 - 4 = 12', '12 : 4 = 3', '12 - 3 = 9', '2 x 2 = 4', '9 - 4 = 5'],
    en: {
        text: 'A pizza is cut into 16 slices. In the evening a family eats one fourth of it. The next day Max eats one fourth of the rest. Then 2 children eat 2 slices each. How many slices are left?',
        steps: ['Eaten in the evening', 'Left after the evening', 'Slices Max eats', 'Left after Max', 'Slices the 2 children eat', 'Left in the end'],
        unit: 'slices',
    },
    zh: {
        text: '一个比萨切成16块。晚上一家人吃了四分之一。第二天马克斯吃了剩下的四分之一。然后2个孩子每人吃了2块。还剩多少块？',
        steps: ['晚上吃的', '晚上以后剩下的', '马克斯吃的', '马克斯吃完剩下的', '2个孩子吃的', '最后剩下的'],
        unit: '块',
    },
    es: {
        text: 'Una pizza está cortada en 16 trozos. Por la noche una familia come un cuarto. Al día siguiente Max come un cuarto del resto. Luego 2 niños comen 2 trozos cada uno. ¿Cuántos trozos quedan?',
        steps: ['Comidos por la noche', 'Quedan después de la noche', 'Trozos que come Max', 'Quedan después de Max', 'Trozos de los 2 niños', 'Quedan al final'],
        unit: 'trozos',
    },
    hi: {
        text: 'एक पिज़्ज़ा के 16 टुकड़े हैं। शाम को परिवार उसका एक चौथाई खाता है। अगले दिन मैक्स बाकी का एक चौथाई खाता है। फिर 2 बच्चे 2-2 टुकड़े खाते हैं। कितने टुकड़े बचे?',
        steps: ['शाम को खाए', 'शाम के बाद बचे', 'मैक्स के खाए टुकड़े', 'मैक्स के बाद बचे', '2 बच्चों के खाए टुकड़े', 'आखिर में बचे'],
        unit: 'टुकड़े',
    },
    ro: {
        text: 'O pizza este tăiată în 16 felii. Seara, o familie mănâncă un sfert din ea. A doua zi, Max mănâncă un sfert din rest. Apoi 2 copii mănâncă câte 2 felii. Câte felii rămân?',
        steps: ['Mâncate seara', 'Rămase după seară', 'Feliile mâncate de Max', 'Rămase după Max', 'Feliile celor 2 copii', 'Rămase la sfârșit'],
        unit: 'felii',
    },
    de: {
        text: 'Eine Pizza ist in 16 Stücke geschnitten. Am Abend isst eine Familie ein Viertel davon. Am nächsten Tag isst Max ein Viertel vom Rest. Dann essen 2 Kinder je 2 Stücke. Wie viele Stücke sind übrig?',
        steps: ['Am Abend gegessen', 'Nach dem Abend übrig', 'Stücke, die Max isst', 'Nach Max übrig', 'Stücke der 2 Kinder', 'Am Ende übrig'],
        unit: 'Stücke',
    },
};
