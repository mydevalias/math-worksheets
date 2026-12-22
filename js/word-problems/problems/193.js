// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 193.
export default {
    sums: ['100 x 1000 = 100000', '20 x 900 = 18000', '80 x 200 = 16000', '100000 + 18000 + 16000 = 134000', '100 + 20 + 80 = 200', '134000 : 200 = 670'],
    en: {
        text: 'A shop sells 100 phones for 1000 dollars each, 20 tablets for 900 dollars each and 80 radios for 200 dollars each. What is the average price of one thing it sells?',
        steps: ['Money for the phones', 'Money for the tablets', 'Money for the radios', 'All the money', 'All the things', 'Average price'],
        unit: 'dollars',
    },
    zh: {
        text: '一家商店卖出100部手机，每部1000元；20台平板，每台900元；80台收音机，每台200元。平均每件东西卖多少钱？',
        steps: ['手机的钱', '平板的钱', '收音机的钱', '所有的钱', '所有东西的件数', '平均价钱'],
        unit: '元',
    },
    es: {
        text: 'Una tienda vende 100 teléfonos a 1000 euros, 20 tabletas a 900 euros y 80 radios a 200 euros. ¿Cuál es el precio medio de cada cosa que vende?',
        steps: ['Dinero por los teléfonos', 'Dinero por las tabletas', 'Dinero por las radios', 'Todo el dinero', 'Todas las cosas', 'Precio medio'],
        unit: 'euros',
    },
    hi: {
        text: 'एक दुकान 1000-1000 रुपये के 100 फ़ोन, 900-900 रुपये के 20 टैबलेट और 200-200 रुपये के 80 रेडियो बेचती है। एक चीज़ का औसत दाम कितना है?',
        steps: ['फ़ोन के रुपये', 'टैबलेट के रुपये', 'रेडियो के रुपये', 'सारे रुपये', 'सारी चीज़ें', 'औसत दाम'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Un magazin vinde 100 de telefoane cu câte 1000 de lei, 20 de tablete cu câte 900 de lei și 80 de radiouri cu câte 200 de lei. Care este prețul mediu al unui obiect vândut?',
        steps: ['Banii pe telefoane', 'Banii pe tablete', 'Banii pe radiouri', 'Toți banii', 'Toate obiectele', 'Prețul mediu'],
        unit: 'lei',
    },
    de: {
        text: 'Ein Laden verkauft 100 Handys für je 1000 Euro, 20 Tablets für je 900 Euro und 80 Radios für je 200 Euro. Wie viel kostet ein verkauftes Gerät im Durchschnitt?',
        steps: ['Geld für die Handys', 'Geld für die Tablets', 'Geld für die Radios', 'Das ganze Geld', 'Alle Geräte', 'Durchschnittlicher Preis'],
        unit: 'Euro',
    },
};
