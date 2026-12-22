// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4731.
export default {
    sums: ['184 : 2 = 92', '184 : 4 = 46', '184 - 46 = 138', '92 : 4 x 3 = 69', '92 - 69 = 23', '138 + 23 = 161'],
    en: {
        text: 'A farm has 184 sheep. That is twice as many as it has goats. The farmer sells 1/4 of the sheep and 3/4 of the goats. How many animals are left?',
        steps: ['Goats', 'Sheep that are sold', 'Sheep that are left', 'Goats that are sold', 'Goats that are left', 'All the animals that are left'],
        unit: 'animals',
    },
    zh: {
        text: '农场里有184只绵羊，是山羊的两倍。农夫卖掉1/4的绵羊和3/4的山羊。绵羊和山羊一共还剩多少只？',
        steps: ['山羊', '卖掉的绵羊', '剩下的绵羊', '卖掉的山羊', '剩下的山羊', '一共剩下的'],
        unit: '只',
    },
    es: {
        text: 'Una granja tiene 184 ovejas. Eso es el doble que de cabras. El granjero vende 1/4 de las ovejas y 3/4 de las cabras. ¿Cuántos animales quedan?',
        steps: ['Cabras', 'Ovejas vendidas', 'Ovejas que quedan', 'Cabras vendidas', 'Cabras que quedan', 'Todos los animales que quedan'],
        unit: 'animales',
    },
    hi: {
        text: 'एक खेत में 184 भेड़ें हैं। यह बकरियों का दुगुना है। किसान 1/4 भेड़ें और 3/4 बकरियाँ बेच देता है। कुल कितने जानवर बचे?',
        steps: ['बकरियाँ', 'बेची हुई भेड़ें', 'बची हुई भेड़ें', 'बेची हुई बकरियाँ', 'बची हुई बकरियाँ', 'सारे बचे हुए जानवर'],
        unit: 'जानवर',
    },
    ro: {
        text: 'O fermă are 184 de oi. Asta înseamnă de două ori mai multe oi decât capre. Fermierul vinde 1/4 din oi și 3/4 din capre. Câte animale rămân?',
        steps: ['Caprele', 'Oile vândute', 'Oile rămase', 'Caprele vândute', 'Caprele rămase', 'Toate animalele rămase'],
        unit: 'animale',
    },
    de: {
        text: 'Ein Bauernhof hat 184 Schafe. Das sind doppelt so viele wie Ziegen. Der Bauer verkauft 1/4 der Schafe und 3/4 der Ziegen. Wie viele Tiere sind übrig?',
        steps: ['Ziegen', 'Verkaufte Schafe', 'Schafe, die übrig sind', 'Verkaufte Ziegen', 'Ziegen, die übrig sind', 'Alle Tiere, die übrig sind'],
        unit: 'Tiere',
    },
};
