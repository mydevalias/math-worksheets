// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1821.
export default {
    sums: ['50 - 5 = 45', '45 : 3 = 15', '5 + 25 = 30', '30 : 15 = 2'],
    en: {
        text: 'Eva has 50 chocolates. They fill 3 equal boxes, and 5 chocolates do not fit. Her friend brings 25 more chocolates. How many more boxes of the same size do they need?',
        steps: ['Chocolates in the 3 boxes', 'Chocolates in one box', 'Chocolates without a box', 'Boxes for them'],
        unit: 'boxes',
    },
    zh: {
        text: '伊娃有50颗巧克力，装满了3个一样的盒子，还有5颗装不下。朋友又带来25颗巧克力。他们还需要多少个同样的盒子？',
        steps: ['3个盒子里的巧克力', '一个盒子里的巧克力', '没有装盒的巧克力', '需要的盒子'],
        unit: '个盒子',
    },
    es: {
        text: 'Eva tiene 50 bombones. Llenan 3 cajas iguales y 5 bombones no caben. Su amiga trae 25 bombones más. ¿Cuántas cajas más del mismo tamaño necesitan?',
        steps: ['Bombones en las 3 cajas', 'Bombones en una caja', 'Bombones sin caja', 'Cajas para ellos'],
        unit: 'cajas',
    },
    hi: {
        text: 'ईवा के पास 50 चॉकलेट हैं। उनसे 3 बराबर डिब्बे भर जाते हैं और 5 चॉकलेट बाहर रह जाती हैं। उसकी दोस्त 25 और चॉकलेट लाती है। उन्हें वैसे ही और कितने डिब्बे चाहिए?',
        steps: ['3 डिब्बों की चॉकलेट', 'एक डिब्बे की चॉकलेट', 'बिना डिब्बे की चॉकलेट', 'इनके लिए डिब्बे'],
        unit: 'डिब्बे',
    },
    ro: {
        text: 'Eva are 50 de bomboane de ciocolată. Ele umplu 3 cutii la fel de mari, iar 5 bomboane nu încap. Prietena ei mai aduce 25 de bomboane. De câte cutii la fel de mari mai au nevoie?',
        steps: ['Bomboanele din cele 3 cutii', 'Bomboanele dintr-o cutie', 'Bomboanele fără cutie', 'Cutiile pentru ele'],
        unit: 'cutii',
    },
    de: {
        text: 'Eva hat 50 Pralinen. Damit füllt sie 3 gleich große Schachteln, und 5 Pralinen passen nicht mehr hinein. Ihre Freundin bringt noch 25 Pralinen. Wie viele Schachteln dieser Größe brauchen sie noch?',
        steps: ['Pralinen in den 3 Schachteln', 'Pralinen in einer Schachtel', 'Pralinen ohne Schachtel', 'Schachteln dafür'],
        unit: 'Schachteln',
    },
};
