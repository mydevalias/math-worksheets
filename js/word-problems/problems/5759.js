// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 5759.
export default {
    sums: ['36 : 3 = 12', '36 + 10 = 46', '12 + 10 = 22', '46 + 22 = 68', '68 : 2 = 34'],
    en: {
        text: 'Ben picks 36 flowers. Leo picks 1/3 as many as Ben. Then each of them picks 10 more. How many flowers have the 2 boys picked on average?',
        steps: ['Leo\'s first flowers', 'All of Ben\'s flowers', 'All of Leo\'s flowers', 'Both together', 'Shared between 2'],
        unit: 'flowers',
    },
    zh: {
        text: '本摘了36朵花，利奥摘的是本的1/3。后来两人每人又摘了10朵。2个男孩平均每人摘了多少朵花？',
        steps: ['利奥先摘的花', '本所有的花', '利奥所有的花', '两人一共', '平均分成2份'],
        unit: '朵花',
    },
    es: {
        text: 'Ben recoge 36 flores. Leo recoge 1/3 de las de Ben. Luego cada uno recoge 10 más. ¿Cuántas flores han recogido de media los 2 niños?',
        steps: ['Primeras flores de Leo', 'Todas las flores de Ben', 'Todas las flores de Leo', 'Los dos juntos', 'Repartidas entre 2'],
        unit: 'flores',
    },
    hi: {
        text: 'बेन 36 फूल तोड़ता है। लियो बेन के 1/3 फूल तोड़ता है। फिर दोनों 10-10 और तोड़ते हैं। 2 लड़कों ने औसत कितने फूल तोड़े?',
        steps: ['लियो के पहले फूल', 'बेन के सारे फूल', 'लियो के सारे फूल', 'दोनों मिलाकर', '2 में बाँटो'],
        unit: 'फूल',
    },
    ro: {
        text: 'Ben culege 36 de flori. Leo culege 1/3 din câte culege Ben. Apoi fiecare mai culege 10. Câte flori au cules în medie cei 2 băieți?',
        steps: ['Primele flori ale lui Leo', 'Toate florile lui Ben', 'Toate florile lui Leo', 'Amândoi împreună', 'Împărțite la 2'],
        unit: 'flori',
    },
    de: {
        text: 'Ben pflückt 36 Blumen. Leo pflückt 1/3 so viele wie Ben. Dann pflückt jeder von ihnen noch 10. Wie viele Blumen haben die 2 Jungen im Durchschnitt gepflückt?',
        steps: ['Leos erste Blumen', 'Alle Blumen von Ben', 'Alle Blumen von Leo', 'Beide zusammen', 'Durch 2 geteilt'],
        unit: 'Blumen',
    },
};
