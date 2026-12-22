// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 28.
export default {
    sums: ['800 x 70 : 100 = 560', '800 - 560 = 240', '400 : 5 x 3 = 240', '400 - 240 = 160', '240 + 160 = 400'],
    en: {
        text: 'Leo takes 800 photos on a trip and deletes 70% of them. Then he takes 400 more photos and deletes 3/5 of these. How many photos does he keep in total?',
        steps: ['Photos he deletes first', 'Photos he keeps from the first 800', 'Photos he deletes later', 'Photos he keeps from the next 400', 'All the photos he keeps'],
        unit: 'photos',
    },
    zh: {
        text: '利奥旅行时拍了800张照片，删掉了70%。后来他又拍了400张，删掉了其中的3/5。他一共留下多少张照片？',
        steps: ['第一次删掉的照片', '前800张里留下的', '后来删掉的照片', '后400张里留下的', '一共留下的照片'],
        unit: '张照片',
    },
    es: {
        text: 'Leo hace 800 fotos en un viaje y borra el 70%. Luego hace 400 fotos más y borra 3/5 de ellas. ¿Con cuántas fotos se queda en total?',
        steps: ['Fotos que borra primero', 'Fotos que guarda de las 800', 'Fotos que borra después', 'Fotos que guarda de las 400', 'Todas las que guarda'],
        unit: 'fotos',
    },
    hi: {
        text: 'लियो यात्रा में 800 फ़ोटो लेता है और उनमें से 70% मिटा देता है। फिर वह 400 और फ़ोटो लेता है और उनमें से 3/5 मिटा देता है। उसके पास कुल कितने फ़ोटो रहते हैं?',
        steps: ['पहले मिटाए हुए फ़ोटो', '800 में से रखे हुए', 'बाद में मिटाए हुए फ़ोटो', '400 में से रखे हुए', 'कुल रखे हुए फ़ोटो'],
        unit: 'फ़ोटो',
    },
    ro: {
        text: 'Leo face 800 de fotografii într-o excursie și șterge 70% din ele. Apoi mai face 400 de fotografii și șterge 3/5 din acestea. Câte fotografii păstrează în total?',
        steps: ['Fotografiile șterse prima dată', 'Cele păstrate din primele 800', 'Fotografiile șterse apoi', 'Cele păstrate din următoarele 400', 'Toate fotografiile păstrate'],
        unit: 'fotografii',
    },
    de: {
        text: 'Leo macht auf einer Reise 800 Fotos und löscht 70% davon. Dann macht er noch 400 Fotos und löscht 3/5 von diesen. Wie viele Fotos behält er insgesamt?',
        steps: ['Fotos, die er zuerst löscht', 'Fotos, die er von den ersten 800 behält', 'Fotos, die er später löscht', 'Fotos, die er von den nächsten 400 behält', 'Alle Fotos, die er behält'],
        unit: 'Fotos',
    },
};
