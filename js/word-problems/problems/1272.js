// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1272.
export default {
    sums: ['10 x 30 : 100 = 3', '10 - 3 = 7', '2 x 7 = 14', '3 x 10 = 30', '14 + 30 = 44', '70 - 44 = 26'],
    en: {
        text: 'Eva goes to a museum with her younger brother, her mum, her dad and her grandfather. A ticket costs 10 dollars, but the 2 children pay 30% less. Eva has 70 dollars and pays for everyone. How much money does she have left?',
        steps: ['30% of 10 dollars', 'Ticket for one child', 'Tickets for the 2 children', 'Tickets for the 3 adults', 'All the tickets', 'Money that is left'],
        unit: 'dollars',
    },
    zh: {
        text: '伊娃和弟弟、妈妈、爸爸、爷爷一起去博物馆。一张票10元，2个孩子的票便宜30%。伊娃有70元，她给大家买票。她还剩多少钱？',
        steps: ['10元的30%', '一个孩子的票', '2个孩子的票', '3个大人的票', '所有的票', '剩下的钱'],
        unit: '元',
    },
    es: {
        text: 'Eva va a un museo con su hermano pequeño, su madre, su padre y su abuelo. Una entrada cuesta 10 euros, pero los 2 niños pagan un 30% menos. Eva tiene 70 euros y paga por todos. ¿Cuánto dinero le queda?',
        steps: ['El 30% de 10 euros', 'Entrada de un niño', 'Entradas de los 2 niños', 'Entradas de los 3 adultos', 'Todas las entradas', 'Dinero que queda'],
        unit: 'euros',
    },
    hi: {
        text: 'ईवा अपने छोटे भाई, माँ, पापा और दादा के साथ संग्रहालय जाती है। एक टिकट 10 रुपये का है, पर 2 बच्चों के टिकट 30% सस्ते हैं। ईवा के पास 70 रुपये हैं और वह सबके टिकट लेती है। उसके पास कितने रुपये बचे?',
        steps: ['10 रुपये का 30%', 'एक बच्चे का टिकट', '2 बच्चों के टिकट', '3 बड़ों के टिकट', 'सारे टिकट', 'बचे हुए रुपये'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Eva merge la muzeu cu fratele ei mai mic, cu mama, cu tata și cu bunicul. Un bilet costă 10 lei, dar cei 2 copii plătesc cu 30% mai puțin. Eva are 70 de lei și plătește pentru toți. Câți lei îi rămân?',
        steps: ['30% din 10 lei', 'Biletul unui copil', 'Biletele celor 2 copii', 'Biletele celor 3 adulți', 'Toate biletele', 'Banii rămași'],
        unit: 'lei',
    },
    de: {
        text: 'Eva geht mit ihrem kleinen Bruder, ihrer Mutter, ihrem Vater und ihrem Opa ins Museum. Eine Karte kostet 10 Euro, aber die 2 Kinder zahlen 30% weniger. Eva hat 70 Euro und zahlt für alle. Wie viel Geld bleibt ihr?',
        steps: ['30% von 10 Euro', 'Karte für ein Kind', 'Karten für die 2 Kinder', 'Karten für die 3 Erwachsenen', 'Alle Karten', 'Geld, das bleibt'],
        unit: 'Euro',
    },
};
