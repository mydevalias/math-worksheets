// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 6178.
export default {
    sums: ['16 x 25 : 100 = 4', '16 - 4 = 12', '12 x 50 : 100 = 6', '12 - 6 = 6', '6 - 1 = 5'],
    en: {
        text: 'A mother bakes 16 brownies. Her children eat 25% of them after school. After dinner the family eats 50% of the rest. At night she eats 1 more. How many brownies are left?',
        steps: ['Eaten after school', 'Left after school', 'Eaten after dinner', 'Left after dinner', 'Left in the end'],
        unit: 'brownies',
    },
    zh: {
        text: '妈妈烤了16块巧克力蛋糕。孩子们放学后吃了25%。晚饭后全家吃了剩下的50%。夜里妈妈又吃了1块。还剩多少块？',
        steps: ['放学后吃的', '放学后剩下的', '晚饭后吃的', '晚饭后剩下的', '最后剩下的'],
        unit: '块蛋糕',
    },
    es: {
        text: 'Una madre hace 16 brownies. Sus hijos comen el 25% después del colegio. Después de cenar, la familia come el 50% del resto. Por la noche ella come 1 más. ¿Cuántos brownies quedan?',
        steps: ['Comidos después del colegio', 'Quedan después del colegio', 'Comidos después de cenar', 'Quedan después de cenar', 'Quedan al final'],
        unit: 'brownies',
    },
    hi: {
        text: 'माँ 16 लड्डू बनाती हैं। बच्चे स्कूल के बाद 25% खा लेते हैं। रात के खाने के बाद परिवार बाकी का 50% खाता है। रात में माँ 1 और खाती हैं। कितने लड्डू बचे?',
        steps: ['स्कूल के बाद खाए', 'स्कूल के बाद बचे', 'रात के खाने के बाद खाए', 'रात के खाने के बाद बचे', 'आखिर में बचे'],
        unit: 'लड्डू',
    },
    ro: {
        text: 'O mamă coace 16 negrese. Copiii mănâncă 25% din ele după școală. După cină, familia mănâncă 50% din rest. Noaptea mama mai mănâncă 1. Câte negrese rămân?',
        steps: ['Mâncate după școală', 'Rămase după școală', 'Mâncate după cină', 'Rămase după cină', 'Rămase la sfârșit'],
        unit: 'negrese',
    },
    de: {
        text: 'Eine Mutter backt 16 Brownies. Ihre Kinder essen nach der Schule 25% davon. Nach dem Abendessen isst die Familie 50% vom Rest. In der Nacht isst die Mutter noch 1. Wie viele Brownies sind übrig?',
        steps: ['Nach der Schule gegessen', 'Nach der Schule übrig', 'Nach dem Abendessen gegessen', 'Nach dem Abendessen übrig', 'Am Ende übrig'],
        unit: 'Brownies',
    },
};
