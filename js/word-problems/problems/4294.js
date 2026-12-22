// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4294.
export default {
    sums: ['200 x 40 : 100 = 80', '200 - 80 = 120', '80 : 2 = 40', '40 x 10 = 400', '120 x 5 = 600', '400 + 600 = 1000'],
    en: {
        text: 'A shop has 200 films. 40% of them cost 10 dollars each and the rest cost 5 dollars each. A library buys half of the films that cost 10 dollars and all the films that cost 5 dollars. How much does the library pay?',
        steps: ['Films for 10 dollars', 'Films for 5 dollars', 'Half of the first group', 'Money for these', 'Money for the others', 'All the money'],
        unit: 'dollars',
    },
    zh: {
        text: '商店有200部影片，40%每部10元，其余每部5元。图书馆买下了一半的10元影片和全部的5元影片。图书馆要付多少钱？',
        steps: ['10元的影片', '5元的影片', '10元影片的一半', '这些影片的钱', '其他影片的钱', '一共的钱'],
        unit: '元',
    },
    es: {
        text: 'Una tienda tiene 200 películas. El 40% cuesta 10 euros cada una y el resto cuesta 5 euros cada una. Una biblioteca compra la mitad de las de 10 euros y todas las de 5 euros. ¿Cuánto paga la biblioteca?',
        steps: ['Películas de 10 euros', 'Películas de 5 euros', 'La mitad del primer grupo', 'Dinero por estas', 'Dinero por las otras', 'Todo el dinero'],
        unit: 'euros',
    },
    hi: {
        text: 'एक दुकान में 200 फ़िल्में हैं। उनमें से 40% का दाम 10-10 रुपये और बाकी का 5-5 रुपये है। एक पुस्तकालय 10 रुपये वाली आधी फ़िल्में और 5 रुपये वाली सारी फ़िल्में खरीदता है। पुस्तकालय कितने रुपये देता है?',
        steps: ['10 रुपये वाली फ़िल्में', '5 रुपये वाली फ़िल्में', 'पहली वाली की आधी', 'इनका दाम', 'बाकी का दाम', 'सारे रुपये'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Un magazin are 200 de filme. 40% dintre ele costă câte 10 lei, iar restul costă câte 5 lei. O bibliotecă cumpără jumătate din filmele de 10 lei și toate filmele de 5 lei. Câți lei plătește biblioteca?',
        steps: ['Filmele de 10 lei', 'Filmele de 5 lei', 'Jumătate din primul grup', 'Banii pe acestea', 'Banii pe celelalte', 'Toți banii'],
        unit: 'lei',
    },
    de: {
        text: 'Ein Laden hat 200 Filme. 40% davon kosten je 10 Euro und der Rest kostet je 5 Euro. Eine Bücherei kauft die Hälfte der Filme für 10 Euro und alle Filme für 5 Euro. Wie viel bezahlt die Bücherei?',
        steps: ['Filme für 10 Euro', 'Filme für 5 Euro', 'Die Hälfte der ersten Gruppe', 'Geld dafür', 'Geld für die anderen', 'Das ganze Geld'],
        unit: 'Euro',
    },
};
