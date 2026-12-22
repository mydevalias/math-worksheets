// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 3428.
export default {
    sums: ['8 + 4 = 12', '12 x 3 = 36', '36 - 4 = 32'],
    en: {
        text: 'Tom is 8 years old. In 4 years his aunt will be 3 times as old as Tom. How old is his aunt now?',
        steps: ['Tom\'s age in 4 years', 'His aunt\'s age in 4 years', 'His aunt\'s age now'],
        unit: 'years',
    },
    zh: {
        text: '汤姆8岁。4年后，姑姑的年龄会是汤姆的3倍。姑姑现在多少岁？',
        steps: ['汤姆4年后的年龄', '姑姑4年后的年龄', '姑姑现在的年龄'],
        unit: '岁',
    },
    es: {
        text: 'Tom tiene 8 años. Dentro de 4 años, su tía tendrá 3 veces la edad de Tom. ¿Cuántos años tiene su tía ahora?',
        steps: ['Edad de Tom en 4 años', 'Edad de su tía en 4 años', 'Edad de su tía ahora'],
        unit: 'años',
    },
    hi: {
        text: 'टॉम 8 साल का है। 4 साल बाद उसकी बुआ की उम्र टॉम की 3 गुना होगी। बुआ अब कितने साल की हैं?',
        steps: ['4 साल बाद टॉम की उम्र', '4 साल बाद बुआ की उम्र', 'अब बुआ की उम्र'],
        unit: 'साल',
    },
    ro: {
        text: 'Tom are 8 ani. Peste 4 ani, mătușa lui va avea de 3 ori vârsta lui Tom. Câți ani are mătușa lui acum?',
        steps: ['Vârsta lui Tom peste 4 ani', 'Vârsta mătușii peste 4 ani', 'Vârsta mătușii acum'],
        unit: 'ani',
    },
    de: {
        text: 'Tom ist 8 Jahre alt. In 4 Jahren ist seine Tante 3-mal so alt wie Tom. Wie alt ist die Tante jetzt?',
        steps: ['Toms Alter in 4 Jahren', 'Alter der Tante in 4 Jahren', 'Alter der Tante jetzt'],
        unit: 'Jahre',
    },
};
