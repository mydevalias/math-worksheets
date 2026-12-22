// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1394.
export default {
    sums: ['12 x 10 = 120', '10 x 30 = 300', '120 + 300 = 420', '500 - 420 = 80'],
    en: {
        text: 'Emma has 500 jars of jam. She fills 10 boxes with 12 jars each and 30 boxes with 10 jars each. How many jars are left over?',
        steps: ['Jars in the first 10 boxes', 'Jars in the other 30 boxes', 'All the packed jars', 'Jars that are left over'],
        unit: 'jars',
    },
    zh: {
        text: '艾玛有500罐果酱。她装了10箱，每箱12罐，又装了30箱，每箱10罐。还剩多少罐？',
        steps: ['前10箱里的罐数', '另外30箱里的罐数', '装好的一共', '剩下的罐数'],
        unit: '罐',
    },
    es: {
        text: 'Emma tiene 500 botes de mermelada. Llena 10 cajas con 12 botes cada una y 30 cajas con 10 botes cada una. ¿Cuántos botes sobran?',
        steps: ['Botes en las 10 primeras cajas', 'Botes en las otras 30', 'Todos los botes guardados', 'Botes que sobran'],
        unit: 'botes',
    },
    hi: {
        text: 'एमा के पास जैम की 500 बोतलें हैं। वह 12-12 बोतलों के 10 डिब्बे और 10-10 बोतलों के 30 डिब्बे भरती है। कितनी बोतलें बच जाती हैं?',
        steps: ['पहले 10 डिब्बों की बोतलें', 'बाकी 30 डिब्बों की बोतलें', 'भरी हुई सारी बोतलें', 'बची हुई बोतलें'],
        unit: 'बोतलें',
    },
    ro: {
        text: 'Emma are 500 de borcane de gem. Umple 10 cutii cu câte 12 borcane și 30 de cutii cu câte 10 borcane. Câte borcane rămân?',
        steps: ['Borcanele din primele 10 cutii', 'Borcanele din celelalte 30 de cutii', 'Toate borcanele puse în cutii', 'Borcanele rămase'],
        unit: 'borcane',
    },
    de: {
        text: 'Emma hat 500 Gläser Marmelade. Sie füllt 10 Kisten mit je 12 Gläsern und 30 Kisten mit je 10 Gläsern. Wie viele Gläser bleiben übrig?',
        steps: ['Gläser in den ersten 10 Kisten', 'Gläser in den anderen 30 Kisten', 'Alle verpackten Gläser', 'Gläser, die übrig bleiben'],
        unit: 'Gläser',
    },
};
