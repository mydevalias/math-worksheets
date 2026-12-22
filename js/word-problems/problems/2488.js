// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2488.
export default {
    sums: ['3 x 3 = 9', '3 x 10 = 30', '7 x 5 = 35', '2 x 3 = 6', '9 + 30 + 35 + 6 = 80'],
    en: {
        text: 'A baker buys 3 bags of flour for 3 dollars each, 3 boxes of eggs for 10 dollars each, 7 litres of cream for 5 dollars each and 2 packs of sugar for 3 dollars each. How much does the baker pay?',
        steps: ['The flour', 'The eggs', 'The cream', 'The sugar', 'Everything together'],
        unit: 'dollars',
    },
    zh: {
        text: '面包师买了3袋面粉，每袋3元；3盒鸡蛋，每盒10元；7升奶油，每升5元；2包糖，每包3元。面包师一共付多少钱？',
        steps: ['面粉的钱', '鸡蛋的钱', '奶油的钱', '糖的钱', '一共的钱'],
        unit: '元',
    },
    es: {
        text: 'Un panadero compra 3 bolsas de harina a 3 euros, 3 cajas de huevos a 10 euros, 7 litros de nata a 5 euros y 2 paquetes de azúcar a 3 euros. ¿Cuánto paga?',
        steps: ['La harina', 'Los huevos', 'La nata', 'El azúcar', 'Todo junto'],
        unit: 'euros',
    },
    hi: {
        text: 'एक बेकरी वाला 3-3 रुपये के आटे के 3 थैले, 10-10 रुपये के अंडों के 3 डिब्बे, 5 रुपये लीटर की 7 लीटर मलाई और 3-3 रुपये के चीनी के 2 पैकेट खरीदता है। वह कितने रुपये देता है?',
        steps: ['आटे का दाम', 'अंडों का दाम', 'मलाई का दाम', 'चीनी का दाम', 'सब मिलाकर'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Un brutar cumpără 3 pungi de făină cu câte 3 lei, 3 cutii de ouă cu câte 10 lei, 7 litri de smântână cu câte 5 lei și 2 pachete de zahăr cu câte 3 lei. Câți lei plătește?',
        steps: ['Făina', 'Ouăle', 'Smântâna', 'Zahărul', 'Totul împreună'],
        unit: 'lei',
    },
    de: {
        text: 'Ein Bäcker kauft 3 Säcke Mehl für je 3 Euro, 3 Schachteln Eier für je 10 Euro, 7 Liter Sahne für je 5 Euro und 2 Packungen Zucker für je 3 Euro. Wie viel bezahlt der Bäcker?',
        steps: ['Das Mehl', 'Die Eier', 'Die Sahne', 'Der Zucker', 'Alles zusammen'],
        unit: 'Euro',
    },
};
