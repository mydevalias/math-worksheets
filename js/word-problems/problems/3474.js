// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 3474.
export default {
    sums: ['3 x 12 = 36', '36 : 4 = 9', '36 - 9 = 27', '27 : 3 x 2 = 18', '27 - 18 = 9'],
    en: {
        text: 'Emma buys 3 boxes with 12 eggs in each. She uses 1/4 of the eggs for pancakes and 2/3 of the rest for cakes. How many eggs are left?',
        steps: ['All the eggs', 'Eggs for pancakes', 'Left after the pancakes', 'Eggs for cakes', 'Left in the end'],
        unit: 'eggs',
    },
    zh: {
        text: '艾玛买了3盒鸡蛋，每盒12个。她用1/4做煎饼，再用剩下的2/3做蛋糕。还剩多少个鸡蛋？',
        steps: ['所有的鸡蛋', '做煎饼的鸡蛋', '做煎饼后剩下的', '做蛋糕的鸡蛋', '最后剩下的'],
        unit: '个鸡蛋',
    },
    es: {
        text: 'Emma compra 3 cajas con 12 huevos cada una. Usa 1/4 de los huevos para tortitas y 2/3 del resto para pasteles. ¿Cuántos huevos quedan?',
        steps: ['Todos los huevos', 'Huevos para tortitas', 'Quedan después de las tortitas', 'Huevos para pasteles', 'Quedan al final'],
        unit: 'huevos',
    },
    hi: {
        text: 'एमा 12-12 अंडों के 3 डिब्बे खरीदती है। वह 1/4 अंडे नाश्ते में और बाकी के 2/3 केक में डालती है। कितने अंडे बचे?',
        steps: ['सारे अंडे', 'नाश्ते के अंडे', 'नाश्ते के बाद बचे', 'केक के अंडे', 'आखिर में बचे'],
        unit: 'अंडे',
    },
    ro: {
        text: 'Emma cumpără 3 cutii cu câte 12 ouă. Folosește 1/4 din ouă pentru clătite și 2/3 din rest pentru prăjituri. Câte ouă rămân?',
        steps: ['Toate ouăle', 'Ouăle pentru clătite', 'Rămase după clătite', 'Ouăle pentru prăjituri', 'Rămase la sfârșit'],
        unit: 'ouă',
    },
    de: {
        text: 'Emma kauft 3 Schachteln mit je 12 Eiern. Sie nimmt 1/4 der Eier für Pfannkuchen und 2/3 vom Rest für Kuchen. Wie viele Eier sind übrig?',
        steps: ['Alle Eier', 'Eier für Pfannkuchen', 'Nach den Pfannkuchen übrig', 'Eier für Kuchen', 'Am Ende übrig'],
        unit: 'Eier',
    },
};
