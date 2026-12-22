// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2535.
export default {
    sums: ['2 x 8 = 16', '16 - 2 = 14', '14 x 50 : 100 = 7', '14 - 7 = 7', '7 - 2 = 5'],
    en: {
        text: 'Emma buys 2 pies and cuts each one into 8 slices. She eats 1 slice of each pie, so 2 slices. Her family eats 50% of the rest. In the evening 2 people eat one more slice each. How many slices are left?',
        steps: ['All the slices', 'After Emma eats', 'Slices her family eats', 'After the family eats', 'Slices that are left'],
        unit: 'slices',
    },
    zh: {
        text: '艾玛买了2个馅饼，每个切成8块。她每个馅饼吃1块，一共吃2块。家人吃了剩下的50%。晚上又有2个人每人吃了一块。还剩多少块？',
        steps: ['所有的块数', '艾玛吃完以后', '家人吃的', '家人吃完以后', '剩下的块数'],
        unit: '块',
    },
    es: {
        text: 'Emma compra 2 tartas y corta cada una en 8 trozos. Come 1 trozo de cada tarta, o sea, 2 trozos. Su familia come el 50% del resto. Por la noche, 2 personas comen un trozo más cada una. ¿Cuántos trozos quedan?',
        steps: ['Todos los trozos', 'Después de comer Emma', 'Trozos que come la familia', 'Después de comer la familia', 'Trozos que quedan'],
        unit: 'trozos',
    },
    hi: {
        text: 'एमा 2 केक खरीदती है और हर एक के 8 टुकड़े करती है। वह हर केक का 1 टुकड़ा खाती है, यानी 2 टुकड़े। उसका परिवार बाकी का 50% खाता है। शाम को 2 लोग एक-एक टुकड़ा और खाते हैं। कितने टुकड़े बचे?',
        steps: ['सारे टुकड़े', 'एमा के खाने के बाद', 'परिवार के खाए टुकड़े', 'परिवार के खाने के बाद', 'बचे हुए टुकड़े'],
        unit: 'टुकड़े',
    },
    ro: {
        text: 'Emma cumpără 2 plăcinte și o taie pe fiecare în 8 felii. Mănâncă 1 felie din fiecare, adică 2 felii. Familia ei mănâncă 50% din rest. Seara, 2 persoane mai mănâncă câte o felie. Câte felii rămân?',
        steps: ['Toate feliile', 'După ce mănâncă Emma', 'Feliile mâncate de familie', 'După ce mănâncă familia', 'Feliile rămase'],
        unit: 'felii',
    },
    de: {
        text: 'Emma kauft 2 Kuchen und schneidet jeden in 8 Stücke. Sie isst von jedem Kuchen 1 Stück, also 2 Stücke. Ihre Familie isst 50% vom Rest. Am Abend essen 2 Leute noch je ein Stück. Wie viele Stücke sind übrig?',
        steps: ['Alle Stücke', 'Nachdem Emma gegessen hat', 'Stücke, die die Familie isst', 'Nachdem die Familie gegessen hat', 'Stücke, die übrig sind'],
        unit: 'Stücke',
    },
};
