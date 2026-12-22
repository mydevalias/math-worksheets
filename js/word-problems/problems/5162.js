// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 5162.
export default {
    sums: ['100 x 3 = 300', '300 + 60 = 360', '360 x 8 = 2880', '2880 + 33 = 2913'],
    en: {
        text: 'A dragon has 100 gold coins, 60 silver coins and 33 copper coins. A gold coin is worth 3 silver coins. A silver coin is worth 8 copper coins. How many copper coins is all the treasure worth?',
        steps: ['Gold changed into silver', 'All the silver', 'Silver changed into copper', 'All the copper'],
        unit: 'copper coins',
    },
    zh: {
        text: '一条龙有100枚金币、60枚银币和33枚铜币。一枚金币等于3枚银币，一枚银币等于8枚铜币。全部宝藏等于多少枚铜币？',
        steps: ['金币换成银币', '所有的银币', '银币换成铜币', '所有的铜币'],
        unit: '枚铜币',
    },
    es: {
        text: 'Un dragón tiene 100 monedas de oro, 60 de plata y 33 de cobre. Una de oro vale 3 de plata. Una de plata vale 8 de cobre. ¿Cuántas monedas de cobre vale todo el tesoro?',
        steps: ['El oro cambiado a plata', 'Toda la plata', 'La plata cambiada a cobre', 'Todo el cobre'],
        unit: 'monedas de cobre',
    },
    hi: {
        text: 'एक ड्रैगन के पास सोने के 100, चाँदी के 60 और ताँबे के 33 सिक्के हैं। सोने का एक सिक्का चाँदी के 3 सिक्कों के बराबर है। चाँदी का एक सिक्का ताँबे के 8 सिक्कों के बराबर है। सारा खज़ाना ताँबे के कितने सिक्कों के बराबर है?',
        steps: ['सोने को चाँदी में बदलो', 'सारी चाँदी', 'चाँदी को ताँबे में बदलो', 'सारा ताँबा'],
        unit: 'ताँबे के सिक्के',
    },
    ro: {
        text: 'Un dragon are 100 de monede de aur, 60 de argint și 33 de aramă. O monedă de aur valorează cât 3 de argint. O monedă de argint valorează cât 8 de aramă. Câte monede de aramă valorează toată comoara?',
        steps: ['Aurul schimbat în argint', 'Tot argintul', 'Argintul schimbat în aramă', 'Toată arama'],
        unit: 'monede de aramă',
    },
    de: {
        text: 'Ein Drache hat 100 Goldmünzen, 60 Silbermünzen und 33 Kupfermünzen. Eine Goldmünze ist 3 Silbermünzen wert. Eine Silbermünze ist 8 Kupfermünzen wert. Wie viele Kupfermünzen ist der ganze Schatz wert?',
        steps: ['Gold in Silber getauscht', 'Das ganze Silber', 'Silber in Kupfer getauscht', 'Das ganze Kupfer'],
        unit: 'Kupfermünzen',
    },
};
