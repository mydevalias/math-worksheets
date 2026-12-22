// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 5733.
export default {
    sums: ['10 x 90 = 900', '90 - 10 = 80', '15 x 80 = 1200', '50 - 10 - 15 = 25', '25 x 60 = 1500', '900 + 1200 + 1500 = 3600', '3600 : 50 = 72'],
    en: {
        text: '50 pupils take a test. 10 pupils get 90 points each. 15 pupils get 10 points less than that. All the others get 60 points each. What is the average for the whole class?',
        steps: ['Points of the first 10 pupils', 'Points each of the 15 pupils gets', 'Points of these 15 pupils', 'The other pupils', 'Points of the other pupils', 'All the points', 'Shared equally among all the pupils'],
        unit: 'points',
    },
    zh: {
        text: '50个学生参加考试。10个学生每人得90分，15个学生每人比他们少10分，其余的学生每人得60分。全班的平均分是多少？',
        steps: ['前10个学生的总分', '这15个学生每人的分数', '这15个学生的总分', '其余的学生', '其余学生的总分', '所有的分数', '平均分给所有学生'],
        unit: '分',
    },
    es: {
        text: '50 alumnos hacen un examen. 10 alumnos sacan 90 puntos cada uno. 15 alumnos sacan 10 puntos menos que ellos cada uno. Los demás sacan 60 puntos cada uno. ¿Cuál es la media de toda la clase?',
        steps: ['Puntos de los 10 primeros', 'Puntos de cada uno de los 15', 'Puntos de esos 15', 'Los demás alumnos', 'Puntos de los demás', 'Todos los puntos', 'Repartidos por igual entre todos'],
        unit: 'puntos',
    },
    hi: {
        text: '50 बच्चे परीक्षा देते हैं। 10 बच्चों को 90-90 अंक मिलते हैं। 15 बच्चों में से हर एक को उनसे 10 अंक कम मिलते हैं। बाकी सबको 60-60 अंक मिलते हैं। पूरी कक्षा का औसत कितना है?',
        steps: ['पहले 10 बच्चों के अंक', '15 बच्चों में से हर एक के अंक', 'इन 15 बच्चों के अंक', 'बाकी बच्चे', 'बाकी बच्चों के अंक', 'सारे अंक', 'सब बच्चों में बराबर बाँटो'],
        unit: 'अंक',
    },
    ro: {
        text: '50 de elevi dau un test. 10 elevi iau câte 90 de puncte. 15 elevi iau fiecare cu 10 puncte mai puțin decât ei. Toți ceilalți iau câte 60 de puncte. Care este media întregii clase?',
        steps: ['Punctele primilor 10 elevi', 'Punctele fiecăruia dintre cei 15', 'Punctele acestor 15 elevi', 'Ceilalți elevi', 'Punctele celorlalți elevi', 'Toate punctele', 'Împărțite egal la toți elevii'],
        unit: 'puncte',
    },
    de: {
        text: '50 Schüler schreiben einen Test. 10 Schüler bekommen je 90 Punkte. 15 Schüler bekommen je 10 Punkte weniger. Alle anderen bekommen je 60 Punkte. Wie ist der Durchschnitt der ganzen Klasse?',
        steps: ['Punkte der ersten 10 Schüler', 'Punkte für jeden der 15 Schüler', 'Punkte dieser 15 Schüler', 'Die anderen Schüler', 'Punkte der anderen Schüler', 'Alle Punkte', 'Gleichmäßig auf alle Schüler verteilt'],
        unit: 'Punkte',
    },
};
