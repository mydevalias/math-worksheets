// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2784.
export default {
    sums: ['2 x 20 = 40', '50 + 40 = 90', '130 - 4 = 126', '126 - 90 = 36', '36 : 3 = 12'],
    en: {
        text: 'Ben buys 3 chairs that all cost the same, a table for 50 dollars and 2 sets of plates for 20 dollars each. He pays with 130 dollars and gets 4 dollars back. How much does one chair cost?',
        steps: ['The plates', 'Table and plates together', 'What everything costs', 'What the chairs cost', 'One chair'],
        unit: 'dollars',
    },
    zh: {
        text: '本买了3把价钱一样的椅子、一张50元的桌子和2套盘子，每套20元。他付了130元，找回4元。一把椅子多少钱？',
        steps: ['盘子的钱', '桌子和盘子一共', '所有东西的钱', '椅子一共的钱', '一把椅子的钱'],
        unit: '元',
    },
    es: {
        text: 'Ben compra 3 sillas que cuestan lo mismo, una mesa de 50 euros y 2 juegos de platos de 20 euros cada uno. Paga con 130 euros y le devuelven 4 euros. ¿Cuánto cuesta una silla?',
        steps: ['Los platos', 'Mesa y platos juntos', 'Lo que cuesta todo', 'Lo que cuestan las sillas', 'Una silla'],
        unit: 'euros',
    },
    hi: {
        text: 'बेन एक ही दाम की 3 कुर्सियाँ, 50 रुपये की एक मेज़ और 20-20 रुपये के प्लेटों के 2 सेट खरीदता है। वह 130 रुपये देता है और उसे 4 रुपये वापस मिलते हैं। एक कुर्सी कितने की है?',
        steps: ['प्लेटों का दाम', 'मेज़ और प्लेटें मिलाकर', 'सब चीज़ों का दाम', 'कुर्सियों का दाम', 'एक कुर्सी'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Ben cumpără 3 scaune care costă la fel, o masă de 50 de lei și 2 seturi de farfurii de câte 20 de lei. Plătește cu 130 de lei și primește rest 4 lei. Cât costă un scaun?',
        steps: ['Farfuriile', 'Masa și farfuriile împreună', 'Cât costă totul', 'Cât costă scaunele', 'Un scaun'],
        unit: 'lei',
    },
    de: {
        text: 'Ben kauft 3 Stühle, die alle gleich viel kosten, einen Tisch für 50 Euro und 2 Tellersets für je 20 Euro. Er bezahlt mit 130 Euro und bekommt 4 Euro zurück. Wie viel kostet ein Stuhl?',
        steps: ['Die Teller', 'Tisch und Teller zusammen', 'Was alles kostet', 'Was die Stühle kosten', 'Ein Stuhl'],
        unit: 'Euro',
    },
};
