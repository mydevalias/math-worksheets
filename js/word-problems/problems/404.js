// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 404.
export default {
    sums: ['28 x 2 = 56', '28 : 4 x 3 = 21', '28 + 56 + 21 = 105', '105 : 3 = 35'],
    en: {
        text: 'Ana is 28 years old. Tom is twice as old as Ana. Eva\'s age is 3/4 of Ana\'s age. What is the average age of the 3 people?',
        steps: ['Tom\'s age', 'Eva\'s age', 'All three ages together', 'Shared among 3'],
        unit: 'years',
    },
    zh: {
        text: '安娜28岁，汤姆的年龄是安娜的两倍，伊娃的年龄是安娜的3/4。3个人的平均年龄是多少岁？',
        steps: ['汤姆的年龄', '伊娃的年龄', '三个人的年龄一共', '平均分成3份'],
        unit: '岁',
    },
    es: {
        text: 'Ana tiene 28 años. Tom tiene el doble de años que Ana. La edad de Eva es 3/4 de la edad de Ana. ¿Cuál es la media de edad de las 3 personas?',
        steps: ['Edad de Tom', 'Edad de Eva', 'Las tres edades juntas', 'Repartidas entre 3'],
        unit: 'años',
    },
    hi: {
        text: 'आना 28 साल की है। टॉम की उम्र आना की दुगुनी है। ईवा की उम्र आना की उम्र का 3/4 है। इन 3 लोगों की औसत उम्र कितनी है?',
        steps: ['टॉम की उम्र', 'ईवा की उम्र', 'तीनों की उम्र मिलाकर', '3 में बाँटो'],
        unit: 'साल',
    },
    ro: {
        text: 'Ana are 28 de ani. Tom are de două ori vârsta Anei. Vârsta Evei este 3/4 din vârsta Anei. Care este media de vârstă a celor 3?',
        steps: ['Vârsta lui Tom', 'Vârsta Evei', 'Cele trei vârste împreună', 'Împărțite la 3'],
        unit: 'ani',
    },
    de: {
        text: 'Ana ist 28 Jahre alt. Tom ist doppelt so alt wie Ana. Evas Alter ist 3/4 von Anas Alter. Wie alt sind die 3 im Durchschnitt?',
        steps: ['Toms Alter', 'Evas Alter', 'Alle drei Alter zusammen', 'Durch 3 geteilt'],
        unit: 'Jahre',
    },
};
