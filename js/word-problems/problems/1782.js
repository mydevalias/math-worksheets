// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1782.
export default {
    sums: ['17 x 18 = 306', '10 x 25 = 250', '48 - 17 - 10 = 21', '21 x 22 = 462', '306 + 250 + 462 = 1018', '1018 - 576 = 442'],
    en: {
        text: 'A trader buys 48 backpacks for 576 dollars in total. He sells 17 of them for 18 dollars each, 10 for 25 dollars each, and all the others for 22 dollars each. How much more money does he get than he paid?',
        steps: ['Money for the 17 backpacks', 'Money for the 10 backpacks', 'The other backpacks', 'Money for these', 'All the money he gets', 'Take away what he paid'],
        unit: 'dollars',
    },
    zh: {
        text: '一位商人一共花576元买了48个背包。他卖出17个，每个18元；卖出10个，每个25元；其余的每个卖22元。他赚了多少钱？',
        steps: ['17个背包的钱', '10个背包的钱', '其余的背包', '其余背包的钱', '一共收到的钱', '减去买背包的钱'],
        unit: '元',
    },
    es: {
        text: 'Un vendedor compra 48 mochilas por 576 euros en total. Vende 17 a 18 euros cada una, 10 a 25 euros cada una y todas las demás a 22 euros cada una. ¿Cuánto dinero gana, quitando lo que pagó?',
        steps: ['Dinero por las 17 mochilas', 'Dinero por las 10 mochilas', 'Las demás mochilas', 'Dinero por esas', 'Todo el dinero que recibe', 'Resta lo que pagó'],
        unit: 'euros',
    },
    hi: {
        text: 'एक दुकानदार कुल 576 रुपये में 48 बस्ते खरीदता है। वह 17 बस्ते 18-18 रुपये में, 10 बस्ते 25-25 रुपये में और बाकी सब 22-22 रुपये में बेचता है। उसे कितने रुपये का फ़ायदा होता है?',
        steps: ['17 बस्तों के रुपये', '10 बस्तों के रुपये', 'बाकी बस्ते', 'इनके रुपये', 'मिले हुए सारे रुपये', 'दिए हुए रुपये घटाओ'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Un vânzător cumpără 48 de ghiozdane cu 576 de lei în total. Vinde 17 dintre ele cu câte 18 lei, 10 cu câte 25 de lei, iar pe toate celelalte cu câte 22 de lei. Cu câți lei primește mai mult decât a plătit?',
        steps: ['Banii pe cele 17 ghiozdane', 'Banii pe cele 10 ghiozdane', 'Celelalte ghiozdane', 'Banii pe acestea', 'Toți banii primiți', 'Scade cât a plătit'],
        unit: 'lei',
    },
    de: {
        text: 'Ein Händler kauft 48 Rucksäcke für insgesamt 576 Euro. Er verkauft 17 davon für je 18 Euro, 10 für je 25 Euro und alle anderen für je 22 Euro. Wie viel Geld bekommt er mehr, als er bezahlt hat?',
        steps: ['Geld für die 17 Rucksäcke', 'Geld für die 10 Rucksäcke', 'Die anderen Rucksäcke', 'Geld dafür', 'Das ganze Geld, das er bekommt', 'Abziehen, was er bezahlt hat'],
        unit: 'Euro',
    },
};
