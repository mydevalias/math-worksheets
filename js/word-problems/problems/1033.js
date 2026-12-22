// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1033.
export default {
    sums: ['2 x 11 = 22', '6 : 2 = 3', '22 + 3 = 25', '11 + 6 = 17', '25 - 17 = 8'],
    en: {
        text: 'Ana has 11 brown hens and 6 white hens. Eva has twice as many brown hens as Ana, but only half as many white hens. How many more hens does Eva have than Ana?',
        steps: ['Eva\'s brown hens', 'Eva\'s white hens', 'All of Eva\'s hens', 'All of Ana\'s hens', 'The difference'],
        unit: 'hens',
    },
    zh: {
        text: '安娜有11只棕色母鸡和6只白色母鸡。伊娃的棕色母鸡是安娜的两倍，但白色母鸡只有安娜的一半。伊娃比安娜多多少只母鸡？',
        steps: ['伊娃的棕色母鸡', '伊娃的白色母鸡', '伊娃所有的母鸡', '安娜所有的母鸡', '相差多少'],
        unit: '只母鸡',
    },
    es: {
        text: 'Ana tiene 11 gallinas marrones y 6 blancas. Eva tiene el doble de marrones que Ana, pero solo la mitad de blancas. ¿Cuántas gallinas más que Ana tiene Eva?',
        steps: ['Gallinas marrones de Eva', 'Gallinas blancas de Eva', 'Todas las de Eva', 'Todas las de Ana', 'La diferencia'],
        unit: 'gallinas',
    },
    hi: {
        text: 'आना के पास 11 भूरी और 6 सफ़ेद मुर्गियाँ हैं। ईवा के पास आना से दुगुनी भूरी, पर केवल आधी सफ़ेद मुर्गियाँ हैं। ईवा के पास आना से कितनी ज़्यादा मुर्गियाँ हैं?',
        steps: ['ईवा की भूरी मुर्गियाँ', 'ईवा की सफ़ेद मुर्गियाँ', 'ईवा की सारी मुर्गियाँ', 'आना की सारी मुर्गियाँ', 'दोनों का अंतर'],
        unit: 'मुर्गियाँ',
    },
    ro: {
        text: 'Ana are 11 găini maro și 6 găini albe. Eva are de două ori mai multe găini maro decât Ana, dar doar jumătate din numărul de găini albe. Cu câte găini are Eva mai mult decât Ana?',
        steps: ['Găinile maro ale Evei', 'Găinile albe ale Evei', 'Toate găinile Evei', 'Toate găinile Anei', 'Diferența'],
        unit: 'găini',
    },
    de: {
        text: 'Ana hat 11 braune Hennen und 6 weiße Hennen. Eva hat doppelt so viele braune Hennen wie Ana, aber nur halb so viele weiße. Wie viele Hennen hat Eva mehr als Ana?',
        steps: ['Evas braune Hennen', 'Evas weiße Hennen', 'Alle Hennen von Eva', 'Alle Hennen von Ana', 'Der Unterschied'],
        unit: 'Hennen',
    },
};
