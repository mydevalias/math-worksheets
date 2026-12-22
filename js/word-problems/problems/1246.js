// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1246.
export default {
    sums: ['10 x 12 = 120', '120 x 40 : 100 = 48', '120 - 48 = 72', '72 : 4 = 18', '72 - 18 = 54'],
    en: {
        text: 'Eva has 10 boxes with 12 melons in each. Yesterday she sold 40% of all the melons. Today she sells 1/4 of the rest. How many melons are left for tomorrow?',
        steps: ['All the melons', 'Sold yesterday', 'Left after yesterday', 'Sold today', 'Left for tomorrow'],
        unit: 'melons',
    },
    zh: {
        text: '伊娃有10箱瓜，每箱12个。昨天她卖掉了所有瓜的40%，今天卖掉剩下的1/4。还剩多少个瓜留到明天？',
        steps: ['所有的瓜', '昨天卖掉的', '昨天以后剩下的', '今天卖掉的', '留到明天的'],
        unit: '个瓜',
    },
    es: {
        text: 'Eva tiene 10 cajas con 12 melones cada una. Ayer vendió el 40% de todos los melones. Hoy vende 1/4 del resto. ¿Cuántos melones quedan para mañana?',
        steps: ['Todos los melones', 'Vendidos ayer', 'Quedan después de ayer', 'Vendidos hoy', 'Quedan para mañana'],
        unit: 'melones',
    },
    hi: {
        text: 'ईवा के पास 10 पेटियाँ हैं और हर पेटी में 12 खरबूज़े हैं। कल उसने सारे खरबूज़ों का 40% बेचा। आज वह बाकी का 1/4 बेचती है। अगले दिन के लिए कितने खरबूज़े बचे?',
        steps: ['सारे खरबूज़े', 'कल बेचे हुए', 'कल के बाद बचे हुए', 'आज बेचे हुए', 'अगले दिन के लिए बचे'],
        unit: 'खरबूज़े',
    },
    ro: {
        text: 'Eva are 10 lăzi cu câte 12 pepeni. Ieri a vândut 40% din toți pepenii. Azi vinde 1/4 din rest. Câți pepeni rămân pentru mâine?',
        steps: ['Toți pepenii', 'Vânduți ieri', 'Rămași după ziua de ieri', 'Vânduți azi', 'Rămași pentru mâine'],
        unit: 'pepeni',
    },
    de: {
        text: 'Eva hat 10 Kisten mit je 12 Melonen. Gestern hat sie 40% aller Melonen verkauft. Heute verkauft sie 1/4 vom Rest. Wie viele Melonen bleiben für morgen?',
        steps: ['Alle Melonen', 'Gestern verkauft', 'Nach gestern übrig', 'Heute verkauft', 'Für morgen übrig'],
        unit: 'Melonen',
    },
};
