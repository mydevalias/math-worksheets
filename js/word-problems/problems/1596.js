// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1596.
export default {
    sums: ['7 x 3 = 21', '74 + 21 = 95', '2 x 2 = 4', '86 + 4 = 90', '95 - 90 = 5'],
    en: {
        text: 'In a basketball game, the blue team has 86 points and the red team has 74. Then the red team scores 7 baskets worth 3 points each. The blue team scores 2 baskets worth 2 points each. By how many points does the red team win?',
        steps: ['New points of the red team', 'All the points of the red team', 'New points of the blue team', 'All the points of the blue team', 'The difference'],
        unit: 'points',
    },
    zh: {
        text: '一场篮球赛中，蓝队有86分，红队有74分。后来红队投进7个球，每个3分；蓝队投进2个球，每个2分。红队赢了多少分？',
        steps: ['红队新得的分', '红队的总分', '蓝队新得的分', '蓝队的总分', '相差多少'],
        unit: '分',
    },
    es: {
        text: 'En un partido de baloncesto, el equipo azul tiene 86 puntos y el rojo tiene 74. Luego el rojo mete 7 canastas de 3 puntos cada una. El azul mete 2 canastas de 2 puntos cada una. ¿Por cuántos puntos gana el equipo rojo?',
        steps: ['Puntos nuevos del rojo', 'Todos los puntos del rojo', 'Puntos nuevos del azul', 'Todos los puntos del azul', 'La diferencia'],
        unit: 'puntos',
    },
    hi: {
        text: 'बास्केटबॉल के एक मैच में नीली टीम के 86 अंक हैं और लाल टीम के 74। फिर लाल टीम 3-3 अंक वाले 7 गोल करती है। नीली टीम 2-2 अंक वाले 2 गोल करती है। लाल टीम कितने अंकों से जीतती है?',
        steps: ['लाल टीम के नए अंक', 'लाल टीम के सारे अंक', 'नीली टीम के नए अंक', 'नीली टीम के सारे अंक', 'दोनों का अंतर'],
        unit: 'अंक',
    },
    ro: {
        text: 'Într-un meci de baschet, echipa albastră are 86 de puncte, iar cea roșie are 74. Apoi echipa roșie înscrie 7 coșuri de câte 3 puncte. Echipa albastră înscrie 2 coșuri de câte 2 puncte. Cu câte puncte câștigă echipa roșie?',
        steps: ['Punctele noi ale echipei roșii', 'Toate punctele echipei roșii', 'Punctele noi ale echipei albastre', 'Toate punctele echipei albastre', 'Diferența'],
        unit: 'puncte',
    },
    de: {
        text: 'In einem Basketballspiel hat die blaue Mannschaft 86 Punkte und die rote 74. Dann wirft die rote Mannschaft 7 Körbe zu je 3 Punkten. Die blaue Mannschaft wirft 2 Körbe zu je 2 Punkten. Mit wie vielen Punkten Vorsprung gewinnt die rote Mannschaft?',
        steps: ['Neue Punkte der roten Mannschaft', 'Alle Punkte der roten Mannschaft', 'Neue Punkte der blauen Mannschaft', 'Alle Punkte der blauen Mannschaft', 'Der Unterschied'],
        unit: 'Punkte',
    },
};
