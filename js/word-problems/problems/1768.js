// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1768.
export default {
    sums: ['3 + 2 = 5', '20 - 5 = 15', '15 x 10 = 150'],
    en: {
        text: 'A garden has 20 rows with 10 plants in each. The first 3 rows are mint and the last 2 rows are basil. All the other rows are lettuce. How many lettuce plants are there?',
        steps: ['Rows of mint and basil', 'Rows of lettuce', 'Lettuce plants'],
        unit: 'plants',
    },
    zh: {
        text: '花园有20行，每行10棵。前3行是薄荷，最后2行是罗勒，其余的都是生菜。有多少棵生菜？',
        steps: ['薄荷和罗勒的行数', '生菜的行数', '生菜的棵数'],
        unit: '棵',
    },
    es: {
        text: 'Un huerto tiene 20 filas de 10 plantas. Las 3 primeras filas son de menta y las 2 últimas son de albahaca. Todas las demás son de lechuga. ¿Cuántas plantas de lechuga hay?',
        steps: ['Filas de menta y albahaca', 'Filas de lechuga', 'Plantas de lechuga'],
        unit: 'plantas',
    },
    hi: {
        text: 'एक बगीचे में 20 कतारें हैं और हर कतार में 10 पौधे। पहली 3 कतारों में पुदीना और आखिरी 2 में तुलसी है। बाकी सब कतारों में पालक है। पालक के कितने पौधे हैं?',
        steps: ['पुदीने और तुलसी की कतारें', 'पालक की कतारें', 'पालक के पौधे'],
        unit: 'पौधे',
    },
    ro: {
        text: 'O grădină are 20 de rânduri cu câte 10 plante. Primele 3 rânduri sunt de mentă, iar ultimele 2 sunt de busuioc. Toate celelalte sunt de salată. Câte plante de salată sunt?',
        steps: ['Rândurile de mentă și busuioc', 'Rândurile de salată', 'Plantele de salată'],
        unit: 'plante',
    },
    de: {
        text: 'Ein Garten hat 20 Reihen mit je 10 Pflanzen. In den ersten 3 Reihen wächst Minze und in den letzten 2 Reihen Basilikum. In allen anderen wächst Salat. Wie viele Salatpflanzen gibt es?',
        steps: ['Reihen mit Minze und Basilikum', 'Reihen mit Salat', 'Salatpflanzen'],
        unit: 'Pflanzen',
    },
};
