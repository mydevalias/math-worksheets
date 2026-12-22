// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 6295.
export default {
    sums: ['2 x 20 = 40', '40 + 5 = 45', '45 - 20 = 25', '25 + 30 = 55', '55 - 15 = 40'],
    en: {
        text: 'Ana is 20 years old. Her uncle\'s age is 5 years more than twice Ana\'s age. In 15 years, the age of her aunt will be 30 years more than the difference between the ages of Ana and her uncle. How old is her aunt now?',
        steps: ['Twice Ana\'s age', 'Her uncle\'s age', 'The difference, always the same', 'Her aunt\'s age in 15 years', 'Her aunt\'s age now'],
        unit: 'years',
    },
    zh: {
        text: '安娜20岁，叔叔的年龄比安娜的两倍多5岁。15年后，姑姑的年龄会比安娜和叔叔的年龄差多30岁。姑姑现在多少岁？',
        steps: ['安娜年龄的两倍', '叔叔的年龄', '年龄差，永远不变', '姑姑15年后的年龄', '姑姑现在的年龄'],
        unit: '岁',
    },
    es: {
        text: 'Ana tiene 20 años. La edad de su tío es 5 años más que el doble de la de Ana. Dentro de 15 años, la edad de su tía será 30 años más que la diferencia de edad entre Ana y su tío. ¿Cuántos años tiene su tía ahora?',
        steps: ['El doble de la edad de Ana', 'Edad de su tío', 'La diferencia, siempre igual', 'Edad de su tía en 15 años', 'Edad de su tía ahora'],
        unit: 'años',
    },
    hi: {
        text: 'आना 20 साल की है। उसके चाचा की उम्र आना की उम्र के दुगुने से 5 साल ज़्यादा है। 15 साल बाद उसकी बुआ की उम्र, आना और चाचा की उम्र के अंतर से 30 साल ज़्यादा होगी। बुआ अब कितने साल की हैं?',
        steps: ['आना की उम्र का दुगुना', 'चाचा की उम्र', 'उम्र का अंतर, हमेशा एक जैसा', '15 साल बाद बुआ की उम्र', 'अब बुआ की उम्र'],
        unit: 'साल',
    },
    ro: {
        text: 'Ana are 20 de ani. Vârsta unchiului ei este cu 5 ani mai mare decât dublul vârstei Anei. Peste 15 ani, vârsta mătușii va fi cu 30 de ani mai mare decât diferența de vârstă dintre Ana și unchi. Câți ani are mătușa acum?',
        steps: ['Dublul vârstei Anei', 'Vârsta unchiului', 'Diferența, mereu aceeași', 'Vârsta mătușii peste 15 ani', 'Vârsta mătușii acum'],
        unit: 'ani',
    },
    de: {
        text: 'Ana ist 20 Jahre alt. Ihr Onkel ist 5 Jahre älter als das Doppelte von Anas Alter. In 15 Jahren ist das Alter ihrer Tante um 30 Jahre größer als der Altersunterschied zwischen Ana und dem Onkel. Wie alt ist die Tante jetzt?',
        steps: ['Das Doppelte von Anas Alter', 'Alter des Onkels', 'Der Unterschied, immer gleich', 'Alter der Tante in 15 Jahren', 'Alter der Tante jetzt'],
        unit: 'Jahre',
    },
};
