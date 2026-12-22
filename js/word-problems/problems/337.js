// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 337.
export default {
    sums: ['2 x 8 = 16', '16 : 4 = 4', '16 - 4 = 12', '12 : 3 = 4', '12 - 4 - 3 = 5'],
    en: {
        text: 'Max has 2 cakes and cuts each one into 8 slices. He gives one fourth of the slices to his friends. He gives one third of the rest to his family. Then he eats 3 slices. How many slices are left?',
        steps: ['All the slices', 'Slices for his friends', 'Slices that are left then', 'Slices for his family', 'Slices left in the end'],
        unit: 'slices',
    },
    zh: {
        text: '马克斯有2个蛋糕，每个切成8块。他把四分之一给朋友，再把剩下的三分之一给家人，然后自己吃了3块。最后还剩多少块？',
        steps: ['所有的块数', '给朋友的', '这时剩下的', '给家人的', '最后剩下的'],
        unit: '块',
    },
    es: {
        text: 'Max tiene 2 pasteles y corta cada uno en 8 trozos. Da un cuarto de los trozos a sus amigos. Da un tercio del resto a su familia. Luego come 3 trozos. ¿Cuántos trozos quedan?',
        steps: ['Todos los trozos', 'Trozos para los amigos', 'Trozos que quedan entonces', 'Trozos para la familia', 'Trozos que quedan al final'],
        unit: 'trozos',
    },
    hi: {
        text: 'मैक्स के पास 2 केक हैं और वह हर एक के 8 टुकड़े करता है। वह एक चौथाई टुकड़े दोस्तों को देता है। बाकी का एक तिहाई वह परिवार को देता है। फिर वह 3 टुकड़े खाता है। कितने टुकड़े बचे?',
        steps: ['सारे टुकड़े', 'दोस्तों के टुकड़े', 'तब बचे हुए टुकड़े', 'परिवार के टुकड़े', 'आखिर में बचे टुकड़े'],
        unit: 'टुकड़े',
    },
    ro: {
        text: 'Max are 2 torturi și îl taie pe fiecare în 8 felii. Dă un sfert din felii prietenilor. Dă o treime din rest familiei. Apoi mănâncă 3 felii. Câte felii rămân?',
        steps: ['Toate feliile', 'Feliile pentru prieteni', 'Feliile rămase atunci', 'Feliile pentru familie', 'Feliile rămase la sfârșit'],
        unit: 'felii',
    },
    de: {
        text: 'Max hat 2 Kuchen und schneidet jeden in 8 Stücke. Er gibt ein Viertel der Stücke seinen Freunden. Ein Drittel vom Rest gibt er seiner Familie. Dann isst er 3 Stücke. Wie viele Stücke sind übrig?',
        steps: ['Alle Stücke', 'Stücke für die Freunde', 'Stücke, die dann übrig sind', 'Stücke für die Familie', 'Stücke, die am Ende übrig sind'],
        unit: 'Stücke',
    },
};
