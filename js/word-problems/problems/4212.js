// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4212.
export default {
    sums: ['5 x 25 = 125', '15 + 30 + 20 + 25 = 90', '125 - 90 = 35'],
    en: {
        text: '5 baskets have an average of 25 fruits each. The first has 15 apples, the second has 30 mangoes, the third has 20 peaches and the fourth has 25 pears. The last basket has only bananas. How many bananas are there?',
        steps: ['Fruits in all 5 baskets', 'Fruits in the first four baskets', 'Bananas in the last basket'],
        unit: 'bananas',
    },
    zh: {
        text: '5个篮子平均每个有25个水果。第一个有15个苹果，第二个有30个芒果，第三个有20个桃子，第四个有25个梨，最后一个只有香蕉。有多少根香蕉？',
        steps: ['5个篮子一共的水果', '前四个篮子的水果', '最后一个篮子的香蕉'],
        unit: '根香蕉',
    },
    es: {
        text: '5 cestas tienen una media de 25 frutas cada una. La primera tiene 15 manzanas, la segunda 30 mangos, la tercera 20 melocotones y la cuarta 25 peras. La última tiene solo plátanos. ¿Cuántos plátanos hay?',
        steps: ['Frutas de las 5 cestas', 'Frutas de las cuatro primeras', 'Plátanos de la última'],
        unit: 'plátanos',
    },
    hi: {
        text: '5 टोकरियों में औसत 25-25 फल हैं। पहली में 15 सेब, दूसरी में 30 आम, तीसरी में 20 आड़ू और चौथी में 25 नाशपाती हैं। आखिरी टोकरी में केवल केले हैं। कितने केले हैं?',
        steps: ['5 टोकरियों के कुल फल', 'पहली चार टोकरियों के फल', 'आखिरी टोकरी के केले'],
        unit: 'केले',
    },
    ro: {
        text: '5 coșuri au în medie câte 25 de fructe. Primul are 15 mere, al doilea are 30 de mango, al treilea are 20 de piersici, iar al patrulea are 25 de pere. Ultimul coș are doar banane. Câte banane sunt?',
        steps: ['Fructele din toate cele 5 coșuri', 'Fructele din primele patru', 'Bananele din ultimul coș'],
        unit: 'banane',
    },
    de: {
        text: 'In 5 Körben sind im Durchschnitt je 25 Früchte. Im ersten sind 15 Äpfel, im zweiten 30 Mangos, im dritten 20 Pfirsiche und im vierten 25 Birnen. Im letzten Korb sind nur Bananen. Wie viele Bananen sind es?',
        steps: ['Früchte in allen 5 Körben', 'Früchte in den ersten vier Körben', 'Bananen im letzten Korb'],
        unit: 'Bananen',
    },
};
