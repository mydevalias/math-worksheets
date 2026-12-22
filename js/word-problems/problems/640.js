// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 640.
export default {
    sums: ['15 x 2 = 30', '20 x 1 = 20', '50 - 15 - 20 = 15', '15 x 2 = 30', '30 + 20 + 30 = 80'],
    en: {
        text: '50 families live in a village. 15 families have 2 dogs each and 20 families have 1 dog each. All the other families have 2 cats each. How many dogs and cats are there in total?',
        steps: ['Dogs of the 15 families', 'Dogs of the 20 families', 'The other families', 'Their cats', 'All the dogs and cats'],
        unit: 'animals',
    },
    zh: {
        text: '一个村子有50户人家。15户每户有2只狗，20户每户有1只狗，其余每户有2只猫。一共有多少只狗和猫？',
        steps: ['15户人家的狗', '20户人家的狗', '其余的人家', '他们的猫', '所有的狗和猫'],
        unit: '只',
    },
    es: {
        text: 'En un pueblo viven 50 familias. 15 familias tienen 2 perros cada una y 20 familias tienen 1 perro cada una. Todas las demás tienen 2 gatos cada una. ¿Cuántos perros y gatos hay en total?',
        steps: ['Perros de las 15 familias', 'Perros de las 20 familias', 'Las demás familias', 'Sus gatos', 'Todos los perros y gatos'],
        unit: 'animales',
    },
    hi: {
        text: 'एक गाँव में 50 परिवार रहते हैं। 15 परिवारों के पास 2-2 कुत्ते हैं और 20 परिवारों के पास 1-1 कुत्ता है। बाकी सब परिवारों के पास 2-2 बिल्लियाँ हैं। कुल कितने कुत्ते और बिल्लियाँ हैं?',
        steps: ['15 परिवारों के कुत्ते', '20 परिवारों के कुत्ते', 'बाकी परिवार', 'उनकी बिल्लियाँ', 'सारे कुत्ते और बिल्लियाँ'],
        unit: 'जानवर',
    },
    ro: {
        text: 'Într-un sat locuiesc 50 de familii. 15 familii au câte 2 câini, iar 20 de familii au câte 1 câine. Toate celelalte familii au câte 2 pisici. Câți câini și câte pisici sunt în total?',
        steps: ['Câinii celor 15 familii', 'Câinii celor 20 de familii', 'Celelalte familii', 'Pisicile lor', 'Toți câinii și toate pisicile'],
        unit: 'animale',
    },
    de: {
        text: 'In einem Dorf leben 50 Familien. 15 Familien haben je 2 Hunde und 20 Familien haben je 1 Hund. Alle anderen Familien haben je 2 Katzen. Wie viele Hunde und Katzen sind es insgesamt?',
        steps: ['Hunde der 15 Familien', 'Hunde der 20 Familien', 'Die anderen Familien', 'Ihre Katzen', 'Alle Hunde und Katzen'],
        unit: 'Tiere',
    },
};
