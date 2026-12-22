// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4491.
export default {
    sums: ['8 x 60 = 480', '480 : 40 = 12', '12 x 3 = 36'],
    en: {
        text: 'Nina learns the piano. She plays 60 notes a minute and makes 3 mistakes in every 40 notes. How many mistakes does she make in 8 minutes?',
        steps: ['Notes in 8 minutes', 'Groups of 40 notes', '3 mistakes in each group'],
        unit: 'mistakes',
    },
    zh: {
        text: '妮娜学钢琴。她每分钟弹60个音，每40个音弹错3个。8分钟里她弹错多少个？',
        steps: ['8分钟弹的音', '40个音一组，有几组', '每组错3个'],
        unit: '个错',
    },
    es: {
        text: 'Nina aprende piano. Toca 60 notas por minuto y hace 3 errores cada 40 notas. ¿Cuántos errores hace en 8 minutos?',
        steps: ['Notas en 8 minutos', 'Grupos de 40 notas', '3 errores en cada grupo'],
        unit: 'errores',
    },
    hi: {
        text: 'नीना पियानो सीखती है। वह एक मिनट में 60 सुर बजाती है और हर 40 सुरों में 3 गलतियाँ करती है। 8 मिनट में वह कितनी गलतियाँ करती है?',
        steps: ['8 मिनट के सुर', '40 सुरों के समूह', 'हर समूह में 3 गलतियाँ'],
        unit: 'गलतियाँ',
    },
    ro: {
        text: 'Nina învață să cânte la pian. Cântă 60 de note pe minut și face 3 greșeli la fiecare 40 de note. Câte greșeli face în 8 minute?',
        steps: ['Notele din 8 minute', 'Grupele de 40 de note', '3 greșeli la fiecare grupă'],
        unit: 'greșeli',
    },
    de: {
        text: 'Nina lernt Klavier. Sie spielt 60 Töne pro Minute und macht bei je 40 Tönen 3 Fehler. Wie viele Fehler macht sie in 8 Minuten?',
        steps: ['Töne in 8 Minuten', 'Gruppen mit 40 Tönen', '3 Fehler in jeder Gruppe'],
        unit: 'Fehler',
    },
};
