// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 6588.
export default {
    sums: ['100 : 2 = 50', '50 x 20 : 100 = 10', '50 x 10 : 100 = 5', '10 + 5 = 15'],
    en: {
        text: 'A school has 100 pupils. Half are girls and half are boys. 20% of the girls and 10% of the boys have a dog. How many pupils have a dog?',
        steps: ['Girls, and also boys', 'Girls with a dog', 'Boys with a dog', 'Both together'],
        unit: 'pupils',
    },
    zh: {
        text: '学校有100个学生，一半是女孩，一半是男孩。20%的女孩和10%的男孩养狗。有多少个学生养狗？',
        steps: ['女孩的人数，男孩也一样', '养狗的女孩', '养狗的男孩', '一共'],
        unit: '个学生',
    },
    es: {
        text: 'Un colegio tiene 100 alumnos. La mitad son niñas y la mitad son niños. El 20% de las niñas y el 10% de los niños tienen perro. ¿Cuántos alumnos tienen perro?',
        steps: ['Niñas, y también niños', 'Niñas con perro', 'Niños con perro', 'Los dos juntos'],
        unit: 'alumnos',
    },
    hi: {
        text: 'एक स्कूल में 100 बच्चे हैं। आधी लड़कियाँ और आधे लड़के हैं। 20% लड़कियों और 10% लड़कों के पास कुत्ता है। कितने बच्चों के पास कुत्ता है?',
        steps: ['लड़कियाँ, और उतने ही लड़के', 'कुत्ते वाली लड़कियाँ', 'कुत्ते वाले लड़के', 'दोनों मिलाकर'],
        unit: 'बच्चे',
    },
    ro: {
        text: 'O școală are 100 de elevi. Jumătate sunt fete și jumătate sunt băieți. 20% dintre fete și 10% dintre băieți au un câine. Câți elevi au un câine?',
        steps: ['Fetele, și tot atâția băieți', 'Fetele cu câine', 'Băieții cu câine', 'Toți împreună'],
        unit: 'elevi',
    },
    de: {
        text: 'Eine Schule hat 100 Schüler. Die Hälfte sind Mädchen und die Hälfte sind Jungen. 20% der Mädchen und 10% der Jungen haben einen Hund. Wie viele Schüler haben einen Hund?',
        steps: ['Mädchen, und genauso viele Jungen', 'Mädchen mit Hund', 'Jungen mit Hund', 'Beide zusammen'],
        unit: 'Schüler',
    },
};
