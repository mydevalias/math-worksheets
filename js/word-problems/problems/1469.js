// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1469.
export default {
    sums: ['98 - 75 = 23', '23 x 2 = 46', '46 x 5 = 230'],
    en: {
        text: 'Tom lives 75 m from school and Mia lives 98 m from school. They both walk to school and back home every day. How many more metres than Tom does Mia walk in 5 days?',
        steps: ['Difference for one way', 'There and back', 'In 5 days'],
        unit: 'm',
    },
    zh: {
        text: '汤姆家离学校75米，米娅家离学校98米。他们每天都走路上学，再走回家。5天里米娅比汤姆多走多少米？',
        steps: ['单程相差', '来回相差', '5天相差'],
        unit: '米',
    },
    es: {
        text: 'Tom vive a 75 m del colegio y Mia vive a 98 m. Los dos van y vuelven andando cada día. ¿Cuántos metros más que Tom camina Mia en 5 días?',
        steps: ['Diferencia en un trayecto', 'Ida y vuelta', 'En 5 días'],
        unit: 'm',
    },
    hi: {
        text: 'टॉम का घर स्कूल से 75 मीटर और मिया का घर 98 मीटर दूर है। दोनों रोज़ पैदल स्कूल जाते और वापस आते हैं। 5 दिनों में मिया टॉम से कितने मीटर ज़्यादा चलती है?',
        steps: ['एक तरफ़ का अंतर', 'जाने और आने का', '5 दिनों में'],
        unit: 'मीटर',
    },
    ro: {
        text: 'Tom locuiește la 75 m de școală, iar Mia la 98 m. Amândoi merg zilnic pe jos la școală și înapoi. Cu câți metri merge Mia mai mult decât Tom în 5 zile?',
        steps: ['Diferența pentru un drum', 'Dus și întors', 'În 5 zile'],
        unit: 'm',
    },
    de: {
        text: 'Tom wohnt 75 m von der Schule entfernt und Mia 98 m. Beide gehen jeden Tag zu Fuß zur Schule und zurück. Wie viele Meter geht Mia in 5 Tagen mehr als Tom?',
        steps: ['Unterschied für einen Weg', 'Hin und zurück', 'In 5 Tagen'],
        unit: 'm',
    },
};
