// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 5950.
export default {
    sums: ['50 - 20 = 30', '30 x 20 = 600', '5 x 3 = 15', '15 + 20 = 35', '600 - 35 = 565'],
    en: {
        text: 'A shop orders 50 boxes with 20 jars of honey in each. But 20 boxes do not arrive. In 5 of the boxes that arrive, 3 jars are broken. In one more box, all the jars are broken. How many good jars does the shop have?',
        steps: ['Boxes that arrive', 'Jars in these boxes', 'Broken jars in the 5 boxes', 'All the broken jars', 'Good jars'],
        unit: 'jars',
    },
    zh: {
        text: '一家商店订了50箱蜂蜜，每箱20罐。但是有20箱没有送到。送到的箱子里，有5箱每箱碎了3罐，还有一箱全碎了。商店有多少罐好的蜂蜜？',
        steps: ['送到的箱子', '这些箱子里的罐数', '5箱里碎了的罐数', '一共碎了的罐数', '好的罐数'],
        unit: '罐',
    },
    es: {
        text: 'Una tienda pide 50 cajas con 20 botes de miel cada una. Pero 20 cajas no llegan. En 5 de las cajas que llegan hay 3 botes rotos en cada una. En otra caja, todos los botes están rotos. ¿Cuántos botes buenos tiene la tienda?',
        steps: ['Cajas que llegan', 'Botes en esas cajas', 'Botes rotos en las 5 cajas', 'Todos los botes rotos', 'Botes buenos'],
        unit: 'botes',
    },
    hi: {
        text: 'एक दुकान शहद की 50 पेटियाँ मँगवाती है और हर पेटी में 20 बोतलें हैं। लेकिन 20 पेटियाँ नहीं पहुँचतीं। पहुँची हुई 5 पेटियों में 3-3 बोतलें टूटी हैं। एक और पेटी की सारी बोतलें टूटी हैं। दुकान के पास कितनी अच्छी बोतलें हैं?',
        steps: ['पहुँची हुई पेटियाँ', 'इनकी बोतलें', '5 पेटियों की टूटी बोतलें', 'सारी टूटी बोतलें', 'अच्छी बोतलें'],
        unit: 'बोतलें',
    },
    ro: {
        text: 'Un magazin comandă 50 de cutii cu câte 20 de borcane de miere. Dar 20 de cutii nu ajung. În 5 dintre cutiile sosite sunt sparte câte 3 borcane. În încă o cutie, toate borcanele sunt sparte. Câte borcane bune are magazinul?',
        steps: ['Cutiile sosite', 'Borcanele din aceste cutii', 'Borcanele sparte din cele 5 cutii', 'Toate borcanele sparte', 'Borcanele bune'],
        unit: 'borcane',
    },
    de: {
        text: 'Ein Laden bestellt 50 Kisten mit je 20 Gläsern Honig. Aber 20 Kisten kommen nicht an. In 5 der angekommenen Kisten sind je 3 Gläser kaputt. In noch einer Kiste sind alle Gläser kaputt. Wie viele gute Gläser hat der Laden?',
        steps: ['Kisten, die ankommen', 'Gläser in diesen Kisten', 'Kaputte Gläser in den 5 Kisten', 'Alle kaputten Gläser', 'Gute Gläser'],
        unit: 'Gläser',
    },
};
