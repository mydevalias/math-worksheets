// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 65.
export default {
    sums: ['20 x 20 : 100 = 4', '20 - 4 = 16', '30 x 20 = 600', '30 : 2 = 15', '15 x 16 = 240', '600 + 240 = 840'],
    en: {
        text: 'Sam has two jobs. In the first job he earns 20 dollars an hour and works 30 hours a week. In the second job he earns 20% less an hour and works half as many hours. How much does he earn in a week?',
        steps: ['20% of 20 dollars', 'Second job: money for an hour', 'First job: money for a week', 'Second job: hours', 'Second job: money for a week', 'Both jobs together'],
        unit: 'dollars',
    },
    zh: {
        text: '萨姆有两份工作。第一份每小时20元，每周工作30个小时。第二份每小时的钱少20%，工作时间是第一份的一半。他一周赚多少钱？',
        steps: ['20元的20%', '第二份工作每小时的钱', '第一份工作一周的钱', '第二份工作的小时数', '第二份工作一周的钱', '两份工作一共'],
        unit: '元',
    },
    es: {
        text: 'Sam tiene dos trabajos. En el primero gana 20 euros por hora y trabaja 30 horas por semana. En el segundo gana un 20% menos por hora y trabaja la mitad de horas. ¿Cuánto gana en una semana?',
        steps: ['El 20% de 20 euros', 'Segundo trabajo: dinero por hora', 'Primer trabajo: dinero por semana', 'Segundo trabajo: horas', 'Segundo trabajo: dinero por semana', 'Los dos trabajos juntos'],
        unit: 'euros',
    },
    hi: {
        text: 'सैम के दो काम हैं। पहले काम में वह एक घंटे के 20 रुपये कमाता है और हफ़्ते में 30 घंटे काम करता है। दूसरे काम में उसे एक घंटे के 20% कम मिलते हैं और वह आधे घंटे काम करता है। एक हफ़्ते में वह कितने रुपये कमाता है?',
        steps: ['20 रुपये का 20%', 'दूसरा काम: एक घंटे के रुपये', 'पहला काम: एक हफ़्ते के रुपये', 'दूसरा काम: घंटे', 'दूसरा काम: एक हफ़्ते के रुपये', 'दोनों काम मिलाकर'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Sam are două locuri de muncă. La primul câștigă 20 de lei pe oră și lucrează 30 de ore pe săptămână. La al doilea câștigă cu 20% mai puțin pe oră și lucrează jumătate din numărul de ore. Cât câștigă într-o săptămână?',
        steps: ['20% din 20 de lei', 'Al doilea loc: banii pe oră', 'Primul loc: banii pe săptămână', 'Al doilea loc: orele', 'Al doilea loc: banii pe săptămână', 'Ambele împreună'],
        unit: 'lei',
    },
    de: {
        text: 'Sam hat zwei Jobs. Im ersten Job verdient er 20 Euro pro Stunde und arbeitet 30 Stunden in der Woche. Im zweiten Job verdient er 20% weniger pro Stunde und arbeitet halb so viele Stunden. Wie viel verdient er in einer Woche?',
        steps: ['20% von 20 Euro', 'Zweiter Job: Geld für eine Stunde', 'Erster Job: Geld für eine Woche', 'Zweiter Job: Stunden', 'Zweiter Job: Geld für eine Woche', 'Beide Jobs zusammen'],
        unit: 'Euro',
    },
};
