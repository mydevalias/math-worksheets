// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4278.
export default {
    sums: ['2000 : 2 = 1000', '500 x 2 = 1000', '200 - 50 = 150', '20 + 5 = 25', '1000 + 1000 + 150 + 25 = 2175'],
    en: {
        text: 'An old city has 2000 shops, 500 clinics, 200 schools and 20 police stations. A new city gets half as many shops, twice as many clinics, 50 fewer schools and 5 more police stations. How many of these buildings does the new city have?',
        steps: ['Shops', 'Clinics', 'Schools', 'Police stations', 'All the buildings'],
        unit: 'buildings',
    },
    zh: {
        text: '老城有2000家商店、500家诊所、200所学校和20个警察局。新城的商店是老城的一半，诊所是老城的两倍，学校少50所，警察局多5个。新城一共有多少座这样的建筑？',
        steps: ['商店', '诊所', '学校', '警察局', '所有的建筑'],
        unit: '座建筑',
    },
    es: {
        text: 'Una ciudad antigua tiene 2000 tiendas, 500 clínicas, 200 colegios y 20 comisarías. Una ciudad nueva tiene la mitad de tiendas, el doble de clínicas, 50 colegios menos y 5 comisarías más. ¿Cuántos de estos edificios tiene la ciudad nueva?',
        steps: ['Tiendas', 'Clínicas', 'Colegios', 'Comisarías', 'Todos los edificios'],
        unit: 'edificios',
    },
    hi: {
        text: 'एक पुराने शहर में 2000 दुकानें, 500 अस्पताल, 200 स्कूल और 20 थाने हैं। एक नए शहर में आधी दुकानें, दुगुने अस्पताल, 50 कम स्कूल और 5 ज़्यादा थाने हैं। नए शहर में ऐसी कुल कितनी इमारतें हैं?',
        steps: ['दुकानें', 'अस्पताल', 'स्कूल', 'थाने', 'सारी इमारतें'],
        unit: 'इमारतें',
    },
    ro: {
        text: 'Un oraș vechi are 2000 de magazine, 500 de clinici, 200 de școli și 20 de secții de poliție. Un oraș nou are jumătate din numărul de magazine, de două ori mai multe clinici, cu 50 mai puține școli și cu 5 mai multe secții de poliție. Câte astfel de clădiri are orașul nou?',
        steps: ['Magazinele', 'Clinicile', 'Școlile', 'Secțiile de poliție', 'Toate clădirile'],
        unit: 'clădiri',
    },
    de: {
        text: 'Eine alte Stadt hat 2000 Läden, 500 Arztpraxen, 200 Schulen und 20 Polizeiwachen. Eine neue Stadt bekommt halb so viele Läden, doppelt so viele Arztpraxen, 50 Schulen weniger und 5 Polizeiwachen mehr. Wie viele dieser Gebäude hat die neue Stadt?',
        steps: ['Läden', 'Arztpraxen', 'Schulen', 'Polizeiwachen', 'Alle Gebäude'],
        unit: 'Gebäude',
    },
};
