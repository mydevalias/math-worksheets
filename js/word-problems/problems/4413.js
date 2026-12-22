// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4413.
export default {
    sums: ['300 : 3 = 100', '2 x 25 = 50', '3 x 25 = 75', '25 + 50 + 75 = 150', '300 - 150 = 150'],
    en: {
        text: '3 friends share a puzzle of 300 pieces equally. Ben has placed 25 of his pieces. Leo has placed twice as many as Ben. Max has placed 3 times as many as Ben. Nobody has placed more pieces than they got. How many pieces of the whole puzzle are not placed yet?',
        steps: ['Pieces each friend gets', 'Pieces Leo has placed', 'Pieces Max has placed', 'All the placed pieces', 'Pieces that are left'],
        unit: 'pieces',
    },
    zh: {
        text: '3个朋友平均分一幅300片的拼图。本拼了25片，利奥拼的是本的两倍，马克斯拼的是本的3倍。没有人拼的比自己分到的多。整幅拼图还有多少片没拼？',
        steps: ['每人分到的片数', '利奥拼的片数', '马克斯拼的片数', '一共拼好的', '还没拼的'],
        unit: '片',
    },
    es: {
        text: '3 amigos se reparten por igual un puzle de 300 piezas. Ben ha puesto 25 de las suyas. Leo ha puesto el doble que Ben. Max ha puesto 3 veces las de Ben. Nadie ha puesto más de las que recibió. ¿Cuántas piezas de todo el puzle faltan por poner?',
        steps: ['Piezas de cada amigo', 'Piezas que ha puesto Leo', 'Piezas que ha puesto Max', 'Todas las piezas puestas', 'Piezas que faltan'],
        unit: 'piezas',
    },
    hi: {
        text: '3 दोस्त 300 टुकड़ों की एक पहेली बराबर बाँटते हैं। बेन अपने 25 टुकड़े लगा चुका है। लियो बेन से दुगुने और मैक्स बेन के 3 गुना लगा चुका है। किसी ने अपने हिस्से से ज़्यादा टुकड़े नहीं लगाए। पूरी पहेली के कितने टुकड़े अभी बाकी हैं?',
        steps: ['हर दोस्त के टुकड़े', 'लियो के लगाए टुकड़े', 'मैक्स के लगाए टुकड़े', 'सारे लगे हुए टुकड़े', 'बाकी टुकड़े'],
        unit: 'टुकड़े',
    },
    ro: {
        text: '3 prieteni împart egal un puzzle de 300 de piese. Ben a pus 25 din piesele lui. Leo a pus de două ori mai multe decât Ben. Max a pus de 3 ori mai multe decât Ben. Nimeni nu a pus mai multe decât a primit. Câte piese din tot puzzle-ul nu sunt puse încă?',
        steps: ['Piesele fiecărui prieten', 'Piesele puse de Leo', 'Piesele puse de Max', 'Toate piesele puse', 'Piesele rămase'],
        unit: 'piese',
    },
    de: {
        text: '3 Freunde teilen ein Puzzle mit 300 Teilen gerecht auf. Ben hat 25 seiner Teile gelegt. Leo hat doppelt so viele gelegt wie Ben. Max hat 3-mal so viele gelegt wie Ben. Niemand hat mehr Teile gelegt, als er bekommen hat. Wie viele Teile vom ganzen Puzzle sind noch nicht gelegt?',
        steps: ['Teile, die jeder Freund bekommt', 'Teile, die Leo gelegt hat', 'Teile, die Max gelegt hat', 'Alle gelegten Teile', 'Teile, die übrig sind'],
        unit: 'Teile',
    },
};
