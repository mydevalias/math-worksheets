// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1308.
export default {
    sums: ['15 - 3 = 12', '12 : 2 = 6', '6 + 4 = 10', '10 x 3 = 30', '30 - 4 = 26'],
    en: {
        text: 'In 3 years Ana will be 15 years old. Ben is half as old as Ana is now. Leo is 4 years older than Ben. Take 3 times Leo\'s age and subtract 4: that is Eva\'s age. How old is Eva?',
        steps: ['Ana\'s age now', 'Ben\'s age', 'Leo\'s age', '3 times Leo\'s age', 'Eva\'s age'],
        unit: 'years',
    },
    zh: {
        text: '3年以后安娜15岁。本的年龄是安娜现在年龄的一半。利奥比本大4岁。利奥年龄的3倍减去4，就是伊娃的年龄。伊娃多少岁？',
        steps: ['安娜现在的年龄', '本的年龄', '利奥的年龄', '利奥年龄的3倍', '伊娃的年龄'],
        unit: '岁',
    },
    es: {
        text: 'Dentro de 3 años Ana tendrá 15 años. Ben tiene la mitad de la edad que Ana tiene ahora. Leo tiene 4 años más que Ben. Si tomas 3 veces la edad de Leo y restas 4, tienes la edad de Eva. ¿Cuántos años tiene Eva?',
        steps: ['Edad de Ana ahora', 'Edad de Ben', 'Edad de Leo', '3 veces la edad de Leo', 'Edad de Eva'],
        unit: 'años',
    },
    hi: {
        text: '3 साल बाद आना 15 साल की होगी। बेन की उम्र आना की अभी की उम्र की आधी है। लियो बेन से 4 साल बड़ा है। लियो की उम्र के 3 गुना में से 4 घटाओ, तो ईवा की उम्र मिलती है। ईवा कितने साल की है?',
        steps: ['आना की अभी की उम्र', 'बेन की उम्र', 'लियो की उम्र', 'लियो की उम्र का 3 गुना', 'ईवा की उम्र'],
        unit: 'साल',
    },
    ro: {
        text: 'Peste 3 ani, Ana va avea 15 ani. Ben are jumătate din vârsta pe care o are Ana acum. Leo este cu 4 ani mai mare decât Ben. Dacă iei de 3 ori vârsta lui Leo și scazi 4, afli vârsta Evei. Câți ani are Eva?',
        steps: ['Vârsta Anei acum', 'Vârsta lui Ben', 'Vârsta lui Leo', 'De 3 ori vârsta lui Leo', 'Vârsta Evei'],
        unit: 'ani',
    },
    de: {
        text: 'In 3 Jahren wird Ana 15 Jahre alt sein. Ben ist halb so alt, wie Ana jetzt ist. Leo ist 4 Jahre älter als Ben. Nimm Leos Alter mal 3 und zieh 4 ab: Das ist Evas Alter. Wie alt ist Eva?',
        steps: ['Anas Alter jetzt', 'Bens Alter', 'Leos Alter', 'Leos Alter mal 3', 'Evas Alter'],
        unit: 'Jahre',
    },
};
