// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4501.
export default {
    sums: ['1000 : 10 x 3 = 300', '300 : 50 = 6', '1000 - 300 = 700', '700 : 100 = 7', '6 + 7 = 13'],
    en: {
        text: 'Max changes 1000 dollars at the bank. He wants 3/10 of the money in notes of 50 dollars and the rest in notes of 100 dollars. How many notes does he get?',
        steps: ['Money in notes of 50', 'Number of these notes', 'Money in notes of 100', 'Number of these notes', 'All the notes'],
        unit: 'notes',
    },
    zh: {
        text: '马克斯在银行换1000元。他想把3/10换成50元的，其余换成100元的。他一共得到多少张钱？',
        steps: ['换成50元的钱数', '50元的张数', '换成100元的钱数', '100元的张数', '一共的张数'],
        unit: '张钱',
    },
    es: {
        text: 'Max cambia 1000 euros en el banco. Quiere 3/10 del dinero en billetes de 50 euros y el resto en billetes de 100 euros. ¿Cuántos billetes recibe?',
        steps: ['Dinero en billetes de 50', 'Número de esos billetes', 'Dinero en billetes de 100', 'Número de esos billetes', 'Todos los billetes'],
        unit: 'billetes',
    },
    hi: {
        text: 'मैक्स बैंक में 1000 रुपये के छुट्टे लेता है। वह 3/10 रुपये 50 के नोटों में और बाकी 100 के नोटों में चाहता है। उसे कुल कितने नोट मिलते हैं?',
        steps: ['50 के नोटों वाले रुपये', 'इन नोटों की संख्या', '100 के नोटों वाले रुपये', 'इन नोटों की संख्या', 'सारे नोट'],
        unit: 'नोट',
    },
    ro: {
        text: 'Max schimbă 1000 de lei la bancă. Vrea 3/10 din bani în bancnote de 50 de lei și restul în bancnote de 100 de lei. Câte bancnote primește?',
        steps: ['Banii în bancnote de 50', 'Numărul acestor bancnote', 'Banii în bancnote de 100', 'Numărul acestor bancnote', 'Toate bancnotele'],
        unit: 'bancnote',
    },
    de: {
        text: 'Max wechselt in der Bank 1000 Euro. Er möchte 3/10 vom Geld in Scheinen zu 50 Euro und den Rest in Scheinen zu 100 Euro. Wie viele Scheine bekommt er?',
        steps: ['Geld in Scheinen zu 50', 'Anzahl dieser Scheine', 'Geld in Scheinen zu 100', 'Anzahl dieser Scheine', 'Alle Scheine'],
        unit: 'Scheine',
    },
};
