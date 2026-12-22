// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 3195.
export default {
    sums: ['1000 x 30 : 100 = 300', '1000 x 50 : 100 = 500', '300 + 500 = 800', '1000 - 800 = 200', '300 - 200 = 100'],
    en: {
        text: '1000 people come to a big party. 30% of them are men, 50% are women and the rest are children. How many more men than children are there?',
        steps: ['Men', 'Women', 'Men and women together', 'Children', 'The difference'],
        unit: 'people',
    },
    zh: {
        text: '1000人参加一个大型聚会，30%是男士，50%是女士，其余的是孩子。男士比孩子多多少人？',
        steps: ['男士', '女士', '男士和女士一共', '孩子', '相差多少'],
        unit: '人',
    },
    es: {
        text: 'A una gran fiesta van 1000 personas. El 30% son hombres, el 50% son mujeres y el resto son niños. ¿Cuántos hombres más que niños hay?',
        steps: ['Hombres', 'Mujeres', 'Hombres y mujeres juntos', 'Niños', 'La diferencia'],
        unit: 'personas',
    },
    hi: {
        text: 'एक बड़ी पार्टी में 1000 लोग आते हैं। 30% पुरुष, 50% महिलाएँ और बाकी बच्चे हैं। बच्चों से कितने ज़्यादा पुरुष हैं?',
        steps: ['पुरुष', 'महिलाएँ', 'पुरुष और महिलाएँ मिलाकर', 'बच्चे', 'दोनों का अंतर'],
        unit: 'लोग',
    },
    ro: {
        text: 'La o petrecere mare vin 1000 de persoane. 30% sunt bărbați, 50% sunt femei, iar restul sunt copii. Cu câți bărbați sunt mai mulți decât copii?',
        steps: ['Bărbații', 'Femeile', 'Bărbații și femeile împreună', 'Copiii', 'Diferența'],
        unit: 'persoane',
    },
    de: {
        text: '1000 Leute kommen zu einem großen Fest. 30% davon sind Männer, 50% sind Frauen und der Rest sind Kinder. Wie viele Männer sind es mehr als Kinder?',
        steps: ['Männer', 'Frauen', 'Männer und Frauen zusammen', 'Kinder', 'Der Unterschied'],
        unit: 'Leute',
    },
};
