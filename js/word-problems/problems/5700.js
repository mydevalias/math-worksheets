// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 5700.
export default {
    sums: ['18 + 6 = 24', '60 - 24 = 36'],
    en: {
        text: 'Mia bought 60 apples. She gave 18 apples to Leo and 6 apples to Ben. She kept the rest. How many apples did she keep?',
        steps: ['Apples she gave away', 'Take them away from all the apples'],
        unit: 'apples',
    },
    zh: {
        text: '米娅买了60个苹果，给了利奥18个，给了本6个，剩下的自己留着。她留下多少个苹果？',
        steps: ['送出去的苹果', '从总数里减去'],
        unit: '个苹果',
    },
    es: {
        text: 'Mia compró 60 manzanas. Le dio 18 a Leo y 6 a Ben. Se quedó con el resto. ¿Con cuántas manzanas se quedó?',
        steps: ['Manzanas que regaló', 'Réstalas del total'],
        unit: 'manzanas',
    },
    hi: {
        text: 'मिया ने 60 सेब खरीदे। उसने 18 सेब लियो को और 6 सेब बेन को दिए। बाकी अपने पास रखे। उसने कितने सेब रखे?',
        steps: ['दिए हुए सेब', 'उन्हें कुल सेबों में से घटाओ'],
        unit: 'सेब',
    },
    ro: {
        text: 'Mia a cumpărat 60 de mere. I-a dat 18 mere lui Leo și 6 mere lui Ben. Restul le-a păstrat. Câte mere a păstrat?',
        steps: ['Merele pe care le-a dat', 'Scade-le din toate merele'],
        unit: 'mere',
    },
    de: {
        text: 'Mia hat 60 Äpfel gekauft. Sie gab Leo 18 Äpfel und Ben 6 Äpfel. Den Rest hat sie behalten. Wie viele Äpfel hat sie behalten?',
        steps: ['Verschenkte Äpfel', 'Von allen Äpfeln abziehen'],
        unit: 'Äpfel',
    },
};
