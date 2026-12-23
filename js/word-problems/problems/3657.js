// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 3657.
export default {
    sums: ['6 x 60 = 360', '360 : 45 = 8', '360 : 20 = 18', '18 - 8 = 10'],
    en: {
        text: 'An old machine sharpens one pencil in 45 seconds. A new machine needs only 20 seconds. How many more pencils does the new machine sharpen in 6 minutes?',
        steps: ['The 6 minutes in seconds', 'Pencils of the old machine', 'Pencils of the new machine', 'The difference'],
        unit: 'pencils',
    },
    zh: {
        text: '旧机器削一支铅笔要45秒，新机器只要20秒。6分钟里新机器比旧机器多削多少支铅笔？',
        steps: ['把6分钟换成秒', '旧机器削的铅笔', '新机器削的铅笔', '相差多少'],
        unit: '支铅笔',
    },
    es: {
        text: 'Una máquina vieja afila un lápiz en 45 segundos. Una nueva necesita solo 20 segundos. ¿Cuántos lápices más afila la nueva en 6 minutos?',
        steps: ['Los 6 minutos en segundos', 'Lápices de la vieja', 'Lápices de la nueva', 'La diferencia'],
        unit: 'lápices',
    },
    hi: {
        text: 'एक पुरानी मशीन एक पेंसिल 45 सेकंड में छीलती है। नई मशीन को केवल 20 सेकंड लगते हैं। 6 मिनट में नई मशीन कितनी ज़्यादा पेंसिलें छीलती है?',
        steps: ['6 मिनट सेकंड में', 'पुरानी मशीन की पेंसिलें', 'नई मशीन की पेंसिलें', 'दोनों का अंतर'],
        unit: 'पेंसिलें',
    },
    ro: {
        text: 'O ascuțitoare electrică veche ascute un creion în 45 de secunde. Una nouă are nevoie de doar 20 de secunde. Cu câte creioane mai mult ascute cea nouă în 6 minute?',
        steps: ['Cele 6 minute în secunde', 'Creioanele ascuțite de cea veche', 'Creioanele ascuțite de cea nouă', 'Diferența'],
        unit: 'creioane',
    },
    de: {
        text: 'Eine alte Maschine spitzt einen Bleistift in 45 Sekunden. Eine neue Maschine braucht nur 20 Sekunden. Wie viele Bleistifte spitzt die neue Maschine in 6 Minuten mehr?',
        steps: ['Die 6 Minuten in Sekunden', 'Bleistifte der alten Maschine', 'Bleistifte der neuen Maschine', 'Der Unterschied'],
        unit: 'Bleistifte',
    },
};
