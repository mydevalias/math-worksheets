// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4539.
export default {
    sums: ['12 : 2 = 6', '6 x 2 = 12', '6 x 4 = 24', '12 + 24 = 36'],
    en: {
        text: '12 dogs are in a show. Half of them stand on 2 legs and the other half stand on 4 legs. How many paws are on the ground?',
        steps: ['Half of the dogs', 'Paws of the first half', 'Paws of the other half', 'All the paws'],
        unit: 'paws',
    },
    zh: {
        text: '12只狗在表演，一半用2条腿站着，另一半用4条腿站着。地上一共有多少只爪子？',
        steps: ['一半的狗', '第一半的爪子', '另一半的爪子', '所有的爪子'],
        unit: '只爪子',
    },
    es: {
        text: '12 perros están en un espectáculo. La mitad está de pie sobre 2 patas y la otra mitad sobre 4 patas. ¿Cuántas patas hay en el suelo?',
        steps: ['La mitad de los perros', 'Patas de la primera mitad', 'Patas de la otra mitad', 'Todas las patas'],
        unit: 'patas',
    },
    hi: {
        text: '12 कुत्ते एक खेल दिखा रहे हैं। आधे कुत्ते 2 पैरों पर और बाकी आधे 4 पैरों पर खड़े हैं। ज़मीन पर कितने पंजे हैं?',
        steps: ['आधे कुत्ते', 'पहले आधे के पंजे', 'बाकी आधे के पंजे', 'सारे पंजे'],
        unit: 'पंजे',
    },
    ro: {
        text: '12 câini sunt într-un spectacol. Jumătate stau pe 2 labe, iar cealaltă jumătate stau pe 4 labe. Câte labe sunt pe pământ?',
        steps: ['Jumătate din câini', 'Labele primei jumătăți', 'Labele celeilalte jumătăți', 'Toate labele'],
        unit: 'labe',
    },
    de: {
        text: '12 Hunde sind in einer Show. Die Hälfte steht auf 2 Beinen, die andere Hälfte auf 4 Beinen. Wie viele Pfoten sind auf dem Boden?',
        steps: ['Die Hälfte der Hunde', 'Pfoten der ersten Hälfte', 'Pfoten der anderen Hälfte', 'Alle Pfoten'],
        unit: 'Pfoten',
    },
};
