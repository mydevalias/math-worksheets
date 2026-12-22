// Retold from "Amusements in Mathematics" by H. E. Dudeney (1917), puzzle 279. Public domain.
export default {
    answer: 42,
    en: {
        text: 'Ten barrels numbered 1 to 10 stand in two rows of five, one row on top of the other. No barrel may have a smaller number to its right or below it. For example, 1 2 5 7 8 on top and 3 4 6 9 10 below. In how many ways can the barrels be arranged?',
        unit: 'ways',
        steps: [
            'Barrel 1 must be top left. Place the barrels 1, 2, 3, ... in order: each goes on top or below, and at every moment the bottom row may not be longer than the top row.',
            'Count the ways step by step, like paths: there are 252 ways to choose which 5 numbers go on top, but only some keep the bottom row from getting ahead.',
            'The count gives 252 : 6 = 42.',
            '42 ways.',
        ],
    },
    zh: {
        text: '十个桶编号1到10，排成上下两排，每排5个。任何桶的右边或下面都不能有比它小的号码。例如上排 1 2 5 7 8，下排 3 4 6 9 10。这些桶一共有多少种排法？',
        unit: '种',
        steps: [
            '1号桶一定在左上角。按1、2、3……的顺序放桶：每个放上排或下排，而任何时候下排都不能比上排长。',
            '像数路线一样一步步数：选哪5个数放上排有252种，但只有一部分能让下排不超过上排。',
            '数出来是 252 : 6 = 42。',
            '42种。',
        ],
    },
    es: {
        text: 'Diez barriles numerados del 1 al 10 están en dos filas de cinco, una encima de la otra. Ningún barril puede tener un número menor a su derecha o debajo. Por ejemplo, 1 2 5 7 8 arriba y 3 4 6 9 10 abajo. ¿De cuántas formas se pueden colocar los barriles?',
        unit: 'formas',
        steps: [
            'El barril 1 tiene que ir arriba a la izquierda. Coloca los barriles 1, 2, 3, ... en orden: cada uno va arriba o abajo, y en ningún momento la fila de abajo puede ser más larga que la de arriba.',
            'Cuenta las formas paso a paso, como caminos: hay 252 formas de elegir qué 5 números van arriba, pero solo algunas impiden que la fila de abajo se adelante.',
            'La cuenta da 252 : 6 = 42.',
            '42 formas.',
        ],
    },
    hi: {
        text: '1 से 10 नंबर वाले दस पीपे पाँच-पाँच की दो पंक्तियों में हैं, एक के ऊपर एक। किसी पीपे के दाएँ या नीचे उससे छोटा नंबर नहीं हो सकता। जैसे ऊपर 1 2 5 7 8 और नीचे 3 4 6 9 10। पीपे कितने तरीकों से रखे जा सकते हैं?',
        unit: 'तरीके',
        steps: [
            'पीपा 1 ऊपर बाईं ओर ही होगा। पीपे 1, 2, 3, ... क्रम से रखो: हर एक ऊपर या नीचे जाता है, और किसी भी पल नीचे की पंक्ति ऊपर वाली से लंबी नहीं हो सकती।',
            'रास्तों की तरह कदम-दर-कदम गिनो: कौन-से 5 नंबर ऊपर जाएँ, इसके 252 तरीके हैं, पर उनमें से कुछ ही नीचे की पंक्ति को आगे निकलने से रोकते हैं।',
            'गिनती 252 : 6 = 42 देती है।',
            '42 तरीके।',
        ],
    },
    ro: {
        text: 'Zece butoaie numerotate de la 1 la 10 stau în două rânduri de câte cinci, unul deasupra celuilalt. Niciun butoi nu poate avea un număr mai mic în dreapta lui sau sub el. De exemplu, 1 2 5 7 8 sus și 3 4 6 9 10 jos. În câte feluri se pot așeza butoaiele?',
        unit: 'feluri',
        steps: [
            'Butoiul 1 trebuie să fie sus în stânga. Așază butoaiele 1, 2, 3, ... pe rând: fiecare merge sus sau jos, iar în niciun moment rândul de jos nu poate fi mai lung decât cel de sus.',
            'Numără felurile pas cu pas, ca pe niște drumuri: sunt 252 de feluri de a alege ce 5 numere merg sus, dar doar unele împiedică rândul de jos să o ia înainte.',
            'Numărătoarea dă 252 : 6 = 42.',
            '42 de feluri.',
        ],
    },
    de: {
        text: 'Zehn Fässer mit den Nummern 1 bis 10 stehen in zwei Reihen zu fünf übereinander. Kein Fass darf rechts von sich oder unter sich eine kleinere Nummer haben. Zum Beispiel oben 1 2 5 7 8 und unten 3 4 6 9 10. Auf wie viele Arten kann man die Fässer anordnen?',
        unit: 'Arten',
        steps: [
            'Fass 1 muss oben links stehen. Stelle die Fässer 1, 2, 3, ... der Reihe nach auf: Jedes kommt nach oben oder unten, und nie darf die untere Reihe länger sein als die obere.',
            'Zähle die Möglichkeiten Schritt für Schritt wie Wege: Es gibt 252 Arten, die 5 oberen Zahlen zu wählen, aber nur manche lassen die untere Reihe nicht vorauslaufen.',
            'Die Zählung ergibt 252 : 6 = 42.',
            '42 Arten.',
        ],
    },
};
