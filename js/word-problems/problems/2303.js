// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2303.
export default {
    sums: ['2009 - 2001 = 8', '8 x 35 = 280', '1950 - 280 = 1670'],
    en: {
        text: 'In 2001 a TV costs 1950 dollars. Every year its price goes down by 35 dollars. How much does it cost in 2009?',
        steps: ['Number of years', 'How much the price goes down', 'Price in 2009'],
        unit: 'dollars',
    },
    zh: {
        text: '2001年一台电视机卖1950元。它的价钱每年降35元。2009年它卖多少钱？',
        steps: ['过了几年', '一共降了多少钱', '2009年的价钱'],
        unit: '元',
    },
    es: {
        text: 'En 2001 un televisor cuesta 1950 euros. Cada año su precio baja 35 euros. ¿Cuánto cuesta en 2009?',
        steps: ['Número de años', 'Cuánto baja el precio', 'Precio en 2009'],
        unit: 'euros',
    },
    hi: {
        text: '2001 में एक टीवी 1950 रुपये का है। हर साल उसका दाम 35 रुपये कम होता है। 2009 में उसका दाम कितना है?',
        steps: ['कितने साल हुए', 'दाम कितना कम हुआ', '2009 का दाम'],
        unit: 'रुपये',
    },
    ro: {
        text: 'În 2001 un televizor costă 1950 de lei. În fiecare an prețul scade cu 35 de lei. Cât costă în 2009?',
        steps: ['Numărul de ani', 'Cu cât scade prețul', 'Prețul din 2009'],
        unit: 'lei',
    },
    de: {
        text: 'Im Jahr 2001 kostet ein Fernseher 1950 Euro. Jedes Jahr sinkt der Preis um 35 Euro. Wie viel kostet er im Jahr 2009?',
        steps: ['Anzahl der Jahre', 'So viel sinkt der Preis', 'Preis im Jahr 2009'],
        unit: 'Euro',
    },
};
