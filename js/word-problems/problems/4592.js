// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4592.
export default {
    sums: ['3 x 12 = 36', '6 : 2 = 3', '3 x 3 = 9', '2 x 4 = 8', '9 + 8 + 5 = 22', '36 - 22 = 14'],
    en: {
        text: 'Mia buys 3 boxes with 12 cans of juice in each. 6 people come to her party. Half of them drink 3 cans each, 2 people drink 4 cans each and one person drinks 5 cans. How many cans are left?',
        steps: ['All the cans', 'Half of the people', 'Cans for this half', 'Cans for the 2 people', 'Cans they drink in total', 'Cans that are left'],
        unit: 'cans',
    },
    zh: {
        text: '米娅买了3箱果汁，每箱12罐。有6个人参加聚会，一半的人每人喝3罐，2个人每人喝4罐，还有一个人喝5罐。还剩多少罐？',
        steps: ['所有的罐数', '一半的人数', '这一半人喝的', '2个人喝的', '一共喝的', '剩下的罐数'],
        unit: '罐',
    },
    es: {
        text: 'Mia compra 3 cajas con 12 latas de zumo cada una. En su fiesta hay 6 personas. La mitad bebe 3 latas cada una, 2 personas beben 4 cada una y una persona bebe 5. ¿Cuántas latas quedan?',
        steps: ['Todas las latas', 'La mitad de las personas', 'Latas de esa mitad', 'Latas de las 2 personas', 'Latas que beben en total', 'Latas que quedan'],
        unit: 'latas',
    },
    hi: {
        text: 'मिया रस की 3 पेटियाँ खरीदती है और हर पेटी में 12 डिब्बे हैं। उसकी पार्टी में 6 लोग हैं। आधे लोग 3-3 डिब्बे पीते हैं, 2 लोग 4-4 और एक व्यक्ति 5 डिब्बे पीता है। कितने डिब्बे बचे?',
        steps: ['सारे डिब्बे', 'आधे लोग', 'इन आधे लोगों के डिब्बे', '2 लोगों के डिब्बे', 'कुल पिए हुए डिब्बे', 'बचे हुए डिब्बे'],
        unit: 'डिब्बे',
    },
    ro: {
        text: 'Mia cumpără 3 baxuri cu câte 12 doze de suc. La petrecerea ei sunt 6 persoane. Jumătate beau câte 3 doze, 2 persoane beau câte 4, iar o persoană bea 5. Câte doze rămân?',
        steps: ['Toate dozele', 'Jumătate din persoane', 'Dozele acestei jumătăți', 'Dozele celor 2 persoane', 'Dozele băute în total', 'Dozele rămase'],
        unit: 'doze',
    },
    de: {
        text: 'Mia kauft 3 Kisten mit je 12 Dosen Saft. Zu ihrem Fest kommen 6 Leute. Die Hälfte davon trinkt je 3 Dosen, 2 Leute trinken je 4 Dosen und einer trinkt 5 Dosen. Wie viele Dosen sind übrig?',
        steps: ['Alle Dosen', 'Die Hälfte der Leute', 'Dosen für diese Hälfte', 'Dosen für die 2 Leute', 'Dosen, die sie insgesamt trinken', 'Dosen, die übrig sind'],
        unit: 'Dosen',
    },
};
