// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 5739.
export default {
    sums: ['3 + 10 = 13', '2 x 10 = 20', '13 + 20 = 33', '40 - 33 = 7'],
    en: {
        text: 'A football club has 40 players. 3 are goalkeepers and 10 are defenders. There are twice as many midfielders as defenders. The others are strikers. How many strikers are there?',
        steps: ['Goalkeepers and defenders', 'Midfielders', 'These three groups together', 'Strikers'],
        unit: 'players',
    },
    zh: {
        text: '足球俱乐部有40名球员，3名是守门员，10名是后卫，中场球员是后卫的两倍，其余的是前锋。有多少名前锋？',
        steps: ['守门员和后卫', '中场球员', '这三种一共', '前锋'],
        unit: '名球员',
    },
    es: {
        text: 'Un club de fútbol tiene 40 jugadores. 3 son porteros y 10 son defensas. Hay el doble de centrocampistas que de defensas. Los demás son delanteros. ¿Cuántos delanteros hay?',
        steps: ['Porteros y defensas', 'Centrocampistas', 'Estos tres grupos juntos', 'Delanteros'],
        unit: 'jugadores',
    },
    hi: {
        text: 'एक फ़ुटबॉल क्लब में 40 खिलाड़ी हैं। 3 गोलकीपर और 10 बचाव करने वाले हैं। बीच में खेलने वाले, बचाव वालों से दुगुने हैं। बाकी आगे खेलने वाले हैं। आगे खेलने वाले कितने हैं?',
        steps: ['गोलकीपर और बचाव वाले', 'बीच में खेलने वाले', 'ये तीनों मिलाकर', 'आगे खेलने वाले'],
        unit: 'खिलाड़ी',
    },
    ro: {
        text: 'Un club de fotbal are 40 de jucători. 3 sunt portari și 10 sunt fundași. Mijlocașii sunt de două ori mai mulți decât fundașii. Ceilalți sunt atacanți. Câți atacanți sunt?',
        steps: ['Portarii și fundașii', 'Mijlocașii', 'Aceste trei grupe împreună', 'Atacanții'],
        unit: 'jucători',
    },
    de: {
        text: 'Ein Fußballverein hat 40 Spieler. 3 sind Torwarte und 10 sind Verteidiger. Es gibt doppelt so viele Mittelfeldspieler wie Verteidiger. Die anderen sind Stürmer. Wie viele Stürmer gibt es?',
        steps: ['Torwarte und Verteidiger', 'Mittelfeldspieler', 'Diese drei Gruppen zusammen', 'Stürmer'],
        unit: 'Spieler',
    },
};
