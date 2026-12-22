// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4917.
export default {
    sums: ['7 - 2 = 5', '2 x 2 = 4', '8 - 4 = 4', '15 : 3 x 2 = 10', '15 - 10 = 5', '5 + 4 + 5 = 14'],
    en: {
        text: 'A bag has 7 apples, 8 oranges and 15 mangoes. Mia takes out 2 apples, twice as many oranges as apples, and 2/3 of the mangoes. How many fruits are left in the bag?',
        steps: ['Apples that are left', 'Oranges she takes', 'Oranges that are left', 'Mangoes she takes', 'Mangoes that are left', 'All the fruits that are left'],
        unit: 'fruits',
    },
    zh: {
        text: '袋子里有7个苹果、8个橙子和15个芒果。米娅拿出2个苹果，拿出的橙子是苹果的两倍，还拿出2/3的芒果。袋子里还剩多少个水果？',
        steps: ['剩下的苹果', '拿出的橙子', '剩下的橙子', '拿出的芒果', '剩下的芒果', '一共剩下的水果'],
        unit: '个水果',
    },
    es: {
        text: 'Una bolsa tiene 7 manzanas, 8 naranjas y 15 mangos. Mia saca 2 manzanas, el doble de naranjas que de manzanas y 2/3 de los mangos. ¿Cuántas frutas quedan en la bolsa?',
        steps: ['Manzanas que quedan', 'Naranjas que saca', 'Naranjas que quedan', 'Mangos que saca', 'Mangos que quedan', 'Todas las frutas que quedan'],
        unit: 'frutas',
    },
    hi: {
        text: 'एक थैले में 7 सेब, 8 संतरे और 15 आम हैं। मिया 2 सेब, सेबों से दुगुने संतरे और 2/3 आम निकालती है। थैले में कितने फल बचे?',
        steps: ['बचे हुए सेब', 'निकाले हुए संतरे', 'बचे हुए संतरे', 'निकाले हुए आम', 'बचे हुए आम', 'सारे बचे हुए फल'],
        unit: 'फल',
    },
    ro: {
        text: 'O pungă are 7 mere, 8 portocale și 15 mango. Mia scoate 2 mere, de două ori mai multe portocale decât mere și 2/3 din fructele de mango. Câte fructe rămân în pungă?',
        steps: ['Merele rămase', 'Portocalele scoase', 'Portocalele rămase', 'Mango scoase', 'Mango rămase', 'Toate fructele rămase'],
        unit: 'fructe',
    },
    de: {
        text: 'In einer Tüte sind 7 Äpfel, 8 Orangen und 15 Mangos. Mia nimmt 2 Äpfel heraus, doppelt so viele Orangen wie Äpfel und 2/3 der Mangos. Wie viele Früchte sind noch in der Tüte?',
        steps: ['Äpfel, die übrig sind', 'Orangen, die sie nimmt', 'Orangen, die übrig sind', 'Mangos, die sie nimmt', 'Mangos, die übrig sind', 'Alle Früchte, die übrig sind'],
        unit: 'Früchte',
    },
};
