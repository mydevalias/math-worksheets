// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 5088.
export default {
    sums: ['6 + 5 + 8 = 19', '3 x 6 = 18', '3 x 5 = 15', '3 x 8 = 24', '18 + 15 + 24 = 57', '57 - 19 = 38'],
    en: {
        text: 'In a normal week Leo bakes 6 cheese cakes, 5 fruit cakes and 8 chocolate cakes. This week he bakes 3 times as many of each kind. How many more cakes than in a normal week does he bake?',
        steps: ['Cakes in a normal week', 'Cheese cakes this week', 'Fruit cakes this week', 'Chocolate cakes this week', 'All the cakes this week', 'The difference'],
        unit: 'cakes',
    },
    zh: {
        text: '平时一周利奥烤6个奶酪蛋糕、5个水果蛋糕和8个巧克力蛋糕。这周每种都烤了平时的3倍。这周比平时多烤了多少个蛋糕？',
        steps: ['平时一周的蛋糕', '这周的奶酪蛋糕', '这周的水果蛋糕', '这周的巧克力蛋糕', '这周所有的蛋糕', '相差多少'],
        unit: '个蛋糕',
    },
    es: {
        text: 'En una semana normal Leo hace 6 pasteles de queso, 5 de fruta y 8 de chocolate. Esta semana hace 3 veces más de cada tipo. ¿Cuántos pasteles más que en una semana normal hace?',
        steps: ['Pasteles en una semana normal', 'De queso esta semana', 'De fruta esta semana', 'De chocolate esta semana', 'Todos los de esta semana', 'La diferencia'],
        unit: 'pasteles',
    },
    hi: {
        text: 'आम हफ़्ते में लियो 6 पनीर वाले, 5 फलों वाले और 8 चॉकलेट वाले केक बनाता है। इस हफ़्ते वह हर तरह के 3 गुना केक बनाता है। वह आम हफ़्ते से कितने ज़्यादा केक बनाता है?',
        steps: ['आम हफ़्ते के केक', 'इस हफ़्ते पनीर वाले', 'इस हफ़्ते फलों वाले', 'इस हफ़्ते चॉकलेट वाले', 'इस हफ़्ते के सारे केक', 'दोनों का अंतर'],
        unit: 'केक',
    },
    ro: {
        text: 'Într-o săptămână obișnuită, Leo face 6 prăjituri cu brânză, 5 cu fructe și 8 cu ciocolată. Săptămâna aceasta face de 3 ori mai multe din fiecare fel. Cu câte prăjituri face mai mult decât într-o săptămână obișnuită?',
        steps: ['Prăjiturile dintr-o săptămână obișnuită', 'Cu brânză săptămâna aceasta', 'Cu fructe săptămâna aceasta', 'Cu ciocolată săptămâna aceasta', 'Toate din săptămâna aceasta', 'Diferența'],
        unit: 'prăjituri',
    },
    de: {
        text: 'In einer normalen Woche backt Leo 6 Käsekuchen, 5 Obstkuchen und 8 Schokoladenkuchen. Diese Woche backt er von jeder Sorte 3-mal so viele. Wie viele Kuchen backt er mehr als in einer normalen Woche?',
        steps: ['Kuchen in einer normalen Woche', 'Käsekuchen diese Woche', 'Obstkuchen diese Woche', 'Schokoladenkuchen diese Woche', 'Alle Kuchen diese Woche', 'Der Unterschied'],
        unit: 'Kuchen',
    },
};
