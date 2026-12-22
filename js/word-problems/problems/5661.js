// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 5661.
export default {
    sums: ['60 : 4 x 3 = 45', '60 : 2 = 30', '60 : 3 x 2 = 40', '60 : 6 x 5 = 50', '45 + 30 + 40 + 50 + 75 = 240', '240 : 60 = 4'],
    en: {
        text: 'Ben builds a table. He works 3/4 of an hour on Monday, 1/2 hour on Tuesday, 2/3 of an hour on Wednesday, 5/6 of an hour on Thursday and 75 minutes on Friday. How many hours does he work in total?',
        steps: ['Minutes on Monday', 'Minutes on Tuesday', 'Minutes on Wednesday', 'Minutes on Thursday', 'All the minutes', 'The same in hours'],
        unit: 'hours',
    },
    zh: {
        text: '本在做一张桌子。星期一他做了3/4小时，星期二1/2小时，星期三2/3小时，星期四5/6小时，星期五75分钟。他一共做了多少个小时？',
        steps: ['星期一的分钟数', '星期二的分钟数', '星期三的分钟数', '星期四的分钟数', '一共的分钟数', '换成小时'],
        unit: '小时',
    },
    es: {
        text: 'Ben construye una mesa. Trabaja 3/4 de hora el lunes, 1/2 hora el martes, 2/3 de hora el miércoles, 5/6 de hora el jueves y 75 minutos el viernes. ¿Cuántas horas trabaja en total?',
        steps: ['Minutos del lunes', 'Minutos del martes', 'Minutos del miércoles', 'Minutos del jueves', 'Todos los minutos', 'Lo mismo en horas'],
        unit: 'horas',
    },
    hi: {
        text: 'बेन एक मेज़ बनाता है। वह सोमवार को 3/4 घंटा, मंगलवार को 1/2 घंटा, बुधवार को 2/3 घंटा, गुरुवार को 5/6 घंटा और शुक्रवार को 75 मिनट काम करता है। वह कुल कितने घंटे काम करता है?',
        steps: ['सोमवार के मिनट', 'मंगलवार के मिनट', 'बुधवार के मिनट', 'गुरुवार के मिनट', 'सारे मिनट', 'यही घंटों में'],
        unit: 'घंटे',
    },
    ro: {
        text: 'Ben construiește o masă. Lucrează 3/4 de oră luni, 1/2 de oră marți, 2/3 de oră miercuri, 5/6 de oră joi și 75 de minute vineri. Câte ore lucrează în total?',
        steps: ['Minutele de luni', 'Minutele de marți', 'Minutele de miercuri', 'Minutele de joi', 'Toate minutele', 'Același timp în ore'],
        unit: 'ore',
    },
    de: {
        text: 'Ben baut einen Tisch. Er arbeitet am Montag 3/4 Stunde, am Dienstag 1/2 Stunde, am Mittwoch 2/3 Stunde, am Donnerstag 5/6 Stunde und am Freitag 75 Minuten. Wie viele Stunden arbeitet er insgesamt?',
        steps: ['Minuten am Montag', 'Minuten am Dienstag', 'Minuten am Mittwoch', 'Minuten am Donnerstag', 'Alle Minuten', 'Das Gleiche in Stunden'],
        unit: 'Stunden',
    },
};
