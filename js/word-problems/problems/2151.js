// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2151.
export default {
    sums: ['2 x 24 = 48', '7 x 2 = 14', '7 x 4 = 28', '14 + 28 = 42', '48 - 42 = 6'],
    en: {
        text: 'A family buys 2 boxes of 24 eggs every week. On each of the 7 days, the children eat 2 eggs in the morning and the parents eat 4 eggs in the evening. How many eggs are left after a week?',
        steps: ['Eggs they buy', 'Eggs the children eat', 'Eggs the parents eat', 'Eggs they eat in total', 'Eggs that are left'],
        unit: 'eggs',
    },
    zh: {
        text: '一家人每周买2盒鸡蛋，每盒24个。一周7天，孩子们每天早上一共吃2个，爸爸妈妈每天晚上一共吃4个。一周后还剩多少个鸡蛋？',
        steps: ['买的鸡蛋', '孩子们吃的', '爸爸妈妈吃的', '一共吃的', '剩下的鸡蛋'],
        unit: '个鸡蛋',
    },
    es: {
        text: 'Una familia compra cada semana 2 cajas de 24 huevos. Cada uno de los 7 días, los hijos comen 2 huevos por la mañana y los padres comen 4 por la noche. ¿Cuántos huevos sobran después de una semana?',
        steps: ['Huevos que compran', 'Huevos de los hijos', 'Huevos de los padres', 'Huevos que comen en total', 'Huevos que sobran'],
        unit: 'huevos',
    },
    hi: {
        text: 'एक परिवार हर हफ़्ते 24-24 अंडों के 2 डिब्बे खरीदता है। हफ़्ते के 7 दिन, बच्चे रोज़ सुबह 2 अंडे और माँ-पापा रोज़ शाम 4 अंडे खाते हैं। एक हफ़्ते बाद कितने अंडे बचे?',
        steps: ['खरीदे हुए अंडे', 'बच्चों के खाए अंडे', 'माँ-पापा के खाए अंडे', 'कुल खाए अंडे', 'बचे हुए अंडे'],
        unit: 'अंडे',
    },
    ro: {
        text: 'O familie cumpără în fiecare săptămână 2 cutii cu câte 24 de ouă. În fiecare dintre cele 7 zile, copiii mănâncă 2 ouă dimineața, iar părinții mănâncă 4 seara. Câte ouă rămân după o săptămână?',
        steps: ['Ouăle cumpărate', 'Ouăle mâncate de copii', 'Ouăle mâncate de părinți', 'Câte mănâncă în total', 'Ouăle rămase'],
        unit: 'ouă',
    },
    de: {
        text: 'Eine Familie kauft jede Woche 2 Schachteln mit je 24 Eiern. An jedem der 7 Tage essen die Kinder am Morgen 2 Eier und die Eltern am Abend 4 Eier. Wie viele Eier sind nach einer Woche übrig?',
        steps: ['Gekaufte Eier', 'Eier, die die Kinder essen', 'Eier, die die Eltern essen', 'Eier, die sie insgesamt essen', 'Eier, die übrig sind'],
        unit: 'Eier',
    },
};
