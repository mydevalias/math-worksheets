// Retold from "The Canterbury Puzzles" by H. E. Dudeney (1907), puzzle 100. Public domain.
export default {
    answer: 6,
    en: {
        text: '13 children dance in a ring, holding hands. They want to make as many different rings as possible, so that no child ever has the same neighbour twice. How many rings can they make?',
        unit: 'rings',
        steps: [
            'Each child has 2 neighbours in every ring, and there are only 12 other children.',
            'So each child can be in at most 12 : 2 = 6 rings.',
            '6 rings really work: number the children 0 to 12 and in ring K go round in steps of K (K = 1 to 6), counting past 12 back to 0.',
            '6 rings.',
        ],
    },
    zh: {
        text: '13个孩子手拉手围成一圈跳舞。他们想排出尽量多的不同的圈，而且每个孩子都不能两次挨着同一个人。他们能排出多少个圈？',
        unit: '个',
        steps: [
            '每个圈里每个孩子有2个邻居，而其他孩子只有12个。',
            '所以每个孩子最多在 12 : 2 = 6 个圈里。',
            '6个圈真的可以：把孩子编号0到12，第 K 个圈每次跳 K 个号（K = 1 到 6），过了12再从0数。',
            '6个圈。',
        ],
    },
    es: {
        text: '13 niños bailan en corro, dados de la mano. Quieren hacer el mayor número posible de corros distintos, sin que ningún niño tenga nunca dos veces el mismo vecino. ¿Cuántos corros pueden hacer?',
        unit: 'corros',
        steps: [
            'Cada niño tiene 2 vecinos en cada corro, y solo hay otros 12 niños.',
            'Así que cada niño puede estar como mucho en 12 : 2 = 6 corros.',
            '6 corros funcionan de verdad: numera a los niños del 0 al 12 y en el corro K avanza de K en K (K = 1 a 6), volviendo al 0 después del 12.',
            '6 corros.',
        ],
    },
    hi: {
        text: '13 बच्चे हाथ पकड़कर घेरे में नाचते हैं। वे जितने हो सकें उतने अलग घेरे बनाना चाहते हैं, ताकि किसी बच्चे का कभी एक ही पड़ोसी दो बार न हो। वे कितने घेरे बना सकते हैं?',
        unit: 'घेरे',
        steps: [
            'हर घेरे में हर बच्चे के 2 पड़ोसी हैं, और बाकी बच्चे सिर्फ़ 12 हैं।',
            'तो हर बच्चा ज़्यादा से ज़्यादा 12 : 2 = 6 घेरों में हो सकता है।',
            '6 घेरे सच में बनते हैं: बच्चों को 0 से 12 नंबर दो और घेरे K में K-K के कदमों से चलो (K = 1 से 6), 12 के बाद फिर 0 से।',
            '6 घेरे।',
        ],
    },
    ro: {
        text: '13 copii dansează în horă, ținându-se de mână. Vor să facă cât mai multe hore diferite, astfel încât niciun copil să nu aibă vreodată același vecin de două ori. Câte hore pot face?',
        unit: 'hore',
        steps: [
            'Fiecare copil are 2 vecini în fiecare horă, și sunt doar 12 alți copii.',
            'Deci fiecare copil poate fi în cel mult 12 : 2 = 6 hore.',
            '6 hore chiar merg: numerotează copiii de la 0 la 12, iar în hora K mergi din K în K (K = 1 până la 6), trecând după 12 iar la 0.',
            '6 hore.',
        ],
    },
    de: {
        text: '13 Kinder tanzen Hand in Hand im Kreis. Sie wollen so viele verschiedene Kreise wie möglich bilden, ohne dass ein Kind je zweimal denselben Nachbarn hat. Wie viele Kreise können sie bilden?',
        unit: 'Kreise',
        steps: [
            'Jedes Kind hat in jedem Kreis 2 Nachbarn, und es gibt nur 12 andere Kinder.',
            'Also kann jedes Kind in höchstens 12 : 2 = 6 Kreisen sein.',
            '6 Kreise gehen wirklich: Nummeriere die Kinder von 0 bis 12 und gehe im Kreis K in Schritten von K (K = 1 bis 6), nach 12 wieder bei 0 weiter.',
            '6 Kreise.',
        ],
    },
};
