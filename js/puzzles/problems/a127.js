// Retold from "Amusements in Mathematics" by H. E. Dudeney (1917), puzzle 127. Public domain.
export default {
    answer: 179,
    en: {
        text: 'What is the largest number that divides 701, 1059, 1417 and 2312 and leaves the same remainder each time?',
        unit: '(number)',
        steps: [
            'If two numbers leave the same remainder, the number divides their difference exactly.',
            'Differences: 1059 - 701 = 358, 1417 - 1059 = 358, 2312 - 1417 = 895.',
            '358 = 2 x 179 and 895 = 5 x 179: the largest number dividing both is 179.',
            '179. (Each number leaves remainder 164.)',
        ],
    },
    zh: {
        text: '什么是最大的数，用它除701、1059、1417和2312，每次余数都一样？',
        unit: '（数）',
        steps: [
            '两个数除以同一个数余数相同，那么这个数能整除它们的差。',
            '差：1059 - 701 = 358，1417 - 1059 = 358，2312 - 1417 = 895。',
            '358 = 2 x 179，895 = 5 x 179：能同时整除它们的最大数是179。',
            '179。（每个数的余数都是164。）',
        ],
    },
    es: {
        text: '¿Cuál es el mayor número que divide 701, 1059, 1417 y 2312 dejando el mismo resto cada vez?',
        unit: '(número)',
        steps: [
            'Si dos números dejan el mismo resto, el divisor divide exactamente su diferencia.',
            'Diferencias: 1059 - 701 = 358, 1417 - 1059 = 358, 2312 - 1417 = 895.',
            '358 = 2 x 179 y 895 = 5 x 179: el mayor número que divide a los dos es 179.',
            '179. (Cada número deja resto 164).',
        ],
    },
    hi: {
        text: 'वह सबसे बड़ी संख्या कौन-सी है जिससे 701, 1059, 1417 और 2312 को भाग देने पर हर बार एक ही शेष बचे?',
        unit: '(संख्या)',
        steps: [
            'अगर दो संख्याओं का शेष एक ही हो, तो भाजक उनके अंतर को पूरा भाग देता है।',
            'अंतर: 1059 - 701 = 358, 1417 - 1059 = 358, 2312 - 1417 = 895।',
            '358 = 2 x 179 और 895 = 5 x 179: दोनों को भाग देने वाली सबसे बड़ी संख्या 179 है।',
            '179। (हर संख्या का शेष 164 है।)',
        ],
    },
    ro: {
        text: 'Care e cel mai mare număr la care se împart 701, 1059, 1417 și 2312 dând de fiecare dată același rest?',
        unit: '(numărul)',
        steps: [
            'Dacă două numere dau același rest, împărțitorul le împarte exact diferența.',
            'Diferențe: 1059 - 701 = 358, 1417 - 1059 = 358, 2312 - 1417 = 895.',
            '358 = 2 x 179 și 895 = 5 x 179: cel mai mare număr care le împarte pe amândouă e 179.',
            '179. (Fiecare număr dă restul 164.)',
        ],
    },
    de: {
        text: 'Was ist die größte Zahl, durch die man 701, 1059, 1417 und 2312 teilen kann, sodass jedes Mal derselbe Rest bleibt?',
        unit: '(Zahl)',
        steps: [
            'Lassen zwei Zahlen denselben Rest, dann teilt der Teiler ihre Differenz genau.',
            'Differenzen: 1059 - 701 = 358, 1417 - 1059 = 358, 2312 - 1417 = 895.',
            '358 = 2 x 179 und 895 = 5 x 179: Die größte Zahl, die beide teilt, ist 179.',
            '179. (Jede Zahl lässt den Rest 164.)',
        ],
    },
};
