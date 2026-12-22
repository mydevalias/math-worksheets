// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 7461.
export default {
    sums: ['5 x 8 = 40', '40 : 10 = 4', '10 x 30 = 300', '300 x 10 : 100 = 30', '300 - 30 = 270', '4 x 270 = 1080'],
    en: {
        text: 'A school buys seats for 5 new rows with 8 seats in each. A seat costs 30 dollars. For every group of 10 seats the school pays 10% less. How much does the school pay?',
        steps: ['All the seats', 'Groups of 10 seats', 'Price of one group', 'The discount: 10%', 'One group with the discount', 'All the groups'],
        unit: 'dollars',
    },
    zh: {
        text: '学校为5排新座位买椅子，每排8个。一个椅子30元。每买10个一组，这组便宜10%。学校一共要付多少钱？',
        steps: ['所有的椅子', '有几组10个', '一组的价钱', '便宜的钱：10%', '便宜后一组的价钱', '所有的组'],
        unit: '元',
    },
    es: {
        text: 'Un colegio compra asientos para 5 filas nuevas de 8 asientos cada una. Un asiento cuesta 30 euros. Por cada grupo de 10 asientos paga un 10% menos. ¿Cuánto paga el colegio?',
        steps: ['Todos los asientos', 'Grupos de 10 asientos', 'Precio de un grupo', 'El descuento: 10%', 'Un grupo con descuento', 'Todos los grupos'],
        unit: 'euros',
    },
    hi: {
        text: 'एक स्कूल 5 नई कतारों के लिए कुर्सियाँ खरीदता है, हर कतार में 8 कुर्सियाँ। एक कुर्सी 30 रुपये की है। 10 कुर्सियों के हर समूह पर 10% की छूट है। स्कूल कितने रुपये देता है?',
        steps: ['सारी कुर्सियाँ', '10 कुर्सियों के समूह', 'एक समूह का दाम', 'छूट: 10%', 'छूट के बाद एक समूह', 'सारे समूह'],
        unit: 'रुपये',
    },
    ro: {
        text: 'O școală cumpără scaune pentru 5 rânduri noi cu câte 8 scaune. Un scaun costă 30 de lei. Pentru fiecare grup de 10 scaune, școala plătește cu 10% mai puțin. Câți lei plătește școala?',
        steps: ['Toate scaunele', 'Grupurile de 10 scaune', 'Prețul unui grup', 'Reducerea: 10%', 'Un grup cu reducere', 'Toate grupurile'],
        unit: 'lei',
    },
    de: {
        text: 'Eine Schule kauft Sitze für 5 neue Reihen mit je 8 Sitzen. Ein Sitz kostet 30 Euro. Für jede Gruppe von 10 Sitzen bezahlt die Schule 10% weniger. Wie viel bezahlt die Schule?',
        steps: ['Alle Sitze', 'Gruppen von 10 Sitzen', 'Preis einer Gruppe', 'Der Rabatt: 10%', 'Eine Gruppe mit Rabatt', 'Alle Gruppen'],
        unit: 'Euro',
    },
};
