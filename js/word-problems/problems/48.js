// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 48.
export default {
    sums: ['60 : 5 = 12', '90 - 60 = 30', '30 : 10 = 3', '12 + 3 = 15'],
    en: {
        text: 'A tank holds 90 litres. The first 60 litres flow in at 5 litres a minute. The rest flows in at 10 litres a minute. How many minutes does it take to fill the tank?',
        steps: ['Minutes for the first 60 litres', 'Litres that are left', 'Minutes for these litres', 'All the minutes'],
        unit: 'minutes',
    },
    zh: {
        text: '一个水箱能装90升水。前60升每分钟流进5升，其余的每分钟流进10升。装满水箱要多少分钟？',
        steps: ['前60升用的分钟数', '剩下的升数', '这些水用的分钟数', '一共的分钟数'],
        unit: '分钟',
    },
    es: {
        text: 'En un depósito caben 90 litros. Los primeros 60 litros entran a 5 litros por minuto. El resto entra a 10 litros por minuto. ¿Cuántos minutos tarda en llenarse?',
        steps: ['Minutos para los primeros 60 litros', 'Litros que faltan', 'Minutos para esos litros', 'Todos los minutos'],
        unit: 'minutos',
    },
    hi: {
        text: 'एक टंकी में 90 लीटर पानी आता है। पहले 60 लीटर, 5 लीटर प्रति मिनट से भरते हैं। बाकी पानी 10 लीटर प्रति मिनट से भरता है। टंकी भरने में कितने मिनट लगते हैं?',
        steps: ['पहले 60 लीटर के मिनट', 'बाकी लीटर', 'इन लीटर के मिनट', 'सारे मिनट'],
        unit: 'मिनट',
    },
    ro: {
        text: 'Într-un rezervor încap 90 de litri. Primii 60 de litri curg cu 5 litri pe minut. Restul curge cu 10 litri pe minut. În câte minute se umple rezervorul?',
        steps: ['Minutele pentru primii 60 de litri', 'Litrii rămași', 'Minutele pentru acești litri', 'Toate minutele'],
        unit: 'minute',
    },
    de: {
        text: 'In einen Tank passen 90 Liter. Die ersten 60 Liter fließen mit 5 Litern pro Minute hinein, der Rest mit 10 Litern pro Minute. Wie viele Minuten dauert es, bis der Tank voll ist?',
        steps: ['Minuten für die ersten 60 Liter', 'Liter, die fehlen', 'Minuten für diese Liter', 'Alle Minuten'],
        unit: 'Minuten',
    },
};
