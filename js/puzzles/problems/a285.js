// Retold from "Amusements in Mathematics" by H. E. Dudeney (1917), puzzle 285. Public domain.
export default {
    answer: 65,
    en: {
        text: 'You have a sheet of 12 stamps, 3 rows of 4. A friend wants 4 stamps that hang together by their sides (not just by a corner). In how many different ways can you tear off 4 such stamps?',
        unit: 'ways',
        steps: [
            'Count each shape and every place it fits. A straight line of 4: 3 ways. A 2 by 2 square: 6 ways.',
            'An L shape (3 in a row with one more at an end, turned any way): 28 ways. A T shape (3 in a row with one in the middle): 14 ways.',
            'A zigzag shape (two pairs, one shifted by one stamp): 14 ways.',
            '3 + 6 + 28 + 14 + 14 = 65 ways.',
        ],
    },
    zh: {
        text: '你有一版12张邮票，3行，每行4张。朋友想要4张靠边连在一起的邮票（不能只靠一个角连着）。撕下这样4张邮票有多少种不同的方法？',
        unit: '种',
        steps: [
            '数每种形状和它能放的每个位置。一排4张的直线：3种。2乘2的正方形：6种。',
            'L形（3张一排，一端再接一张，任何方向）：28种。T形（3张一排，中间接一张）：14种。',
            'Z形（两对，错开一张）：14种。',
            '3 + 6 + 28 + 14 + 14 = 65 种。',
        ],
    },
    es: {
        text: 'Tienes una hoja de 12 sellos, 3 filas de 4. Un amigo quiere 4 sellos unidos por los lados (no solo por una esquina). ¿De cuántas formas distintas puedes arrancar esos 4 sellos?',
        unit: 'formas',
        steps: [
            'Cuenta cada forma y cada sitio donde cabe. Una línea recta de 4: 3 formas. Un cuadrado de 2 por 2: 6 formas.',
            'Una forma de L (3 en fila con uno más en un extremo, girada de cualquier manera): 28 formas. Una forma de T (3 en fila con uno en el medio): 14 formas.',
            'Una forma de zigzag (dos parejas, una desplazada un sello): 14 formas.',
            '3 + 6 + 28 + 14 + 14 = 65 formas.',
        ],
    },
    hi: {
        text: 'तुम्हारे पास 12 डाक टिकटों की एक शीट है, 4-4 की 3 पंक्तियाँ। एक दोस्त को ऐसे 4 टिकट चाहिए जो किनारों से जुड़े हों (सिर्फ़ कोने से नहीं)। ऐसे 4 टिकट कितने अलग तरीकों से फाड़े जा सकते हैं?',
        unit: 'तरीके',
        steps: [
            'हर आकार और उसकी हर जगह गिनो। 4 की सीधी लाइन: 3 तरीके। 2 गुणा 2 का वर्ग: 6 तरीके।',
            'L आकार (3 एक लाइन में और एक सिरे पर एक और, किसी भी ओर घुमा हुआ): 28 तरीके। T आकार (3 एक लाइन में और बीच में एक): 14 तरीके।',
            'टेढ़ा-मेढ़ा आकार (दो जोड़ियाँ, एक टिकट खिसकी हुई): 14 तरीके।',
            '3 + 6 + 28 + 14 + 14 = 65 तरीके।',
        ],
    },
    ro: {
        text: 'Ai o coală de 12 timbre, 3 rânduri a câte 4. Un prieten vrea 4 timbre lipite între ele pe laturi (nu doar printr-un colț). În câte feluri diferite poți rupe 4 asemenea timbre?',
        unit: 'feluri',
        steps: [
            'Numără fiecare formă și fiecare loc în care încape. O linie dreaptă de 4: 3 feluri. Un pătrat de 2 pe 2: 6 feluri.',
            'O formă de L (3 în linie și încă unul la un capăt, întoarsă oricum): 28 de feluri. O formă de T (3 în linie și unul la mijloc): 14 feluri.',
            'O formă în zigzag (două perechi, una mutată cu un timbru): 14 feluri.',
            '3 + 6 + 28 + 14 + 14 = 65 de feluri.',
        ],
    },
    de: {
        text: 'Du hast einen Bogen mit 12 Briefmarken, 3 Reihen zu 4. Ein Freund möchte 4 Marken, die an den Seiten zusammenhängen (nicht nur an einer Ecke). Auf wie viele verschiedene Arten kannst du 4 solche Marken abtrennen?',
        unit: 'Arten',
        steps: [
            'Zähle jede Form und jeden Platz, an den sie passt. Eine gerade Reihe von 4: 3 Arten. Ein Quadrat 2 mal 2: 6 Arten.',
            'Eine L-Form (3 in einer Reihe und eine mehr an einem Ende, beliebig gedreht): 28 Arten. Eine T-Form (3 in einer Reihe und eine in der Mitte): 14 Arten.',
            'Eine Zickzack-Form (zwei Paare, um eine Marke verschoben): 14 Arten.',
            '3 + 6 + 28 + 14 + 14 = 65 Arten.',
        ],
    },
};
