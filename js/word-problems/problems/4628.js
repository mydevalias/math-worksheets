// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4628.
export default {
    sums: ['20 + 40 + 30 = 90', '90 + 70 + 100 = 260', '260 : 4 x 3 = 195', '260 - 195 = 65'],
    en: {
        text: 'Eva wants to buy gifts. She borrows 20 dollars from her brother, 40 dollars from her dad and 30 dollars from her mum. Her grandmother gives her 70 dollars, and she has 100 dollars of her own. She spends 3/4 of all the money. How much does she have left?',
        steps: ['Money she borrows', 'All the money', 'Money she spends', 'Money that is left'],
        unit: 'dollars',
    },
    zh: {
        text: '伊娃想买礼物。她向哥哥借20元，向爸爸借40元，向妈妈借30元。奶奶送给她70元，她自己有100元。她花掉了所有钱的3/4。她还剩多少钱？',
        steps: ['借来的钱', '所有的钱', '花掉的钱', '剩下的钱'],
        unit: '元',
    },
    es: {
        text: 'Eva quiere comprar regalos. Su hermano le presta 20 euros, su padre 40 euros y su madre 30 euros. Su abuela le regala 70 euros, y ella tiene 100 euros. Gasta 3/4 de todo el dinero. ¿Cuánto le queda?',
        steps: ['Dinero prestado', 'Todo el dinero', 'Dinero que gasta', 'Dinero que queda'],
        unit: 'euros',
    },
    hi: {
        text: 'ईवा तोहफ़े खरीदना चाहती है। वह भाई से 20 रुपये, पापा से 40 रुपये और माँ से 30 रुपये उधार लेती है। दादी उसे 70 रुपये देती हैं और उसके अपने 100 रुपये हैं। वह सारे रुपयों का 3/4 खर्च करती है। उसके पास कितने रुपये बचे?',
        steps: ['उधार के रुपये', 'सारे रुपये', 'खर्च किए रुपये', 'बचे हुए रुपये'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Eva vrea să cumpere cadouri. Împrumută 20 de lei de la fratele ei, 40 de lei de la tata și 30 de lei de la mama. Bunica îi dă 70 de lei, iar ea are 100 de lei. Cheltuiește 3/4 din toți banii. Câți lei îi rămân?',
        steps: ['Banii împrumutați', 'Toți banii', 'Banii cheltuiți', 'Banii rămași'],
        unit: 'lei',
    },
    de: {
        text: 'Eva möchte Geschenke kaufen. Sie leiht sich 20 Euro von ihrem Bruder, 40 Euro von ihrem Vater und 30 Euro von ihrer Mutter. Ihre Oma schenkt ihr 70 Euro, und sie hat selbst 100 Euro. Sie gibt 3/4 vom ganzen Geld aus. Wie viel hat sie noch?',
        steps: ['Geliehenes Geld', 'Das ganze Geld', 'Ausgegebenes Geld', 'Geld, das übrig ist'],
        unit: 'Euro',
    },
};
