// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1275.
export default {
    sums: ['30 : 3 x 2 = 20', '30 - 20 = 10', '45 : 5 x 4 = 36', '45 - 36 = 9', '10 + 9 = 19'],
    en: {
        text: 'A school has 30 teachers and 45 helpers. One day there is pizza for all of them. 2/3 of the teachers and 4/5 of the helpers eat pizza. How many of these people do not eat pizza?',
        steps: ['Teachers who eat pizza', 'Teachers who do not', 'Helpers who eat pizza', 'Helpers who do not', 'All who do not eat pizza'],
        unit: 'people',
    },
    zh: {
        text: '学校有30位老师和45位工作人员。一天，学校请他们吃比萨。2/3的老师和4/5的工作人员吃了比萨。他们当中有多少人没吃比萨？',
        steps: ['吃比萨的老师', '没吃的老师', '吃比萨的工作人员', '没吃的工作人员', '一共没吃比萨的'],
        unit: '人',
    },
    es: {
        text: 'Un colegio tiene 30 maestros y 45 ayudantes. Un día hay pizza para todos ellos. 2/3 de los maestros y 4/5 de los ayudantes comen pizza. ¿Cuántas de estas personas no comen pizza?',
        steps: ['Maestros que comen pizza', 'Maestros que no', 'Ayudantes que comen pizza', 'Ayudantes que no', 'Todos los que no comen'],
        unit: 'personas',
    },
    hi: {
        text: 'एक स्कूल में 30 शिक्षक और 45 सहायक हैं। एक दिन उन सबके लिए पिज़्ज़ा आता है। 2/3 शिक्षक और 4/5 सहायक पिज़्ज़ा खाते हैं। इनमें से कितने लोग पिज़्ज़ा नहीं खाते?',
        steps: ['पिज़्ज़ा खाने वाले शिक्षक', 'न खाने वाले शिक्षक', 'पिज़्ज़ा खाने वाले सहायक', 'न खाने वाले सहायक', 'सब न खाने वाले'],
        unit: 'लोग',
    },
    ro: {
        text: 'O școală are 30 de profesori și 45 de ajutoare. Într-o zi este pizza pentru toți aceștia. 2/3 din profesori și 4/5 din ajutoare mănâncă pizza. Câte dintre aceste persoane nu mănâncă pizza?',
        steps: ['Profesorii care mănâncă pizza', 'Profesorii care nu mănâncă', 'Ajutoarele care mănâncă pizza', 'Ajutoarele care nu mănâncă', 'Toți cei care nu mănâncă'],
        unit: 'persoane',
    },
    de: {
        text: 'Eine Schule hat 30 Lehrer und 45 Helfer. An einem Tag gibt es Pizza für alle. 2/3 der Lehrer und 4/5 der Helfer essen Pizza. Wie viele von diesen Leuten essen keine Pizza?',
        steps: ['Lehrer, die Pizza essen', 'Lehrer, die keine essen', 'Helfer, die Pizza essen', 'Helfer, die keine essen', 'Alle, die keine Pizza essen'],
        unit: 'Leute',
    },
};
