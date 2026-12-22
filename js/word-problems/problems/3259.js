// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 3259.
export default {
    sums: ['600 : 5 x 2 = 240', '600 - 240 = 360', '360 : 2 = 180', '180 : 4 x 3 = 135', '180 - 135 = 45'],
    en: {
        text: 'A baker makes 600 rolls. On Monday the shop sells 2/5 of them. On Tuesday it sells half of the rest. On Wednesday it sells 3/4 of what is left. How many rolls are left in the end?',
        steps: ['Sold on Monday', 'Left after Monday', 'Sold on Tuesday; as many are left', 'Sold on Wednesday', 'Left in the end'],
        unit: 'rolls',
    },
    zh: {
        text: '面包师做了600个小面包。星期一卖掉2/5，星期二卖掉剩下的一半，星期三又卖掉剩下的3/4。最后还剩多少个？',
        steps: ['星期一卖掉的', '星期一以后剩下的', '星期二卖掉的，也剩这么多', '星期三卖掉的', '最后剩下的'],
        unit: '个小面包',
    },
    es: {
        text: 'Un panadero hace 600 panecillos. El lunes la tienda vende 2/5. El martes vende la mitad del resto. El miércoles vende 3/4 de lo que queda. ¿Cuántos panecillos quedan al final?',
        steps: ['Vendidos el lunes', 'Quedan después del lunes', 'Vendidos el martes; quedan otros tantos', 'Vendidos el miércoles', 'Quedan al final'],
        unit: 'panecillos',
    },
    hi: {
        text: 'एक बेकरी वाला 600 बन बनाता है। सोमवार को दुकान 2/5 बेचती है। मंगलवार को वह बाकी के आधे बेचती है। बुधवार को वह बचे हुए का 3/4 बेचती है। आखिर में कितने बन बचे?',
        steps: ['सोमवार को बिके', 'सोमवार के बाद बचे', 'मंगलवार को बिके, उतने ही बचे', 'बुधवार को बिके', 'आखिर में बचे'],
        unit: 'बन',
    },
    ro: {
        text: 'Un brutar face 600 de chifle. Luni, magazinul vinde 2/5 din ele. Marți vinde jumătate din rest. Miercuri vinde 3/4 din ce a rămas. Câte chifle rămân la sfârșit?',
        steps: ['Vândute luni', 'Rămase după luni', 'Vândute marți; tot atâtea rămân', 'Vândute miercuri', 'Rămase la sfârșit'],
        unit: 'chifle',
    },
    de: {
        text: 'Ein Bäcker backt 600 Brötchen. Am Montag verkauft der Laden 2/5 davon. Am Dienstag verkauft er die Hälfte vom Rest. Am Mittwoch verkauft er 3/4 von dem, was noch da ist. Wie viele Brötchen sind am Ende übrig?',
        steps: ['Am Montag verkauft', 'Nach dem Montag übrig', 'Am Dienstag verkauft; genauso viele bleiben', 'Am Mittwoch verkauft', 'Am Ende übrig'],
        unit: 'Brötchen',
    },
};
