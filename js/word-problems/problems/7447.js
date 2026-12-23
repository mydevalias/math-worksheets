// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 7447.
export default {
    sums: ['3 + 2 = 5', '1000 : 5 = 200', '200 x 3 = 600', '200 x 2 = 400', '600 : 3 x 2 = 400', '400 : 5 = 80', '400 + 80 = 480', '1000 - 480 = 520', '520 x 100 : 1000 = 52'],
    en: {
        text: 'A school has 1000 pupils. For every 3 boys there are 2 girls. Two thirds of the boys and one fifth of the girls like basketball. What percentage of all the pupils do not like basketball?',
        steps: ['Boys and girls in equal parts', 'Pupils in one part', 'Boys', 'Girls', 'Boys who like basketball', 'Girls who like basketball', 'All who like basketball', 'All who do not like it', 'As a percentage of 1000'],
        unit: '%',
    },
    zh: {
        text: '一所学校有1000个学生，每3个男生就有2个女生。三分之二的男生和五分之一的女生喜欢篮球。不喜欢篮球的学生占全校的百分之几？',
        steps: ['男生和女生一共的份数', '一份有多少学生', '男生', '女生', '喜欢篮球的男生', '喜欢篮球的女生', '喜欢篮球的一共', '不喜欢篮球的', '占1000的百分之几'],
        unit: '%',
    },
    es: {
        text: 'Un colegio tiene 1000 alumnos. Por cada 3 chicos hay 2 chicas. A dos tercios de los chicos y a un quinto de las chicas les gusta el baloncesto. ¿A qué porcentaje de todos los alumnos no le gusta el baloncesto?',
        steps: ['Chicos y chicas en partes iguales', 'Alumnos en una parte', 'Chicos', 'Chicas', 'Chicos a los que les gusta', 'Chicas a las que les gusta', 'Todos a los que les gusta', 'Todos a los que no les gusta', 'Como porcentaje de 1000'],
        unit: '%',
    },
    hi: {
        text: 'एक स्कूल में 1000 बच्चे हैं। हर 3 लड़कों पर 2 लड़कियाँ हैं। दो तिहाई लड़कों और लड़कियों के पाँचवें हिस्से को बास्केटबॉल पसंद है। सारे बच्चों में से कितने प्रतिशत को बास्केटबॉल पसंद नहीं है?',
        steps: ['लड़कों और लड़कियों के कुल हिस्से', 'एक हिस्से में बच्चे', 'लड़के', 'लड़कियाँ', 'लड़के जिन्हें पसंद है', 'लड़कियाँ जिन्हें पसंद है', 'कुल जिन्हें पसंद है', 'कुल जिन्हें पसंद नहीं है', '1000 का कितना प्रतिशत'],
        unit: '%',
    },
    ro: {
        text: 'O școală are 1000 de elevi. La fiecare 3 băieți sunt 2 fete. La două treimi din băieți și la o cincime din fete le place baschetul. Ce procent din toți elevii sunt cei cărora nu le place baschetul?',
        steps: ['Băieții și fetele, în părți egale', 'Elevii dintr-o parte', 'Băieții', 'Fetele', 'Băieții cărora le place', 'Fetele cărora le place', 'Toți cei cărora le place', 'Toți cei cărora nu le place', 'Ca procent din 1000'],
        unit: '%',
    },
    de: {
        text: 'Eine Schule hat 1000 Schüler. Auf je 3 Jungen kommen 2 Mädchen. Zwei Drittel der Jungen und ein Fünftel der Mädchen mögen Basketball. Wie viel Prozent aller Schüler mögen Basketball nicht?',
        steps: ['Jungen und Mädchen in gleichen Teilen', 'Schüler in einem Teil', 'Jungen', 'Mädchen', 'Jungen, die Basketball mögen', 'Mädchen, die Basketball mögen', 'Alle, die Basketball mögen', 'Alle, die es nicht mögen', 'In Prozent von 1000'],
        unit: '%',
    },
};
