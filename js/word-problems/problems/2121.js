// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2121.
export default {
    sums: ['70 + 15 = 85', '2 x 85 = 170', '170 - 3 = 167', '70 + 170 = 240', '85 + 167 = 252', '252 - 240 = 12'],
    en: {
        text: 'Ben and Leo play 2 games. In the first game Ben gets 70 points and Leo gets 15 more than Ben. In the second game Ben gets twice as many points as Leo got in the first game. Leo gets 3 fewer than Ben. How many more points does Leo have in total?',
        steps: ['Leo, first game', 'Ben, second game', 'Leo, second game', 'All of Ben\'s points', 'All of Leo\'s points', 'The difference'],
        unit: 'points',
    },
    zh: {
        text: '本和利奥玩了2局。第一局本得70分，利奥比本多15分。第二局本的分数是利奥第一局的两倍，利奥比本少3分。利奥一共比本多多少分？',
        steps: ['利奥第一局', '本第二局', '利奥第二局', '本的总分', '利奥的总分', '相差多少'],
        unit: '分',
    },
    es: {
        text: 'Ben y Leo juegan 2 partidas. En la primera Ben hace 70 puntos y Leo hace 15 más que Ben. En la segunda Ben hace el doble de lo que Leo hizo en la primera. Leo hace 3 menos que Ben. ¿Cuántos puntos más tiene Leo en total?',
        steps: ['Leo, primera partida', 'Ben, segunda partida', 'Leo, segunda partida', 'Todos los puntos de Ben', 'Todos los puntos de Leo', 'La diferencia'],
        unit: 'puntos',
    },
    hi: {
        text: 'बेन और लियो 2 खेल खेलते हैं। पहले खेल में बेन को 70 अंक और लियो को बेन से 15 ज़्यादा मिलते हैं। दूसरे खेल में बेन को लियो के पहले खेल के अंकों से दुगुने मिलते हैं। लियो को बेन से 3 कम मिलते हैं। लियो के कुल कितने अंक ज़्यादा हैं?',
        steps: ['लियो, पहला खेल', 'बेन, दूसरा खेल', 'लियो, दूसरा खेल', 'बेन के सारे अंक', 'लियो के सारे अंक', 'दोनों का अंतर'],
        unit: 'अंक',
    },
    ro: {
        text: 'Ben și Leo joacă 2 partide. În prima, Ben face 70 de puncte, iar Leo cu 15 mai multe decât Ben. În a doua, Ben face de două ori mai multe puncte decât a făcut Leo în prima. Leo face cu 3 mai puține decât Ben. Cu câte puncte are Leo mai mult în total?',
        steps: ['Leo, prima partidă', 'Ben, a doua partidă', 'Leo, a doua partidă', 'Toate punctele lui Ben', 'Toate punctele lui Leo', 'Diferența'],
        unit: 'puncte',
    },
    de: {
        text: 'Ben und Leo spielen 2 Spiele. Im ersten Spiel bekommt Ben 70 Punkte und Leo 15 mehr als Ben. Im zweiten Spiel bekommt Ben doppelt so viele Punkte, wie Leo im ersten Spiel hatte. Leo bekommt 3 weniger als Ben. Wie viele Punkte hat Leo insgesamt mehr?',
        steps: ['Leo, erstes Spiel', 'Ben, zweites Spiel', 'Leo, zweites Spiel', 'Alle Punkte von Ben', 'Alle Punkte von Leo', 'Der Unterschied'],
        unit: 'Punkte',
    },
};
