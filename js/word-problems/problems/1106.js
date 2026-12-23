// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1106.
export default {
    sums: ['400 : 4 = 100', '400 : 8 = 50', '400 : 5 = 80', '100 + 50 + 80 = 230', '400 - 230 = 170'],
    en: {
        text: 'Eva has 400 dollars. She gives 1/4 of it to her mother, spends 1/8 of it on clothes and gives 1/5 of it to an animal shelter. All these parts are parts of the 400 dollars. How much money does Eva keep?',
        steps: ['Money for her mother', 'Money for clothes', 'Money for the shelter', 'These three together', 'Money she keeps'],
        unit: 'dollars',
    },
    zh: {
        text: '伊娃有400元。她把其中的1/4给妈妈，1/8用来买衣服，1/5捐给动物收容所。这些都是400元的几分之几。伊娃自己留下多少钱？',
        steps: ['给妈妈的钱', '买衣服的钱', '捐给收容所的钱', '这三份一共', '自己留下的钱'],
        unit: '元',
    },
    es: {
        text: 'Eva tiene 400 euros. Da 1/4 a su madre, gasta 1/8 en ropa y da 1/5 a un refugio de animales. Todas estas partes son partes de los 400 euros. ¿Cuánto dinero se queda Eva?',
        steps: ['Dinero para su madre', 'Dinero para ropa', 'Dinero para el refugio', 'Las tres partes juntas', 'Dinero que se queda'],
        unit: 'euros',
    },
    hi: {
        text: 'ईवा के पास 400 रुपये हैं। वह उनका 1/4 माँ को देती है, 1/8 कपड़ों पर खर्च करती है और 1/5 जानवरों की मदद के लिए देती है। ये सब 400 रुपये के हिस्से हैं। ईवा के पास कितने रुपये रहते हैं?',
        steps: ['माँ के रुपये', 'कपड़ों के रुपये', 'जानवरों की मदद के रुपये', 'तीनों मिलाकर', 'जो रुपये उसके पास रहे'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Eva are 400 de lei. Îi dă mamei 1/4 din ei, cheltuiește 1/8 din ei pe haine și dă 1/5 din ei unui adăpost de animale. Toate aceste părți sunt din cei 400 de lei. Câți lei îi rămân Evei?',
        steps: ['Banii pentru mama', 'Banii pe haine', 'Banii pentru adăpost', 'Cele trei părți împreună', 'Banii care îi rămân'],
        unit: 'lei',
    },
    de: {
        text: 'Eva hat 400 Euro. Sie gibt 1/4 davon ihrer Mutter, gibt 1/8 davon für Kleidung aus und schenkt 1/5 davon einem Tierheim. Alle diese Teile sind Teile der 400 Euro. Wie viel Geld behält Eva?',
        steps: ['Geld für die Mutter', 'Geld für Kleidung', 'Geld für das Tierheim', 'Diese drei zusammen', 'Geld, das sie behält'],
        unit: 'Euro',
    },
};
