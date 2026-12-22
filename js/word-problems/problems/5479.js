// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 5479.
export default {
    sums: ['100 : 5 x 2 = 40', '40 + 15 = 55', '15 + 5 = 20', '55 + 20 = 75', '100 - 75 = 25'],
    en: {
        text: 'A water tank holds 100 litres. 2/5 of it is full. On the first day of rain, 15 litres go into the tank. On the second day, 5 litres more than on the first day go in. On the third day, rain fills the tank exactly. How many litres go in on the third day?',
        steps: ['Water at first', 'After the first day', 'Rain on the second day', 'After the second day', 'Rain on the third day'],
        unit: 'litres',
    },
    zh: {
        text: '一个水箱能装100升水，现在装了2/5。下雨第一天流进15升。第二天比第一天多流进5升。第三天水箱正好装满。第三天流进多少升？',
        steps: ['原来的水', '第一天以后', '第二天的雨水', '第二天以后', '第三天的雨水'],
        unit: '升',
    },
    es: {
        text: 'En un depósito caben 100 litros de agua. Están llenos 2/5. El primer día de lluvia entran 15 litros. El segundo día entran 5 litros más que el primero. El tercer día la lluvia lo llena justo. ¿Cuántos litros entran el tercer día?',
        steps: ['Agua al principio', 'Después del primer día', 'Lluvia del segundo día', 'Después del segundo día', 'Lluvia del tercer día'],
        unit: 'litros',
    },
    hi: {
        text: 'एक टंकी में 100 लीटर पानी आता है। उसका 2/5 भरा है। बारिश के पहले दिन 15 लीटर पानी आता है। दूसरे दिन पहले दिन से 5 लीटर ज़्यादा आता है। तीसरे दिन टंकी ठीक पूरी भर जाती है। तीसरे दिन कितने लीटर पानी आता है?',
        steps: ['शुरू का पानी', 'पहले दिन के बाद', 'दूसरे दिन की बारिश', 'दूसरे दिन के बाद', 'तीसरे दिन की बारिश'],
        unit: 'लीटर',
    },
    ro: {
        text: 'Într-un rezervor încap 100 de litri de apă. Este plin 2/5 din el. În prima zi de ploaie intră 15 litri. În a doua zi intră cu 5 litri mai mult decât în prima. În a treia zi, ploaia îl umple exact. Câți litri intră în a treia zi?',
        steps: ['Apa de la început', 'După prima zi', 'Ploaia din a doua zi', 'După a doua zi', 'Ploaia din a treia zi'],
        unit: 'litri',
    },
    de: {
        text: 'In einen Wassertank passen 100 Liter. 2/5 davon sind voll. Am ersten Regentag kommen 15 Liter in den Tank. Am zweiten Tag kommen 5 Liter mehr dazu als am ersten Tag. Am dritten Tag füllt der Regen den Tank genau. Wie viele Liter kommen am dritten Tag dazu?',
        steps: ['Wasser am Anfang', 'Nach dem ersten Tag', 'Regen am zweiten Tag', 'Nach dem zweiten Tag', 'Regen am dritten Tag'],
        unit: 'Liter',
    },
};
