// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4697.
export default {
    sums: ['150 x 60 : 100 = 90', '150 x 70 : 100 = 105', '90 + 105 = 195'],
    en: {
        text: 'Two trains have 150 seats each. In the first train 60% of the seats are taken. In the second train 70% are taken. How many people sit in the two trains?',
        steps: ['People in the first train', 'People in the second train', 'Both trains together'],
        unit: 'people',
    },
    zh: {
        text: '两列火车各有150个座位。第一列坐了60%，第二列坐了70%。两列火车一共坐了多少人？',
        steps: ['第一列的人', '第二列的人', '两列一共'],
        unit: '人',
    },
    es: {
        text: 'Dos trenes tienen 150 asientos cada uno. En el primero está ocupado el 60%. En el segundo está ocupado el 70%. ¿Cuántas personas van sentadas en los dos trenes?',
        steps: ['Personas del primer tren', 'Personas del segundo tren', 'Los dos trenes juntos'],
        unit: 'personas',
    },
    hi: {
        text: 'दो रेलगाड़ियों में से हर एक में 150 सीटें हैं। पहली में 60% सीटें भरी हैं। दूसरी में 70% सीटें भरी हैं। दोनों रेलगाड़ियों में कुल कितने लोग बैठे हैं?',
        steps: ['पहली रेलगाड़ी के लोग', 'दूसरी रेलगाड़ी के लोग', 'दोनों मिलाकर'],
        unit: 'लोग',
    },
    ro: {
        text: 'Două trenuri au câte 150 de locuri. În primul tren sunt ocupate 60% din locuri. În al doilea sunt ocupate 70%. Câte persoane stau pe scaune în cele două trenuri?',
        steps: ['Persoanele din primul tren', 'Persoanele din al doilea tren', 'Ambele trenuri împreună'],
        unit: 'persoane',
    },
    de: {
        text: 'Zwei Züge haben je 150 Plätze. Im ersten Zug sind 60% der Plätze besetzt. Im zweiten Zug sind 70% besetzt. Wie viele Leute sitzen in den zwei Zügen?',
        steps: ['Leute im ersten Zug', 'Leute im zweiten Zug', 'Beide Züge zusammen'],
        unit: 'Leute',
    },
};
