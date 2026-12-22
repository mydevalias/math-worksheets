// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 5507.
export default {
    sums: ['450 : 45 = 10', '10 x 100 = 1000', '1000 - 300 = 700', '1000 - 450 = 550', '700 + 550 = 1250'],
    en: {
        text: 'Two water tanks are the same size. There are 300 litres in the first tank. There are 450 litres in the second tank, and it is 45% full. How many more litres are needed to fill both tanks?',
        steps: ['1% of a tank', '100%: a full tank', 'Missing in the first tank', 'Missing in the second tank', 'Both together'],
        unit: 'litres',
    },
    zh: {
        text: '两个水箱一样大。第一个水箱里有300升水。第二个水箱里有450升水，正好装了45%。要把两个水箱都装满，还需要多少升水？',
        steps: ['水箱的1%', '100%：一个满水箱', '第一个水箱还缺的水', '第二个水箱还缺的水', '两个一共'],
        unit: '升',
    },
    es: {
        text: 'Dos depósitos de agua son del mismo tamaño. En el primero hay 300 litros. En el segundo hay 450 litros y está lleno al 45%. ¿Cuántos litros más hacen falta para llenar los dos?',
        steps: ['El 1% de un depósito', 'El 100%: un depósito lleno', 'Lo que falta en el primero', 'Lo que falta en el segundo', 'Los dos juntos'],
        unit: 'litros',
    },
    hi: {
        text: 'पानी की दो टंकियाँ एक जितनी बड़ी हैं। पहली टंकी में 300 लीटर पानी है। दूसरी टंकी में 450 लीटर पानी है और वह 45% भरी है। दोनों टंकियाँ भरने के लिए और कितने लीटर पानी चाहिए?',
        steps: ['टंकी का 1%', '100%: पूरी भरी टंकी', 'पहली टंकी में इतना कम है', 'दूसरी टंकी में इतना कम है', 'दोनों मिलाकर'],
        unit: 'लीटर',
    },
    ro: {
        text: 'Două rezervoare de apă sunt la fel de mari. În primul sunt 300 de litri. În al doilea sunt 450 de litri și este plin în proporție de 45%. Câți litri mai trebuie ca să se umple amândouă?',
        steps: ['1% dintr-un rezervor', '100%: un rezervor plin', 'Cât lipsește din primul', 'Cât lipsește din al doilea', 'Amândouă împreună'],
        unit: 'litri',
    },
    de: {
        text: 'Zwei Wassertanks sind gleich groß. Im ersten Tank sind 300 Liter. Im zweiten Tank sind 450 Liter, und er ist zu 45% voll. Wie viele Liter fehlen, um beide Tanks zu füllen?',
        steps: ['1% von einem Tank', '100%: ein voller Tank', 'Was im ersten Tank fehlt', 'Was im zweiten Tank fehlt', 'Beides zusammen'],
        unit: 'Liter',
    },
};
