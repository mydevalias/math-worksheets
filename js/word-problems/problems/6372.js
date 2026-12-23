// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 6372.
export default {
    sums: ['40 x 2 = 80', '6 x 12 = 72', '80 + 72 = 152', '20 + 2 = 22', '152 - 22 = 130', '1040 : 130 = 8'],
    en: {
        text: 'A baker sells 40 loaves for 2 dollars each and 6 cakes for 12 dollars each every day. Every day the baker pays 20 dollars for rent and 2 dollars for light. How many days does it take to have 1040 dollars for a new oven?',
        steps: ['Money for the bread', 'Money for the cakes', 'Money in a day', 'What the baker pays in a day', 'Money that is left each day', 'Number of days'],
        unit: 'days',
    },
    zh: {
        text: '面包师每天卖40个面包，每个2元，还卖6个蛋糕，每个12元。每天要付20元房租和2元电费。要攒够1040元买新烤箱，需要多少天？',
        steps: ['面包的钱', '蛋糕的钱', '一天收到的钱', '一天要付的钱', '每天剩下的钱', '需要的天数'],
        unit: '天',
    },
    es: {
        text: 'Un panadero vende cada día 40 panes a 2 euros y 6 tartas a 12 euros. Cada día paga 20 euros de alquiler y 2 euros de luz. ¿Cuántos días necesita para tener 1040 euros para un horno nuevo?',
        steps: ['Dinero por los panes', 'Dinero por las tartas', 'Dinero en un día', 'Lo que paga en un día', 'Lo que le queda cada día', 'Número de días'],
        unit: 'días',
    },
    hi: {
        text: 'एक बेकरी वाला रोज़ 2-2 रुपये की 40 ब्रेड और 12-12 रुपये के 6 केक बेचता है। वह रोज़ 20 रुपये किराया और 2 रुपये बिजली के देता है। नए ओवन के लिए 1040 रुपये जोड़ने में कितने दिन लगेंगे?',
        steps: ['ब्रेड के रुपये', 'केक के रुपये', 'एक दिन के रुपये', 'एक दिन का खर्च', 'हर दिन बचे रुपये', 'दिनों की संख्या'],
        unit: 'दिन',
    },
    ro: {
        text: 'Un brutar vinde în fiecare zi 40 de pâini cu câte 2 lei și 6 torturi cu câte 12 lei. Zilnic plătește 20 de lei chirie și 2 lei pentru curent. În câte zile strânge 1040 de lei pentru un cuptor nou?',
        steps: ['Banii pe pâini', 'Banii pe torturi', 'Banii dintr-o zi', 'Cât plătește într-o zi', 'Cât îi rămâne pe zi', 'Numărul de zile'],
        unit: 'zile',
    },
    de: {
        text: 'Ein Bäcker verkauft jeden Tag 40 Brote für je 2 Euro und 6 Kuchen für je 12 Euro. Jeden Tag bezahlt der Bäcker 20 Euro Miete und 2 Euro für Strom. Wie viele Tage dauert es, bis er 1040 Euro für einen neuen Ofen hat?',
        steps: ['Geld für das Brot', 'Geld für die Kuchen', 'Geld an einem Tag', 'Was der Bäcker am Tag bezahlt', 'Geld, das jeden Tag übrig bleibt', 'Anzahl der Tage'],
        unit: 'Tage',
    },
};
