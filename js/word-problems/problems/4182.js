// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4182.
export default {
    sums: ['4 x 2 = 8', '8 x 2 = 16', '16 x 2 = 32', '4 + 8 + 16 + 32 = 60', '80 - 60 = 20'],
    en: {
        text: 'Nina wants to save 80 dollars in 5 weeks. In the first week she saves 4 dollars. In weeks 2, 3 and 4 she saves twice as much as the week before. How much must she save in week 5?',
        steps: ['Week 2', 'Week 3', 'Week 4', 'The first four weeks together', 'The rest is for week 5'],
        unit: 'dollars',
    },
    zh: {
        text: '妮娜想在5个星期里存80元。第1个星期她存了4元。第2、3、4个星期，每个星期存的钱都是前一个星期的两倍。第5个星期她要存多少钱？',
        steps: ['第2个星期', '第3个星期', '第4个星期', '前四个星期一共', '其余的在第5个星期存'],
        unit: '元',
    },
    es: {
        text: 'Nina quiere ahorrar 80 euros en 5 semanas. La primera semana ahorra 4 euros. En las semanas 2, 3 y 4 ahorra el doble que la semana anterior. ¿Cuánto debe ahorrar en la semana 5?',
        steps: ['Semana 2', 'Semana 3', 'Semana 4', 'Las cuatro primeras semanas juntas', 'El resto es para la semana 5'],
        unit: 'euros',
    },
    hi: {
        text: 'नीना 5 हफ़्तों में 80 रुपये जमा करना चाहती है। पहले हफ़्ते वह 4 रुपये जमा करती है। हफ़्ते 2, 3 और 4 में वह हर बार पिछले हफ़्ते से दुगुने रुपये जमा करती है। हफ़्ते 5 में उसे कितने रुपये जमा करने होंगे?',
        steps: ['हफ़्ता 2', 'हफ़्ता 3', 'हफ़्ता 4', 'पहले चार हफ़्ते मिलाकर', 'बाकी हफ़्ते 5 में'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Nina vrea să strângă 80 de lei în 5 săptămâni. În prima săptămână pune deoparte 4 lei. În săptămânile 2, 3 și 4 pune de două ori mai mult decât în săptămâna dinainte. Câți lei trebuie să pună în săptămâna 5?',
        steps: ['Săptămâna 2', 'Săptămâna 3', 'Săptămâna 4', 'Primele patru săptămâni împreună', 'Restul este pentru săptămâna 5'],
        unit: 'lei',
    },
    de: {
        text: 'Nina möchte in 5 Wochen 80 Euro sparen. In der ersten Woche spart sie 4 Euro. In den Wochen 2, 3 und 4 spart sie jeweils doppelt so viel wie in der Woche davor. Wie viel muss sie in Woche 5 sparen?',
        steps: ['Woche 2', 'Woche 3', 'Woche 4', 'Die ersten vier Wochen zusammen', 'Der Rest ist für Woche 5'],
        unit: 'Euro',
    },
};
