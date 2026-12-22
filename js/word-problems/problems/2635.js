// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2635.
export default {
    sums: ['45 x 20 : 100 = 9', '45 - 9 = 36', '3 x 45 = 135', '3 x 36 = 108', '135 - 108 = 27'],
    en: {
        text: 'A maths book costs 45 dollars in the school shop. In the town shop it is 20% cheaper. Max needs 3 books. How much money does he save if he buys them in the town shop?',
        steps: ['20% of 45 dollars', 'One book in the town shop', '3 books in the school shop', '3 books in the town shop', 'Money he saves'],
        unit: 'dollars',
    },
    zh: {
        text: '一本数学书在学校商店卖45元，在城里的商店便宜20%。马克斯需要3本。如果在城里的商店买，他能省多少钱？',
        steps: ['45元的20%', '城里商店一本的价钱', '学校商店3本的钱', '城里商店3本的钱', '省下的钱'],
        unit: '元',
    },
    es: {
        text: 'Un libro de matemáticas cuesta 45 euros en la tienda del colegio. En la tienda del pueblo es un 20% más barato. Max necesita 3 libros. ¿Cuánto ahorra si los compra en la tienda del pueblo?',
        steps: ['El 20% de 45 euros', 'Un libro en la tienda del pueblo', '3 libros en el colegio', '3 libros en el pueblo', 'Dinero que ahorra'],
        unit: 'euros',
    },
    hi: {
        text: 'गणित की एक किताब स्कूल की दुकान में 45 रुपये की है। शहर की दुकान में वह 20% सस्ती है। मैक्स को 3 किताबें चाहिए। शहर की दुकान से लेने पर वह कितने रुपये बचाता है?',
        steps: ['45 रुपये का 20%', 'शहर की दुकान में एक किताब', 'स्कूल की दुकान में 3 किताबें', 'शहर की दुकान में 3 किताबें', 'बचाए हुए रुपये'],
        unit: 'रुपये',
    },
    ro: {
        text: 'O carte de matematică costă 45 de lei la magazinul școlii. La magazinul din oraș este cu 20% mai ieftină. Max are nevoie de 3 cărți. Câți lei economisește dacă le cumpără din oraș?',
        steps: ['20% din 45 de lei', 'O carte în oraș', '3 cărți la școală', '3 cărți în oraș', 'Banii economisiți'],
        unit: 'lei',
    },
    de: {
        text: 'Ein Mathebuch kostet im Schulladen 45 Euro. Im Laden in der Stadt ist es 20% billiger. Max braucht 3 Bücher. Wie viel Geld spart er, wenn er sie in der Stadt kauft?',
        steps: ['20% von 45 Euro', 'Ein Buch in der Stadt', '3 Bücher im Schulladen', '3 Bücher in der Stadt', 'Gespartes Geld'],
        unit: 'Euro',
    },
};
