// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 6842.
export default {
    sums: ['2 + 3 = 5', '2 x 7 = 14', '14 x 5 = 70', '2 + 1 = 3', '14 x 3 = 42', '70 + 42 = 112'],
    en: {
        text: 'Every day for 2 weeks, a parrot gets 2 big nuts and 3 small nuts. For the next 2 weeks it gets 2 big nuts and only 1 small nut a day. A week has 7 days. How many nuts does the parrot get in the 4 weeks?',
        steps: ['Nuts a day at first', 'Days in 2 weeks', 'Nuts in the first 2 weeks', 'Nuts a day later', 'Nuts in the next 2 weeks', 'All the nuts'],
        unit: 'nuts',
    },
    zh: {
        text: '前2周，一只鹦鹉每天得到2颗大坚果和3颗小坚果。后2周，它每天得到2颗大坚果，只有1颗小坚果。一周有7天。4周里鹦鹉一共得到多少颗坚果？',
        steps: ['开始时每天的坚果', '2周的天数', '前2周的坚果', '后来每天的坚果', '后2周的坚果', '所有的坚果'],
        unit: '颗坚果',
    },
    es: {
        text: 'Durante 2 semanas, un loro recibe cada día 2 nueces grandes y 3 pequeñas. Las 2 semanas siguientes recibe 2 grandes y solo 1 pequeña al día. Una semana tiene 7 días. ¿Cuántas nueces recibe el loro en las 4 semanas?',
        steps: ['Nueces al día al principio', 'Días en 2 semanas', 'Nueces de las 2 primeras semanas', 'Nueces al día después', 'Nueces de las 2 siguientes', 'Todas las nueces'],
        unit: 'nueces',
    },
    hi: {
        text: '2 हफ़्ते तक एक तोते को रोज़ 2 बड़ी और 3 छोटी मूँगफलियाँ मिलती हैं। अगले 2 हफ़्ते उसे रोज़ 2 बड़ी और केवल 1 छोटी मिलती है। एक हफ़्ते में 7 दिन होते हैं। 4 हफ़्तों में तोते को कुल कितनी मूँगफलियाँ मिलती हैं?',
        steps: ['शुरू में रोज़ की मूँगफलियाँ', '2 हफ़्तों के दिन', 'पहले 2 हफ़्तों की मूँगफलियाँ', 'बाद में रोज़ की मूँगफलियाँ', 'अगले 2 हफ़्तों की मूँगफलियाँ', 'सारी मूँगफलियाँ'],
        unit: 'मूँगफलियाँ',
    },
    ro: {
        text: 'Timp de 2 săptămâni, un papagal primește zilnic 2 nuci mari și 3 nuci mici. În următoarele 2 săptămâni primește 2 nuci mari și doar 1 nucă mică pe zi. O săptămână are 7 zile. Câte nuci primește papagalul în cele 4 săptămâni?',
        steps: ['Nucile pe zi la început', 'Zilele din 2 săptămâni', 'Nucile din primele 2 săptămâni', 'Nucile pe zi mai târziu', 'Nucile din următoarele 2 săptămâni', 'Toate nucile'],
        unit: 'nuci',
    },
    de: {
        text: 'Ein Papagei bekommt 2 Wochen lang jeden Tag 2 große Nüsse und 3 kleine Nüsse. In den nächsten 2 Wochen bekommt er 2 große Nüsse und nur 1 kleine Nuss am Tag. Eine Woche hat 7 Tage. Wie viele Nüsse bekommt der Papagei in den 4 Wochen?',
        steps: ['Nüsse am Tag am Anfang', 'Tage in 2 Wochen', 'Nüsse in den ersten 2 Wochen', 'Nüsse am Tag später', 'Nüsse in den nächsten 2 Wochen', 'Alle Nüsse'],
        unit: 'Nüsse',
    },
};
