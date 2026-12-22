// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 3048.
export default {
    sums: ['20 x 10 = 200', '200 : 4 x 3 = 150', '150 x 10 = 1500'],
    en: {
        text: 'A theatre has 20 rows with 10 seats in each. A ticket costs 10 dollars. Only 3/4 of the seats are sold. How much money does the theatre get?',
        steps: ['All the seats', 'Seats that are sold', 'Money for the tickets'],
        unit: 'dollars',
    },
    zh: {
        text: '剧场有20排座位，每排10个，一张票10元。只卖出了3/4的座位。剧场一共收到多少钱？',
        steps: ['所有的座位', '卖出的座位', '卖票的钱'],
        unit: '元',
    },
    es: {
        text: 'Un teatro tiene 20 filas de 10 asientos cada una. Una entrada cuesta 10 euros. Solo se venden 3/4 de los asientos. ¿Cuánto dinero recibe el teatro?',
        steps: ['Todos los asientos', 'Asientos vendidos', 'Dinero por las entradas'],
        unit: 'euros',
    },
    hi: {
        text: 'एक नाटकघर में 20 कतारें हैं और हर कतार में 10 सीटें। एक टिकट 10 रुपये का है। केवल 3/4 सीटें बिकती हैं। नाटकघर को कितने रुपये मिलते हैं?',
        steps: ['सारी सीटें', 'बिकी हुई सीटें', 'टिकटों के रुपये'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Un teatru are 20 de rânduri cu câte 10 locuri. Un bilet costă 10 lei. Se vând doar 3/4 din locuri. Câți lei primește teatrul?',
        steps: ['Toate locurile', 'Locurile vândute', 'Banii pe bilete'],
        unit: 'lei',
    },
    de: {
        text: 'Ein Theater hat 20 Reihen mit je 10 Plätzen. Eine Karte kostet 10 Euro. Nur 3/4 der Plätze sind verkauft. Wie viel Geld bekommt das Theater?',
        steps: ['Alle Plätze', 'Verkaufte Plätze', 'Geld für die Karten'],
        unit: 'Euro',
    },
};
