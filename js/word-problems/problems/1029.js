// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1029.
export default {
    sums: ['90 + 20 = 110', '110 : 2 = 55', '90 + 110 + 55 = 255', '20 x 255 = 5100'],
    en: {
        text: 'A copper bar weighs 90 kg. A steel bar weighs 20 kg more than a copper bar. A steel bar weighs twice as much as a tin bar. How much do 20 bars of each metal weigh in total?',
        steps: ['One steel bar', 'One tin bar', 'One bar of each metal', '20 bars of each metal'],
        unit: 'kg',
    },
    zh: {
        text: '一根铜条重90千克，一根钢条比铜条重20千克，一根钢条的重量是锡条的两倍。每种金属各20根，一共重多少千克？',
        steps: ['一根钢条', '一根锡条', '每种金属各一根', '每种金属各20根'],
        unit: '千克',
    },
    es: {
        text: 'Una barra de cobre pesa 90 kg. Una de acero pesa 20 kg más que una de cobre. Una de acero pesa el doble que una de estaño. ¿Cuánto pesan en total 20 barras de cada metal?',
        steps: ['Una barra de acero', 'Una barra de estaño', 'Una barra de cada metal', '20 barras de cada metal'],
        unit: 'kg',
    },
    hi: {
        text: 'ताँबे की एक छड़ 90 किलो की है। लोहे की छड़ ताँबे की छड़ से 20 किलो भारी है। लोहे की छड़ का वज़न टिन की छड़ का दुगुना है। हर धातु की 20 छड़ों का कुल वज़न कितना है?',
        steps: ['लोहे की एक छड़', 'टिन की एक छड़', 'हर धातु की एक छड़', 'हर धातु की 20 छड़ें'],
        unit: 'किलो',
    },
    ro: {
        text: 'O bară de cupru cântărește 90 kg. O bară de oțel cântărește cu 20 kg mai mult decât una de cupru. O bară de oțel cântărește de două ori mai mult decât una de cositor. Cât cântăresc în total câte 20 de bare din fiecare metal?',
        steps: ['O bară de oțel', 'O bară de cositor', 'Câte o bară din fiecare metal', 'Câte 20 de bare din fiecare'],
        unit: 'kg',
    },
    de: {
        text: 'Ein Kupferbarren wiegt 90 kg. Ein Stahlbarren wiegt 20 kg mehr als ein Kupferbarren. Ein Stahlbarren wiegt doppelt so viel wie ein Zinnbarren. Wie viel wiegen 20 Barren von jedem Metall insgesamt?',
        steps: ['Ein Stahlbarren', 'Ein Zinnbarren', 'Ein Barren von jedem Metall', '20 Barren von jedem Metall'],
        unit: 'kg',
    },
};
