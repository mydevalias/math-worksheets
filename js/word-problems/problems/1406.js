// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1406.
export default {
    sums: ['16 : 4 x 3 = 12', '16 - 12 = 4', '14 : 7 x 6 = 12', '14 - 12 = 2', '4 + 2 = 6'],
    en: {
        text: '16 boys and 14 girls come to a party. 3/4 of the boys and 6/7 of the girls bring a present. How many children do not bring a present?',
        steps: ['Boys with a present', 'Boys without a present', 'Girls with a present', 'Girls without a present', 'Both together'],
        unit: 'children',
    },
    zh: {
        text: '16个男孩和14个女孩来参加聚会。3/4的男孩和6/7的女孩带了礼物。有多少个孩子没有带礼物？',
        steps: ['带礼物的男孩', '没带礼物的男孩', '带礼物的女孩', '没带礼物的女孩', '一共'],
        unit: '个孩子',
    },
    es: {
        text: '16 niños y 14 niñas van a una fiesta. 3/4 de los niños y 6/7 de las niñas llevan un regalo. ¿Cuántos no llevan regalo en total?',
        steps: ['Niños con regalo', 'Niños sin regalo', 'Niñas con regalo', 'Niñas sin regalo', 'Todos juntos'],
        unit: 'niños',
    },
    hi: {
        text: '16 लड़के और 14 लड़कियाँ एक पार्टी में आते हैं। 3/4 लड़के और 6/7 लड़कियाँ तोहफ़ा लाती हैं। कितने बच्चे तोहफ़ा नहीं लाते?',
        steps: ['तोहफ़ा लाने वाले लड़के', 'बिना तोहफ़े वाले लड़के', 'तोहफ़ा लाने वाली लड़कियाँ', 'बिना तोहफ़े वाली लड़कियाँ', 'दोनों मिलाकर'],
        unit: 'बच्चे',
    },
    ro: {
        text: '16 băieți și 14 fete vin la o petrecere. 3/4 dintre băieți și 6/7 dintre fete aduc un cadou. Câți copii nu aduc cadou?',
        steps: ['Băieții cu cadou', 'Băieții fără cadou', 'Fetele cu cadou', 'Fetele fără cadou', 'Toți împreună'],
        unit: 'copii',
    },
    de: {
        text: '16 Jungen und 14 Mädchen kommen zu einem Fest. 3/4 der Jungen und 6/7 der Mädchen bringen ein Geschenk mit. Wie viele Kinder bringen kein Geschenk mit?',
        steps: ['Jungen mit Geschenk', 'Jungen ohne Geschenk', 'Mädchen mit Geschenk', 'Mädchen ohne Geschenk', 'Beide zusammen'],
        unit: 'Kinder',
    },
};
