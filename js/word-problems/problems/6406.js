// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 6406.
export default {
    sums: ['25 + 5 = 30', '3 x 60 = 180', '180 : 30 = 6', '6 x 25 = 150', '150 : 5 = 30', '30 x 100 = 3000'],
    en: {
        text: 'Tom is at the pool for 3 hours. He swims for 25 minutes, then rests for 5 minutes, and does this again and again. He needs 5 minutes to swim 100 m. How many metres does he swim?',
        steps: ['One round: swimming and resting', 'The 3 hours in minutes', 'Rounds in this time', 'Minutes he really swims', 'How many times he swims 100 m', 'Metres in total'],
        unit: 'm',
    },
    zh: {
        text: '汤姆在游泳池待了3个小时。他每游25分钟就休息5分钟，这样不断重复。他游100米需要5分钟。他一共游了多少米？',
        steps: ['一轮：游泳加休息', '把3小时换成分钟', '一共有几轮', '真正游泳的分钟数', '游了几个100米', '一共多少米'],
        unit: '米',
    },
    es: {
        text: 'Tom está 3 horas en la piscina. Nada 25 minutos, descansa 5 minutos y repite lo mismo una y otra vez. Tarda 5 minutos en nadar 100 m. ¿Cuántos metros nada?',
        steps: ['Una vuelta: nadar y descansar', 'Las 3 horas en minutos', 'Vueltas en ese tiempo', 'Minutos que nada de verdad', 'Cuántas veces nada 100 m', 'Metros en total'],
        unit: 'm',
    },
    hi: {
        text: 'टॉम 3 घंटे स्विमिंग पूल में रहता है। वह 25 मिनट तैरता है, फिर 5 मिनट आराम करता है, और यही बार-बार करता है। 100 मीटर तैरने में उसे 5 मिनट लगते हैं। वह कुल कितने मीटर तैरता है?',
        steps: ['एक बारी: तैरना और आराम', '3 घंटे मिनटों में', 'इतने समय में बारियाँ', 'सच में तैरने के मिनट', 'वह कितनी बार 100 मीटर तैरता है', 'कुल मीटर'],
        unit: 'मीटर',
    },
    ro: {
        text: 'Tom stă la piscină 3 ore. Înoată 25 de minute, apoi se odihnește 5 minute, și tot așa. Are nevoie de 5 minute ca să înoate 100 m. Câți metri înoată?',
        steps: ['O tură: înot și odihnă', 'Cele 3 ore în minute', 'Turele din acest timp', 'Minutele în care chiar înoată', 'De câte ori înoată 100 m', 'Metrii în total'],
        unit: 'm',
    },
    de: {
        text: 'Tom ist 3 Stunden im Schwimmbad. Er schwimmt 25 Minuten, ruht dann 5 Minuten und macht das immer wieder. Für 100 m braucht er 5 Minuten. Wie viele Meter schwimmt er?',
        steps: ['Eine Runde: schwimmen und ausruhen', 'Die 3 Stunden in Minuten', 'Runden in dieser Zeit', 'Minuten, die er wirklich schwimmt', 'Wie oft er 100 m schwimmt', 'Meter insgesamt'],
        unit: 'm',
    },
};
