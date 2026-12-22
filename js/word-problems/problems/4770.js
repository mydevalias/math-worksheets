// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4770.
export default {
    sums: ['16 - 2 = 14', '12 x 14 = 168', '14 x 14 = 196', '168 + 196 = 364'],
    en: {
        text: 'Max saved two TV series on his computer. One has 12 seasons and the other has 14 seasons. Every season had 16 episodes. Then the computer broke, and 2 episodes of every season were lost. How many episodes are left?',
        steps: ['Episodes left in each season', 'Episodes left in the first series', 'Episodes left in the second series', 'Both series together'],
        unit: 'episodes',
    },
    zh: {
        text: '马克斯在电脑里存了两部电视剧，一部有12季，另一部有14季，每季都有16集。后来电脑坏了，每一季都丢了2集。还剩多少集？',
        steps: ['每季剩下的集数', '第一部剩下的集数', '第二部剩下的集数', '两部一共'],
        unit: '集',
    },
    es: {
        text: 'Max guardó dos series en su ordenador. Una tiene 12 temporadas y la otra 14. Cada temporada tenía 16 episodios. Luego el ordenador se estropeó y se perdieron 2 episodios de cada temporada. ¿Cuántos episodios quedan?',
        steps: ['Episodios que quedan en cada temporada', 'Episodios que quedan en la primera serie', 'Episodios que quedan en la segunda serie', 'Las dos series juntas'],
        unit: 'episodios',
    },
    hi: {
        text: 'मैक्स ने अपने कंप्यूटर में दो धारावाहिक रखे। एक में 12 सीज़न हैं और दूसरे में 14 सीज़न। हर सीज़न में 16 एपिसोड थे। फिर कंप्यूटर खराब हो गया और हर सीज़न के 2 एपिसोड मिट गए। कितने एपिसोड बचे?',
        steps: ['हर सीज़न में बचे एपिसोड', 'पहले धारावाहिक के बचे एपिसोड', 'दूसरे धारावाहिक के बचे एपिसोड', 'दोनों मिलाकर'],
        unit: 'एपिसोड',
    },
    ro: {
        text: 'Max a salvat două seriale pe calculator. Unul are 12 sezoane, iar celălalt are 14 sezoane. Fiecare sezon avea 16 episoade. Apoi calculatorul s-a stricat și s-au pierdut câte 2 episoade din fiecare sezon. Câte episoade au rămas?',
        steps: ['Episoadele rămase în fiecare sezon', 'Episoadele rămase din primul serial', 'Episoadele rămase din al doilea serial', 'Ambele seriale împreună'],
        unit: 'episoade',
    },
    de: {
        text: 'Max hat zwei Fernsehserien auf seinem Computer gespeichert. Eine hat 12 Staffeln und die andere 14 Staffeln. Jede Staffel hatte 16 Folgen. Dann ging der Computer kaputt, und von jeder Staffel gingen 2 Folgen verloren. Wie viele Folgen sind noch da?',
        steps: ['Folgen, die von jeder Staffel bleiben', 'Folgen, die von der ersten Serie bleiben', 'Folgen, die von der zweiten Serie bleiben', 'Beide Serien zusammen'],
        unit: 'Folgen',
    },
};
