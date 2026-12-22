// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 58.
export default {
    sums: ['10 : 2 = 5', '10 : 5 = 2', '10 - 5 - 2 = 3', '3 : 3 = 1', '3 - 1 = 2'],
    en: {
        text: 'Ana buys 10 kg of flour. She uses 1/2 of the 10 kg for bread and 1/5 of the 10 kg for cakes. Then she uses 1/3 of the rest for cookies. How many kilograms of flour are left?',
        steps: ['Flour for bread', 'Flour for cakes', 'Flour that is left then', 'Flour for cookies', 'Left in the end'],
        unit: 'kg',
    },
    zh: {
        text: '安娜买了10千克面粉。她用这10千克的1/2做面包，用这10千克的1/5做蛋糕，再用剩下的1/3做饼干。最后还剩多少千克面粉？',
        steps: ['做面包的面粉', '做蛋糕的面粉', '这时剩下的面粉', '做饼干的面粉', '最后剩下的'],
        unit: '千克',
    },
    es: {
        text: 'Ana compra 10 kg de harina. Usa 1/2 de los 10 kg para pan y 1/5 de los 10 kg para pasteles. Luego usa 1/3 del resto para galletas. ¿Cuántos kilos de harina quedan?',
        steps: ['Harina para pan', 'Harina para pasteles', 'Harina que queda entonces', 'Harina para galletas', 'Queda al final'],
        unit: 'kg',
    },
    hi: {
        text: 'आना 10 किलो आटा खरीदती है। वह 10 किलो का 1/2 रोटी में और 10 किलो का 1/5 केक में लगाती है। फिर बाकी का 1/3 बिस्कुट में लगाती है। कितने किलो आटा बचा?',
        steps: ['रोटी का आटा', 'केक का आटा', 'तब बचा हुआ आटा', 'बिस्कुट का आटा', 'आखिर में बचा'],
        unit: 'किलो',
    },
    ro: {
        text: 'Ana cumpără 10 kg de făină. Folosește 1/2 din cele 10 kg pentru pâine și 1/5 din cele 10 kg pentru prăjituri. Apoi folosește 1/3 din rest pentru biscuiți. Câte kilograme de făină rămân?',
        steps: ['Făina pentru pâine', 'Făina pentru prăjituri', 'Făina rămasă atunci', 'Făina pentru biscuiți', 'Rămâne la sfârșit'],
        unit: 'kg',
    },
    de: {
        text: 'Ana kauft 10 kg Mehl. Sie nimmt 1/2 der 10 kg für Brot und 1/5 der 10 kg für Kuchen. Dann nimmt sie 1/3 vom Rest für Kekse. Wie viele Kilogramm Mehl sind übrig?',
        steps: ['Mehl für Brot', 'Mehl für Kuchen', 'Mehl, das dann übrig ist', 'Mehl für Kekse', 'Am Ende übrig'],
        unit: 'kg',
    },
};
