// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 799.
export default {
    sums: ['30 x 6 = 180', '3 + 2 + 2 = 7', '7 x 12 = 84', '180 - 84 = 96', '96 : 12 = 8'],
    en: {
        text: 'Emma invites 30 guests and wants 6 snacks for each guest. A tray holds 12 snacks. She already has 3 trays of eggs, 2 trays of rolls and 2 trays of cheese snacks. How many more trays does she need?',
        steps: ['Snacks for all the guests', 'Trays she has', 'Snacks she has', 'Snacks that are missing', '12 snacks fill one tray'],
        unit: 'trays',
    },
    zh: {
        text: '艾玛请了30位客人，想给每人准备6份小点心。一盘有12份。她已经有3盘鸡蛋、2盘小面包卷和2盘奶酪点心。她还需要多少盘？',
        steps: ['所有客人的点心', '已经有的盘数', '已经有的点心', '还缺的点心', '12份装一盘'],
        unit: '盘',
    },
    es: {
        text: 'Emma invita a 30 personas y quiere 6 aperitivos para cada una. En una bandeja caben 12 aperitivos. Ya tiene 3 bandejas de huevos, 2 de rollitos y 2 de queso. ¿Cuántas bandejas más necesita?',
        steps: ['Aperitivos para todos', 'Bandejas que tiene', 'Aperitivos que tiene', 'Aperitivos que faltan', '12 aperitivos llenan una bandeja'],
        unit: 'bandejas',
    },
    hi: {
        text: 'एमा 30 मेहमान बुलाती है और हर मेहमान के लिए 6 नाश्ते चाहती है। एक ट्रे में 12 नाश्ते आते हैं। उसके पास पहले से 3 ट्रे समोसे, 2 ट्रे रोल और 2 ट्रे पनीर हैं। उसे और कितनी ट्रे चाहिए?',
        steps: ['सब मेहमानों के नाश्ते', 'उसके पास ट्रे', 'उसके पास नाश्ते', 'इतने नाश्ते कम हैं', '12 नाश्तों की एक ट्रे'],
        unit: 'ट्रे',
    },
    ro: {
        text: 'Emma invită 30 de musafiri și vrea câte 6 gustări pentru fiecare. Pe o tavă încap 12 gustări. Are deja 3 tăvi cu ouă, 2 tăvi cu rulouri și 2 tăvi cu brânză. De câte tăvi mai are nevoie?',
        steps: ['Gustările pentru toți musafirii', 'Tăvile pe care le are', 'Gustările pe care le are', 'Gustările care lipsesc', '12 gustări umplu o tavă'],
        unit: 'tăvi',
    },
    de: {
        text: 'Emma lädt 30 Gäste ein und möchte 6 Häppchen für jeden Gast. Auf ein Tablett passen 12 Häppchen. Sie hat schon 3 Tabletts mit Eiern, 2 Tabletts mit Brötchen und 2 Tabletts mit Käsehäppchen. Wie viele Tabletts braucht sie noch?',
        steps: ['Häppchen für alle Gäste', 'Tabletts, die sie hat', 'Häppchen, die sie hat', 'Häppchen, die fehlen', '12 Häppchen füllen ein Tablett'],
        unit: 'Tabletts',
    },
};
