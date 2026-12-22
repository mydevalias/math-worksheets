// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 7451.
export default {
    sums: ['96 : 3 = 32', '96 - 32 = 64', '64 x 50 : 100 = 32', '32 x 75 : 100 = 24', '32 + 24 = 56'],
    en: {
        text: 'There are 96 children at a camp. One third are girls and the others are boys. 50% of the boys and 75% of the girls want one marshmallow each. How many marshmallows do they need?',
        steps: ['Girls', 'Boys', 'Boys who want one', 'Girls who want one', 'All the marshmallows'],
        unit: 'marshmallows',
    },
    zh: {
        text: '营地有96个孩子，三分之一是女孩，其余是男孩。50%的男孩和75%的女孩每人想要一颗棉花糖。一共需要多少颗棉花糖？',
        steps: ['女孩', '男孩', '想要的男孩', '想要的女孩', '所有的棉花糖'],
        unit: '颗棉花糖',
    },
    es: {
        text: 'En un campamento hay 96 niños y niñas. Un tercio son niñas y los demás son niños. El 50% de los niños y el 75% de las niñas quieren una nube de azúcar cada uno. ¿Cuántas necesitan?',
        steps: ['Niñas', 'Niños', 'Niños que quieren una', 'Niñas que quieren una', 'Todas las nubes de azúcar'],
        unit: 'nubes de azúcar',
    },
    hi: {
        text: 'एक कैंप में 96 बच्चे हैं। एक तिहाई लड़कियाँ हैं और बाकी लड़के। 50% लड़के और 75% लड़कियाँ एक-एक मिठाई चाहते हैं। कितनी मिठाइयाँ चाहिए?',
        steps: ['लड़कियाँ', 'लड़के', 'मिठाई चाहने वाले लड़के', 'मिठाई चाहने वाली लड़कियाँ', 'सारी मिठाइयाँ'],
        unit: 'मिठाइयाँ',
    },
    ro: {
        text: 'Într-o tabără sunt 96 de copii. O treime sunt fete, iar ceilalți sunt băieți. 50% dintre băieți și 75% dintre fete vor câte o bezea. De câte bezele au nevoie?',
        steps: ['Fetele', 'Băieții', 'Băieții care vor', 'Fetele care vor', 'Toate bezelele'],
        unit: 'bezele',
    },
    de: {
        text: 'In einem Ferienlager sind 96 Kinder. Ein Drittel sind Mädchen und die anderen sind Jungen. 50% der Jungen und 75% der Mädchen möchten je ein Marshmallow. Wie viele Marshmallows brauchen sie?',
        steps: ['Mädchen', 'Jungen', 'Jungen, die eins möchten', 'Mädchen, die eins möchten', 'Alle Marshmallows'],
        unit: 'Marshmallows',
    },
};
