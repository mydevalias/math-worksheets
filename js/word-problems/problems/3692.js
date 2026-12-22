// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 3692.
export default {
    sums: ['5 x 14 = 70', '7 x 16 = 112', '70 : 7 = 10', '112 : 7 = 16', '10 x 9 = 90', '16 x 6 = 96', '90 + 96 = 186'],
    en: {
        text: 'Leo has 5 strawberry plants and 7 tomato plants. Each strawberry plant gives 14 strawberries. Each tomato plant gives 16 tomatoes. He fills baskets with 7 strawberries or 7 tomatoes. A strawberry basket costs 9 dollars and a tomato basket costs 6 dollars. How much money does he get?',
        steps: ['All the strawberries', 'All the tomatoes', 'Strawberry baskets', 'Tomato baskets', 'Money for strawberries', 'Money for tomatoes', 'All the money'],
        unit: 'dollars',
    },
    zh: {
        text: '利奥有5棵草莓和7棵番茄。每棵草莓结14颗，每棵番茄结16个。他把7颗草莓装一篮，7个番茄装一篮。一篮草莓卖9元，一篮番茄卖6元。他一共收到多少钱？',
        steps: ['所有的草莓', '所有的番茄', '草莓的篮数', '番茄的篮数', '草莓的钱', '番茄的钱', '一共的钱'],
        unit: '元',
    },
    es: {
        text: 'Leo tiene 5 plantas de fresas y 7 de tomates. Cada planta de fresas da 14 fresas. Cada tomatera da 16 tomates. Llena cestas con 7 fresas o con 7 tomates. Una cesta de fresas cuesta 9 euros y una de tomates, 6 euros. ¿Cuánto dinero recibe?',
        steps: ['Todas las fresas', 'Todos los tomates', 'Cestas de fresas', 'Cestas de tomates', 'Dinero por las fresas', 'Dinero por los tomates', 'Todo el dinero'],
        unit: 'euros',
    },
    hi: {
        text: 'लियो के पास स्ट्रॉबेरी के 5 और टमाटर के 7 पौधे हैं। स्ट्रॉबेरी के हर पौधे से 14 स्ट्रॉबेरी और टमाटर के हर पौधे से 16 टमाटर मिलते हैं। वह 7 स्ट्रॉबेरी या 7 टमाटर की टोकरियाँ भरता है। स्ट्रॉबेरी की टोकरी 9 रुपये की और टमाटर की 6 रुपये की है। उसे कितने रुपये मिलते हैं?',
        steps: ['सारी स्ट्रॉबेरी', 'सारे टमाटर', 'स्ट्रॉबेरी की टोकरियाँ', 'टमाटर की टोकरियाँ', 'स्ट्रॉबेरी के रुपये', 'टमाटर के रुपये', 'सारे रुपये'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Leo are 5 plante de căpșuni și 7 plante de roșii. Fiecare plantă de căpșuni dă 14 căpșuni. Fiecare plantă de roșii dă 16 roșii. Umple coșuri cu câte 7 căpșuni sau câte 7 roșii. Un coș de căpșuni costă 9 lei, iar unul de roșii costă 6 lei. Câți lei primește?',
        steps: ['Toate căpșunile', 'Toate roșiile', 'Coșurile de căpșuni', 'Coșurile de roșii', 'Banii pe căpșuni', 'Banii pe roșii', 'Toți banii'],
        unit: 'lei',
    },
    de: {
        text: 'Leo hat 5 Erdbeerpflanzen und 7 Tomatenpflanzen. Jede Erdbeerpflanze gibt 14 Erdbeeren. Jede Tomatenpflanze gibt 16 Tomaten. Er füllt Körbe mit 7 Erdbeeren oder 7 Tomaten. Ein Korb Erdbeeren kostet 9 Euro und ein Korb Tomaten kostet 6 Euro. Wie viel Geld bekommt er?',
        steps: ['Alle Erdbeeren', 'Alle Tomaten', 'Körbe mit Erdbeeren', 'Körbe mit Tomaten', 'Geld für Erdbeeren', 'Geld für Tomaten', 'Das ganze Geld'],
        unit: 'Euro',
    },
};
