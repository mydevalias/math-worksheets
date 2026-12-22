// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 5176.
export default {
    sums: ['60 - 2 = 58', '60 : 2 = 30', '60 + 58 + 30 + 40 = 188', '200 - 188 = 12'],
    en: {
        text: 'The ages of a family of 5 add up to 200 years. The father is 60. The mother is 2 years younger than the father. The brother is half as old as the father. The sister is 40. Eva is the youngest. How old is Eva?',
        steps: ['Mother\'s age', 'Brother\'s age', 'These four together', 'Eva\'s age'],
        unit: 'years',
    },
    zh: {
        text: '一家5口人的年龄加起来是200岁。爸爸60岁，妈妈比爸爸小2岁，哥哥的年龄是爸爸的一半，姐姐40岁。伊娃最小。伊娃多少岁？',
        steps: ['妈妈的年龄', '哥哥的年龄', '这四个人一共', '伊娃的年龄'],
        unit: '岁',
    },
    es: {
        text: 'Las edades de una familia de 5 suman 200 años. El padre tiene 60. La madre tiene 2 menos que el padre. El hermano tiene la mitad que el padre. La hermana tiene 40. Eva es la más joven. ¿Cuántos años tiene Eva?',
        steps: ['Edad de la madre', 'Edad del hermano', 'Estos cuatro juntos', 'Edad de Eva'],
        unit: 'años',
    },
    hi: {
        text: '5 लोगों के एक परिवार की उम्र का जोड़ 200 साल है। पापा 60 साल के हैं। माँ पापा से 2 साल छोटी हैं। भाई की उम्र पापा की आधी है। बहन 40 साल की है। ईवा सबसे छोटी है। ईवा कितने साल की है?',
        steps: ['माँ की उम्र', 'भाई की उम्र', 'ये चारों मिलाकर', 'ईवा की उम्र'],
        unit: 'साल',
    },
    ro: {
        text: 'Vârstele unei familii de 5 persoane fac împreună 200 de ani. Tatăl are 60. Mama este cu 2 ani mai tânără decât tatăl. Fratele are jumătate din vârsta tatălui. Sora are 40. Eva este cea mai mică. Câți ani are Eva?',
        steps: ['Vârsta mamei', 'Vârsta fratelui', 'Aceștia patru împreună', 'Vârsta Evei'],
        unit: 'ani',
    },
    de: {
        text: 'Die 5 Leute einer Familie sind zusammen 200 Jahre alt. Der Vater ist 60. Die Mutter ist 2 Jahre jünger als der Vater. Der Bruder ist halb so alt wie der Vater. Die Schwester ist 40. Eva ist die Jüngste. Wie alt ist Eva?',
        steps: ['Alter der Mutter', 'Alter des Bruders', 'Diese vier zusammen', 'Evas Alter'],
        unit: 'Jahre',
    },
};
