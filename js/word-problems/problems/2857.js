// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2857.
export default {
    sums: ['10 x 5 = 50', '15 x 3 = 45', '20 x 2 = 40', '10 + 50 + 15 + 45 + 20 + 40 = 180', '180 : 60 = 3'],
    en: {
        text: 'Eva waits 10 minutes for a taxi. The ride to the airport takes 5 times as long. Then she waits 15 minutes at the desk and 3 times as long at the bag check. She waits 20 minutes for the plane and sits in it for twice as long before it flies. How many hours is this in total?',
        steps: ['The ride', 'The bag check', 'Time in the plane', 'All the minutes', 'The same in hours'],
        unit: 'hours',
    },
    zh: {
        text: '伊娃等出租车等了10分钟，坐车去机场的时间是它的5倍。她在柜台等了15分钟，过安检的时间是它的3倍。她等飞机等了20分钟，上飞机后坐了两倍的时间才起飞。一共是多少个小时？',
        steps: ['坐车的时间', '过安检的时间', '在飞机上坐的时间', '一共的分钟数', '换成小时'],
        unit: '小时',
    },
    es: {
        text: 'Eva espera un taxi 10 minutos. El viaje al aeropuerto dura 5 veces más. Luego espera 15 minutos en el mostrador y 3 veces más en el control de maletas. Espera el avión 20 minutos y pasa el doble sentada en él antes de volar. ¿Cuántas horas son en total?',
        steps: ['El viaje', 'El control', 'Tiempo en el avión', 'Todos los minutos', 'Lo mismo en horas'],
        unit: 'horas',
    },
    hi: {
        text: 'ईवा टैक्सी का 10 मिनट इंतज़ार करती है। हवाई अड्डे तक जाने में इसका 5 गुना समय लगता है। फिर वह काउंटर पर 15 मिनट और जाँच में इसका 3 गुना समय रुकती है। वह हवाई जहाज़ का 20 मिनट इंतज़ार करती है और उड़ने से पहले उसमें दुगुने समय बैठी रहती है। यह कुल कितने घंटे हैं?',
        steps: ['टैक्सी का सफ़र', 'जाँच का समय', 'हवाई जहाज़ में समय', 'सारे मिनट', 'यही घंटों में'],
        unit: 'घंटे',
    },
    ro: {
        text: 'Eva așteaptă un taxi 10 minute. Drumul până la aeroport durează de 5 ori mai mult. Apoi așteaptă 15 minute la ghișeu și de 3 ori mai mult la controlul bagajelor. Așteaptă avionul 20 de minute și stă în el de două ori mai mult până decolează. Câte ore sunt în total?',
        steps: ['Drumul', 'Controlul bagajelor', 'Timpul în avion', 'Toate minutele', 'Același timp în ore'],
        unit: 'ore',
    },
    de: {
        text: 'Eva wartet 10 Minuten auf ein Taxi. Die Fahrt zum Flughafen dauert 5-mal so lange. Dann wartet sie 15 Minuten am Schalter und 3-mal so lange an der Taschenkontrolle. Sie wartet 20 Minuten auf das Flugzeug und sitzt doppelt so lange darin, bevor es fliegt. Wie viele Stunden sind das insgesamt?',
        steps: ['Die Fahrt', 'Die Taschenkontrolle', 'Zeit im Flugzeug', 'Alle Minuten', 'Das Gleiche in Stunden'],
        unit: 'Stunden',
    },
};
