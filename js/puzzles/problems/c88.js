// Retold from "The Canterbury Puzzles" by H. E. Dudeney (1907), puzzle 88. Public domain.
export default {
    answer: 719,
    en: {
        text: 'A woman sells eggs. To one buyer she sells half her eggs and half an egg more; to the next a third of the rest and a third of an egg more; then a quarter of the rest and a quarter of an egg more; then a fifth of the rest and a fifth of an egg more. The rest she shares equally among 13 friends. No egg is ever broken. What is the smallest number of eggs she could have started with?',
        unit: 'eggs',
        steps: [
            'Each sale needs the eggs plus 1 to divide evenly: by 2, then 3, then 4, then 5. After the sales, the eggs plus 1 are (N + 1) : 2, then : 3, then : 4, then : 5, so N + 1 must be a multiple of 60.',
            'Try N + 1 = 720: 719, then 359, 239, 179, 143 eggs.',
            '143 = 13 x 11, so each friend gets 11. Smaller multiples of 60 do not end in a multiple of 13.',
            '719 eggs.',
        ],
    },
    zh: {
        text: '一个女人卖鸡蛋。她卖给第一个人一半鸡蛋再多半个；卖给下一个人剩下的三分之一再多三分之一个；然后卖剩下的四分之一再多四分之一个；然后卖剩下的五分之一再多五分之一个。剩下的她平分给13个朋友。从来没有打破一个鸡蛋。她开始最少有多少个鸡蛋？',
        unit: '个',
        steps: [
            '每次卖，鸡蛋数加1都要能整除：先被2，再被3，再被4，再被5。所以每一步之后，N + 1 都要是2、3、4、5的倍数，也就是60的倍数。',
            '试 N + 1 = 720：719，然后 359、239、179、143 个鸡蛋。',
            '143 = 13 x 11，每个朋友得11个。更小的60的倍数最后都不是13的倍数。',
            '719个鸡蛋。',
        ],
    },
    es: {
        text: 'Una mujer vende huevos. A un comprador le vende la mitad y medio huevo más; al siguiente un tercio del resto y un tercio de huevo más; luego un cuarto del resto y un cuarto de huevo más; luego un quinto del resto y un quinto de huevo más. El resto lo reparte por igual entre 13 amigas. Nunca se rompe un huevo. ¿Con cuántos huevos como mínimo pudo empezar?',
        unit: 'huevos',
        steps: [
            'Cada venta necesita que el número de huevos más 1 se divida exactamente: entre 2, luego 3, luego 4, luego 5. Así que N + 1 tiene que ser múltiplo de 2, 3, 4 y 5, es decir de 60, a lo largo de los pasos.',
            'Prueba N + 1 = 720: 719, luego 359, 239, 179, 143 huevos.',
            '143 = 13 x 11, así que cada amiga recibe 11. Los múltiplos de 60 más pequeños no acaban en un múltiplo de 13.',
            '719 huevos.',
        ],
    },
    hi: {
        text: 'एक औरत अंडे बेचती है। एक ग्राहक को वह आधे अंडे और आधा अंडा और बेचती है; अगले को बाकी का एक-तिहाई और एक-तिहाई अंडा और; फिर बाकी का एक-चौथाई और एक-चौथाई अंडा और; फिर बाकी का पाँचवाँ हिस्सा और पाँचवाँ हिस्सा अंडा और। बाकी अंडे वह 13 सहेलियों में बराबर बाँटती है। कोई अंडा कभी नहीं टूटता। उसने कम से कम कितने अंडों से शुरू किया?',
        unit: 'अंडे',
        steps: [
            'हर बिक्री में अंडों की संख्या जोड़ 1 को पूरा भाग देना चाहिए: पहले 2 से, फिर 3, फिर 4, फिर 5 से। तो कदमों में N + 1 को 2, 3, 4 और 5 का, यानी 60 का गुणज होना चाहिए।',
            'N + 1 = 720 आज़माओ: 719, फिर 359, 239, 179, 143 अंडे।',
            '143 = 13 x 11, तो हर सहेली को 11 मिलते हैं। 60 के छोटे गुणज आख़िर में 13 का गुणज नहीं देते।',
            '719 अंडे।',
        ],
    },
    ro: {
        text: 'O femeie vinde ouă. Unui cumpărător îi vinde jumătate din ouă și încă o jumătate de ou; următorului o treime din rest și încă o treime de ou; apoi un sfert din rest și încă un sfert de ou; apoi o cincime din rest și încă o cincime de ou. Restul le împarte egal la 13 prietene. Niciun ou nu se sparge. Cu cel mai mic număr de ouă cu care putea începe?',
        unit: 'ouă',
        steps: [
            'Fiecare vânzare cere ca numărul de ouă plus 1 să se împartă exact: la 2, apoi 3, apoi 4, apoi 5. Deci N + 1 trebuie să fie multiplu de 2, 3, 4 și 5, adică de 60, de-a lungul pașilor.',
            'Încearcă N + 1 = 720: 719, apoi 359, 239, 179, 143 de ouă.',
            '143 = 13 x 11, deci fiecare prietenă primește 11. Multiplii mai mici ai lui 60 nu se termină cu un multiplu de 13.',
            '719 ouă.',
        ],
    },
    de: {
        text: 'Eine Frau verkauft Eier. Einem Käufer verkauft sie die Hälfte und ein halbes Ei dazu; dem nächsten ein Drittel vom Rest und ein Drittel Ei dazu; dann ein Viertel vom Rest und ein Viertel Ei dazu; dann ein Fünftel vom Rest und ein Fünftel Ei dazu. Den Rest teilt sie gleich unter 13 Freundinnen auf. Kein Ei wird je zerbrochen. Mit wie vielen Eiern hat sie mindestens angefangen?',
        unit: 'Eier',
        steps: [
            'Bei jedem Verkauf muss die Zahl der Eier plus 1 glatt teilbar sein: durch 2, dann 3, dann 4, dann 5. Also muss N + 1 über die Schritte ein Vielfaches von 2, 3, 4 und 5 sein, also von 60.',
            'Probiere N + 1 = 720: 719, dann 359, 239, 179, 143 Eier.',
            '143 = 13 x 11, also bekommt jede Freundin 11. Kleinere Vielfache von 60 enden nicht bei einem Vielfachen von 13.',
            '719 Eier.',
        ],
    },
};
