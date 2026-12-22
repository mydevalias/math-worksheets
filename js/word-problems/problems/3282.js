// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 3282.
export default {
    sums: ['1 + 1 = 2', '32 : 2 = 16'],
    en: {
        text: 'A dog eats 1 cup of food in the morning and 1 cup in the evening. A bag has 32 cups of food. How many days does the bag last?',
        steps: ['Cups in one day', '2 cups make one day'],
        unit: 'days',
    },
    zh: {
        text: '一只狗早上吃1杯狗粮，晚上吃1杯。一袋狗粮有32杯。这袋狗粮能吃多少天？',
        steps: ['一天吃的杯数', '每天2杯'],
        unit: '天',
    },
    es: {
        text: 'Un perro come 1 taza de comida por la mañana y 1 por la noche. Una bolsa tiene 32 tazas. ¿Cuántos días dura la bolsa?',
        steps: ['Tazas en un día', '2 tazas son un día'],
        unit: 'días',
    },
    hi: {
        text: 'एक कुत्ता सुबह 1 कप और शाम को 1 कप खाना खाता है। एक थैले में 32 कप खाना है। थैला कितने दिन चलेगा?',
        steps: ['एक दिन के कप', 'एक दिन में 2 कप'],
        unit: 'दिन',
    },
    ro: {
        text: 'Un câine mănâncă 1 cană de hrană dimineața și 1 seara. O pungă are 32 de căni. Pentru câte zile ajunge punga?',
        steps: ['Cănile dintr-o zi', '2 căni pe zi'],
        unit: 'zile',
    },
    de: {
        text: 'Ein Hund frisst morgens 1 Becher Futter und abends 1 Becher. Ein Sack hat 32 Becher Futter. Wie viele Tage reicht der Sack?',
        steps: ['Becher an einem Tag', '2 Becher sind ein Tag'],
        unit: 'Tage',
    },
};
