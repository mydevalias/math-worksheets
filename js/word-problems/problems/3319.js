// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 3319.
export default {
    sums: ['3 + 1 + 4 = 8', '3 + 4 = 7', '1 x 10 = 10', '7 x 2 = 14', '7 + 10 + 14 = 31', '8 + 31 = 39'],
    en: {
        text: 'Yesterday a zoo monkey ate 3 apples, 1 banana and 4 oranges. Today it eats 4 more apples than yesterday, 10 times as many bananas as yesterday, and twice as many oranges as the apples it eats today. How many fruits does it eat in the two days?',
        steps: ['Fruits yesterday', 'Apples today', 'Bananas today', 'Oranges today', 'Fruits today', 'Both days together'],
        unit: 'fruits',
    },
    zh: {
        text: '动物园的一只猴子昨天吃了3个苹果、1根香蕉和4个橙子。今天它吃的苹果比昨天多4个，香蕉是昨天的10倍，橙子是今天苹果的两倍。两天它一共吃了多少个水果？',
        steps: ['昨天的水果', '今天的苹果', '今天的香蕉', '今天的橙子', '今天的水果', '两天一共'],
        unit: '个水果',
    },
    es: {
        text: 'Ayer un mono del zoo comió 3 manzanas, 1 plátano y 4 naranjas. Hoy come 4 manzanas más que ayer, 10 veces más plátanos que ayer, y de naranjas, el doble de las manzanas que come hoy. ¿Cuántas frutas come en los dos días?',
        steps: ['Frutas de ayer', 'Manzanas de hoy', 'Plátanos de hoy', 'Naranjas de hoy', 'Frutas de hoy', 'Los dos días juntos'],
        unit: 'frutas',
    },
    hi: {
        text: 'कल चिड़ियाघर के एक बंदर ने 3 सेब, 1 केला और 4 संतरे खाए। आज वह कल से 4 ज़्यादा सेब, कल के 10 गुना केले और आज के सेबों से दुगुने संतरे खाता है। दोनों दिनों में वह कुल कितने फल खाता है?',
        steps: ['कल के फल', 'आज के सेब', 'आज के केले', 'आज के संतरे', 'आज के फल', 'दोनों दिन मिलाकर'],
        unit: 'फल',
    },
    ro: {
        text: 'Ieri, o maimuță de la zoo a mâncat 3 mere, 1 banană și 4 portocale. Azi mănâncă cu 4 mere mai mult decât ieri, de 10 ori mai multe banane decât ieri și de două ori mai multe portocale decât merele pe care le mănâncă azi. Câte fructe mănâncă în cele două zile?',
        steps: ['Fructele de ieri', 'Merele de azi', 'Bananele de azi', 'Portocalele de azi', 'Fructele de azi', 'Cele două zile împreună'],
        unit: 'fructe',
    },
    de: {
        text: 'Gestern hat ein Affe im Zoo 3 Äpfel, 1 Banane und 4 Orangen gefressen. Heute frisst er 4 Äpfel mehr als gestern, 10-mal so viele Bananen wie gestern und doppelt so viele Orangen, wie er heute Äpfel frisst. Wie viele Früchte frisst er an den beiden Tagen?',
        steps: ['Früchte gestern', 'Äpfel heute', 'Bananen heute', 'Orangen heute', 'Früchte heute', 'Beide Tage zusammen'],
        unit: 'Früchte',
    },
};
