// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1961.
export default {
    sums: ['10 x 30 = 300', '50 + 30 = 80', '300 - 80 = 220'],
    en: {
        text: 'A truck carries 10 bags with 30 oranges each. 50 oranges are bad and 30 oranges are kept for juice. The rest are sold. How many oranges are sold?',
        steps: ['All the oranges', 'Oranges that are not sold', 'Oranges that are sold'],
        unit: 'oranges',
    },
    zh: {
        text: '一辆卡车运来10袋橙子，每袋30个。其中50个坏了，30个留着榨汁，其余的都卖掉。卖掉多少个橙子？',
        steps: ['所有的橙子', '不卖的橙子', '卖掉的橙子'],
        unit: '个橙子',
    },
    es: {
        text: 'Un camión lleva 10 bolsas con 30 naranjas cada una. 50 naranjas están malas y 30 se guardan para zumo. El resto se vende. ¿Cuántas naranjas se venden?',
        steps: ['Todas las naranjas', 'Naranjas que no se venden', 'Naranjas que se venden'],
        unit: 'naranjas',
    },
    hi: {
        text: 'एक ट्रक में 10 बोरियाँ हैं और हर बोरी में 30 संतरे हैं। 50 संतरे खराब हैं और 30 संतरे जूस के लिए रखे जाते हैं। बाकी बेच दिए जाते हैं। कितने संतरे बेचे जाते हैं?',
        steps: ['सारे संतरे', 'जो संतरे नहीं बिकते', 'जो संतरे बिकते हैं'],
        unit: 'संतरे',
    },
    ro: {
        text: 'Un camion aduce 10 saci cu câte 30 de portocale. 50 de portocale sunt stricate, iar 30 se păstrează pentru suc. Restul se vând. Câte portocale se vând?',
        steps: ['Toate portocalele', 'Portocalele care nu se vând', 'Portocalele care se vând'],
        unit: 'portocale',
    },
    de: {
        text: 'Ein Lastwagen bringt 10 Säcke mit je 30 Orangen. 50 Orangen sind schlecht und 30 Orangen sind für Saft. Der Rest wird verkauft. Wie viele Orangen werden verkauft?',
        steps: ['Alle Orangen', 'Orangen, die nicht verkauft werden', 'Orangen, die verkauft werden'],
        unit: 'Orangen',
    },
};
