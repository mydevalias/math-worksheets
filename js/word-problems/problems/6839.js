// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 6839.
export default {
    sums: ['5 x 60 : 100 = 3', '5 + 3 = 8', '8 + 3 = 11'],
    en: {
        text: 'A ship should sail for 5 days, but bad weather makes the trip 60% longer. Then the ship makes a second trip of 3 days. How many days is the ship at sea in total?',
        steps: ['60% of 5 days', 'The first trip', 'Both trips together'],
        unit: 'days',
    },
    zh: {
        text: '一艘船本来要航行5天，但因为坏天气，时间长了60%。后来它又航行了3天。这艘船一共在海上多少天？',
        steps: ['5天的60%', '第一次航行', '两次一共'],
        unit: '天',
    },
    es: {
        text: 'Un barco debía navegar 5 días, pero por el mal tiempo el viaje dura un 60% más. Luego hace un segundo viaje de 3 días. ¿Cuántos días está el barco en el mar en total?',
        steps: ['El 60% de 5 días', 'El primer viaje', 'Los dos viajes juntos'],
        unit: 'días',
    },
    hi: {
        text: 'एक जहाज़ को 5 दिन चलना था, पर खराब मौसम से सफ़र 60% लंबा हो गया। फिर जहाज़ 3 दिन का दूसरा सफ़र करता है। जहाज़ कुल कितने दिन समुद्र में रहता है?',
        steps: ['5 दिन का 60%', 'पहला सफ़र', 'दोनों सफ़र मिलाकर'],
        unit: 'दिन',
    },
    ro: {
        text: 'O corabie trebuia să navigheze 5 zile, dar din cauza vremii rele drumul durează cu 60% mai mult. Apoi face un al doilea drum de 3 zile. Câte zile stă corabia pe mare în total?',
        steps: ['60% din 5 zile', 'Primul drum', 'Ambele drumuri împreună'],
        unit: 'zile',
    },
    de: {
        text: 'Ein Schiff soll 5 Tage fahren, aber wegen schlechten Wetters dauert die Fahrt 60% länger. Danach macht es eine zweite Fahrt von 3 Tagen. Wie viele Tage ist das Schiff insgesamt auf See?',
        steps: ['60% von 5 Tagen', 'Die erste Fahrt', 'Beide Fahrten zusammen'],
        unit: 'Tage',
    },
};
