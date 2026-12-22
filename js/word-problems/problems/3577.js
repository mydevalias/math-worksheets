// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 3577.
export default {
    sums: ['10 x 60 = 600', '600 - 30 = 570', '2 + 4 + 1 = 7', '7 x 60 = 420', '570 - 420 = 150'],
    en: {
        text: 'Mia and Tom each swim 10 laps. Mia needs 10 minutes. Tom finishes 30 seconds before Mia. He swims the first 5 laps in 2 minutes, the next 3 laps in 4 minutes and the next lap in 1 minute. How many seconds does he need for the last lap?',
        steps: ['Mia\'s time in seconds', 'Tom\'s time in seconds', 'Tom\'s minutes without the last lap', 'The same in seconds', 'Seconds for the last lap'],
        unit: 'seconds',
    },
    zh: {
        text: '米娅和汤姆各游10圈。米娅用了10分钟，汤姆比她早30秒游完。汤姆前5圈用了2分钟，接下来3圈用了4分钟，再下一圈用了1分钟。他最后一圈用了多少秒？',
        steps: ['米娅用的秒数', '汤姆用的秒数', '汤姆除最后一圈外的分钟数', '换成秒', '最后一圈的秒数'],
        unit: '秒',
    },
    es: {
        text: 'Mia y Tom nadan 10 largos cada uno. Mia tarda 10 minutos. Tom termina 30 segundos antes que Mia. Nada los 5 primeros largos en 2 minutos, los 3 siguientes en 4 minutos y el siguiente en 1 minuto. ¿Cuántos segundos tarda en el último largo?',
        steps: ['Tiempo de Mia en segundos', 'Tiempo de Tom en segundos', 'Minutos de Tom sin el último largo', 'Lo mismo en segundos', 'Segundos del último largo'],
        unit: 'segundos',
    },
    hi: {
        text: 'मिया और टॉम दोनों 10-10 चक्कर तैरते हैं। मिया को 10 मिनट लगते हैं। टॉम मिया से 30 सेकंड पहले पूरा करता है। वह पहले 5 चक्कर 2 मिनट में, अगले 3 चक्कर 4 मिनट में और अगला चक्कर 1 मिनट में तैरता है। आखिरी चक्कर में उसे कितने सेकंड लगते हैं?',
        steps: ['मिया का समय सेकंड में', 'टॉम का समय सेकंड में', 'आखिरी चक्कर के बिना टॉम के मिनट', 'यही सेकंड में', 'आखिरी चक्कर के सेकंड'],
        unit: 'सेकंड',
    },
    ro: {
        text: 'Mia și Tom înoată fiecare 10 ture. Mia are nevoie de 10 minute. Tom termină cu 30 de secunde înaintea Miei. El înoată primele 5 ture în 2 minute, următoarele 3 ture în 4 minute și următoarea tură în 1 minut. De câte secunde are nevoie pentru ultima tură?',
        steps: ['Timpul Miei în secunde', 'Timpul lui Tom în secunde', 'Minutele lui Tom fără ultima tură', 'Același timp în secunde', 'Secundele pentru ultima tură'],
        unit: 'secunde',
    },
    de: {
        text: 'Mia und Tom schwimmen je 10 Bahnen. Mia braucht 10 Minuten. Tom ist 30 Sekunden vor Mia fertig. Er schwimmt die ersten 5 Bahnen in 2 Minuten, die nächsten 3 Bahnen in 4 Minuten und die nächste Bahn in 1 Minute. Wie viele Sekunden braucht er für die letzte Bahn?',
        steps: ['Mias Zeit in Sekunden', 'Toms Zeit in Sekunden', 'Toms Minuten ohne die letzte Bahn', 'Das Gleiche in Sekunden', 'Sekunden für die letzte Bahn'],
        unit: 'Sekunden',
    },
};
