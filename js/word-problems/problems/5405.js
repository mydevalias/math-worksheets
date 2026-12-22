// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 5405.
export default {
    sums: ['65 + 10 = 75', '75 - 5 = 70', '70 + 15 = 85', '65 + 75 + 70 + 85 = 295'],
    en: {
        text: 'A post office sends 65 letters on Monday. On Tuesday it sends 10 more than on Monday. On Wednesday it sends 5 fewer than on Tuesday. On Thursday it sends 15 more than on Wednesday. How many letters does it send in total?',
        steps: ['Tuesday', 'Wednesday', 'Thursday', 'All four days together'],
        unit: 'letters',
    },
    zh: {
        text: '邮局星期一寄出65封信，星期二比星期一多10封，星期三比星期二少5封，星期四比星期三多15封。一共寄出多少封信？',
        steps: ['星期二', '星期三', '星期四', '四天一共'],
        unit: '封信',
    },
    es: {
        text: 'Una oficina de correos envía 65 cartas el lunes. El martes envía 10 más que el lunes. El miércoles, 5 menos que el martes. El jueves, 15 más que el miércoles. ¿Cuántas cartas envía en total?',
        steps: ['Martes', 'Miércoles', 'Jueves', 'Los cuatro días juntos'],
        unit: 'cartas',
    },
    hi: {
        text: 'एक डाकघर सोमवार को 65 चिट्ठियाँ भेजता है। मंगलवार को सोमवार से 10 ज़्यादा, बुधवार को मंगलवार से 5 कम और गुरुवार को बुधवार से 15 ज़्यादा भेजता है। वह कुल कितनी चिट्ठियाँ भेजता है?',
        steps: ['मंगलवार', 'बुधवार', 'गुरुवार', 'चारों दिन मिलाकर'],
        unit: 'चिट्ठियाँ',
    },
    ro: {
        text: 'O poștă trimite luni 65 de scrisori. Marți trimite cu 10 mai multe decât luni. Miercuri trimite cu 5 mai puține decât marți. Joi trimite cu 15 mai multe decât miercuri. Câte scrisori trimite în total?',
        steps: ['Marți', 'Miercuri', 'Joi', 'Toate cele patru zile'],
        unit: 'scrisori',
    },
    de: {
        text: 'Eine Post verschickt am Montag 65 Briefe. Am Dienstag verschickt sie 10 mehr als am Montag. Am Mittwoch verschickt sie 5 weniger als am Dienstag. Am Donnerstag verschickt sie 15 mehr als am Mittwoch. Wie viele Briefe verschickt sie insgesamt?',
        steps: ['Dienstag', 'Mittwoch', 'Donnerstag', 'Alle vier Tage zusammen'],
        unit: 'Briefe',
    },
};
