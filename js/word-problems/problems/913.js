// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 913.
export default {
    sums: ['16 + 20 = 36', '36 : 2 = 18', '16 + 36 + 18 = 70', '70 : 7 = 10', '10 x 4 = 40'],
    en: {
        text: 'Ana picks 16 strawberries. Ben picks 20 more than Ana. That is twice as many as Mia picks. They make jam from all of them. One jar needs 7 strawberries and costs 4 dollars. How much money do they get for all the jars?',
        steps: ['Strawberries Ben picks', 'Mia picks half of these', 'All the strawberries', 'Jars of jam', 'Money for the jars'],
        unit: 'dollars',
    },
    zh: {
        text: '安娜摘了16颗草莓。本比安娜多摘20颗，正好是米娅的两倍。他们把草莓全部做成果酱。一罐果酱要用7颗草莓，卖4元。所有果酱一共卖多少钱？',
        steps: ['本摘的草莓', '米娅摘的是其中的一半', '所有的草莓', '果酱的罐数', '卖果酱的钱'],
        unit: '元',
    },
    es: {
        text: 'Ana recoge 16 fresas. Ben recoge 20 más que Ana. Eso es el doble de las que recoge Mia. Con todas hacen mermelada. Para un bote hacen falta 7 fresas, y cada bote cuesta 4 euros. ¿Cuánto dinero reciben por todos los botes?',
        steps: ['Fresas que recoge Ben', 'Mia recoge la mitad', 'Todas las fresas', 'Botes de mermelada', 'Dinero por los botes'],
        unit: 'euros',
    },
    hi: {
        text: 'आना 16 स्ट्रॉबेरी तोड़ती है। बेन आना से 20 ज़्यादा तोड़ता है। यह मिया की स्ट्रॉबेरी का दुगुना है। वे सबका जैम बनाते हैं। एक डिब्बे में 7 स्ट्रॉबेरी लगती हैं और वह 4 रुपये का है। सारे डिब्बों से कितने रुपये मिलेंगे?',
        steps: ['बेन की स्ट्रॉबेरी', 'मिया की इनकी आधी हैं', 'सारी स्ट्रॉबेरी', 'जैम के डिब्बे', 'डिब्बों के रुपये'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Ana culege 16 căpșuni. Ben culege cu 20 mai multe decât Ana. Sunt de două ori mai multe decât culege Mia. Din toate fac gem. Pentru un borcan sunt necesare 7 căpșuni, iar un borcan costă 4 lei. Câți lei primesc pe toate borcanele?',
        steps: ['Căpșunile culese de Ben', 'Mia culege jumătate din ele', 'Toate căpșunile', 'Borcanele de gem', 'Banii pe borcane'],
        unit: 'lei',
    },
    de: {
        text: 'Ana pflückt 16 Erdbeeren. Ben pflückt 20 mehr als Ana. Das sind doppelt so viele, wie Mia pflückt. Aus allen kochen sie Marmelade. Für ein Glas braucht man 7 Erdbeeren, und ein Glas kostet 4 Euro. Wie viel Geld bekommen sie für alle Gläser?',
        steps: ['Erdbeeren von Ben', 'Mia pflückt die Hälfte davon', 'Alle Erdbeeren', 'Gläser Marmelade', 'Geld für die Gläser'],
        unit: 'Euro',
    },
};
