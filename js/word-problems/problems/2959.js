// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2959.
export default {
    sums: ['400 : 4 = 100', '400 - 100 = 300', '300 : 5 = 60', '300 - 60 = 240'],
    en: {
        text: 'A town has 400 houses. One fourth of them are white. Of the houses that are not white, one fifth have a fireplace. How many of the houses that are not white have no fireplace?',
        steps: ['White houses', 'Houses that are not white', 'Those with a fireplace', 'Those without a fireplace'],
        unit: 'houses',
    },
    zh: {
        text: '一个小镇有400座房子，其中四分之一是白色的。在不是白色的房子里，五分之一有壁炉。不是白色又没有壁炉的房子有多少座？',
        steps: ['白色的房子', '不是白色的房子', '其中有壁炉的', '其中没有壁炉的'],
        unit: '座房子',
    },
    es: {
        text: 'Un pueblo tiene 400 casas. Un cuarto de ellas son blancas. De las casas que no son blancas, un quinto tiene chimenea. ¿Cuántas de las casas que no son blancas no tienen chimenea?',
        steps: ['Casas blancas', 'Casas que no son blancas', 'Las que tienen chimenea', 'Las que no tienen chimenea'],
        unit: 'casas',
    },
    hi: {
        text: 'एक कस्बे में 400 घर हैं। उनमें से एक चौथाई सफ़ेद हैं। जो घर सफ़ेद नहीं हैं, उनमें से पाँचवें हिस्से में बगीचा है। जो घर सफ़ेद नहीं हैं, उनमें से कितनों में बगीचा नहीं है?',
        steps: ['सफ़ेद घर', 'जो घर सफ़ेद नहीं हैं', 'जिनमें बगीचा है', 'जिनमें बगीचा नहीं है'],
        unit: 'घर',
    },
    ro: {
        text: 'Un oraș are 400 de case. Un sfert din ele sunt albe. Dintre casele care nu sunt albe, o cincime au șemineu. Câte dintre casele care nu sunt albe nu au șemineu?',
        steps: ['Casele albe', 'Casele care nu sunt albe', 'Cele cu șemineu', 'Cele fără șemineu'],
        unit: 'case',
    },
    de: {
        text: 'Eine Stadt hat 400 Häuser. Ein Viertel davon ist weiß. Von den Häusern, die nicht weiß sind, hat ein Fünftel einen Kamin. Wie viele der Häuser, die nicht weiß sind, haben keinen Kamin?',
        steps: ['Weiße Häuser', 'Häuser, die nicht weiß sind', 'Davon mit Kamin', 'Davon ohne Kamin'],
        unit: 'Häuser',
    },
};
