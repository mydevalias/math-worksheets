// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 6121.
export default {
    sums: ['200 x 30 : 100 = 60', '200 - 60 = 140', '140 x 40 : 100 = 56', '140 - 56 = 84', '60 + 84 = 144'],
    en: {
        text: 'A school has 200 pupils. 30% of them like blue best. Of the others, 40% like red best and the rest like yellow best. How many pupils like blue or yellow best?',
        steps: ['Pupils who like blue', 'All the others', 'Pupils who like red', 'Pupils who like yellow', 'Blue and yellow together'],
        unit: 'pupils',
    },
    zh: {
        text: '学校有200个学生，30%最喜欢蓝色。其余的学生中，40%最喜欢红色，剩下的最喜欢黄色。最喜欢蓝色或黄色的学生一共有多少个？',
        steps: ['喜欢蓝色的', '其余的学生', '喜欢红色的', '喜欢黄色的', '蓝色和黄色一共'],
        unit: '个学生',
    },
    es: {
        text: 'Un colegio tiene 200 alumnos. El 30% prefiere el azul. De los demás, el 40% prefiere el rojo y el resto prefiere el amarillo. ¿Cuántos alumnos prefieren el azul o el amarillo?',
        steps: ['Los que prefieren azul', 'Todos los demás', 'Los que prefieren rojo', 'Los que prefieren amarillo', 'Azul y amarillo juntos'],
        unit: 'alumnos',
    },
    hi: {
        text: 'एक स्कूल में 200 बच्चे हैं। 30% को नीला रंग सबसे पसंद है। बाकी में से 40% को लाल और शेष को पीला सबसे पसंद है। कितने बच्चों को नीला या पीला सबसे पसंद है?',
        steps: ['नीला पसंद करने वाले', 'बाकी सब', 'लाल पसंद करने वाले', 'पीला पसंद करने वाले', 'नीला और पीला मिलाकर'],
        unit: 'बच्चे',
    },
    ro: {
        text: 'O școală are 200 de elevi. 30% dintre ei preferă albastrul. Dintre ceilalți, 40% preferă roșul, iar restul preferă galbenul. Câți elevi preferă albastrul sau galbenul?',
        steps: ['Cei care preferă albastrul', 'Toți ceilalți', 'Cei care preferă roșul', 'Cei care preferă galbenul', 'Albastru și galben împreună'],
        unit: 'elevi',
    },
    de: {
        text: 'Eine Schule hat 200 Schüler. 30% davon mögen Blau am liebsten. Von den anderen mögen 40% Rot am liebsten und der Rest mag Gelb am liebsten. Wie viele Schüler mögen Blau oder Gelb am liebsten?',
        steps: ['Schüler, die Blau mögen', 'Alle anderen', 'Schüler, die Rot mögen', 'Schüler, die Gelb mögen', 'Blau und Gelb zusammen'],
        unit: 'Schüler',
    },
};
