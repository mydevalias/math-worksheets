// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1191.
export default {
    sums: ['30 : 2 = 15', '15 x 3 = 45', '45 + 7 = 52', '52 : 2 = 26'],
    en: {
        text: 'Emma is 30 years old. She is twice as old as Mia. Leo is 3 times as old as Mia. Tom is 7 years older than Leo. Sam is half as old as Tom. How old is Sam?',
        steps: ['Mia\'s age', 'Leo\'s age', 'Tom\'s age', 'Sam\'s age'],
        unit: 'years',
    },
    zh: {
        text: '艾玛30岁，她的年龄是米娅的两倍。利奥的年龄是米娅的3倍，汤姆比利奥大7岁，萨姆的年龄是汤姆的一半。萨姆多少岁？',
        steps: ['米娅的年龄', '利奥的年龄', '汤姆的年龄', '萨姆的年龄'],
        unit: '岁',
    },
    es: {
        text: 'Emma tiene 30 años. Tiene el doble de años que Mia. Leo tiene 3 veces la edad de Mia. Tom tiene 7 años más que Leo. Sam tiene la mitad de años que Tom. ¿Cuántos años tiene Sam?',
        steps: ['Edad de Mia', 'Edad de Leo', 'Edad de Tom', 'Edad de Sam'],
        unit: 'años',
    },
    hi: {
        text: 'एमा 30 साल की है। उसकी उम्र मिया की दुगुनी है। लियो की उम्र मिया की 3 गुना है। टॉम लियो से 7 साल बड़ा है। सैम की उम्र टॉम की आधी है। सैम कितने साल का है?',
        steps: ['मिया की उम्र', 'लियो की उम्र', 'टॉम की उम्र', 'सैम की उम्र'],
        unit: 'साल',
    },
    ro: {
        text: 'Emma are 30 de ani. Are de două ori vârsta Miei. Leo are de 3 ori vârsta Miei. Tom este cu 7 ani mai mare decât Leo. Sam are jumătate din vârsta lui Tom. Câți ani are Sam?',
        steps: ['Vârsta Miei', 'Vârsta lui Leo', 'Vârsta lui Tom', 'Vârsta lui Sam'],
        unit: 'ani',
    },
    de: {
        text: 'Emma ist 30 Jahre alt. Sie ist doppelt so alt wie Mia. Leo ist 3-mal so alt wie Mia. Tom ist 7 Jahre älter als Leo. Sam ist halb so alt wie Tom. Wie alt ist Sam?',
        steps: ['Mias Alter', 'Leos Alter', 'Toms Alter', 'Sams Alter'],
        unit: 'Jahre',
    },
};
