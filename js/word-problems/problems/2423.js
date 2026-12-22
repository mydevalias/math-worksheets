// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2423.
export default {
    sums: ['10 : 5 x 2 = 4', '10 + 4 = 14', '15 : 3 = 5', '15 + 5 = 20', '14 + 20 = 34', '34 : 2 = 17'],
    en: {
        text: 'Leo has 10 red fish and 15 gold fish. A friend brings him more fish: 2/5 as many red fish and 1/3 as many gold fish as Leo has. Then Leo gives half of all his fish to his sister. How many fish does he keep?',
        steps: ['New red fish', 'All the red fish', 'New gold fish', 'All the gold fish', 'All the fish', 'Half of them'],
        unit: 'fish',
    },
    zh: {
        text: '利奥有10条红鱼和15条金鱼。朋友又送来一些鱼：红鱼是利奥红鱼的2/5，金鱼是利奥金鱼的1/3。然后利奥把所有的鱼分一半给妹妹。他自己留下多少条鱼？',
        steps: ['新来的红鱼', '所有的红鱼', '新来的金鱼', '所有的金鱼', '所有的鱼', '其中的一半'],
        unit: '条鱼',
    },
    es: {
        text: 'Leo tiene 10 peces rojos y 15 peces dorados. Un amigo le trae más peces: 2/5 de los rojos que tiene Leo y 1/3 de los dorados que tiene. Luego Leo da la mitad de todos sus peces a su hermana. ¿Con cuántos peces se queda?',
        steps: ['Peces rojos nuevos', 'Todos los rojos', 'Peces dorados nuevos', 'Todos los dorados', 'Todos los peces', 'La mitad'],
        unit: 'peces',
    },
    hi: {
        text: 'लियो के पास 10 लाल और 15 सुनहरी मछलियाँ हैं। एक दोस्त और मछलियाँ लाता है: लियो की लाल मछलियों का 2/5 और सुनहरी मछलियों का 1/3। फिर लियो अपनी सारी मछलियों की आधी अपनी बहन को देता है। उसके पास कितनी मछलियाँ रहती हैं?',
        steps: ['नई लाल मछलियाँ', 'सारी लाल मछलियाँ', 'नई सुनहरी मछलियाँ', 'सारी सुनहरी मछलियाँ', 'सारी मछलियाँ', 'इनकी आधी'],
        unit: 'मछलियाँ',
    },
    ro: {
        text: 'Leo are 10 pești roșii și 15 pești aurii. Un prieten îi mai aduce pești: 2/5 din câți pești roșii are Leo și 1/3 din câți pești aurii are. Apoi Leo îi dă surorii lui jumătate din toți peștii. Cu câți pești rămâne?',
        steps: ['Peștii roșii noi', 'Toți peștii roșii', 'Peștii aurii noi', 'Toți peștii aurii', 'Toți peștii', 'Jumătate din ei'],
        unit: 'pești',
    },
    de: {
        text: 'Leo hat 10 rote Fische und 15 Goldfische. Ein Freund bringt ihm neue Fische: 2/5 so viele rote Fische und 1/3 so viele Goldfische, wie Leo hat. Dann gibt Leo die Hälfte aller Fische seiner Schwester. Wie viele Fische behält er?',
        steps: ['Neue rote Fische', 'Alle roten Fische', 'Neue Goldfische', 'Alle Goldfische', 'Alle Fische', 'Die Hälfte davon'],
        unit: 'Fische',
    },
};
