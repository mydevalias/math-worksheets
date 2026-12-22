// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 43.
export default {
    sums: ['9 x 14 = 126', '6 x 126 = 756', '10 - 6 = 4', '12 x 9 = 108', '4 x 108 = 432', '756 + 432 = 1188', '1188 : 12 = 99'],
    en: {
        text: '12 monkeys find 10 piles of bananas. 6 of the piles have 9 bunches each, with 14 bananas in a bunch. The other piles have 12 bunches each, with 9 bananas in a bunch. They share all the bananas equally. How many bananas does each monkey get?',
        steps: ['Bananas in one of the 6 piles', 'Bananas in all 6 piles', 'The other piles', 'Bananas in one of the other piles', 'Bananas in all the other piles', 'All the bananas', 'Shared among 12 monkeys'],
        unit: 'bananas',
    },
    zh: {
        text: '12只猴子找到10堆香蕉。其中6堆，每堆有9串，每串14根。其余的每堆有12串，每串9根。它们把所有香蕉平均分。每只猴子分到多少根香蕉？',
        steps: ['6堆里每一堆的香蕉', '6堆一共的香蕉', '其余的堆数', '其余每一堆的香蕉', '其余各堆一共的香蕉', '所有的香蕉', '平均分给12只猴子'],
        unit: '根香蕉',
    },
    es: {
        text: '12 monos encuentran 10 montones de plátanos. 6 de los montones tienen 9 racimos cada uno, con 14 plátanos por racimo. Los demás tienen 12 racimos cada uno, con 9 plátanos por racimo. Se reparten todo por igual. ¿Cuántos plátanos recibe cada mono?',
        steps: ['Plátanos en uno de los 6 montones', 'Plátanos en los 6 montones', 'Los otros montones', 'Plátanos en uno de los otros', 'Plátanos en todos los otros', 'Todos los plátanos', 'Repartidos entre 12 monos'],
        unit: 'plátanos',
    },
    hi: {
        text: '12 बंदरों को केलों के 10 ढेर मिलते हैं। 6 ढेरों में से हर एक में 9 गुच्छे हैं और हर गुच्छे में 14 केले। बाकी हर ढेर में 12 गुच्छे हैं और हर गुच्छे में 9 केले। वे सारे केले बराबर बाँटते हैं। हर बंदर को कितने केले मिलते हैं?',
        steps: ['6 ढेरों में से एक के केले', '6 ढेरों के सारे केले', 'बाकी ढेर', 'बाकी में से एक ढेर के केले', 'बाकी ढेरों के सारे केले', 'सारे केले', '12 बंदरों में बाँटो'],
        unit: 'केले',
    },
    ro: {
        text: '12 maimuțe găsesc 10 grămezi de banane. 6 dintre grămezi au câte 9 ciorchini, cu câte 14 banane într-un ciorchine. Celelalte au câte 12 ciorchini, cu câte 9 banane într-un ciorchine. Își împart toate bananele în mod egal. Câte banane primește fiecare maimuță?',
        steps: ['Bananele dintr-una din cele 6 grămezi', 'Bananele din toate cele 6 grămezi', 'Celelalte grămezi', 'Bananele dintr-una din celelalte', 'Bananele din toate celelalte', 'Toate bananele', 'Împărțite la 12 maimuțe'],
        unit: 'banane',
    },
    de: {
        text: '12 Affen finden 10 Haufen Bananen. 6 der Haufen haben je 9 Bündel mit je 14 Bananen. Die anderen Haufen haben je 12 Bündel mit je 9 Bananen. Sie teilen alle Bananen gerecht. Wie viele Bananen bekommt jeder Affe?',
        steps: ['Bananen in einem der 6 Haufen', 'Bananen in allen 6 Haufen', 'Die anderen Haufen', 'Bananen in einem der anderen Haufen', 'Bananen in allen anderen Haufen', 'Alle Bananen', 'Auf 12 Affen verteilt'],
        unit: 'Bananen',
    },
};
