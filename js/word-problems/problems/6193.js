// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 6193.
export default {
    sums: ['18 : 2 = 9', '9 x 2 = 18', '18 - 5 = 13', '18 + 18 + 13 = 49', '49 - 40 = 9'],
    en: {
        text: 'Tom and Mia share 18 apples equally. Eva has twice as many apples as Tom gets. Ben has 5 apples fewer than Eva. The four children give all their apples to their mother. She uses 40 apples for a cake sale. How many apples are left?',
        steps: ['Apples Tom gets', 'Apples Eva has', 'Apples Ben has', 'All the apples', 'Apples that are left'],
        unit: 'apples',
    },
    zh: {
        text: '汤姆和米娅平分18个苹果。伊娃的苹果是汤姆分到的两倍，本比伊娃少5个。四个孩子把苹果都给了妈妈，妈妈用40个来做蛋糕。还剩多少个苹果？',
        steps: ['汤姆分到的苹果', '伊娃的苹果', '本的苹果', '所有的苹果', '剩下的苹果'],
        unit: '个苹果',
    },
    es: {
        text: 'Tom y Mia se reparten 18 manzanas por igual. Eva tiene el doble de las que recibe Tom. Ben tiene 5 manzanas menos que Eva. Los cuatro dan todas sus manzanas a su madre. Ella usa 40 para hacer pasteles. ¿Cuántas manzanas sobran?',
        steps: ['Manzanas que recibe Tom', 'Manzanas de Eva', 'Manzanas de Ben', 'Todas las manzanas', 'Manzanas que sobran'],
        unit: 'manzanas',
    },
    hi: {
        text: 'टॉम और मिया 18 सेब बराबर बाँटते हैं। ईवा के पास टॉम को मिले सेबों से दुगुने सेब हैं। बेन के पास ईवा से 5 सेब कम हैं। चारों बच्चे अपने सारे सेब माँ को देते हैं। माँ 40 सेबों से केक बनाती है। कितने सेब बचे?',
        steps: ['टॉम को मिले सेब', 'ईवा के सेब', 'बेन के सेब', 'सारे सेब', 'बचे हुए सेब'],
        unit: 'सेब',
    },
    ro: {
        text: 'Tom și Mia împart egal 18 mere. Eva are de două ori mai multe mere decât primește Tom. Ben are cu 5 mere mai puțin decât Eva. Cei patru copii îi dau mamei toate merele. Ea folosește 40 de mere pentru prăjituri. Câte mere rămân?',
        steps: ['Merele primite de Tom', 'Merele Evei', 'Merele lui Ben', 'Toate merele', 'Merele rămase'],
        unit: 'mere',
    },
    de: {
        text: 'Tom und Mia teilen sich 18 Äpfel gerecht. Eva hat doppelt so viele Äpfel, wie Tom bekommt. Ben hat 5 Äpfel weniger als Eva. Die vier Kinder geben alle Äpfel ihrer Mutter. Sie nimmt 40 Äpfel für einen Kuchenverkauf. Wie viele Äpfel sind übrig?',
        steps: ['Äpfel von Tom', 'Äpfel von Eva', 'Äpfel von Ben', 'Alle Äpfel', 'Äpfel, die übrig sind'],
        unit: 'Äpfel',
    },
};
