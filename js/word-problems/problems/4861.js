// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4861.
export default {
    sums: ['3 x 23 = 69', '69 + 12 = 81', '81 x 2 = 162', '162 x 50 = 8100'],
    en: {
        text: 'A factory has 3 machines that work 23 hours a day and a fourth machine that works 12 hours a day. Each machine makes 2 kg of wire an hour. The factory sells 1 kg for 50 dollars. How much money does it get in one day?',
        steps: ['Hours of the 3 machines', 'Hours of all the machines', 'Kilograms of wire', 'Money for the wire'],
        unit: 'dollars',
    },
    zh: {
        text: '工厂有3台机器每天工作23个小时，第四台机器每天工作12个小时。每台机器每小时生产2千克铁丝，1千克卖50元。工厂一天收到多少钱？',
        steps: ['3台机器的小时数', '所有机器的小时数', '铁丝的千克数', '卖铁丝的钱'],
        unit: '元',
    },
    es: {
        text: 'Una fábrica tiene 3 máquinas que trabajan 23 horas al día y una cuarta que trabaja 12 horas al día. Cada máquina hace 2 kg de alambre por hora. La fábrica vende 1 kg a 50 euros. ¿Cuánto dinero recibe en un día?',
        steps: ['Horas de las 3 máquinas', 'Horas de todas las máquinas', 'Kilos de alambre', 'Dinero por el alambre'],
        unit: 'euros',
    },
    hi: {
        text: 'एक कारखाने में 3 मशीनें रोज़ 23 घंटे और चौथी मशीन रोज़ 12 घंटे चलती है। हर मशीन एक घंटे में 2 किलो तार बनाती है। कारखाना 1 किलो तार 50 रुपये में बेचता है। एक दिन में उसे कितने रुपये मिलते हैं?',
        steps: ['3 मशीनों के घंटे', 'सारी मशीनों के घंटे', 'तार के किलो', 'तार के रुपये'],
        unit: 'रुपये',
    },
    ro: {
        text: 'O fabrică are 3 mașini care lucrează 23 de ore pe zi și o a patra care lucrează 12 ore pe zi. Fiecare mașină face 2 kg de sârmă pe oră. Fabrica vinde 1 kg cu 50 de lei. Câți lei primește într-o zi?',
        steps: ['Orele celor 3 mașini', 'Orele tuturor mașinilor', 'Kilogramele de sârmă', 'Banii pe sârmă'],
        unit: 'lei',
    },
    de: {
        text: 'Eine Fabrik hat 3 Maschinen, die 23 Stunden am Tag laufen, und eine vierte Maschine, die 12 Stunden am Tag läuft. Jede Maschine macht 2 kg Draht pro Stunde. Die Fabrik verkauft 1 kg für 50 Euro. Wie viel Geld bekommt sie an einem Tag?',
        steps: ['Stunden der 3 Maschinen', 'Stunden aller Maschinen', 'Kilogramm Draht', 'Geld für den Draht'],
        unit: 'Euro',
    },
};
