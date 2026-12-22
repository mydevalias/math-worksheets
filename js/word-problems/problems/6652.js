// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 6652.
export default {
    sums: ['49 + 59 = 108', '285 - 108 = 177'],
    en: {
        text: 'A bowl has 285 sweets. 49 are red and 59 are green. How many sweets have another colour?',
        steps: ['Red and green together', 'All the other sweets'],
        unit: 'sweets',
    },
    zh: {
        text: '碗里有285颗糖，49颗是红色的，59颗是绿色的。其他颜色的糖有多少颗？',
        steps: ['红色和绿色一共', '其他的糖'],
        unit: '颗糖',
    },
    es: {
        text: 'En un bol hay 285 caramelos. 49 son rojos y 59 son verdes. ¿Cuántos caramelos son de otro color?',
        steps: ['Rojos y verdes juntos', 'Todos los demás'],
        unit: 'caramelos',
    },
    hi: {
        text: 'एक कटोरे में 285 टॉफ़ियाँ हैं। 49 लाल और 59 हरी हैं। कितनी टॉफ़ियाँ किसी और रंग की हैं?',
        steps: ['लाल और हरी मिलाकर', 'बाकी सारी टॉफ़ियाँ'],
        unit: 'टॉफ़ियाँ',
    },
    ro: {
        text: 'Într-un bol sunt 285 de bomboane. 49 sunt roșii și 59 sunt verzi. Câte bomboane au altă culoare?',
        steps: ['Roșii și verzi împreună', 'Toate celelalte bomboane'],
        unit: 'bomboane',
    },
    de: {
        text: 'In einer Schale sind 285 Bonbons. 49 sind rot und 59 sind grün. Wie viele Bonbons haben eine andere Farbe?',
        steps: ['Rote und grüne zusammen', 'Alle anderen Bonbons'],
        unit: 'Bonbons',
    },
};
