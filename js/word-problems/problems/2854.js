// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2854.
export default {
    sums: ['20 x 50 : 100 = 10', '20 + 10 = 30', '4 x 5 = 20', '20 x 30 = 600', '600 : 60 = 10'],
    en: {
        text: 'Leo makes short films. Each film lasts 20 minutes, but it takes 50% longer than that to make it. He makes 5 films a week. How many hours of work does he need for 4 weeks?',
        steps: ['50% of 20 minutes', 'Minutes to make one film', 'Films in 4 weeks', 'All the minutes', 'The same in hours'],
        unit: 'hours',
    },
    zh: {
        text: '利奥拍短片。每部短片20分钟，但拍摄时间比这长50%。他每周拍5部。4周他一共需要拍多少个小时？',
        steps: ['20分钟的50%', '拍一部的分钟数', '4周的短片数', '一共的分钟数', '换成小时'],
        unit: '小时',
    },
    es: {
        text: 'Leo hace cortos. Cada corto dura 20 minutos, pero hacerlo lleva un 50% más de tiempo. Hace 5 cortos por semana. ¿Cuántas horas de trabajo necesita para 4 semanas?',
        steps: ['El 50% de 20 minutos', 'Minutos para hacer un corto', 'Cortos en 4 semanas', 'Todos los minutos', 'Lo mismo en horas'],
        unit: 'horas',
    },
    hi: {
        text: 'लियो छोटी फ़िल्में बनाता है। हर फ़िल्म 20 मिनट की है, पर उसे बनाने में इससे 50% ज़्यादा समय लगता है। वह हफ़्ते में 5 फ़िल्में बनाता है। 4 हफ़्तों के लिए उसे कितने घंटे काम करना होगा?',
        steps: ['20 मिनट का 50%', 'एक फ़िल्म बनाने के मिनट', '4 हफ़्तों की फ़िल्में', 'सारे मिनट', 'यही घंटों में'],
        unit: 'घंटे',
    },
    ro: {
        text: 'Leo face filme scurte. Un film durează 20 de minute, dar ca să-l facă îi trebuie cu 50% mai mult timp. Face 5 filme pe săptămână. De câte ore de lucru are nevoie pentru 4 săptămâni?',
        steps: ['50% din 20 de minute', 'Minutele ca să facă un film', 'Filmele din 4 săptămâni', 'Toate minutele', 'Același timp în ore'],
        unit: 'ore',
    },
    de: {
        text: 'Leo macht kurze Filme. Jeder Film dauert 20 Minuten, aber ihn zu machen dauert 50% länger. Er macht 5 Filme in der Woche. Wie viele Stunden Arbeit braucht er für 4 Wochen?',
        steps: ['50% von 20 Minuten', 'Minuten, um einen Film zu machen', 'Filme in 4 Wochen', 'Alle Minuten', 'Das Gleiche in Stunden'],
        unit: 'Stunden',
    },
};
