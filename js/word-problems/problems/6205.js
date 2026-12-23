// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 6205.
export default {
    sums: ['12 : 2 = 6', '12 + 6 = 18', '56 - 18 = 38'],
    en: {
        text: 'A team played 56 games. It lost 12 games and drew half as many. It won all the others. How many games did it win?',
        steps: ['Drawn games', 'Games it did not win', 'Take them away from all the games'],
        unit: 'games',
    },
    zh: {
        text: '一支球队打了56场比赛，输了12场，平局的场数是输的一半，其余的都赢了。它赢了多少场？',
        steps: ['平局的场数', '没有赢的场数', '从总场数里减去'],
        unit: '场比赛',
    },
    es: {
        text: 'Un equipo jugó 56 partidos. Perdió 12 partidos y empató la mitad de esa cantidad. Ganó todos los demás. ¿Cuántos partidos ganó?',
        steps: ['Partidos empatados', 'Partidos que no ganó', 'Réstalos del total'],
        unit: 'partidos',
    },
    hi: {
        text: 'एक टीम ने 56 मैच खेले। वह 12 मैच हारी और उसके आधे मैच बराबर रहे। बाकी सब वह जीती। टीम ने कितने मैच जीते?',
        steps: ['बराबर रहे मैच', 'जो मैच वह नहीं जीती', 'उन्हें कुल मैचों में से घटाओ'],
        unit: 'मैच',
    },
    ro: {
        text: 'O echipă a jucat 56 de meciuri. A pierdut 12 meciuri, iar jumătate din acest număr le-a terminat la egalitate. Pe toate celelalte le-a câștigat. Câte meciuri a câștigat?',
        steps: ['Meciurile terminate la egalitate', 'Meciurile pe care nu le-a câștigat', 'Scade-le din toate meciurile'],
        unit: 'meciuri',
    },
    de: {
        text: 'Eine Mannschaft hat 56 Spiele gespielt. Sie hat 12 Spiele verloren und halb so viele unentschieden gespielt. Alle anderen hat sie gewonnen. Wie viele Spiele hat sie gewonnen?',
        steps: ['Unentschiedene Spiele', 'Spiele, die sie nicht gewonnen hat', 'Von allen Spielen abziehen'],
        unit: 'Spiele',
    },
};
