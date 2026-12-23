// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 7433.
export default {
    sums: ['9 x 10 = 90', '6 x 15 = 90', '2 x 30 = 60', '90 + 90 + 60 = 240', '240 : 60 = 4'],
    en: {
        text: 'Washing a car takes 10 minutes, changing the oil takes 15 minutes and changing a set of tyres takes 30 minutes. Max washes 9 cars, changes the oil of 6 cars and changes 2 sets of tyres. How many hours does he work?',
        steps: ['Minutes for washing', 'Minutes for the oil', 'Minutes for the tyres', 'All the minutes', 'The same in hours'],
        unit: 'hours',
    },
    zh: {
        text: '洗一辆车要10分钟，换机油要15分钟，换一套轮胎要30分钟。马克斯洗了9辆车，给6辆车换了机油，换了2套轮胎。他工作了多少个小时？',
        steps: ['洗车的分钟数', '换机油的分钟数', '换轮胎的分钟数', '一共的分钟数', '换成小时'],
        unit: '小时',
    },
    es: {
        text: 'Lavar un coche lleva 10 minutos, cambiar el aceite lleva 15 minutos y cambiar un juego de neumáticos lleva 30 minutos. Max lava 9 coches, cambia el aceite de 6 coches y cambia 2 juegos de neumáticos. ¿Cuántas horas trabaja?',
        steps: ['Minutos para lavar', 'Minutos para el aceite', 'Minutos para los neumáticos', 'Todos los minutos', 'Lo mismo en horas'],
        unit: 'horas',
    },
    hi: {
        text: 'एक गाड़ी धोने में 10 मिनट, तेल बदलने में 15 मिनट और पहियों का एक सेट बदलने में 30 मिनट लगते हैं। मैक्स 9 गाड़ियाँ धोता है, 6 गाड़ियों का तेल बदलता है और पहियों के 2 सेट बदलता है। वह कितने घंटे काम करता है?',
        steps: ['धोने के मिनट', 'तेल के मिनट', 'पहियों के मिनट', 'सारे मिनट', 'यही घंटों में'],
        unit: 'घंटे',
    },
    ro: {
        text: 'Spălatul unei mașini durează 10 minute, schimbatul uleiului 15 minute, iar schimbatul unui set de anvelope 30 de minute. Max spală 9 mașini, schimbă uleiul la 6 mașini și schimbă 2 seturi de anvelope. Câte ore lucrează?',
        steps: ['Minutele de spălat', 'Minutele pentru ulei', 'Minutele pentru anvelope', 'Toate minutele', 'Același timp în ore'],
        unit: 'ore',
    },
    de: {
        text: 'Ein Auto zu waschen dauert 10 Minuten, das Öl zu wechseln 15 Minuten und einen Satz Reifen zu wechseln 30 Minuten. Max wäscht 9 Autos, wechselt bei 6 Autos das Öl und wechselt 2 Sätze Reifen. Wie viele Stunden arbeitet er?',
        steps: ['Minuten zum Waschen', 'Minuten für das Öl', 'Minuten für die Reifen', 'Alle Minuten', 'Das Gleiche in Stunden'],
        unit: 'Stunden',
    },
};
