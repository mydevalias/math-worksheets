// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2986.
export default {
    sums: ['30 : 2 = 15', '15 x 2 = 30', '30 + 15 = 45', '45 : 5 = 9', '4 x 2 = 8', '9 x 8 = 72'],
    en: {
        text: 'Sam grills burgers for 30 guests. Half of the guests want 2 burgers each, and the other half want 1 each. 5 burgers fit on the grill at once. A burger needs 4 minutes on each of its 2 sides. How many minutes does Sam need for all the burgers?',
        steps: ['Half of the guests', 'Burgers for the first half', 'All the burgers', 'How many times he fills the grill', 'Minutes for one time', 'Minutes for all the burgers'],
        unit: 'minutes',
    },
    zh: {
        text: '萨姆给30位客人烤汉堡肉饼。一半客人每人要2个，另一半每人要1个。烤架一次能放5个。每个肉饼有2面，每面要烤4分钟。萨姆烤完所有肉饼需要多少分钟？',
        steps: ['客人的一半', '前一半客人的肉饼', '所有的肉饼', '要烤几次', '烤一次的分钟数', '一共的分钟数'],
        unit: '分钟',
    },
    es: {
        text: 'Sam hace hamburguesas para 30 invitados. La mitad quiere 2 cada uno y la otra mitad quiere 1 cada uno. En la parrilla caben 5 a la vez. Cada hamburguesa necesita 4 minutos por cada uno de sus 2 lados. ¿Cuántos minutos necesita Sam para todas?',
        steps: ['La mitad de los invitados', 'Hamburguesas para la primera mitad', 'Todas las hamburguesas', 'Cuántas veces llena la parrilla', 'Minutos de una vez', 'Minutos para todas'],
        unit: 'minutos',
    },
    hi: {
        text: 'सैम 30 मेहमानों के लिए टिक्की सेंकता है। आधे मेहमान 2-2 टिक्की चाहते हैं और बाकी आधे 1-1। तवे पर एक बार में 5 टिक्की आती हैं। हर टिक्की के 2 तरफ़ हैं और हर तरफ़ 4 मिनट लगते हैं। सारी टिक्की सेंकने में सैम को कितने मिनट लगेंगे?',
        steps: ['आधे मेहमान', 'पहले आधे की टिक्की', 'सारी टिक्की', 'तवा कितनी बार भरेगा', 'एक बार के मिनट', 'सारी टिक्की के मिनट'],
        unit: 'मिनट',
    },
    ro: {
        text: 'Sam face burgeri pentru 30 de musafiri. Jumătate dintre ei vor câte 2 burgeri, iar cealaltă jumătate câte 1. Pe grătar încap 5 burgeri odată. Un burger are nevoie de câte 4 minute pe fiecare din cele 2 părți. De câte minute are nevoie Sam pentru toți burgerii?',
        steps: ['Jumătate din musafiri', 'Burgerii pentru prima jumătate', 'Toți burgerii', 'De câte ori umple grătarul', 'Minutele pentru o dată', 'Minutele pentru toți burgerii'],
        unit: 'minute',
    },
    de: {
        text: 'Sam grillt Burger für 30 Gäste. Die Hälfte der Gäste möchte je 2 Burger, und die andere Hälfte möchte je 1. Auf den Grill passen 5 Burger auf einmal. Ein Burger braucht 4 Minuten auf jeder seiner 2 Seiten. Wie viele Minuten braucht Sam für alle Burger?',
        steps: ['Die Hälfte der Gäste', 'Burger für die erste Hälfte', 'Alle Burger', 'Wie oft er den Grill füllt', 'Minuten für ein Mal', 'Minuten für alle Burger'],
        unit: 'Minuten',
    },
};
