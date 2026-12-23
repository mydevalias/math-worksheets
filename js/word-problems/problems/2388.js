// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2388.
export default {
    sums: ['2 x 25 = 50', '50 x 40 = 2000', '2000 x 10 : 100 = 200', '50 x 30 = 1500', '2000 - 200 - 1500 = 300'],
    en: {
        text: 'Tom sells 25 necklaces a day at a fair for 2 days. He sells each one for 40 dollars. It costs him 30 dollars to make one. He must give the fair 10% of the money he gets. How much money does he gain?',
        steps: ['All the necklaces', 'Money he gets', 'Money for the fair', 'Money to make them', 'Money he gains'],
        unit: 'dollars',
    },
    zh: {
        text: '汤姆在集市上卖项链，每天卖25条，卖了2天，每条40元。做一条要花30元。他要把收到的钱的10%交给集市。他赚了多少钱？',
        steps: ['所有的项链', '收到的钱', '交给集市的钱', '做项链花的钱', '赚的钱'],
        unit: '元',
    },
    es: {
        text: 'Tom vende collares en una feria durante 2 días, 25 collares al día. Vende cada uno a 40 euros. Hacer uno le cuesta 30 euros. Debe dar a la feria el 10% del dinero que recibe. ¿Cuánto dinero gana?',
        steps: ['Todos los collares', 'Dinero que recibe', 'Dinero para la feria', 'Dinero para hacerlos', 'Dinero que gana'],
        unit: 'euros',
    },
    hi: {
        text: 'टॉम मेले में 2 दिन तक रोज़ 25 हार बेचता है। वह हर हार 40 रुपये में बेचता है। एक हार बनाने में 30 रुपये लगते हैं। उसे मिले हुए रुपयों का 10% मेले को देना है। उसे कितने रुपये का फ़ायदा होता है?',
        steps: ['सारे हार', 'मिले हुए रुपये', 'मेले के रुपये', 'हार बनाने के रुपये', 'फ़ायदा'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Tom vinde coliere la un târg, câte 25 pe zi, timp de 2 zile. Vinde un colier cu 40 de lei. Ca să facă unul, cheltuiește 30 de lei. Trebuie să dea târgului 10% din banii primiți. Câți lei câștigă?',
        steps: ['Toate colierele', 'Banii primiți', 'Banii pentru târg', 'Banii ca să le facă', 'Banii câștigați'],
        unit: 'lei',
    },
    de: {
        text: 'Tom verkauft auf einem Markt 2 Tage lang 25 Halsketten am Tag. Er verkauft jede für 40 Euro. Eine zu machen kostet ihn 30 Euro. Er muss dem Markt 10% von dem Geld geben, das er bekommt. Wie viel Gewinn macht er?',
        steps: ['Alle Halsketten', 'Geld, das er bekommt', 'Geld für den Markt', 'Geld, um sie zu machen', 'Sein Gewinn'],
        unit: 'Euro',
    },
};
