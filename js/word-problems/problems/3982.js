// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 3982.
export default {
    sums: ['20 x 2 = 40', '40 x 80 : 100 = 32', '20 + 32 = 52', '52 x 2 = 104'],
    en: {
        text: 'Sam visits 20 houses and sells maps in every house. The next day he visits twice as many houses, but only 80% of them buy maps. Each house that buys takes 2 maps. How many maps does he sell in the two days?',
        steps: ['Houses on the second day', 'Houses that buy on the second day', 'All the houses that buy', 'Maps he sells'],
        unit: 'maps',
    },
    zh: {
        text: '萨姆去了20户人家卖地图，每户都买了。第二天他去的户数是第一天的两倍，但只有80%的人家买了。每户买的人家都买2张。两天他一共卖出多少张地图？',
        steps: ['第二天去的户数', '第二天买地图的户数', '一共买地图的户数', '卖出的地图'],
        unit: '张地图',
    },
    es: {
        text: 'Sam visita 20 casas y vende mapas en todas. Al día siguiente visita el doble de casas, pero solo el 80% compra. Cada casa que compra se queda con 2 mapas. ¿Cuántos mapas vende en los dos días?',
        steps: ['Casas del segundo día', 'Casas que compran el segundo día', 'Todas las casas que compran', 'Mapas que vende'],
        unit: 'mapas',
    },
    hi: {
        text: 'सैम 20 घरों में जाता है और हर घर में नक्शे बेचता है। अगले दिन वह दुगुने घरों में जाता है, पर केवल 80% घर नक्शे खरीदते हैं। खरीदने वाला हर घर 2 नक्शे लेता है। दोनों दिनों में वह कितने नक्शे बेचता है?',
        steps: ['दूसरे दिन के घर', 'दूसरे दिन खरीदने वाले घर', 'खरीदने वाले सारे घर', 'बिके हुए नक्शे'],
        unit: 'नक्शे',
    },
    ro: {
        text: 'Sam merge la 20 de case și vinde hărți la toate. A doua zi merge la de două ori mai multe case, dar doar 80% cumpără. Fiecare casă care cumpără ia 2 hărți. Câte hărți vinde în cele două zile?',
        steps: ['Casele din a doua zi', 'Casele care cumpără a doua zi', 'Toate casele care cumpără', 'Hărțile vândute'],
        unit: 'hărți',
    },
    de: {
        text: 'Sam besucht 20 Häuser und verkauft in jedem Haus Landkarten. Am nächsten Tag besucht er doppelt so viele Häuser, aber nur 80% davon kaufen Landkarten. Jedes Haus, das kauft, nimmt 2 Landkarten. Wie viele Landkarten verkauft er an den beiden Tagen?',
        steps: ['Häuser am zweiten Tag', 'Häuser, die am zweiten Tag kaufen', 'Alle Häuser, die kaufen', 'Verkaufte Landkarten'],
        unit: 'Landkarten',
    },
};
