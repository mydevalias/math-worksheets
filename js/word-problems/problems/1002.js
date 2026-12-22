// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1002.
export default {
    sums: ['20 x 50 = 1000', '15 x 25 = 375', '1000 + 375 = 1375', '2 x 40 = 80', '80 + 150 = 230', '1375 - 230 = 1145'],
    en: {
        text: 'A flower shop sells 20 orchids for 50 dollars each and 15 small plants for 25 dollars each. It pays 2 workers 40 dollars each and buys pots for 150 dollars. How much money is left?',
        steps: ['Money for the orchids', 'Money for the small plants', 'All the money', 'Money for the workers', 'Workers and pots', 'Money that is left'],
        unit: 'dollars',
    },
    zh: {
        text: '花店卖出20盆兰花，每盆50元，还卖出15盆小植物，每盆25元。花店付给2个工人每人40元，又买了150元的花盆。还剩多少钱？',
        steps: ['兰花的钱', '小植物的钱', '所有的钱', '付给工人的钱', '工人和花盆', '剩下的钱'],
        unit: '元',
    },
    es: {
        text: 'Una floristería vende 20 orquídeas a 50 euros y 15 plantas pequeñas a 25 euros. Paga 40 euros a cada uno de sus 2 trabajadores y compra macetas por 150 euros. ¿Cuánto dinero queda?',
        steps: ['Dinero por las orquídeas', 'Dinero por las plantas pequeñas', 'Todo el dinero', 'Dinero para los trabajadores', 'Trabajadores y macetas', 'Dinero que queda'],
        unit: 'euros',
    },
    hi: {
        text: 'फूलों की एक दुकान 50-50 रुपये के 20 गुलाब के पौधे और 25-25 रुपये के 15 छोटे पौधे बेचती है। वह 2 कर्मचारियों को 40-40 रुपये देती है और 150 रुपये के गमले खरीदती है। कितने रुपये बचे?',
        steps: ['गुलाब के रुपये', 'छोटे पौधों के रुपये', 'सारे रुपये', 'कर्मचारियों के रुपये', 'कर्मचारी और गमले', 'बचे हुए रुपये'],
        unit: 'रुपये',
    },
    ro: {
        text: 'O florărie vinde 20 de orhidee cu câte 50 de lei și 15 plante mici cu câte 25 de lei. Plătește celor 2 angajați câte 40 de lei și cumpără ghivece de 150 de lei. Câți lei rămân?',
        steps: ['Banii pe orhidee', 'Banii pe plantele mici', 'Toți banii', 'Banii pentru angajați', 'Angajații și ghivecele', 'Banii rămași'],
        unit: 'lei',
    },
    de: {
        text: 'Ein Blumenladen verkauft 20 Orchideen für je 50 Euro und 15 kleine Pflanzen für je 25 Euro. Er bezahlt 2 Arbeitern je 40 Euro und kauft Töpfe für 150 Euro. Wie viel Geld bleibt übrig?',
        steps: ['Geld für die Orchideen', 'Geld für die kleinen Pflanzen', 'Das ganze Geld', 'Geld für die Arbeiter', 'Arbeiter und Töpfe', 'Geld, das übrig bleibt'],
        unit: 'Euro',
    },
};
