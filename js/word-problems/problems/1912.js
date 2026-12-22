// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1912.
export default {
    sums: ['12 + 8 = 20', '6 + 24 = 30', '30 : 2 = 15', '20 + 15 = 35'],
    en: {
        text: 'Ana has 12 balloons and gets 8 more. Tom has 6 balloons and gets 24 more, but then half of his balloons pop. How many balloons do they have together?',
        steps: ['Balloons Ana has', 'Balloons Tom has at first', 'Tom\'s balloons that are left', 'Both together'],
        unit: 'balloons',
    },
    zh: {
        text: '安娜有12个气球，又得到8个。汤姆有6个气球，又得到24个，可是后来他的气球破了一半。他们一共有多少个气球？',
        steps: ['安娜的气球', '汤姆原来的气球', '汤姆剩下的气球', '两人一共'],
        unit: '个气球',
    },
    es: {
        text: 'Ana tiene 12 globos y recibe 8 más. Tom tiene 6 globos y recibe 24 más, pero luego se le explota la mitad. ¿Cuántos globos tienen juntos?',
        steps: ['Globos de Ana', 'Globos de Tom al principio', 'Globos que le quedan a Tom', 'Los dos juntos'],
        unit: 'globos',
    },
    hi: {
        text: 'आना के पास 12 गुब्बारे हैं और उसे 8 और मिलते हैं। टॉम के पास 6 गुब्बारे हैं और उसे 24 और मिलते हैं, पर फिर उसके आधे गुब्बारे फूट जाते हैं। दोनों के पास मिलाकर कितने गुब्बारे हैं?',
        steps: ['आना के गुब्बारे', 'टॉम के पहले गुब्बारे', 'टॉम के बचे गुब्बारे', 'दोनों मिलाकर'],
        unit: 'गुब्बारे',
    },
    ro: {
        text: 'Ana are 12 baloane și mai primește 8. Tom are 6 baloane și mai primește 24, dar apoi jumătate din baloanele lui se sparg. Câte baloane au împreună?',
        steps: ['Baloanele Anei', 'Baloanele lui Tom la început', 'Baloanele rămase lui Tom', 'Amândoi împreună'],
        unit: 'baloane',
    },
    de: {
        text: 'Ana hat 12 Luftballons und bekommt noch 8. Tom hat 6 Luftballons und bekommt noch 24, aber dann platzt die Hälfte seiner Luftballons. Wie viele Luftballons haben sie zusammen?',
        steps: ['Luftballons von Ana', 'Luftballons von Tom am Anfang', 'Toms Luftballons, die übrig sind', 'Beide zusammen'],
        unit: 'Luftballons',
    },
};
