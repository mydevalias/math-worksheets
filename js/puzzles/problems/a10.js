// Retold from "Amusements in Mathematics" by H. E. Dudeney (1917), puzzle 10. Public domain.
export default {
    answer: 4999,
    en: {
        text: 'A man goes shopping and spends exactly half of his money. Now he has as many cents as he had dollars before, and half as many dollars as he had cents before. How many cents did he spend? (100 cents make a dollar, and he never has 100 cents or more beside the dollars.)',
        unit: 'cents',
        steps: [
            'Say he had D dollars and C cents. Now he has C : 2 dollars and D cents.',
            'All in cents: 100 x D + C = 2 x (100 x C : 2 + D), so 100 x D + C = 100 x C + 2 x D, and 98 x D = 99 x C.',
            'The smallest whole numbers: D = 99 and C = 98. He had 9998 cents and has 4999 left.',
            'He spent 9998 - 4999 = 4999 cents.',
        ],
    },
    zh: {
        text: '一个人去买东西，正好花掉了他一半的钱。现在他的分数等于他原来的元数，他的元数是原来分数的一半。他花了多少分？（100分是1元，元以外的零钱总是不到100分。）',
        unit: '分',
        steps: [
            '设他原来有 D 元 C 分。现在有 C : 2 元 D 分。',
            '全换成分：100 x D + C = 2 x (100 x C : 2 + D)，即 100 x D + C = 100 x C + 2 x D，98 x D = 99 x C。',
            '最小的整数：D = 99，C = 98。他原来有 9998 分，剩下 4999 分。',
            '他花了 9998 - 4999 = 4999 分。',
        ],
    },
    es: {
        text: 'Un hombre va de compras y gasta exactamente la mitad de su dinero. Ahora tiene tantos céntimos como euros tenía antes, y la mitad de euros que céntimos tenía antes. ¿Cuántos céntimos gastó? (100 céntimos son un euro, y aparte de los euros nunca tiene 100 céntimos o más).',
        unit: 'céntimos',
        steps: [
            'Digamos que tenía E euros y C céntimos. Ahora tiene C : 2 euros y E céntimos.',
            'Todo en céntimos: 100 x E + C = 2 x (100 x C : 2 + E), o sea 100 x E + C = 100 x C + 2 x E, y 98 x E = 99 x C.',
            'Los números enteros más pequeños: E = 99 y C = 98. Tenía 9998 céntimos y le quedan 4999.',
            'Gastó 9998 - 4999 = 4999 céntimos.',
        ],
    },
    hi: {
        text: 'एक आदमी खरीदारी करने जाता है और ठीक अपने आधे पैसे खर्च करता है। अब उसके पास उतने पैसे हैं जितने पहले रुपये थे, और उतने रुपये जितने पहले के पैसों के आधे। उसने कितने पैसे खर्च किए? (100 पैसे का 1 रुपया होता है, और रुपयों के अलावा उसके पास कभी 100 या ज़्यादा पैसे नहीं होते।)',
        unit: 'पैसे',
        steps: [
            'मान लो उसके पास R रुपये और P पैसे थे। अब उसके पास P : 2 रुपये और R पैसे हैं।',
            'सब पैसों में: 100 x R + P = 2 x (100 x P : 2 + R), यानी 100 x R + P = 100 x P + 2 x R, और 98 x R = 99 x P।',
            'सबसे छोटी पूरी संख्याएँ: R = 99 और P = 98। उसके पास 9998 पैसे थे और 4999 बचे।',
            'उसने 9998 - 4999 = 4999 पैसे खर्च किए।',
        ],
    },
    ro: {
        text: 'Un om merge la cumpărături și cheltuiește exact jumătate din bani. Acum are tot atâția bani câți lei avea înainte, și de două ori mai puțini lei decât bani avea înainte. Câți bani a cheltuit? (100 de bani fac un leu, iar pe lângă lei nu are niciodată 100 de bani sau mai mult.)',
        unit: 'bani',
        steps: [
            'Să zicem că avea L lei și B bani. Acum are B : 2 lei și L bani.',
            'Totul în bani: 100 x L + B = 2 x (100 x B : 2 + L), adică 100 x L + B = 100 x B + 2 x L, și 98 x L = 99 x B.',
            'Cele mai mici numere întregi: L = 99 și B = 98. Avea 9998 de bani și i-au rămas 4999.',
            'A cheltuit 9998 - 4999 = 4999 de bani.',
        ],
    },
    de: {
        text: 'Ein Mann geht einkaufen und gibt genau die Hälfte seines Geldes aus. Jetzt hat er so viele Cent, wie er vorher Euro hatte, und halb so viele Euro, wie er vorher Cent hatte. Wie viele Cent hat er ausgegeben? (100 Cent sind ein Euro, und neben den Euro hat er nie 100 Cent oder mehr.)',
        unit: 'Cent',
        steps: [
            'Sagen wir, er hatte E Euro und C Cent. Jetzt hat er C : 2 Euro und E Cent.',
            'Alles in Cent: 100 x E + C = 2 x (100 x C : 2 + E), also 100 x E + C = 100 x C + 2 x E, und 98 x E = 99 x C.',
            'Die kleinsten ganzen Zahlen: E = 99 und C = 98. Er hatte 9998 Cent, und 4999 sind übrig.',
            'Er hat 9998 - 4999 = 4999 Cent ausgegeben.',
        ],
    },
};
