// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1023.
export default {
    sums: ['34 - 4 = 30', '30 : 2 = 15', '15 + 4 = 19'],
    en: {
        text: 'Emma is 4 years older than Nina. Together they are 34 years old. How old is Emma?',
        steps: ['Take away the 4 extra years', 'Nina\'s age', 'Emma\'s age'],
        unit: 'years',
    },
    zh: {
        text: '艾玛比妮娜大4岁，两人的年龄加起来是34岁。艾玛多少岁？',
        steps: ['减去多出的4岁', '妮娜的年龄', '艾玛的年龄'],
        unit: '岁',
    },
    es: {
        text: 'Emma tiene 4 años más que Nina. Sus edades juntas suman 34 años. ¿Cuántos años tiene Emma?',
        steps: ['Resta los 4 años de más', 'Edad de Nina', 'Edad de Emma'],
        unit: 'años',
    },
    hi: {
        text: 'एमा नीना से 4 साल बड़ी है। दोनों की उम्र मिलाकर 34 साल है। एमा कितने साल की है?',
        steps: ['4 साल का अंतर घटाओ', 'नीना की उम्र', 'एमा की उम्र'],
        unit: 'साल',
    },
    ro: {
        text: 'Emma este cu 4 ani mai mare decât Nina. Împreună au 34 de ani. Câți ani are Emma?',
        steps: ['Scade cei 4 ani în plus', 'Vârsta Ninei', 'Vârsta Emmei'],
        unit: 'ani',
    },
    de: {
        text: 'Emma ist 4 Jahre älter als Nina. Zusammen sind sie 34 Jahre alt. Wie alt ist Emma?',
        steps: ['Die 4 zusätzlichen Jahre abziehen', 'Ninas Alter', 'Emmas Alter'],
        unit: 'Jahre',
    },
};
