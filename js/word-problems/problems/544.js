// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 544.
export default {
    sums: ['50 : 2 = 25', '4 x 25 = 100', '25 - 4 = 21', '21 x 50 = 1050', '1050 + 100 = 1150'],
    en: {
        text: 'A class has 25 pupils. They collect money for a trip. 4 pupils pay only half of the price. All the others pay the full price, 50 dollars each. How much money does the class collect?',
        steps: ['Half of the price', 'Money from the 4 pupils', 'All the other pupils', 'Money from the others', 'All the money'],
        unit: 'dollars',
    },
    zh: {
        text: '一个班有25个学生，他们为郊游收钱。4个学生只付一半，其他学生每人付全价50元。全班一共收到多少钱？',
        steps: ['价钱的一半', '4个学生付的钱', '其他的学生', '其他学生付的钱', '一共的钱'],
        unit: '元',
    },
    es: {
        text: 'Una clase tiene 25 alumnos. Juntan dinero para una excursión. 4 alumnos pagan solo la mitad. Todos los demás pagan el precio completo, 50 euros cada uno. ¿Cuánto dinero junta la clase?',
        steps: ['La mitad del precio', 'Dinero de los 4 alumnos', 'Todos los demás alumnos', 'Dinero de los demás', 'Todo el dinero'],
        unit: 'euros',
    },
    hi: {
        text: 'एक कक्षा में 25 बच्चे हैं। वे घूमने जाने के लिए पैसे इकट्ठे करते हैं। 4 बच्चे केवल आधा दाम देते हैं। बाकी सब पूरा दाम देते हैं, यानी 50-50 रुपये। कक्षा कुल कितने रुपये इकट्ठे करती है?',
        steps: ['आधा दाम', '4 बच्चों के रुपये', 'बाकी सब बच्चे', 'बाकी बच्चों के रुपये', 'सारे रुपये'],
        unit: 'रुपये',
    },
    ro: {
        text: 'O clasă are 25 de elevi. Strâng bani pentru o excursie. 4 elevi plătesc doar jumătate din preț. Toți ceilalți plătesc prețul întreg, câte 50 de lei. Câți lei strânge clasa?',
        steps: ['Jumătate din preț', 'Banii de la cei 4 elevi', 'Toți ceilalți elevi', 'Banii de la ceilalți', 'Toți banii'],
        unit: 'lei',
    },
    de: {
        text: 'In einer Klasse sind 25 Schüler. Sie sammeln Geld für einen Ausflug. 4 Schüler bezahlen nur den halben Preis. Alle anderen bezahlen den vollen Preis, je 50 Euro. Wie viel Geld sammelt die Klasse?',
        steps: ['Der halbe Preis', 'Geld von den 4 Schülern', 'Alle anderen Schüler', 'Geld von den anderen', 'Das ganze Geld'],
        unit: 'Euro',
    },
};
