// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4402.
export default {
    sums: ['8 x 60 = 480', '6 x 45 = 270', '9 x 35 = 315', '480 + 270 + 315 = 1065', '1065 - 1000 = 65'],
    en: {
        text: 'Mia wants to sell shoes for 1000 dollars. She sells 8 red pairs for 60 dollars each, 6 blue pairs for 45 dollars each and 9 white pairs for 35 dollars each. How many dollars more than her goal does she get?',
        steps: ['The red pairs', 'The blue pairs', 'The white pairs', 'All the money', 'More than her goal'],
        unit: 'dollars',
    },
    zh: {
        text: '米娅的目标是卖出1000元的鞋。她卖了8双红鞋，每双60元；6双蓝鞋，每双45元；9双白鞋，每双35元。她比目标多卖了多少元？',
        steps: ['红鞋', '蓝鞋', '白鞋', '所有的钱', '比目标多的钱'],
        unit: '元',
    },
    es: {
        text: 'Mia quiere vender zapatos por 1000 euros. Vende 8 pares rojos a 60 euros, 6 pares azules a 45 euros y 9 pares blancos a 35 euros. ¿Cuántos euros más que su meta consigue?',
        steps: ['Los pares rojos', 'Los pares azules', 'Los pares blancos', 'Todo el dinero', 'Más que su meta'],
        unit: 'euros',
    },
    hi: {
        text: 'मिया 1000 रुपये के जूते बेचना चाहती है। वह 60-60 रुपये के 8 लाल जोड़े, 45-45 रुपये के 6 नीले जोड़े और 35-35 रुपये के 9 सफ़ेद जोड़े बेचती है। उसे अपने लक्ष्य से कितने रुपये ज़्यादा मिलते हैं?',
        steps: ['लाल जोड़े', 'नीले जोड़े', 'सफ़ेद जोड़े', 'सारे रुपये', 'लक्ष्य से ज़्यादा'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Mia vrea să vândă pantofi de 1000 de lei. Vinde 8 perechi roșii cu câte 60 de lei, 6 perechi albastre cu câte 45 de lei și 9 perechi albe cu câte 35 de lei. Cu câți lei își depășește ținta?',
        steps: ['Perechile roșii', 'Perechile albastre', 'Perechile albe', 'Toți banii', 'Peste țintă'],
        unit: 'lei',
    },
    de: {
        text: 'Mia möchte Schuhe für 1000 Euro verkaufen. Sie verkauft 8 rote Paare für je 60 Euro, 6 blaue Paare für je 45 Euro und 9 weiße Paare für je 35 Euro. Wie viele Euro bekommt sie mehr als ihr Ziel?',
        steps: ['Die roten Paare', 'Die blauen Paare', 'Die weißen Paare', 'Das ganze Geld', 'Mehr als ihr Ziel'],
        unit: 'Euro',
    },
};
