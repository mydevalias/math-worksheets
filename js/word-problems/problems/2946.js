// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2946.
export default {
    sums: ['30 : 2 = 15', '15 x 28 = 420', '15 x 40 = 600', '420 + 600 = 1020', '1020 : 60 = 17'],
    en: {
        text: 'Eva and Max play chess and make 30 moves in total, the same number each. Eva needs 28 seconds for a move and Max needs 40 seconds. How many minutes does the game last?',
        steps: ['Moves for each player', 'Seconds for Eva\'s moves', 'Seconds for Max\'s moves', 'All the seconds', 'The same in minutes'],
        unit: 'minutes',
    },
    zh: {
        text: '伊娃和马克斯下棋，一共走了30步，两人走的步数一样多。伊娃走一步要28秒，马克斯要40秒。这盘棋下了多少分钟？',
        steps: ['每人走的步数', '伊娃用的秒数', '马克斯用的秒数', '一共的秒数', '换成分钟'],
        unit: '分钟',
    },
    es: {
        text: 'Eva y Max juegan al ajedrez y hacen 30 jugadas en total, las mismas cada uno. Eva tarda 28 segundos por jugada y Max tarda 40 segundos. ¿Cuántos minutos dura la partida?',
        steps: ['Jugadas de cada uno', 'Segundos de Eva', 'Segundos de Max', 'Todos los segundos', 'Lo mismo en minutos'],
        unit: 'minutos',
    },
    hi: {
        text: 'ईवा और मैक्स शतरंज खेलते हैं और कुल 30 चालें चलते हैं, दोनों बराबर। ईवा को एक चाल में 28 सेकंड और मैक्स को 40 सेकंड लगते हैं। खेल कितने मिनट चलता है?',
        steps: ['हर खिलाड़ी की चालें', 'ईवा के सेकंड', 'मैक्स के सेकंड', 'सारे सेकंड', 'यही मिनटों में'],
        unit: 'मिनट',
    },
    ro: {
        text: 'Eva și Max joacă șah și fac 30 de mutări în total, la fel de multe fiecare. Eva are nevoie de 28 de secunde pentru o mutare, iar Max de 40. Câte minute durează partida?',
        steps: ['Mutările fiecăruia', 'Secundele Evei', 'Secundele lui Max', 'Toate secundele', 'Același timp în minute'],
        unit: 'minute',
    },
    de: {
        text: 'Eva und Max spielen Schach und machen insgesamt 30 Züge, jeder gleich viele. Eva braucht 28 Sekunden für einen Zug und Max braucht 40 Sekunden. Wie viele Minuten dauert das Spiel?',
        steps: ['Züge für jeden Spieler', 'Sekunden für Evas Züge', 'Sekunden für die Züge von Max', 'Alle Sekunden', 'Das Gleiche in Minuten'],
        unit: 'Minuten',
    },
};
