// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2005.
export default {
    sums: ['4 x 75 = 300', '80 + 10 = 90', '80 + 90 = 170', '300 - 170 = 130', '130 : 2 = 65'],
    en: {
        text: 'Tom does 4 tests. His average is 75 points. He gets 80 points in the first test and 10 more in the second test. In the third and fourth tests he gets the same number of points. How many points does he get in the third test?',
        steps: ['Points in all 4 tests', 'Points in the second test', 'The first two tests', 'The last two tests', 'Points in the third test'],
        unit: 'points',
    },
    zh: {
        text: '汤姆考了4次试，平均75分。第一次得80分，第二次多得10分，第三次和第四次得分一样。他第三次得多少分？',
        steps: ['4次一共的分数', '第二次的分数', '前两次一共', '后两次一共', '第三次的分数'],
        unit: '分',
    },
    es: {
        text: 'Tom hace 4 pruebas. Su media es de 75 puntos. En la primera consigue 80 puntos y en la segunda, 10 más. En la tercera y la cuarta consigue los mismos puntos. ¿Cuántos puntos consigue en la tercera?',
        steps: ['Puntos de las 4 pruebas', 'Puntos de la segunda', 'Las dos primeras', 'Las dos últimas', 'Puntos de la tercera'],
        unit: 'puntos',
    },
    hi: {
        text: 'टॉम 4 परीक्षाएँ देता है। उसका औसत 75 अंक है। पहली में उसे 80 अंक और दूसरी में उससे 10 ज़्यादा मिलते हैं। तीसरी और चौथी में उसे बराबर अंक मिलते हैं। तीसरी परीक्षा में उसे कितने अंक मिलते हैं?',
        steps: ['4 परीक्षाओं के कुल अंक', 'दूसरी परीक्षा के अंक', 'पहली दो परीक्षाएँ', 'आखिरी दो परीक्षाएँ', 'तीसरी परीक्षा के अंक'],
        unit: 'अंक',
    },
    ro: {
        text: 'Tom dă 4 teste. Media lui este de 75 de puncte. La primul test ia 80 de puncte, iar la al doilea cu 10 mai multe. La al treilea și al patrulea ia la fel de multe puncte. Câte puncte ia la al treilea test?',
        steps: ['Punctele de la toate 4', 'Punctele de la al doilea', 'Primele două teste', 'Ultimele două teste', 'Punctele de la al treilea'],
        unit: 'puncte',
    },
    de: {
        text: 'Tom schreibt 4 Tests. Sein Durchschnitt ist 75 Punkte. Im ersten Test bekommt er 80 Punkte und im zweiten Test 10 mehr. Im dritten und vierten Test bekommt er gleich viele Punkte. Wie viele Punkte bekommt er im dritten Test?',
        steps: ['Punkte in allen 4 Tests', 'Punkte im zweiten Test', 'Die ersten beiden Tests', 'Die letzten beiden Tests', 'Punkte im dritten Test'],
        unit: 'Punkte',
    },
};
