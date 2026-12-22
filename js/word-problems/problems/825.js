// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 825.
export default {
    sums: ['15 : 3 = 5', '15 - 5 = 10', '5 x 30 = 150', '10 x 25 = 250', '150 + 250 = 400'],
    en: {
        text: 'A school has 15 classrooms. One third of the rooms have 30 desks each. The other rooms have 25 desks each. One pupil sits at each desk. How many pupils can the school take?',
        steps: ['Rooms with 30 desks', 'Rooms with 25 desks', 'Pupils in the first rooms', 'Pupils in the other rooms', 'All the pupils'],
        unit: 'pupils',
    },
    zh: {
        text: '学校有15间教室，三分之一的教室每间有30张课桌，其余的每间有25张。每张课桌坐一个学生。学校能坐多少个学生？',
        steps: ['30张课桌的教室', '25张课桌的教室', '前一种教室的学生', '其余教室的学生', '所有的学生'],
        unit: '个学生',
    },
    es: {
        text: 'Un colegio tiene 15 aulas. Un tercio de las aulas tiene 30 mesas cada una. Las demás tienen 25 mesas cada una. En cada mesa se sienta un alumno. ¿Cuántos alumnos caben en el colegio?',
        steps: ['Aulas con 30 mesas', 'Aulas con 25 mesas', 'Alumnos en las primeras', 'Alumnos en las otras', 'Todos los alumnos'],
        unit: 'alumnos',
    },
    hi: {
        text: 'एक स्कूल में 15 कमरे हैं। एक तिहाई कमरों में 30-30 मेज़ें हैं। बाकी कमरों में 25-25 मेज़ें हैं। हर मेज़ पर एक बच्चा बैठता है। स्कूल में कितने बच्चे बैठ सकते हैं?',
        steps: ['30 मेज़ों वाले कमरे', '25 मेज़ों वाले कमरे', 'पहले कमरों के बच्चे', 'बाकी कमरों के बच्चे', 'सारे बच्चे'],
        unit: 'बच्चे',
    },
    ro: {
        text: 'O școală are 15 săli de clasă. O treime din săli au câte 30 de bănci. Celelalte au câte 25 de bănci. În fiecare bancă stă un elev. Câți elevi încap în școală?',
        steps: ['Sălile cu 30 de bănci', 'Sălile cu 25 de bănci', 'Elevii din primele săli', 'Elevii din celelalte săli', 'Toți elevii'],
        unit: 'elevi',
    },
    de: {
        text: 'Eine Schule hat 15 Klassenzimmer. Ein Drittel der Zimmer hat je 30 Tische. Die anderen Zimmer haben je 25 Tische. An jedem Tisch sitzt ein Schüler. Wie viele Schüler kann die Schule aufnehmen?',
        steps: ['Zimmer mit 30 Tischen', 'Zimmer mit 25 Tischen', 'Schüler in den ersten Zimmern', 'Schüler in den anderen Zimmern', 'Alle Schüler'],
        unit: 'Schüler',
    },
};
