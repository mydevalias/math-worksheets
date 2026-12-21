export default {
    language: 'Română',
    pageTitle: 'Cum se rezolvă',
    back: 'Înapoi la fișele de lucru',
    signs: 'Pe fișele noastre, x înseamnă „ori”, iar : înseamnă „împărțit la”.',
    watchOut: 'Atenție!',
    tryIt: 'Acum e rândul tău',
    showSolution: 'Arată rezolvarea',
    another: 'Alt exercițiu',
    topics: {
        expressions: {
            title: 'Ce fac mai întâi?',
            idea: 'Întâi pui șosetele, apoi pantofii. Și calculele au o ordine: întâi parantezele, apoi x și :, iar la sfârșit + și -. Dacă două sunt la fel de puternice, mergi de la stânga la dreapta.',
            examples: [
                ['Întâi paranteza. Ea spune: „Eu sunt prima!”', 'Apoi x și :', 'La sfârșit, + și -'],
                ['Sunt multe paranteze? Începe cu cutia cea mai mică, cea din mijloc: ( )', 'Apoi cutia din jurul ei: [ ]. Și înăuntru, x se face înainte de -', 'Apoi cutia cea mai mare: { }', 'Nu mai sunt paranteze. Termină calculul!'],
                ['Un 2 mic, scris sus, înseamnă: numărul ori el însuși.', 'Un 3 mic, scris sus, înseamnă: folosește numărul de trei ori.', '√ întreabă: ce număr ori el însuși face 9? Este 3. Pe acestea le faci înainte de x și :'],
            ],
            watch: 'Nu începe mereu din stânga! Aici, 4 x 5 se face primul.',
        },
        equations: {
            title: 'Găsește numărul secret a',
            idea: 'Litera a este un număr care s-a ascuns. Ca să îl găsești, mergi înapoi și desfă fiecare pas. + și - se desfac unul pe altul. La fel și x și :.',
            examples: [
                ['Ultimul pas a fost + 5. Desfă-l: scade 5.', 'Înainte a fost x 3. Desfă-l: împarte la 3. L-ai găsit, a este 7!', 'Verifică: pune 7 în locul lui a. Se potrivește!'],
            ],
            watch: 'Aici a este partea care a fost luată. Deci nu aduna! Fă 20 - 8.',
        },
        remainder: {
            title: 'Împărțirea cu rest',
            idea: 'Ai 47 de bomboane și 5 prieteni. Toți primesc la fel. S-ar putea să rămână câteva bomboane.',
            examples: [
                ['Dă-i fiecăruia câte 9. Ai folosit 45 de bomboane. Cu câte 10 ar fi 50: prea multe!', 'Numără ce a rămas: 2 bomboane.', 'Scrie 9 r 2. Litera r înseamnă „rest”, adică ce a rămas.'],
            ],
            watch: 'Așa este greșit: au rămas 7, dar sunt doar 5 prieteni. Fiecare mai poate primi una! Restul trebuie să fie mai mic decât numărul la care împarți.',
        },
        fractions: {
            title: 'O parte dintr-un număr',
            idea: 'Gândește-te la o pizza. Numărul de jos spune în câte părți egale o tai. Numărul de sus spune câte părți iei. Pe fișă, „3/4 of 20” înseamnă „3/4 din 20”.',
            examples: [
                ['Jos este 4: fă 4 părți egale. Fiecare parte este 5.', 'Sus este 3: ia 3 părți. Adică 15!'],
            ],
            watch: 'Împarte la numărul de jos, apoi înmulțește cu cel de sus. Nu le încurca!',
        },
        rounding: {
            title: 'Rotunjirea numerelor',
            idea: 'A rotunji înseamnă să mergi la cel mai apropiat număr ușor, ca și cum ai merge la cea mai apropiată stație de autobuz. Pe fișă, „to the nearest 10” înseamnă „la cea mai apropiată zece”, iar cu 100, „la cea mai apropiată sută”.',
            examples: [
                ['47 stă între 40 și 50.', 'Uită-te la ultima cifră: 7. Este 5 sau mai mare, deci urci la 50.'],
                ['4738 stă între 4700 și 4800.', 'Pentru sute, uită-te la cifra următoare, cea a zecilor: 3. Este mai mică decât 5, deci cobori la 4700.'],
            ],
            watch: 'Este chiar la mijloc? Atunci urcăm!',
        },
        roman: {
            title: 'Cifrele romane',
            idea: 'Demult, romanii scriau numerele cu litere. Fiecare literă are o valoare. Învață literele, apoi pune-le împreună. Pe fișă, „in Roman numerals” înseamnă „cu cifre romane”.',
            examples: [
                ['O literă care valorează mai puțin vine după una care valorează mai mult? Adună.', 'O literă care valorează mai puțin vine înaintea uneia care valorează mai mult? Scade.', 'Ca să scrii un număr, întâi desparte-l: 40 și 7. Scrie fiecare parte, apoi unește-le.'],
            ],
            watch: 'Nu scrie niciodată aceeași literă de patru ori. 4 este IV, nu IIII.',
        },
    },
};
