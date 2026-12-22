// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 3768.
export default {
    sums: ['3 + 5 = 8', '3 + 8 = 11', '11 - 4 = 7', '3 + 8 + 7 = 18'],
    en: {
        text: 'Ben scores 3 points. Leo scores 5 points more than Ben. Tom scores 4 points less than Ben and Leo together. How many points do the three score in total?',
        steps: ['Leo\'s points', 'Ben and Leo together', 'Tom\'s points', 'All three together'],
        unit: 'points',
    },
    zh: {
        text: '本得了3分，利奥比本多得5分，汤姆比本和利奥两人的总分少4分。三个人一共得多少分？',
        steps: ['利奥的分数', '本和利奥一共', '汤姆的分数', '三个人一共'],
        unit: '分',
    },
    es: {
        text: 'Ben hace 3 puntos. Leo hace 5 puntos más que Ben. Tom hace 4 puntos menos que Ben y Leo juntos. ¿Cuántos puntos hacen los tres en total?',
        steps: ['Puntos de Leo', 'Ben y Leo juntos', 'Puntos de Tom', 'Los tres juntos'],
        unit: 'puntos',
    },
    hi: {
        text: 'बेन के 3 अंक हैं। लियो के बेन से 5 अंक ज़्यादा हैं। टॉम के अंक बेन और लियो के कुल से 4 कम हैं। तीनों के कुल कितने अंक हैं?',
        steps: ['लियो के अंक', 'बेन और लियो मिलाकर', 'टॉम के अंक', 'तीनों मिलाकर'],
        unit: 'अंक',
    },
    ro: {
        text: 'Ben face 3 puncte. Leo face cu 5 puncte mai mult decât Ben. Tom face cu 4 puncte mai puțin decât Ben și Leo împreună. Câte puncte fac cei trei în total?',
        steps: ['Punctele lui Leo', 'Ben și Leo împreună', 'Punctele lui Tom', 'Toți trei împreună'],
        unit: 'puncte',
    },
    de: {
        text: 'Ben macht 3 Punkte. Leo macht 5 Punkte mehr als Ben. Tom macht 4 Punkte weniger als Ben und Leo zusammen. Wie viele Punkte machen die drei insgesamt?',
        steps: ['Leos Punkte', 'Ben und Leo zusammen', 'Toms Punkte', 'Alle drei zusammen'],
        unit: 'Punkte',
    },
};
