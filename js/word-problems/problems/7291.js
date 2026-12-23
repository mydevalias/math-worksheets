// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 7291.
export default {
    sums: ['300 : 2 = 150', '150 : 2 = 75'],
    en: {
        text: 'A tall building has 300 rooms to rent. Half of them are homes. The other half is shared equally between offices and restaurants. How many restaurants are there?',
        steps: ['Offices and restaurants together', 'Half of these are restaurants'],
        unit: 'restaurants',
    },
    zh: {
        text: '一座大楼有300个单元。一半是住宅，另一半平均分给办公室和餐馆，每个单元是一间办公室或一家餐馆。有多少家餐馆？',
        steps: ['办公室和餐馆一共', '其中一半是餐馆'],
        unit: '家餐馆',
    },
    es: {
        text: 'Un edificio alto tiene 300 espacios para alquilar. La mitad son viviendas. La otra mitad se reparte por igual entre oficinas y restaurantes. ¿Cuántos restaurantes hay?',
        steps: ['Oficinas y restaurantes juntos', 'La mitad de esos son restaurantes'],
        unit: 'restaurantes',
    },
    hi: {
        text: 'एक ऊँची इमारत में 300 जगहें हैं। आधी जगहों में घर हैं। बाकी आधी जगहें दफ़्तरों और रेस्तराँ में बराबर बँटी हैं। इमारत में कितने रेस्तराँ हैं?',
        steps: ['दफ़्तर और रेस्तराँ मिलाकर', 'इनमें से आधे रेस्तराँ हैं'],
        unit: 'रेस्तराँ',
    },
    ro: {
        text: 'O clădire înaltă are 300 de spații de închiriat. Jumătate sunt locuințe. Cealaltă jumătate se împarte egal între birouri și restaurante. Câte restaurante sunt?',
        steps: ['Birourile și restaurantele împreună', 'Jumătate din ele sunt restaurante'],
        unit: 'restaurante',
    },
    de: {
        text: 'Ein Hochhaus hat 300 Einheiten zu vermieten. Die Hälfte davon sind Wohnungen. Die andere Hälfte sind zu gleichen Teilen Büros und Restaurants. Wie viele Restaurants gibt es?',
        steps: ['Büros und Restaurants zusammen', 'Die Hälfte davon sind Restaurants'],
        unit: 'Restaurants',
    },
};
