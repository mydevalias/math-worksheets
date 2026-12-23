// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 388.
export default {
    sums: ['12 : 2 = 6', '6 - 3 = 3', '12 + 6 + 3 = 21', '30 - 21 = 9', '9 : 3 = 3'],
    en: {
        text: '3 friends have 30 sour sweets. Mia eats 12 of them. Ben eats half as many as Mia. Eva eats 3 fewer than Ben. They share the rest equally. How many of these does each one get?',
        steps: ['Sweets Ben eats', 'Sweets Eva eats', 'All three together', 'Sweets that are left', 'Shared among 3'],
        unit: 'sweets',
    },
    zh: {
        text: '3个朋友有30颗酸糖。米娅吃了12颗，本吃的是米娅的一半，伊娃比本少吃3颗。他们把剩下的平均分。每人分到多少颗？',
        steps: ['本吃的', '伊娃吃的', '三个人一共吃的', '剩下的糖', '平均分成3份'],
        unit: '颗糖',
    },
    es: {
        text: '3 amigos tienen 30 caramelos ácidos. Mia come 12. Ben come la mitad que Mia. Eva come 3 menos que Ben. Se reparten el resto por igual. ¿Cuántos de esos recibe cada uno?',
        steps: ['Los que come Ben', 'Los que come Eva', 'Los tres juntos', 'Caramelos que quedan', 'Repartidos entre 3'],
        unit: 'caramelos',
    },
    hi: {
        text: '3 दोस्तों के पास 30 खट्टी टॉफ़ियाँ हैं। मिया 12 खाती है। बेन मिया से आधी खाता है। ईवा बेन से 3 कम खाती है। बाकी वे बराबर बाँटते हैं। इनमें से हर एक को कितनी मिलती हैं?',
        steps: ['बेन की खाई हुई', 'ईवा की खाई हुई', 'तीनों मिलाकर', 'बची हुई टॉफ़ियाँ', '3 में बाँटो'],
        unit: 'टॉफ़ियाँ',
    },
    ro: {
        text: '3 prieteni au 30 de bomboane acre. Mia mănâncă 12. Ben mănâncă de două ori mai puține decât Mia. Eva mănâncă cu 3 mai puține decât Ben. Restul le împart egal. Câte dintre acestea primește fiecare?',
        steps: ['Câte mănâncă Ben', 'Câte mănâncă Eva', 'Toți trei împreună', 'Bomboanele rămase', 'Împărțite la 3'],
        unit: 'bomboane',
    },
    de: {
        text: '3 Freunde haben 30 saure Bonbons. Mia isst 12 davon. Ben isst halb so viele wie Mia. Eva isst 3 weniger als Ben. Den Rest teilen sie gerecht. Wie viele davon bekommt jeder?',
        steps: ['Bonbons von Ben', 'Bonbons von Eva', 'Alle drei zusammen', 'Bonbons, die übrig sind', 'Durch 3 geteilt'],
        unit: 'Bonbons',
    },
};
