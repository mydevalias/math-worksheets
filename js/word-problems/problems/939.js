// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 939.
export default {
    sums: ['1 x 3 = 3', '3 x 1 = 3', '3 + 3 = 6', '2 x 3 = 6', '2 x 1 = 2', '6 + 2 = 8', '8 - 6 = 2'],
    en: {
        text: 'In football, a win gives 3 points and a draw gives 1 point. The blue team has 1 win and 3 draws. The red team has 2 wins and 2 draws. How many more points does the red team have?',
        steps: ['Blue: points for the win', 'Blue: points for the draws', 'All the blue points', 'Red: points for the wins', 'Red: points for the draws', 'All the red points', 'The difference'],
        unit: 'points',
    },
    zh: {
        text: '足球比赛中，赢一场得3分，平一场得1分。蓝队赢1场、平3场，红队赢2场、平2场。红队比蓝队多多少分？',
        steps: ['蓝队：赢球的分', '蓝队：平局的分', '蓝队的总分', '红队：赢球的分', '红队：平局的分', '红队的总分', '相差多少'],
        unit: '分',
    },
    es: {
        text: 'En el fútbol, ganar da 3 puntos y empatar da 1 punto. El equipo azul gana 1 partido y empata 3. El equipo rojo gana 2 y empata 2. ¿Cuántos puntos más tiene el equipo rojo?',
        steps: ['Azul: puntos por ganar', 'Azul: puntos por empatar', 'Todos los puntos del azul', 'Rojo: puntos por ganar', 'Rojo: puntos por empatar', 'Todos los puntos del rojo', 'La diferencia'],
        unit: 'puntos',
    },
    hi: {
        text: 'फ़ुटबॉल में जीत पर 3 अंक और बराबरी पर 1 अंक मिलता है। नीली टीम 1 मैच जीतती है और 3 बराबर खेलती है। लाल टीम 2 मैच जीतती है और 2 बराबर खेलती है। लाल टीम के कितने अंक ज़्यादा हैं?',
        steps: ['नीली: जीत के अंक', 'नीली: बराबरी के अंक', 'नीली टीम के सारे अंक', 'लाल: जीत के अंक', 'लाल: बराबरी के अंक', 'लाल टीम के सारे अंक', 'दोनों का अंतर'],
        unit: 'अंक',
    },
    ro: {
        text: 'La fotbal, o victorie aduce 3 puncte, iar un egal aduce 1 punct. Echipa albastră are 1 victorie și 3 egaluri. Echipa roșie are 2 victorii și 2 egaluri. Cu câte puncte are mai mult echipa roșie?',
        steps: ['Echipa albastră: punctele din victorie', 'Echipa albastră: punctele din egaluri', 'Toate punctele echipei albastre', 'Echipa roșie: punctele din victorii', 'Echipa roșie: punctele din egaluri', 'Toate punctele echipei roșii', 'Diferența'],
        unit: 'puncte',
    },
    de: {
        text: 'Im Fußball gibt ein Sieg 3 Punkte und ein Unentschieden 1 Punkt. Die blaue Mannschaft hat 1 Sieg und 3 Unentschieden. Die rote Mannschaft hat 2 Siege und 2 Unentschieden. Wie viele Punkte hat die rote Mannschaft mehr?',
        steps: ['Blau: Punkte für den Sieg', 'Blau: Punkte für die Unentschieden', 'Alle blauen Punkte', 'Rot: Punkte für die Siege', 'Rot: Punkte für die Unentschieden', 'Alle roten Punkte', 'Der Unterschied'],
        unit: 'Punkte',
    },
};
