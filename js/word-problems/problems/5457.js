// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 5457.
export default {
    sums: ['3 + 2 = 5', '100 : 5 = 20', '3 x 20 = 60', '2 x 20 = 40', '60 - 40 = 20'],
    en: {
        text: 'There are 100 children at a camp. For every 3 boys there are 2 girls. How many more boys than girls are there?',
        steps: ['Boys and girls in equal parts', 'Children in one part', 'Boys: 3 parts', 'Girls: 2 parts', 'The difference'],
        unit: 'boys',
    },
    zh: {
        text: '夏令营里有100个孩子，每3个男孩就有2个女孩。男孩比女孩多多少个？',
        steps: ['男孩和女孩一共的份数', '一份有多少孩子', '男孩：3份', '女孩：2份', '相差多少'],
        unit: '个男孩',
    },
    es: {
        text: 'En un campamento hay 100 niños y niñas. Por cada 3 niños hay 2 niñas. ¿Cuántos niños más que niñas hay?',
        steps: ['Niños y niñas en partes iguales', 'Niños y niñas en una parte', 'Niños: 3 partes', 'Niñas: 2 partes', 'La diferencia'],
        unit: 'niños',
    },
    hi: {
        text: 'एक कैंप में 100 बच्चे हैं। हर 3 लड़कों पर 2 लड़कियाँ हैं। लड़कियों से कितने ज़्यादा लड़के हैं?',
        steps: ['लड़कों और लड़कियों के कुल हिस्से', 'एक हिस्से में बच्चे', 'लड़के: 3 हिस्से', 'लड़कियाँ: 2 हिस्से', 'दोनों का अंतर'],
        unit: 'लड़के',
    },
    ro: {
        text: 'Într-o tabără sunt 100 de copii. La fiecare 3 băieți sunt 2 fete. Cu câți băieți sunt mai mulți decât fete?',
        steps: ['Băieții și fetele, în părți egale', 'Copiii dintr-o parte', 'Băieții: 3 părți', 'Fetele: 2 părți', 'Diferența'],
        unit: 'băieți',
    },
    de: {
        text: 'In einem Ferienlager sind 100 Kinder. Auf je 3 Jungen kommen 2 Mädchen. Wie viele Jungen sind es mehr als Mädchen?',
        steps: ['Jungen und Mädchen in gleichen Teilen', 'Kinder in einem Teil', 'Jungen: 3 Teile', 'Mädchen: 2 Teile', 'Der Unterschied'],
        unit: 'Jungen',
    },
};
