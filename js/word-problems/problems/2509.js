// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2509.
export default {
    sums: ['1000 x 10 : 100 = 100', '1000 - 100 = 900', '900 x 10 : 100 = 90', '900 - 90 = 810', '810 x 10 : 100 = 81', '100 + 90 + 81 = 271'],
    en: {
        text: '1000 runners start a long race. In each hour, 10% of the runners who are still in the race stop. How many runners have stopped after 3 hours?',
        steps: ['Stop in the first hour', 'Still in the race', 'Stop in the second hour', 'Still in the race', 'Stop in the third hour', 'All who have stopped'],
        unit: 'runners',
    },
    zh: {
        text: '1000人参加一场长跑。每过一个小时，还在跑的人中就有10%停下来。3个小时后一共有多少人停下来了？',
        steps: ['第一个小时停下的', '还在跑的', '第二个小时停下的', '还在跑的', '第三个小时停下的', '一共停下的'],
        unit: '人',
    },
    es: {
        text: '1000 corredores empiezan una carrera larga. En cada hora se para el 10% de los que siguen en la carrera. ¿Cuántos corredores se han parado después de 3 horas?',
        steps: ['Se paran en la primera hora', 'Siguen en la carrera', 'Se paran en la segunda hora', 'Siguen en la carrera', 'Se paran en la tercera hora', 'Todos los que se han parado'],
        unit: 'corredores',
    },
    hi: {
        text: '1000 लोग एक लंबी दौड़ शुरू करते हैं। हर घंटे, जो लोग अब भी दौड़ रहे हैं उनमें से 10% रुक जाते हैं। 3 घंटे बाद कुल कितने लोग रुक चुके हैं?',
        steps: ['पहले घंटे में रुके', 'अब भी दौड़ में', 'दूसरे घंटे में रुके', 'अब भी दौड़ में', 'तीसरे घंटे में रुके', 'सब रुके हुए लोग'],
        unit: 'लोग',
    },
    ro: {
        text: '1000 de alergători încep o cursă lungă. În fiecare oră se opresc 10% dintre cei care mai sunt în cursă. Câți alergători s-au oprit după 3 ore?',
        steps: ['Se opresc în prima oră', 'Mai sunt în cursă', 'Se opresc în a doua oră', 'Mai sunt în cursă', 'Se opresc în a treia oră', 'Toți cei care s-au oprit'],
        unit: 'alergători',
    },
    de: {
        text: '1000 Läufer starten bei einem langen Rennen. In jeder Stunde hören 10% der Läufer auf, die noch im Rennen sind. Wie viele Läufer haben nach 3 Stunden aufgehört?',
        steps: ['Hören in der ersten Stunde auf', 'Noch im Rennen', 'Hören in der zweiten Stunde auf', 'Noch im Rennen', 'Hören in der dritten Stunde auf', 'Alle, die aufgehört haben'],
        unit: 'Läufer',
    },
};
