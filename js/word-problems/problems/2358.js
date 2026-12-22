// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2358.
export default {
    sums: ['4 x 100 = 400', '4 : 2 = 2', '3 x 100 = 300', '2 x 300 = 600', '400 + 600 + 1000 = 2000'],
    en: {
        text: 'For a party, a clown comes for 4 hours and takes 100 dollars an hour. A bouncy castle stays for half that time, and costs 3 times as much an hour. Everything else costs 1000 dollars. How much does the party cost?',
        steps: ['The clown', 'Hours for the castle', 'Castle for one hour', 'Castle for all its hours', 'The whole party'],
        unit: 'dollars',
    },
    zh: {
        text: '聚会请了小丑表演4个小时，每小时100元。充气城堡租的时间是小丑的一半，每小时的价钱是小丑的3倍。其他东西花了1000元。聚会一共花了多少钱？',
        steps: ['小丑的钱', '城堡的小时数', '城堡一小时的钱', '城堡一共的钱', '整个聚会'],
        unit: '元',
    },
    es: {
        text: 'A una fiesta viene un payaso durante 4 horas y cobra 100 euros por hora. Un castillo hinchable está la mitad de ese tiempo y cuesta 3 veces más por hora. Todo lo demás cuesta 1000 euros. ¿Cuánto cuesta la fiesta?',
        steps: ['El payaso', 'Horas del castillo', 'El castillo en una hora', 'El castillo en total', 'Toda la fiesta'],
        unit: 'euros',
    },
    hi: {
        text: 'एक पार्टी में एक जोकर 4 घंटे के लिए आता है और एक घंटे के 100 रुपये लेता है। हवा वाला झूला उसके आधे समय के लिए आता है और एक घंटे के 3 गुना रुपये लगते हैं। बाकी सब 1000 रुपये का है। पार्टी का कुल खर्च कितना है?',
        steps: ['जोकर के रुपये', 'झूले के घंटे', 'झूला एक घंटे के लिए', 'झूले के सारे रुपये', 'पूरी पार्टी'],
        unit: 'रुपये',
    },
    ro: {
        text: 'La o petrecere vine un clovn pentru 4 ore și cere 100 de lei pe oră. Un castel gonflabil stă jumătate din acest timp și costă de 3 ori mai mult pe oră. Restul costă 1000 de lei. Cât costă petrecerea?',
        steps: ['Clovnul', 'Orele castelului', 'Castelul pentru o oră', 'Castelul în total', 'Toată petrecerea'],
        unit: 'lei',
    },
    de: {
        text: 'Zu einem Fest kommt ein Clown für 4 Stunden und nimmt 100 Euro pro Stunde. Eine Hüpfburg bleibt halb so lange und kostet pro Stunde 3-mal so viel. Alles andere kostet 1000 Euro. Wie viel kostet das Fest?',
        steps: ['Der Clown', 'Stunden für die Hüpfburg', 'Hüpfburg für eine Stunde', 'Hüpfburg für alle Stunden', 'Das ganze Fest'],
        unit: 'Euro',
    },
};
