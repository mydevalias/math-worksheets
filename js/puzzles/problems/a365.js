// Retold from "Amusements in Mathematics" by H. E. Dudeney (1917), puzzle 365. Public domain.
export default {
    answer: 11,
    en: {
        text: 'You have two full 10-litre cans of juice, an empty 5-litre jug and an empty 4-litre jug. You want exactly 3 litres in each jug. Each pour goes until one container is empty or the other is full. What is the smallest number of pours?',
        unit: 'pours',
        steps: [
            'Write the amounts as (can, can, 5-jug, 4-jug), starting from (10, 10, 0, 0).',
            '(5, 10, 5, 0), (5, 10, 1, 4), (9, 10, 1, 0), (9, 6, 1, 4), (9, 7, 0, 4), (9, 7, 4, 0).',
            '(9, 3, 4, 4), (9, 3, 5, 3), (9, 8, 0, 3), (4, 8, 5, 3), (4, 10, 3, 3).',
            '11 pours.',
        ],
    },
    zh: {
        text: '你有两个装满果汁的10升罐子，一个空的5升壶和一个空的4升壶。你想让两个壶里正好各有3升。每次倒，要倒到一个容器空了或者另一个满了为止。最少要倒几次？',
        unit: '次',
        steps: [
            '把量写成（罐，罐，5升壶，4升壶），从 (10, 10, 0, 0) 开始。',
            '(5, 10, 5, 0)，(5, 10, 1, 4)，(9, 10, 1, 0)，(9, 6, 1, 4)，(9, 7, 0, 4)，(9, 7, 4, 0)。',
            '(9, 3, 4, 4)，(9, 3, 5, 3)，(9, 8, 0, 3)，(4, 8, 5, 3)，(4, 10, 3, 3)。',
            '11次。',
        ],
    },
    es: {
        text: 'Tienes dos bidones de 10 litros llenos de zumo, una jarra vacía de 5 litros y otra vacía de 4 litros. Quieres exactamente 3 litros en cada jarra. Cada vez que viertes, sigues hasta que un recipiente se vacía o el otro se llena. ¿Cuál es el menor número de trasvases?',
        unit: 'trasvases',
        steps: [
            'Escribe las cantidades como (bidón, bidón, jarra de 5, jarra de 4), empezando por (10, 10, 0, 0).',
            '(5, 10, 5, 0), (5, 10, 1, 4), (9, 10, 1, 0), (9, 6, 1, 4), (9, 7, 0, 4), (9, 7, 4, 0).',
            '(9, 3, 4, 4), (9, 3, 5, 3), (9, 8, 0, 3), (4, 8, 5, 3), (4, 10, 3, 3).',
            '11 trasvases.',
        ],
    },
    hi: {
        text: 'तुम्हारे पास जूस से भरे 10 लीटर के दो डिब्बे, 5 लीटर का एक ख़ाली जग और 4 लीटर का एक ख़ाली जग है। तुम दोनों जगों में ठीक 3-3 लीटर चाहते हो। हर बार उड़ेलना तब तक चलता है जब तक एक बर्तन ख़ाली न हो जाए या दूसरा भर न जाए। कम से कम कितनी बार उड़ेलना होगा?',
        unit: 'बार',
        steps: [
            'मात्राएँ (डिब्बा, डिब्बा, 5 वाला जग, 4 वाला जग) लिखो, (10, 10, 0, 0) से शुरू करके।',
            '(5, 10, 5, 0), (5, 10, 1, 4), (9, 10, 1, 0), (9, 6, 1, 4), (9, 7, 0, 4), (9, 7, 4, 0)।',
            '(9, 3, 4, 4), (9, 3, 5, 3), (9, 8, 0, 3), (4, 8, 5, 3), (4, 10, 3, 3)।',
            '11 बार।',
        ],
    },
    ro: {
        text: 'Ai două bidoane de 10 litri pline cu suc, o cană goală de 5 litri și una goală de 4 litri. Vrei exact 3 litri în fiecare cană. Fiecare turnare ține până când un vas se golește sau celălalt se umple. Care e cel mai mic număr de turnări?',
        unit: 'turnări',
        steps: [
            'Scrie cantitățile ca (bidon, bidon, cana de 5, cana de 4), pornind de la (10, 10, 0, 0).',
            '(5, 10, 5, 0), (5, 10, 1, 4), (9, 10, 1, 0), (9, 6, 1, 4), (9, 7, 0, 4), (9, 7, 4, 0).',
            '(9, 3, 4, 4), (9, 3, 5, 3), (9, 8, 0, 3), (4, 8, 5, 3), (4, 10, 3, 3).',
            '11 turnări.',
        ],
    },
    de: {
        text: 'Du hast zwei volle 10-Liter-Kanister mit Saft, einen leeren 5-Liter-Krug und einen leeren 4-Liter-Krug. Du willst genau 3 Liter in jedem Krug. Jedes Umgießen geht so lange, bis ein Gefäß leer oder das andere voll ist. Wie oft musst du mindestens umgießen?',
        unit: 'Mal',
        steps: [
            'Schreibe die Mengen als (Kanister, Kanister, 5er-Krug, 4er-Krug), beginnend mit (10, 10, 0, 0).',
            '(5, 10, 5, 0), (5, 10, 1, 4), (9, 10, 1, 0), (9, 6, 1, 4), (9, 7, 0, 4), (9, 7, 4, 0).',
            '(9, 3, 4, 4), (9, 3, 5, 3), (9, 8, 0, 3), (4, 8, 5, 3), (4, 10, 3, 3).',
            '11 Mal.',
        ],
    },
};
