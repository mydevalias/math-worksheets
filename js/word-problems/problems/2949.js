// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2949.
export default {
    sums: ['7 x 7 = 49', '7 - 1 = 6', '6 x 6 = 36', '6 - 1 = 5', '5 x 5 = 25', '49 + 36 + 25 = 110'],
    en: {
        text: 'Ben builds a tower with 3 levels from small cubes. Each level is a full square. The bottom level has 7 cubes on each side. Each level above has 1 cube less on each side. How many cubes does he need?',
        steps: ['Cubes in the bottom level', 'Side of the middle level', 'Cubes in the middle level', 'Side of the top level', 'Cubes in the top level', 'All the cubes'],
        unit: 'cubes',
    },
    zh: {
        text: '本用小方块搭一座3层的塔，每层都是一个实心的正方形。最下面一层每边有7个方块，往上每层每边少1个。他需要多少个方块？',
        steps: ['最下面一层的方块', '中间一层每边的方块', '中间一层的方块', '最上面一层每边的方块', '最上面一层的方块', '所有的方块'],
        unit: '个方块',
    },
    es: {
        text: 'Ben construye una torre de 3 pisos con cubos pequeños. Cada piso es un cuadrado lleno. El piso de abajo tiene 7 cubos por lado. Cada piso de encima tiene 1 cubo menos por lado. ¿Cuántos cubos necesita?',
        steps: ['Cubos del piso de abajo', 'Lado del piso del medio', 'Cubos del piso del medio', 'Lado del piso de arriba', 'Cubos del piso de arriba', 'Todos los cubos'],
        unit: 'cubos',
    },
    hi: {
        text: 'बेन छोटे घनों से 3 मंज़िल की मीनार बनाता है। हर मंज़िल एक भरा हुआ वर्ग है। सबसे नीचे की मंज़िल में हर तरफ़ 7 घन हैं। हर ऊपर वाली मंज़िल में हर तरफ़ 1 घन कम है। उसे कितने घन चाहिए?',
        steps: ['नीचे की मंज़िल के घन', 'बीच की मंज़िल की एक तरफ़', 'बीच की मंज़िल के घन', 'ऊपर की मंज़िल की एक तरफ़', 'ऊपर की मंज़िल के घन', 'सारे घन'],
        unit: 'घन',
    },
    ro: {
        text: 'Ben construiește un turn cu 3 etaje din cuburi mici. Fiecare etaj este un pătrat plin. Etajul de jos are 7 cuburi pe fiecare latură. Fiecare etaj de deasupra are cu 1 cub mai puțin pe latură. De câte cuburi are nevoie?',
        steps: ['Cuburile din etajul de jos', 'Latura etajului din mijloc', 'Cuburile din etajul din mijloc', 'Latura etajului de sus', 'Cuburile din etajul de sus', 'Toate cuburile'],
        unit: 'cuburi',
    },
    de: {
        text: 'Ben baut aus kleinen Würfeln einen Turm mit 3 Stufen. Jede Stufe ist ein volles Quadrat. Die unterste Stufe hat 7 Würfel an jeder Seite. Jede Stufe darüber hat an jeder Seite 1 Würfel weniger. Wie viele Würfel braucht er?',
        steps: ['Würfel in der untersten Stufe', 'Seite der mittleren Stufe', 'Würfel in der mittleren Stufe', 'Seite der obersten Stufe', 'Würfel in der obersten Stufe', 'Alle Würfel'],
        unit: 'Würfel',
    },
};
