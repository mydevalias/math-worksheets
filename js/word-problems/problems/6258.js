// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 6258.
export default {
    sums: ['3 x 3 = 9', '3 x 2 = 6', '3 + 9 + 6 = 18', '18 x 7 = 126'],
    en: {
        text: 'A café uses 3 bags of coffee every morning. In the afternoon it uses 3 times as many as in the morning. In the evening it uses twice as many as in the morning. How many bags does it use in 7 days?',
        steps: ['Bags in the afternoon', 'Bags in the evening', 'Bags in one day', 'Bags in 7 days'],
        unit: 'bags',
    },
    zh: {
        text: '一家咖啡馆每天早上用3袋咖啡豆，下午用的是早上的3倍，晚上用的是早上的两倍。7天一共用多少袋咖啡豆？',
        steps: ['下午用的', '晚上用的', '一天用的', '7天用的'],
        unit: '袋咖啡豆',
    },
    es: {
        text: 'Una cafetería usa 3 bolsas de café cada mañana. Por la tarde usa el triple que por la mañana. Por la noche usa el doble que por la mañana. ¿Cuántas bolsas usa en 7 días?',
        steps: ['Bolsas por la tarde', 'Bolsas por la noche', 'Bolsas en un día', 'Bolsas en 7 días'],
        unit: 'bolsas',
    },
    hi: {
        text: 'एक कैफ़े रोज़ सुबह कॉफ़ी के 3 थैले इस्तेमाल करता है। दोपहर में सुबह के 3 गुना और शाम को सुबह से दुगुने थैले लगते हैं। 7 दिनों में कुल कितने थैले लगते हैं?',
        steps: ['दोपहर के थैले', 'शाम के थैले', 'एक दिन के थैले', '7 दिनों के थैले'],
        unit: 'थैले',
    },
    ro: {
        text: 'O cafenea folosește 3 pungi de cafea în fiecare dimineață. După-amiaza folosește de 3 ori mai multe decât dimineața. Seara folosește de două ori mai multe decât dimineața. Câte pungi folosește în 7 zile?',
        steps: ['Pungile de după-amiază', 'Pungile de seară', 'Pungile dintr-o zi', 'Pungile din 7 zile'],
        unit: 'pungi',
    },
    de: {
        text: 'Ein Café braucht jeden Morgen 3 Beutel Kaffee. Am Nachmittag braucht es 3-mal so viele wie am Morgen. Am Abend braucht es doppelt so viele wie am Morgen. Wie viele Beutel braucht es in 7 Tagen?',
        steps: ['Beutel am Nachmittag', 'Beutel am Abend', 'Beutel an einem Tag', 'Beutel in 7 Tagen'],
        unit: 'Beutel',
    },
};
