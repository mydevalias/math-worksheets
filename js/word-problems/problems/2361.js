// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2361.
export default {
    sums: ['2 x 2 = 4', '74 + 4 + 42 = 120', '120 - 100 = 20', '20 x 10 : 100 = 2', '120 - 2 = 118'],
    en: {
        text: 'A shop gives 10% off, but only on the part of the price above 100 dollars. Leo buys shoes for 74 dollars, 2 pairs of socks for 2 dollars each and a bag for 42 dollars. How much does he pay?',
        steps: ['The socks', 'Everything together', 'The part above 100 dollars', '10% of this part', 'What Leo pays'],
        unit: 'dollars',
    },
    zh: {
        text: '一家商店只对超过100元的部分便宜10%。利奥买了一双74元的鞋、2双袜子（每双2元）和一个42元的包。他要付多少钱？',
        steps: ['袜子的钱', '一共的钱', '超过100元的部分', '这部分的10%', '利奥要付的钱'],
        unit: '元',
    },
    es: {
        text: 'Una tienda descuenta un 10%, pero solo de la parte del precio que pasa de 100 euros. Leo compra zapatos de 74 euros, 2 pares de calcetines de 2 euros y una bolsa de 42 euros. ¿Cuánto paga?',
        steps: ['Los calcetines', 'Todo junto', 'La parte que pasa de 100 euros', 'El 10% de esa parte', 'Lo que paga Leo'],
        unit: 'euros',
    },
    hi: {
        text: 'एक दुकान 10% की छूट देती है, पर केवल 100 रुपये से ऊपर वाले हिस्से पर। लियो 74 रुपये के जूते, 2-2 रुपये के 2 जोड़ी मोज़े और 42 रुपये का एक थैला खरीदता है। वह कितने रुपये देता है?',
        steps: ['मोज़ों का दाम', 'सब मिलाकर', '100 रुपये से ऊपर का हिस्सा', 'इस हिस्से का 10%', 'लियो इतने रुपये देता है'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Un magazin dă o reducere de 10%, dar numai la partea din preț care trece de 100 de lei. Leo cumpără pantofi de 74 de lei, 2 perechi de șosete cu câte 2 lei și o geantă de 42 de lei. Câți lei plătește?',
        steps: ['Șosetele', 'Totul împreună', 'Partea peste 100 de lei', '10% din această parte', 'Cât plătește Leo'],
        unit: 'lei',
    },
    de: {
        text: 'Ein Laden gibt 10% Rabatt, aber nur auf den Teil vom Preis über 100 Euro. Leo kauft Schuhe für 74 Euro, 2 Paar Socken für je 2 Euro und eine Tasche für 42 Euro. Wie viel bezahlt er?',
        steps: ['Die Socken', 'Alles zusammen', 'Der Teil über 100 Euro', '10% von diesem Teil', 'Was Leo bezahlt'],
        unit: 'Euro',
    },
};
