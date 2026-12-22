// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2610.
export default {
    sums: ['40 + 20 = 60', '40 + 60 = 100', '20 x 2 = 40', '20 + 40 = 60', '100 + 60 = 160', '160 : 8 = 20'],
    en: {
        text: 'Nina and Ana make bracelets with 8 beads each. Nina has 40 metal beads, and she has 20 more pearl beads than metal beads. Ana has 20 glass beads and twice as many stone beads. How many bracelets can they make together?',
        steps: ['Nina\'s pearl beads', 'All of Nina\'s beads', 'Ana\'s stone beads', 'All of Ana\'s beads', 'All the beads', '8 beads for one bracelet'],
        unit: 'bracelets',
    },
    zh: {
        text: '妮娜和安娜一起做手链，每条手链用8颗珠子。妮娜有40颗金属珠，珍珠珠子比金属珠多20颗。安娜有20颗玻璃珠，石头珠子是玻璃珠的两倍。她们一共能做多少条手链？',
        steps: ['妮娜的珍珠珠子', '妮娜所有的珠子', '安娜的石头珠子', '安娜所有的珠子', '所有的珠子', '每条手链用8颗'],
        unit: '条手链',
    },
    es: {
        text: 'Nina y Ana hacen pulseras de 8 cuentas cada una. Nina tiene 40 cuentas de metal y 20 cuentas de perla más que de metal. Ana tiene 20 cuentas de cristal y el doble de cuentas de piedra. ¿Cuántas pulseras pueden hacer juntas?',
        steps: ['Cuentas de perla de Nina', 'Todas las de Nina', 'Cuentas de piedra de Ana', 'Todas las de Ana', 'Todas las cuentas', '8 cuentas por pulsera'],
        unit: 'pulseras',
    },
    hi: {
        text: 'नीना और आना मिलकर कंगन बनाती हैं। हर कंगन में 8 मोती लगते हैं। नीना के पास 40 धातु के मोती हैं और सफ़ेद मोती उनसे 20 ज़्यादा हैं। आना के पास 20 काँच के मोती हैं और पत्थर के मोती उनसे दुगुने हैं। वे कुल कितने कंगन बना सकती हैं?',
        steps: ['नीना के सफ़ेद मोती', 'नीना के सारे मोती', 'आना के पत्थर के मोती', 'आना के सारे मोती', 'सारे मोती', 'एक कंगन में 8 मोती'],
        unit: 'कंगन',
    },
    ro: {
        text: 'Nina și Ana fac brățări cu câte 8 mărgele. Nina are 40 de mărgele de metal și cu 20 mai multe mărgele de perlă decât de metal. Ana are 20 de mărgele de sticlă și de două ori mai multe mărgele de piatră. Câte brățări pot face împreună?',
        steps: ['Mărgelele de perlă ale Ninei', 'Toate mărgelele Ninei', 'Mărgelele de piatră ale Anei', 'Toate mărgelele Anei', 'Toate mărgelele', '8 mărgele pentru o brățară'],
        unit: 'brățări',
    },
    de: {
        text: 'Nina und Ana machen Armbänder mit je 8 Perlen. Nina hat 40 Metallperlen, und sie hat 20 Glanzperlen mehr als Metallperlen. Ana hat 20 Glasperlen und doppelt so viele Steinperlen. Wie viele Armbänder können sie zusammen machen?',
        steps: ['Ninas Glanzperlen', 'Alle Perlen von Nina', 'Anas Steinperlen', 'Alle Perlen von Ana', 'Alle Perlen', '8 Perlen für ein Armband'],
        unit: 'Armbänder',
    },
};
