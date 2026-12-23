// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1413.
export default {
    sums: ['3 x 5 = 15', '3 x 9 = 27', '15 + 27 = 42', '42 x 3 = 126', '126 : 2 = 63', '8 - 3 - 3 = 2', '2 x 63 = 126', '42 + 126 + 126 = 294'],
    en: {
        text: 'A mother duck has 8 ducklings. 3 ducklings find 5 snails each. 3 other ducklings find 9 snails each. The mother finds 3 times as many snails as these 6 ducklings together. Each of the last ducklings finds half as many as the mother. How many snails do they all find?',
        steps: ['The first 3 ducklings', 'The next 3 ducklings', 'These 6 ducklings together', 'The mother', 'One of the last ducklings', 'How many ducklings are last', 'The last ducklings together', 'All the snails'],
        unit: 'snails',
    },
    zh: {
        text: '鸭妈妈有8只小鸭。3只小鸭每只找到5只蜗牛，另外3只每只找到9只蜗牛。鸭妈妈找到的是这6只小鸭总数的3倍。最后的小鸭每只找到的是鸭妈妈的一半。它们一共找到多少只蜗牛？',
        steps: ['前3只小鸭', '另外3只小鸭', '这6只小鸭一共', '鸭妈妈', '最后的小鸭中的一只', '最后还有几只小鸭', '最后的小鸭一共', '所有的蜗牛'],
        unit: '只蜗牛',
    },
    es: {
        text: 'Una pata tiene 8 patitos. 3 patitos encuentran 5 caracoles cada uno. Otros 3 encuentran 9 caracoles cada uno. La madre encuentra el triple de lo que encuentran esos 6 patitos juntos. Cada uno de los últimos patitos encuentra la mitad que la madre. ¿Cuántos caracoles encuentran entre todos?',
        steps: ['Los 3 primeros patitos', 'Los 3 siguientes', 'Esos 6 juntos', 'La madre', 'Uno de los últimos patitos', 'Cuántos son los últimos', 'Los últimos juntos', 'Todos los caracoles'],
        unit: 'caracoles',
    },
    hi: {
        text: 'एक माँ बत्तख के 8 बच्चे हैं। 3 बच्चे 5-5 घोंघे ढूँढते हैं। दूसरे 3 बच्चे 9-9 घोंघे ढूँढते हैं। माँ इन 6 बच्चों के कुल घोंघों के 3 गुना ढूँढती है। आखिरी बच्चों में से हर एक माँ से आधे ढूँढता है। सब मिलकर कितने घोंघे ढूँढते हैं?',
        steps: ['पहले 3 बच्चे', 'अगले 3 बच्चे', 'ये 6 बच्चे मिलाकर', 'माँ', 'आखिरी में से एक बच्चा', 'आखिरी बच्चे कितने हैं', 'आखिरी बच्चे मिलाकर', 'सारे घोंघे'],
        unit: 'घोंघे',
    },
    ro: {
        text: 'O rață are 8 boboci. 3 boboci găsesc câte 5 melci. Alți 3 boboci găsesc câte 9 melci. Mama găsește de 3 ori mai mulți decât acești 6 boboci împreună. Fiecare dintre ultimii boboci găsește jumătate din câți găsește mama. Câți melci găsesc toți?',
        steps: ['Primii 3 boboci', 'Următorii 3 boboci', 'Acești 6 boboci împreună', 'Mama', 'Unul dintre ultimii boboci', 'Câți sunt ultimii boboci', 'Ultimii boboci împreună', 'Toți melcii'],
        unit: 'melci',
    },
    de: {
        text: 'Eine Entenmutter hat 8 Küken. 3 Küken finden je 5 Schnecken. 3 andere Küken finden je 9 Schnecken. Die Mutter findet 3-mal so viele Schnecken wie diese 6 Küken zusammen. Jedes der letzten Küken findet halb so viele wie die Mutter. Wie viele Schnecken finden alle zusammen?',
        steps: ['Die ersten 3 Küken', 'Die nächsten 3 Küken', 'Diese 6 Küken zusammen', 'Die Mutter', 'Eines der letzten Küken', 'Wie viele letzte Küken es gibt', 'Die letzten Küken zusammen', 'Alle Schnecken'],
        unit: 'Schnecken',
    },
};
