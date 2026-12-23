// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 964.
export default {
    sums: ['40 : 2 = 20', '40 + 20 = 60', '80 - 60 = 20', '20 + 10 = 30'],
    en: {
        text: 'A party has 80 guests. 40 of them are men. There are half as many women as men. The others are children. Then 10 more children come. How many children are at the party now?',
        steps: ['Women', 'Men and women together', 'Children at first', 'Children now'],
        unit: 'children',
    },
    zh: {
        text: '聚会有80位客人，其中40位是男士，女士是男士的一半，其余的是孩子。后来又来了10个孩子。现在聚会上有多少个孩子？',
        steps: ['女士', '男士和女士一共', '原来的孩子', '现在的孩子'],
        unit: '个孩子',
    },
    es: {
        text: 'En una fiesta hay 80 invitados. 40 son hombres. Hay la mitad de mujeres que de hombres. Los demás son niños. Luego llegan 10 niños más. ¿Cuántos niños hay ahora?',
        steps: ['Mujeres', 'Hombres y mujeres juntos', 'Niños al principio', 'Niños ahora'],
        unit: 'niños',
    },
    hi: {
        text: 'एक पार्टी में 80 मेहमान हैं। उनमें से 40 पुरुष हैं। महिलाएँ पुरुषों से आधी हैं। बाकी बच्चे हैं। फिर 10 बच्चे और आते हैं। अब पार्टी में कितने बच्चे हैं?',
        steps: ['महिलाएँ', 'पुरुष और महिलाएँ मिलाकर', 'शुरू में बच्चे', 'अब बच्चे'],
        unit: 'बच्चे',
    },
    ro: {
        text: 'La o petrecere sunt 80 de invitați. 40 dintre ei sunt bărbați. Femeile sunt de două ori mai puține decât bărbații. Ceilalți sunt copii. Apoi mai vin 10 copii. Câți copii sunt acum la petrecere?',
        steps: ['Femeile', 'Bărbații și femeile împreună', 'Copiii de la început', 'Copiii de acum'],
        unit: 'copii',
    },
    de: {
        text: 'Auf einem Fest sind 80 Gäste. 40 davon sind Männer. Es gibt halb so viele Frauen wie Männer. Die anderen sind Kinder. Dann kommen noch 10 Kinder. Wie viele Kinder sind jetzt auf dem Fest?',
        steps: ['Frauen', 'Männer und Frauen zusammen', 'Kinder am Anfang', 'Kinder jetzt'],
        unit: 'Kinder',
    },
};
