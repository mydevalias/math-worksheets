// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 651.
export default {
    sums: ['3 x 10 = 30', '100 - 30 = 70', '70 : 2 = 35', '70 - 35 = 35', '35 - 16 = 19'],
    en: {
        text: 'Sam has 100 sweets. He gives 10 sweets to each of his 3 sisters. He gives half of the rest to his best friend. He keeps 16 sweets for himself and shares the others with his class. How many sweets does the class get?',
        steps: ['Sweets for his sisters', 'Sweets that are left', 'Sweets for his friend', 'Sweets that are left now', 'Sweets for the class'],
        unit: 'sweets',
    },
    zh: {
        text: '萨姆有100颗糖。他给3个姐妹每人10颗，再把剩下的一半给最好的朋友。他自己留16颗，其余的分给全班。全班得到多少颗糖？',
        steps: ['给姐妹的糖', '剩下的糖', '给朋友的糖', '现在剩下的糖', '给全班的糖'],
        unit: '颗糖',
    },
    es: {
        text: 'Sam tiene 100 caramelos. Da 10 caramelos a cada una de sus 3 hermanas. Da la mitad del resto a su mejor amigo. Se queda con 16 caramelos y reparte los demás en su clase. ¿Cuántos caramelos recibe la clase?',
        steps: ['Caramelos para sus hermanas', 'Caramelos que quedan', 'Caramelos para su amigo', 'Caramelos que quedan ahora', 'Caramelos para la clase'],
        unit: 'caramelos',
    },
    hi: {
        text: 'सैम के पास 100 टॉफ़ियाँ हैं। वह अपनी 3 बहनों में से हर एक को 10 टॉफ़ियाँ देता है। बाकी की आधी अपने सबसे अच्छे दोस्त को देता है। 16 टॉफ़ियाँ वह अपने लिए रखता है और बाकी कक्षा में बाँटता है। कक्षा को कितनी टॉफ़ियाँ मिलती हैं?',
        steps: ['बहनों की टॉफ़ियाँ', 'बची हुई टॉफ़ियाँ', 'दोस्त की टॉफ़ियाँ', 'अब बची हुई टॉफ़ियाँ', 'कक्षा की टॉफ़ियाँ'],
        unit: 'टॉफ़ियाँ',
    },
    ro: {
        text: 'Sam are 100 de bomboane. Le dă câte 10 bomboane celor 3 surori ale lui. Îi dă jumătate din rest celui mai bun prieten. Păstrează 16 bomboane pentru el, iar pe celelalte le împarte clasei. Câte bomboane primește clasa?',
        steps: ['Bomboanele pentru surori', 'Bomboanele rămase', 'Bomboanele pentru prieten', 'Bomboanele rămase acum', 'Bomboanele pentru clasă'],
        unit: 'bomboane',
    },
    de: {
        text: 'Sam hat 100 Bonbons. Er gibt jeder seiner 3 Schwestern 10 Bonbons. Die Hälfte vom Rest gibt er seinem besten Freund. Er behält 16 Bonbons und teilt die anderen mit seiner Klasse. Wie viele Bonbons bekommt die Klasse?',
        steps: ['Bonbons für die Schwestern', 'Bonbons, die übrig sind', 'Bonbons für den Freund', 'Bonbons, die jetzt übrig sind', 'Bonbons für die Klasse'],
        unit: 'Bonbons',
    },
};
