/**
 * TECHVISION AI - QURILMALAR BILIMLAR BAZASI
 * Texnikaga oid qurilmalarning to'liq tavsifi, vazifasi, tuzilishi va xarakteristikalari
 */

const DEVICES_DATABASE = [
  {
    id: "arduino_uno",
    name: "Arduino Uno",
    category: "Mikrokontrollerlar va Robototexnika",
    en_name: "Arduino Uno R3",
    icon: "🔌",
    summary: "Elektronika, avtomatika va robototexnika loyihalarini yaratish uchun ochiq kodli mikrokontroller platasi.",
    purpose: "Datchiklardan (harorat, yorug'lik, masofa va b.) signallarni qabul qilib, ularni dastur bo'yicha qayta ishlaydi va ijro mexanizmlariga (motorlar, svetodiodlar, relelar, displeylar) buyruq beradi. Robotlar va aqlli tizimlarning 'miyasi' hisoblanadi.",
    how_it_works: "Kompyuterda Arduino IDE dasturida C/C++ tilida yozilgan dasturiy kod USB orqali mikrokontrollerning flesh-xotirasiga yuklanadi. Mikrokontroller kirish pinlaridagi kuchlanishni o'qiydi (0V yoki 5V, yoki analog qiymat) va shartlarga binoan chiqish pinlariga tok uzatadi.",
    structure: [
      { part: "ATmega328P Mikrokontrolleri", desc: "Plataning asosiy 8-bitli hisoblash miyasi. 32 KB flesh-xotira, 2 KB SRAM va 16 MHz chastotaga ega." },
      { part: "USB B-type Porti", desc: "Kompyuter bilan ulanish, dasturni yuklash va platani 5V quvvat bilan ta'minlash uchun." },
      { part: "Tashqi quvvat manbai uyasi (DC Barrel Jack)", desc: "7V dan 12V gacha bo'lgan tashqi adapter yoki batareya ulash uchun." },
      { part: "Voltaj stabilizatori (Voltage Regulator)", desc: "Kiruvchi yuqori kuchlanishni barqaror 5V va 3.3V ga pasaytirib beradi." },
      { part: "Raqamli Kirish/Chiqish Pinlari (0 - 13)", desc: "Datchiklar va mexanizmlarni ulash uchun 14 ta raqamli pin (shulardan 6 tasi PWM chiqishini qo'llab-quvvatlaydi)." },
      { part: "Analog Kirish Pinlari (A0 - A5)", desc: "0 dan 5V gacha bo'lgan o'zgaruvchan analog signallarni (masalan, fotorezistor, potentsiometr) o'lchash uchun 10-bitli ADC pinlar." },
      { part: "Kvars rezonatori (16 MHz Crystal)", desc: "Mikrokontrollerning takt chastotasini va vaqt hisobini aniq ta'minlaydi." },
      { part: "Qayta yuklash tugmasi (Reset Button)", desc: "Mikrokontrollerdagi dasturni boshidan qayta ishga tushirish uchun." }
    ],
    specs: {
      "Mikrokontroller": "ATmega328P",
      "Ishchi kuchlanishi": "5V",
      "Tavsiya etilgan kirish kuchlanishi": "7-12V",
      "Raqamli I/O pinlar": "14 ta (6 tasi PWM)",
      "Analog kirish pinlar": "6 ta",
      "Flesh xotira": "32 KB (0.5 KB bootloader)",
      "Takt chastotasi": "16 MHz"
    },
    applications: "Robototexnika, aqlli uy tizimlari, ob-havo stansiyalari, avtomatlashtirilgan sug'orish tizimlari, o'quv dasturlari va IoT qurilmalari prototiplari.",
    wiring: "Kompyuterga standart USB B kabeli orqali ulanadi. Tashqi datchiklar uchun: VCC -> 5V, GND -> GND, Raqamli signallar -> D0-D13, Analog sensorlar -> A0-A5 pinlariga.",
    code_sample: `// Arduino Uno - Platadagi LEDni o'chirib-yoqish (Blink)
void setup() {
  pinMode(13, OUTPUT); // 13-raqamli pindagi LED
}

void loop() {
  digitalWrite(13, HIGH); // LEDni yoqish
  delay(1000);            // 1 soniya kutish
  digitalWrite(13, LOW);  // LEDni o'chirish
  delay(1000);            // 1 soniya kutish
}`,
    keywords: ["arduino", "uno", "atmega328", "microcontroller", "robotics", "plata", "blue board"]
  },
  {
    id: "raspberry_pi",
    name: "Raspberry Pi",
    category: "Mikrokompyuterlar",
    en_name: "Raspberry Pi Single-Board Computer",
    icon: "🍓",
    summary: "Kredit kartasi o'lchamidagi to'laqonli bir platalik kompyuter (Single-board computer).",
    purpose: "Oddiy shaxsiy kompyuter bajaradigan barcha vazifalarni: internetda ishlash, dasturlash, video ko'rish, server sifatida ishlash hamda elektronika va datchiklarni GPIO pinlari orqali bevosita boshqarish vazifasini bajaradi.",
    how_it_works: "MicroSD kartaga o'rnatilgan Linux (Raspberry Pi OS, Ubuntu) operatsion tizimi orqali yuklanadi. ARM arxitekturasidagi ko'p yadroli protsessor dasturlarni mustaqil kompyuter sifatida ishga tushiradi.",
    structure: [
      { part: "Broadcom ARM Protsessori (SoC)", desc: "Grafik protsessor (GPU) va markaziy hisoblash yadrolarini (CPU) birlashtirgan quvvatli chip." },
      { part: "LPDDR4 Operativ xotira (RAM)", desc: "1GB dan 8GB gacha bo'lgan tezkor xotira." },
      { part: "40 pinli GPIO shinasi", desc: "Tashqi sensorlar, LEDlar, motorlar va boshqa elektron komponentlarni dastur orqali boshqarish portlari." },
      { part: "HDMI / Micro-HDMI portlari", desc: "Monitor yoki televizorga 4K formatgacha video va audio chiqarish uchun." },
      { part: "USB 2.0 va USB 3.0 portlari", desc: "Klaviatura, sichqoncha, fleshka yoki tashqi disklarni ulash uchun." },
      { part: "Gigabit Ethernet va Wi-Fi/Bluetooth moduli", desc: "Internet va simsiz tarmoqqa to'g'ridan-to'g'ri ulanish vositasi." },
      { part: "USB-C Quvvat porti", desc: "5V 3A quvvat ta'minoti kiritish uchun." },
      { part: "Kamera (CSI) va Displey (DSI) razyomlari", desc: "Raspberry Pi maxsus kameralari va sensorli ekranlarini ulash lentali shinalari." }
    ],
    specs: {
      "Protsessor": "Quad-core ARM Cortex-A72 @ 1.5-1.8 GHz",
      "RAM": "2GB / 4GB / 8GB LPDDR4",
      "Tarmoq": "Gigabit Ethernet, Wi-Fi 2.4/5GHz, Bluetooth 5.0",
      "Operatsion tizim": "Raspberry Pi OS, Linux, Android",
      "Quvvat": "5V / 3A USB-C orqali"
    },
    applications: "Sun'iy intellekt va kompyuter ko'rish, web-server, media markaz (Kodi), avtomatlashtirilgan nazorat tizimlari, dronlar va aqlli uy boshqaruv markazi.",
    keywords: ["raspberry", "pi", "rpi", "raspi", "single board computer", "mini pc", "arm"]
  },
  {
    id: "motherboard",
    name: "Ona plata (Motherboard)",
    category: "Kompyuter jihozlari",
    en_name: "Computer Motherboard / Mainboard",
    icon: "🖲️",
    summary: "Kompyuterning barcha ichki qismlarini birlashtiruvchi va ular o'rtasida ma'lumot almashinuvini ta'minlovchi bosh plata.",
    purpose: "Protsessor, tezkor xotira, videokarta, qattiq disklar va kiritish-chiqarish qurilmalarini bir tizimga bog'laydi, ularga elektr toki taqsimlaydi va o'zaro yuqori tezlikda aloqa qilishini boshqaradi.",
    how_it_works: "Plata qatlamlariga yotqizilgan yuzlab mis o'tkazgich yo'llari (shinalar) orqali elektr va ma'lumot signallari uzatiladi. Chipset barcha komponentlar ma'lumot almashish tezligi va tartibini muvofiqlashtiradi.",
    structure: [
      { part: "CPU Soketi (Socket)", desc: "Markaziy protsessor (Intel yoki AMD) o'rnatiladigan maxsus uyasi." },
      { part: "RAM Slotlari (DIMM)", desc: "DDR4 yoki DDR5 tezkor xotira modullari ulanadigan joylar." },
      { part: "Chipset (Shimoliy va Janubiy ko'prik vazifasi)", desc: "Protsessor, xotira va tashqi qurilmalar o'rtasidagi ma'lumot oqimini tartibga soluvchi boshqaruv chipi." },
      { part: "PCI Express (PCIe) slotlari", desc: "Videokartalar, tovush kartalari va tarmoq adapterlarini ulash uchun yuqori tezlikdagi shinalar." },
      { part: "M.2 va SATA portlari", desc: "Tezkor NVMe SSD va qattiq disklarni (HDD) ulovchi ma'lumot portlari." },
      { part: "VRM (Voltage Regulator Module)", desc: "Protsessorga kerakli bo'lgan toza va barqaror past kuchlanishni beruvchi drossel, kondensator va mosfetlar zanjiri." },
      { part: "BIOS / UEFI mikrosxemasi va CR2032 batareyasi", desc: "Kompyuter yoqilganda birlamchi yuklashni amalga oshiradi va vaqt/sozlamalarni eslab qoladi." },
      { part: "Orqa panel (I/O Shield)", desc: "USB, HDMI, Ethernet, audio ulagichlar joylashgan tashqi panel." }
    ],
    specs: {
      "Form-faktorlar": "ATX, Micro-ATX, Mini-ITX, E-ATX",
      "Soket turlari": "LGA1700, AM4, AM5, LGA1200",
      "Xotira qo'llab-quvvatlashi": "DDR4 / DDR5 (128GB+ gacha)",
      "Shinalar": "PCIe 4.0 / PCIe 5.0, SATA 3, USB 3.2 / USB 4"
    },
    applications: "Shaxsiy kompyuterlar, serverlar, noutbuklar va ish stansiyalari.",
    keywords: ["motherboard", "ona plata", "mainboard", "asus", "gigabyte", "msi", "pcb"]
  },
  {
    id: "cpu",
    name: "Markaziy Protsessor (CPU)",
    category: "Kompyuter jihozlari",
    en_name: "Central Processing Unit (CPU)",
    icon: "🔲",
    summary: "Kompyuterning barcha matematik, mantiqiy amallarini va dasturiy buyruqlarini bajaruvchi bosh hisoblash organi.",
    purpose: "Operatsion tizim va dasturlardan kelayotgan buyruqlarni sekundiga milliardlab marta bajaradi, axborotlarni qayta ishlaydi va tizimning umumiy ishlash tezligini belgilaydi.",
    how_it_works: "Nanometr o'lchamidagi milliardlab tranzistorlar 0 va 1 (ikkilik sanoq tizimi) holatida tezkor almashinish orqali hisob-kitob qiladi. Fetch-Decode-Execute (Olish - Deshifrlash - Bajarish) sikli asosida ishlaydi.",
    structure: [
      { part: "Hisoblash Yadrolari (Cores)", desc: "Mustaqil parallel hisob-kitoblarni bajaruvchi jismoniy yadrolar." },
      { part: "Kesh-xotira (L1, L2, L3 Cache)", desc: "Eng ko'p ishlatiladigan buyruqlarni saqlovchi o'ta tezkor ichki xotira." },
      { part: "Arifmetik-mantiqiy qurilma (ALU)", desc: "Qo'shish, ayirish, mantiqiy 'VA', 'YOKI' kabi asosiy operatsiyalarni bajaruvchi blok." },
      { part: "Boshqaruv qurilmasi (Control Unit)", desc: "Xotiradan buyruqlarni o'qib, boshqa bloklarga ko'rsatmalar taqsimlaydi." },
      { part: "Issiqlik tarqatuvchi qopqoq (IHS)", desc: "Protsessor kristalini himoyalovchi va kulerga issiqlik o'tkazuvchi metall qobiq." },
      { part: "Kontakt oyoqchalari (PGA) yoki yostiqchalari (LGA)", desc: "Ona plata bilan elektr aloqasini o'rnatuvchi yuzlab tilla suvi yugurtirilgan kontaktlar." }
    ],
    specs: {
      "Arxitektura": "x86-64 (Intel, AMD) yoki ARM (Apple M, Qualcomm)",
      "Yadrolar soni": "2 dan 64+ yadrogacha",
      "Takt chastotasi": "2.5 GHz dan 6.0 GHz gacha",
      "Texnologik jarayon": "3nm, 5nm, 7nm, 10nm",
      "TDP (Issiqlik ajratish)": "15W - 250W"
    },
    applications: "Kompyuterlar, smartfonlar, sun'iy yo'ldoshlar, robotlar, serverlar va raqamli elektronika.",
    keywords: ["cpu", "protsessor", "intel", "amd", "core i7", "ryzen", "chip"]
  },
  {
    id: "ram",
    name: "Operativ xotira (RAM)",
    category: "Kompyuter jihozlari",
    en_name: "Random Access Memory (RAM)",
    icon: "🎛️",
    summary: "Hozirda ishlab turgan dasturlar va tizim ma'lumotlarini vaqtinchalik saqlaydigan o'ta tezkor xotira platasi.",
    purpose: "Protsessorga kerak bo'lgan ma'lumotlarni qattiq diskdan (HDD/SSD) ancha tez yetkazib berish. Kompyuter o'chirilganda undagi barcha ma'lumotlar o'chib ketadi (energiya bog'liq xotira).",
    how_it_works: "Har bir xotira yacheykasi bitta tranzistor va mikroskopik kondensatordan iborat. Kondensatorda zaryad borligi '1', yo'qligi '0' degani. Zaryad tez yo'qolganligi uchun xotira har soniyada minglab marta yangilanadi (Dynamic RAM).",
    structure: [
      { part: "DRAM Xotira kristallari (BGA chiplari)", desc: "Ma'lumotlar bitlarini saqlovchi qora kremniy mikrosxemalar." },
      { part: "SPD (Serial Presence Detect) chipi", desc: "Xotira hajmi, chastotasi va tayminglari haqidagi texnik ma'lumotni BIOSga uzatuvchi kichik chip." },
      { part: "Oltin qoplangan kontaktlar (Gold fingers)", desc: "Ona platadagi slotga o'tirib, signallarni xatosiz o'tkazuvchi kontakt qatori." },
      { part: "Radiator (Heat Spreader)", desc: "Yuqori chastotada qizigan xotira chiplarini sovutuvchi alyuminiy korpus." },
      { part: "Ko'p qatlamli bosma plata (PCB)", desc: "Chiplar va kontaktlarni birlashtiruvchi yuqori chastotali elektron plata." }
    ],
    specs: {
      "Standartlar": "DDR3, DDR4, DDR5, LPDDR5",
      "Hajmlar": "4GB, 8GB, 16GB, 32GB, 64GB",
      "Tezlik (Chastota)": "2400 MHz dan 7200+ MHz gacha",
      "Kuchlanish": "1.1V - 1.35V"
    },
    applications: "Kompyuterlar, smartfonlar, o'yin konsollari, planshetlar va serverlar.",
    keywords: ["ram", "operativ xotira", "ddr4", "ddr5", "memory", "corsair", "kingston"]
  },
  {
    id: "gpu",
    name: "Videokarta (GPU)",
    category: "Kompyuter jihozlari",
    en_name: "Graphics Processing Unit (GPU / Video Card)",
    icon: "🎮",
    summary: "Grafik tasvirlarni, 3D modellarni, videolarni va sun'iy intellekt hisob-kitoblarini qayta ishlovchi quvvatli apparat vositasi.",
    purpose: "Monitorga tasvir chiqarish, zamonaviy 3D o'yinlar fizikasi va renderini amalga oshirish hamda neyron tarmoqlar (AI, Deep Learning) matritsa hisoblarini millionlab mayda yadrolar yordamida parallel bajarish.",
    how_it_works: "Protsessordan farqli ravishda minglab sodda hisoblash oqimlariga (CUDA yoki Stream Processors) ega. U bir vaqtning o'zida ekrandagi millionlab piksellarni rangini hisoblab chiqadi.",
    structure: [
      { part: "Grafik protsessor (GPU Die)", desc: "Milliardlab tranzistorlarga ega bo'lgan asosiy hisoblash kristali." },
      { part: "VRAM (Video RAM - GDDR6/GDDR6X)", desc: "Teksturalar va kadrlar buferini saqlovchi ultra yuqori tezlikdagi video xotira." },
      { part: "Sovutish tizimi (Kulerlar va mis trubkalar)", desc: "Kuchli qizishni bartaraf etuvchi massiv radiator va ventilyatorlar." },
      { part: "PCIe x16 ulagichi", desc: "Ona plataga ulanib, sekundiga o'nlab gigabayt ma'lumot almashuvchi shina." },
      { part: "Qo'shimcha quvvat ulagichlari (8-pin / 12VHPWR)", desc: "Blok pitaniyadan 150W dan 450W gacha elektr quvvatini qabul qilish uyalari." },
      { part: "Video chiqish portlari (HDMI, DisplayPort)", desc: "Monitorda 4K/8K tasvir ko'rsatish portlari." }
    ],
    specs: {
      "Xotira hajmi": "4GB dan 24GB+ GDDR6X gacha",
      "Shina kengligi": "128-bit, 192-bit, 256-bit, 384-bit",
      "Asosiy ishlab chiqaruvchilar": "NVIDIA (GeForce RTX), AMD (Radeon RX), Intel (Arc)",
      "Quvvat iste'moli": "75W - 450W"
    },
    applications: "3D animatsiya, kompyuter o'yinlari, videoni montaj qilish (Premier Pro, DaVinci), AI neyron tarmoqlarni o'qitish va 3D modellashtirish.",
    keywords: ["gpu", "videokarta", "graphics card", "nvidia", "rtx", "geforce", "radeon"]
  },
  {
    id: "multimeter",
    name: "Raqamli Multimetr (Tester)",
    category: "O'lchov va Ta'mirlash uskunalari",
    en_name: "Digital Multimeter (DMM)",
    icon: "📟",
    summary: "Elektr zanjirlarining asosiy parametrlarini o'lchovchi universal ko'p funksiyali raqamli asbob.",
    purpose: "Kuchlanish (Volt), tok kuchi (Amper), qarshilik (Om), elektr zanjirining butunligini (prozvonka), diodlarni va kondensatorlar sig'imini tekshirish uchun xizmat qiladi.",
    how_it_works: "O'lchanayotgan analog signal ichki aniq rezistorli bo'lgichlar va o'lchov shunti orqali o'tadi. So'ngra ADC (Analog-raqamli o'zgartirgich) mikrosxemasi uni raqamli qiymatga aylantirib, ekranda ko'rsatadi.",
    structure: [
      { part: "Raqamli LCD Displey", desc: "O'lchangan ko'rsatkichlarni raqam va o'lchov birliklari bilan aniq aks ettiruvchi ekran." },
      { part: "Aylanma tanlash kommutatori (Rotary Switch)", desc: "O'lchanadigan parametrni (V~, V=, A, Ω, F, Diod, Prozvonka) va diapazonni tanlash murvati." },
      { part: "COM uyasi (Qora shchup)", desc: "Umumiy zamin (Ground / Minus) shchupi ulanadigan asosiy teshik." },
      { part: "V/Ω/mA uyasi (Qizil shchup)", desc: "Kuchlanish, qarshilik, chastota va kichik toklarni o'lchovchi teshik." },
      { part: "10A / 20A maxsus uyasi", desc: "Katta toklarni o'lchashda maxsus past qarshilikli ichki shunt orqali ulanadigan xavfsizlik uyasi." },
      { part: "Ichki himoya predoxraniteli (Fuse)", desc: "Noto'g'ri o'lchash yoki qisqa tutashuvda asbob mikrosxemasini yonishdan saqlovchi eruvchan saqlagich." }
    ],
    specs: {
      "O'lchov diapazonlari": "DC Volt: 200mV - 1000V, AC Volt: 200V - 750V, Tok: 2mA - 10A, Qarshilik: 200Ω - 20MΩ",
      "Xususiyatlari": "Akustik prozvonka (buzzer), diod tekshirish, batareya quvvati indikatori",
      "Quvvat ta'minoti": "9V Krona batareyasi yoki 2x AAA"
    },
    applications: "Elektron platalarni ta'mirlash, avtomobil elektr tizimi diagnostikasi, uydagi simlarni tekshirish va fizika laboratoriyalari.",
    keywords: ["multimeter", "tester", "ommetr", "voltmetr", "multimetr", "dmm", "ampermetr"]
  },
  {
    id: "soldering_iron",
    name: "Kavsharlagich (Payalnik)",
    category: "O'lchov va Ta'mirlash uskunalari",
    en_name: "Soldering Iron / Station",
    icon: "🔥",
    summary: "Elektron komponentlarni platalarga metall qotishmasi (qalay) orqali elektr va mexanik jihatdan mustahkam biriktiruvchi asbob.",
    purpose: "Rezistorlar, tranzistorlar, simlar va mikrosxemalarni bosma platalarga (PCB) kavsharlash (lehimlash) yoki ularni eritib ajratib olish (desoldering).",
    how_it_works: "Elektr toki ichki nixrom yoki keramika spiralidan o'tganda yuqori qarshilik tufayli kuchli issiqlik ajraladi. Bu issiqlik mis/metall uchlikka (jalo) uzatilib, 300°C - 400°C gacha qiziydi va qalayni (erish harorati ~183-220°C) eritadi.",
    structure: [
      { part: "Qizdiruvchi element (Keramika yoki spiral)", desc: "Elektr energiyasini issiqlikka aylantiruvchi yadro." },
      { part: "Uchlik (Jalo / Tip)", desc: "Qalay va flyusni ushlab turuvchi, detalga issiqlikni yetkazuvchi o'tkir metall uchi." },
      { part: "Harorat sensori (Termopara)", desc: "Zamonaviy payalniklarda haroratni aniq nazorat qilib turuvchi datchik." },
      { part: "Issiqlikka chidamli tutqich", desc: "Usta qo'li kuymasligi uchun ebonit yoki silikondan yasalgan izolyatsion dasta." },
      { part: "Haroratni boshqarish mikrosxemasi", desc: "Belgilangan haroratni doimiy bir me'yorda saqlab turuvchi regulyator." }
    ],
    specs: {
      "Quvvati": "40W - 100W (Oddiy), 65W - 120W (Smart / USB-C PD)",
      "Ishchi harorati": "150°C dan 450°C gacha",
      "Qizish vaqti": "8 - 15 soniya (Keramik uchliklarda)"
    },
    applications: "Radioelektronika, mikrosxemalarni o'rnatish, maishiy texnikani tuzatish, simlarni ulash.",
    keywords: ["payalnik", "soldering iron", "kavsharlagich", "lehim", "qalay", "soldering station"]
  },
  {
    id: "oscilloscope",
    name: "Raqamli Ossillograf",
    category: "O'lchov va Ta'mirlash uskunalari",
    en_name: "Digital Storage Oscilloscope (DSO)",
    icon: "📈",
    summary: "Elektr signallarining vaqt bo'yicha o'zgarish shaklini, chastotasi va amplitudasini grafik ko'rinishda aks ettiruvchi murakkab laboratoriya asbobi.",
    purpose: "Zanjirdagi signallarning impulslari, to'lqin shakli (sinusoida, to'rtburchak, arra shakli), shovqinlar, chastota va kechikishlarni ko'z bilan ko'rib tahlil qilish imkonini beradi.",
    how_it_works: "Shchup orqali kelayotgan signal kuchaytirgichdan o'tib, yuqori tezlikdagi ADC tomonidan soniyasiga milliardlab marta raqamlanadi va ekranda X (vaqt) va Y (kuchlanish) o'qlari bo'ylab chiziladi.",
    structure: [
      { part: "Rangli Displey", desc: "Signallarning to'lqin shaklini va o'lchov parametrlarini (Vpp, RMS, Frequency) ko'rsatuvchi ekran." },
      { part: "BNC Kirish Kanallari (CH1, CH2)", desc: "Koaksial o'lchov shchuplarini ulash uchun himoyalangan razyomlar." },
      { part: "Vaqt masshtabi bloki (Horizontal / Timebase)", desc: "Gorizontal o'qdagi vaqt qadamini (sekund, millisekund, mikrosekund) sozlash tugmalari." },
      { part: "Kuchlanish masshtabi bloki (Vertical / Volts/Div)", desc: "Vertikal o'qdagi kuchlanish bo'linmasini sozlash bloki." },
      { part: "Sinxronizatsiya bloki (Trigger)", desc: "Davriy signallarni ekranda to'xtatib, qo'zg'almas holatda ushlab turish mexanizmi." }
    ],
    specs: {
      "O'tkazish polosasi": "50 MHz dan 500+ MHz gacha",
      "Diskretlash tezligi (Sampling Rate)": "1 GSa/s (Gigasampl sekundiga)",
      "Kanallar soni": "2 yoki 4 ta kanal"
    },
    applications: "Mikrokontroller protokollarini (SPI, I2C, UART) tekshirish, yuqori chastotali generatorlarni sozlash va audio tizimlarni diagnostika qilish.",
    keywords: ["oscilloscope", "ossillograf", "dso", "signal generator", "wave", "tektronix", "rigol"]
  },
  {
    id: "resistor",
    name: "Rezistor (Qarshilik)",
    category: "Elektron komponentlar",
    en_name: "Resistor",
    icon: "〰️",
    summary: "Elektr zanjirida tok kuchini cheklovchi va kuchlanishni bo'lib beruvchi passiv elektron detal.",
    purpose: "Zanjirdagi sezgir elementlarga (masalan, svetodiodlar yoki tranzistorlar) ortiqcha tok borishiga yo'l qo'ymaydi, kuchlanish bo'lgich vazifasini bajaradi.",
    how_it_works: "Om qonuniga (I = U / R) binoan ishlaydi. Tok o'tkazuvchanligi past bo'lgan uglerod yoki metall qatlam orqali o'tayotgan elektronlar qarshilikka uchraydi va ortiqcha energiya issiqlik sifatida ajraladi.",
    structure: [
      { part: "Rezistiv qatlam (Uglerod yoki Metall plyonka)", desc: "Keramika o'zakka o'ralgan maxsus qarshilikka ega spiral qatlam." },
      { part: "Izolyatsion korpus", desc: "Himoyalovchi va issiqlikka chidamli lak yoki keramika qobig'i." },
      { part: "Rangli halqalar (Rangli markirovka)", desc: "Rezistorning qarshilik qiymatini (Om) va aniqlik xatosini (tolerantlik) ifodalovchi 4 yoki 5 ta rangli chiziq." },
      { part: "Metall kontakt oyoqchalari", desc: "Plataga kavsharlash uchun toza mis yoki qalaylangan kontaktlar." }
    ],
    specs: {
      "Qarshilik o'lchov birligi": "Om (Ω), kOm (kΩ), MOm (MΩ)",
      "Quvvati": "0.125W, 0.25W, 0.5W, 1W, 2W, 5W+",
      "Tolerantlik (aniqlik)": "±1%, ±5%, ±10%"
    },
    applications: "Deyarli 100% barcha elektron platalar, LED chiroqlar, kuchaytirgichlar, quvvat manbalari.",
    keywords: ["resistor", "qarshilik", "rezistor", "ohm", "om", "passive component"]
  },
  {
    id: "capacitor",
    name: "Kondensator",
    category: "Elektron komponentlar",
    en_name: "Capacitor",
    icon: "🔋",
    summary: "Elektr maydonida elektr zaryadini va energiyasini to'plash va kerak bo'lganda tezda qaytarib berish xususiyatiga ega element.",
    purpose: "Elektr manbalaridagi pulsatsiyalarni va shovqinlarni tekislash (filtr), o'zgaruvchan tok signallarini o'tkazib o'zgarmas tokni to'sish, chastota filtrlarini yaratish.",
    how_it_works: "Dielektrik (izolyator) modda bilan ajratilgan ikkita metall qoplama (obkladka)dan iborat. Zanjir ulanganda bir plastinada musbat, ikkinchisida manfiy zaryadlar yig'iladi.",
    structure: [
      { part: "Metall qoplamalar (Alyuminiy folga)", desc: "Elektr zaryadini yig'uvchi ikkita parallel o'tkazgich qatlam." },
      { part: "Dielektrik qatlam", desc: "Qoplamalar orasidagi qisqa tutashuvga yo'l qo'ymaydigan qog'oz, slyuda, keramika yoki elektrolit shimdirilgan qatlam." },
      { part: "Germetik germetizator va korpus", desc: "Elektrolit qurib qolmasligi uchun alyuminiy silindr idish." },
      { part: "Xavfsizlik klapani (Yuqori qismdagi xochsimon chiziq)", desc: "Kondensator haddan tashqari qizib ketganda portlamasdan bosimni zararsiz chiqarish uchun mo'ljallangan yoriq chiziqlar." }
    ],
    specs: {
      "Sig'im birligi": "Farad (F), mikrofarad (µF), nanofarad (nF), pikofarad (pF)",
      "Maksimal kuchlanish": "6.3V dan 450V+ gacha",
      "Turlari": "Elektrolitik (qutbli), Keramik (qutbsiz), Tantal, Polimer"
    },
    applications: "Blok pitaniyalar, audio kuchaytirgichlar, motorlarni yurgizish (start kondensatorlari), ona platalar.",
    keywords: ["capacitor", "kondensator", "farad", "elektrolit", "filtr", "cap"]
  },
  {
    id: "transistor",
    name: "Tranzistor (BJT / MOSFET)",
    category: "Elektron komponentlar",
    en_name: "Transistor (Bipolar / Field Effect)",
    icon: "🔀",
    summary: "Kichik elektr signali orqali katta tokni boshqaruvchi, kuchaytiruvchi yoki kalit rejimida uzib-ulovchi yarimo'tkazgichli asbob.",
    purpose: "Zamonaviy raqamli elektronikaning tamal toshi. Dvigatellarni yoqib-o'chirish, signallarni kuchaytirish va protsessorlar ichida mantiqiy 0 va 1 holatlarini hosil qilish.",
    how_it_works: "Kremniy yoki germaniy yarimo'tkazgichlarining p-n o'tishlariga asoslangan. Bipolyar tranzistorda bazaga berilgan kichik tok kollektor-emitter orasidagi katta tokni boshqaradi. MOSFETda esa zatvorga berilgan kuchlanish kanaldan tok o'tishini boshqaradi.",
    structure: [
      { part: "Baza / Zatvor (Base / Gate)", desc: "Tranzistorni ochuvchi yoki yopuvchi boshqaruv elektrod oyoqchasi." },
      { part: "Kollektor / Stok (Collector / Drain)", desc: "Asosiy ishchi tok kirib keladigan kontakt." },
      { part: "Emitter / Istok (Emitter / Source)", desc: "Tok chiqib ketadigan umumiy kontakt." },
      { part: "Yarimo'tkazgich kristali", desc: "P va N sohalar bilan legirlangan kremniy kristali." },
      { part: "Metall radiator maydoni", desc: "Quvvatli tranzistorlarda (TO-220 korpus) issiqlikni sovutgichga berish maydonchasi." }
    ],
    specs: {
      "Turlari": "BJT (NPN, PNP), MOSFET (N-kanal, P-kanal), IGBT",
      "Maksimal kuchlanish": "Vce / Vds (30V - 1000V+)",
      "Maksimal tok": "Bir necha mA dan 100A+ gacha"
    },
    applications: "Kompyuter mikrosxemalari, invertorlar, audio kuchaytirgichlar, quvvat manbalari.",
    keywords: ["transistor", "tranzistor", "mosfet", "npn", "pnp", "semiconductor", "igbt"]
  },
  {
    id: "esp32",
    name: "ESP32 Wi-Fi & Bluetooth Moduli",
    category: "Mikrokontrollerlar va Robototexnika",
    en_name: "ESP32 NodeMCU IoT Module",
    icon: "📡",
    summary: "O'rnatilgan Wi-Fi va Bluetooth aloqasiga ega, o'ta arzon va quvvatli 32-bitli IoT (Buyumlar interneti) mikrokontrolleri.",
    purpose: "Qurilmalarni internetga ulash, ma'lumotlarni bulutga (Cloud) uzatish, smartfon orqali masofadan boshqarish va simsiz datchiklar tarmog'ini yaratish.",
    how_it_works: "Xtensa 32-bitli ikkita yadroga ega. Wi-Fi moduli orqali HTTP, MQTT, WebSocket protokollarida ma'lumot almashadi. C/C++ (Arduino IDE) yoki MicroPython tillarida dasturlanadi.",
    structure: [
      { part: "ESP-WROOM-32 metall himoya qopqog'i", desc: "Mikrokontroller yadrosi va RF qismini elektromagnit xalaqitlardan himoyalovchi ekran." },
      { part: "Bosma Wi-Fi/Bluetooth antennasi", desc: "Plataning yuqori qismidagi zig-zag shaklidagi PCB antenna." },
      { part: "CP2102 yoki CH340 USB-UART chipi", desc: "Kompyuter bilan USB orqali dasturlash va muloqot o'rnatuvchi ko'prik." },
      { part: "MicroUSB / Type-C porti", desc: "Quvvat va proshivka yuklash uchun." },
      { part: "BOOT va EN (Enable) tugmalari", desc: "Platani proshivka rejimiga o'tkazish va qayta ishga tushirish (Reset) tugmalari." },
      { part: "Ko'p funksiyali GPIO oyoqchalari", desc: "ADC, DAC, PWM, I2C, SPI, UART va sensorli (touch) pinlar." }
    ],
    specs: {
      "Protsessor": "Dual-Core Xtensa 32-bit LX6 @ 240 MHz",
      "Xotira": "520 KB SRAM, 4MB / 8MB Flash",
      "Simsiz aloqa": "Wi-Fi 802.11 b/g/n, Bluetooth v4.2 BR/EDR va BLE",
      "Ishchi kuchlanish": "3.3V (Platada 5V regulyator mavjud)"
    },
    applications: "Aqlli uy tizimlari (Home Assistant), masofaviy telemetriya, ob-havo monitoringi, simsiz robotlar, dron kontrollerlari.",
    wiring: "MicroUSB orqali to'g'ridan-to'g'ri kompyuterga ulanadi. GPIO pinlari 3.3V mantiqiy darajada ishlaydi (5V datchiklar uchun rezistorli bo'lgich talab qilinadi).",
    code_sample: `// ESP32 Wi-Fi ulanish kodi
#include <WiFi.h>
const char* ssid = "WiFi_Nomi";
const char* pass = "Parol";

void setup() {
  Serial.begin(115200);
  WiFi.begin(ssid, pass);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\\nWiFi ulandi! IP: ");
  Serial.println(WiFi.localIP());
}
void loop() {}`,
    keywords: ["esp32", "esp8266", "nodemcu", "iot", "wifi module", "bluetooth"]
  },
  {
    id: "ultrasonic_sensor",
    name: "HC-SR04 Ultratovush Masofa Datchigi",
    category: "Datchiklar va Modullar",
    en_name: "HC-SR04 Ultrasonic Distance Sensor",
    icon: "🦇",
    summary: "Ultratovush to'lqinlari yordamida to'siqqacha bo'lgan masofani aniq o'lchovchi datchik.",
    purpose: "Robotlarda to'siqlarni aylanib o'tish, suv omborlarida suv sathini o'lchash, avtomobillarda parkovka radarlari (parktronik) sifatida qo'llaniladi.",
    how_it_works: "Ko'rshapalaklarning exolokatsiya prinsipiga asoslangan. Datchik 40 kHz chastotali tovush impulsini chiqaradi va to'siqdan qaytgan aks-sadoni kutadi. Tovushning havoda tarqalish tezligi (340 m/s) va vaqt orqali masofa: S = (Vaqt * 0.034) / 2 formulasi bilan hisoblanadi.",
    structure: [
      { part: "Ultratovush uzatuvchi (Transmitter 'T')", desc: "40 kHz tovush to'lqinini chiqaruvchi piezoelektrik emitent." },
      { part: "Ultratovush qabul qiluvchi (Receiver 'R')", desc: "Qaytgan tovush to'lqinini elektr signaliga aylantiruvchi qabul qilgich." },
      { part: "VCC pini", desc: "5V doimiy tok manbai ulash uchun." },
      { part: "Trig pini (Trigger)", desc: "Mikrokontrollerdan 10 mikrosekundlik impuls qabul qilib, o'lchashni boshlash signali." },
      { part: "Echo pini", desc: "Tovush borib-kelgunicha yuqori (HIGH) signal ushlab turuvchi chiqish pini." },
      { part: "GND pini", desc: "Umumiy zamin (Minus) ulagichi." },
      { part: "MAX232 va LM324 mikrosxemalari", desc: "Orqa tarafdagi signalni kuchaytiruvchi va tahlil qiluvchi operatsion kuchaytirgichlar." }
    ],
    specs: {
      "O'lchash masofasi": "2 sm dan 400 sm gacha",
      "O'lchov aniqligi": "±3 mm",
      "Ko'rish burchagi": "15 daraja",
      "Ishchi kuchlanish": "5V DC"
    },
    applications: "To'siqlarni aylanib o'tuvchi robotlar, daraja datchiklari, avtomobil parktroniklari, xavfsizlik signalizatsiyalari.",
    wiring: "VCC -> 5V\\nGND -> GND\\nTrig -> Arduino Pin 9\\nEcho -> Arduino Pin 10",
    code_sample: `// HC-SR04 Masofa o'lchash dasturi
const int trigPin = 9;
const int echoPin = 10;

void setup() {
  Serial.begin(9600);
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
}

void loop() {
  digitalWrite(trigPin, LOW);
  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  
  long duration = pulseIn(echoPin, HIGH);
  float distance = duration * 0.034 / 2;
  
  Serial.print("Masofa: ");
  Serial.print(distance);
  Serial.println(" sm");
  delay(500);
}`,
    keywords: ["ultrasonic", "hc-sr04", "hcsr04", "distance sensor", "masofa datchigi", "radar"]
  },
  {
    id: "motor_driver",
    name: "L298N Dvigatel Drayveri Moduli",
    category: "Datchiklar va Modullar",
    en_name: "L298N Dual H-Bridge Motor Driver",
    icon: "⚙️",
    summary: "Mikrokontroller signallari yordamida yuqori quvvatli o'zgarmas tok (DC) yoki qadamli (stepper) motorlarni boshqaruvchi modul.",
    purpose: "Mikrokontroller pinlari motorga kerak bo'lgan katta tokni (1-2 Amper) bera olmaydi va yonib ketishi mumkin. L298N mikrokontroller bilan motorni galvanik ajratadi va motorni oldinga, orqaga aylantirish hamda tezligini (PWM) boshqarish imkonini beradi.",
    how_it_works: "Modul ichida 2 ta to'liq 'H-ko'prik' (H-Bridge) tranzistorli sxemasi joylashgan. Diagonaldagi tranzistorlar juftligini ochish orqali motorga berilayotgan qutblar teskarisiga o'zgaradi va motor qarama-qarshi tomonga aylanadi.",
    structure: [
      { part: "L298N quvvat mikrosxemasi", desc: "Katta toklar bilan ishlovchi 15 oyoqli bipolyar integrallashgan drayver chipi." },
      { part: "Katta qora alyuminiy radiator", desc: "Drayver qizib ketganda issiqlikni atrof-muhitga tarqatuvchi qanotli radiator." },
      { part: "VMS (Motor Power) klemmalari", desc: "Motorlar uchun 7V dan 35V gacha alohida kuchlanish ulash klemmalari." },
      { part: "5V Regulyator va djemper", desc: "Agar kiruvchi kuchlanish 12V dan oshmasa, ichki mantiqiy qism uchun 5V ajratuvchi o'rnatilgan 78M05 stabilizatori." },
      { part: "Chiqish klemmalari (OUT1, OUT2, OUT3, OUT4)", desc: "Ikkita DC motor yoki bitta 4 fazali qadamli motor ulash terminallari." },
      { part: "Boshqaruv pinlari (IN1, IN2, IN3, IN4 va ENA, ENB)", desc: "Mikrokontrollerga ulanib aylanish yo'nalishi va PWM tezlik boshqaruvini qabul qiladi." },
      { part: "Himoya diodlari (Flyback diodes)", desc: "Motor to'xtaganda hosil bo'ladigan o'z-o'zidan induksiya qarshi kuchlanishidan mikrosxemani himoyalovchi 8 ta diod." }
    ],
    specs: {
      "Motor quvvat kuchlanishi": "5V - 35V",
      "Kanal boshiga maksimal tok": "2A (Pikda 3A)",
      "Mantiqiy kuchlanish": "5V",
      "Maksimal quvvati": "25W"
    },
    applications: "G'ildirakli robotlar, 4WD mashinalar, CNC dastgohlar, avtomatik pardalar ochish tizimi.",
    keywords: ["l298n", "motor driver", "drayver", "h bridge", "dc motor", "dvigatel"]
  },
  {
    id: "power_supply",
    name: "Kompyuter Quvvat Bloki (PSU)",
    category: "Kompyuter jihozlari",
    en_name: "Power Supply Unit (PSU / SMPS)",
    icon: "⚡",
    summary: "220V o'zgaruvchan tarmoq tokini kompyuter qismlari uchun zarur bo'lgan past kuchlanishli o'zgarmas toklarga aylantiruvchi impulsli quvvat manbai.",
    purpose: "Ona plata, protsessor, videokarta va disklarga barqaror +12V, +5V, +3.3V kuchlanishlarni yetkazib beradi va ortiqcha kuchlanishdan, qisqa tutashuvdan himoya qiladi.",
    how_it_works: "Impulsli (Invertorli) texnologiya: 220V tok diodli ko'prikda to'g'rilanadi, yuqori chastotada (o'nlab kHz) tranzistorlar orqali uziladi, kichik transformatordan o'tkazilib past kuchlanishlarga ajratiladi va Shottki diodlari hamda induktorlar bilan filtrlanadi.",
    structure: [
      { part: "Kirish filtri (EMI Filter)", desc: "Tarmoqqa xalaqit shovqinlar o'tishini va zaryad sakrashlarini to'suvchi varistor va drossellar." },
      { part: "Yuqori kuchlanishli kondensatorlar", desc: "400V kuchlanishli katta elektrolitik saqlovchi kondensatorlar." },
      { part: "Impulsli transformator", desc: "Yuqori chastotali kuchlanishni pasaytirib beruvchi ixcham transformator." },
      { part: "Sovutish ventilyatori (120mm / 140mm)", desc: "Elektron detallar ustidan doimiy havo haydab turuvchi kuler." },
      { part: "24-pinli ATX asosiy kabeli", desc: "Ona plataga umumiy quvvat ulagichi." },
      { part: "8-pin (4+4) EPS kabeli", desc: "Markaziy protsessorga alohida +12V yetkazuvchi quvvat liniyasi." },
      { part: "PCIe 6+2 pin kabellari", desc: "Videokartaga yuqori tok uzatuvchi kabellar." },
      { part: "SATA va Molex kabellari", desc: "Qattiq disklar va qo'shimcha sovutgichlar uchun." }
    ],
    specs: {
      "Quvvati": "450W, 650W, 850W, 1000W+",
      "Chiqish kuchlanishlari": "+12V (Asosiy yuklama), +5V, +3.3V, -12V, +5VSB (Kutish rejimi)",
      "Samaradorlik sertifikati": "80 PLUS (White, Bronze, Gold, Platinum, Titanium)",
      "Himoyalar": "OVP, UVP, OCP, OPP, SCP, OTP"
    },
    applications: "Stol kompyuterlari, serverlar, ish stansiyalari, tog'-kon (mining) uskunalari.",
    keywords: ["psu", "power supply", "blok pitaniya", "quvvat bloki", "atx", "corsair", "seasonic"]
  },
  {
    id: "router",
    name: "Wi-Fi Router (Marshrutizator)",
    category: "Tarmoq qurilmalari",
    en_name: "Wi-Fi Router / Gateway",
    icon: "🌐",
    summary: "Internet provayderi tarmog'i bilan foydalanuvchilarning uy yoki ofis qurilmalari o'rtasida ma'lumot paketlarini marshrutlovchi va Wi-Fi orqali tarqatuvchi tarmoq qurilmasi.",
    purpose: "Bitta internet kabeli orqali o'nlab telefon, kompyuter va televizorlarni internetga ulash, mahalliy tarmoq (LAN) tashkil etish, IP manzillar tarqatish (DHCP) va xavfsizlik devori (Firewall) bilan himoya qilish.",
    how_it_works: "Paket kommutatsiyasi asosida ishlaydi. Internetdan kelgan IP paketlarning sarlavhasini tahlil qiladi va marshrutlash jadvali bo'yicha ularni tegishli ichki qurilmaga yo'naltiradi (NAT texnologiyasi).",
    structure: [
      { part: "WAN Porti (Odatda ko'k rangda)", desc: "Internet provayderidan kelgan asosiy kabelni ulash porti." },
      { part: "LAN Portlari (Sariq rangda, 4 ta)", desc: "Kompyuter va televizorlarni sim orqali ulash portlari." },
      { part: "Tashqi Wi-Fi Antennalari", desc: "2.4 GHz va 5 GHz radio signallarni ko'p yo'nalishli (MIMO) tarqatuvchi antennalar." },
      { part: "Protsessor (SoC) va Operativ xotira", desc: "Tarmoq paketlarini shifrlash va yo'naltirishni boshqaruvchi hisoblash bloki." },
      { part: "WPS va Reset tugmasi", desc: "Parolsiz tezkor ulanish va sozlamalarni zavod holatiga qaytarish tugmalari." },
      { part: "LED Indikatorlar paneli", desc: "Internet borligi, Wi-Fi holati, LAN portlar faolligini ko'rsatuvchi miltillovchi chiroqlar." }
    ],
    specs: {
      "Wi-Fi standartlari": "Wi-Fi 4 (802.11n), Wi-Fi 5 (802.11ac), Wi-Fi 6 (802.11ax)",
      "Chastota diapazonlari": "Dual-Band (2.4 GHz va 5 GHz)",
      "Tezligi": "300 Mbps dan 3000+ Mbps gacha",
      "Xavfsizlik": "WPA2-PSK, WPA3, SPI Firewall"
    },
    applications: "Xonadonlar, idoralar, maktab va universitetlar, jamoat joylaridagi umumiy internet tarmoqlari.",
    keywords: ["router", "marshrutizator", "wi-fi", "wifi", "modem", "tp-link", "netgear", "huawei"]
  },
  {
    id: "ssd",
    name: "SSD Disk (M.2 NVMe / SATA)",
    category: "Kompyuter jihozlari",
    en_name: "Solid State Drive (SSD)",
    icon: "💾",
    summary: "Harakatlanuvchi mexanik qismlarsiz, yarimo'tkazgichli flesh-xotira asosida ishlovchi o'ta tezkor doimiy saqlash qurilmasi.",
    purpose: "Operatsion tizim, dasturlar va shaxsiy fayllarni uzoq muddat saqlash. Kompyuterni bir necha soniyada yoqilishini va dasturlarning bir zumda ochilishini ta'minlaydi.",
    how_it_works: "NAND Flash xotira yacheykalariga suzuvchi zatvorli (Floating Gate) yoki zaryad tutqichli tranzistorlar yordamida elektr zaryadini kiritish orqali ma'lumot yoziladi. Mexanik aylanuvchi disklarga nisbatan 5-30 barobar tez ishlaydi.",
    structure: [
      { part: "Boshqaruvchi Kontroller (SSD Controller)", desc: "O'qish/yozish, xatolarni tuzatish (ECC), xotira resursini teng taqsimlashni (Wear Leveling) boshqaruvchi mini-protsessor." },
      { part: "NAND Flash Xotira Kristallari", desc: "Ma'lumotlar saqlanadigan 3D TLC yoki QLC kremniy mikrosxemalar." },
      { part: "DRAM Kesh chipi", desc: "Xotira xaritasi va tezkor amallar uchun foydalaniladigan tezkor kesh buferi." },
      { part: "M.2 PCIe ulagichi yoki SATA interfeysi", desc: "Ona plataga ulanuvchi tilla rangli kontaktlar guruhi." }
    ],
    specs: {
      "Form-faktorlar": "M.2 2280, 2.5 dyuym SATA",
      "Interfeys": "NVMe PCIe 4.0 / PCIe 5.0 x4 (Tezlik: 3500 - 7500+ MB/s), SATA III (550 MB/s)",
      "Hajmlar": "256GB, 512GB, 1TB, 2TB, 4TB",
      "Ishonchlilik ko'rsatkichi": "TBW (Terabytes Written) va MTBF"
    },
    applications: "Noutbuklar, kompyuterlar, serverlar, tashqi ko'chma saqlash disklari.",
    keywords: ["ssd", "nvme", "m.2", "sata", "solid state drive", "flesh xotira", "samsung 980"]
  },
  {
    id: "dht11",
    name: "DHT11 Harorat va Namlik Datchigi",
    category: "Datchiklar va Modullar",
    en_name: "DHT11 Temperature & Humidity Sensor",
    icon: "🌡️",
    summary: "Atrof-muhit harorati va havo namligini o'lchovchi arzon raqamli kompozit datchik.",
    purpose: "Xonadagi yoki laboratoriyadagi havo harorati (°C) va namlik foizini (% RH) raqamli 1 simli (1-Wire) interfeys orqali mikrokontrollerga uzatish.",
    how_it_works: "Ichida rezistiv namlik sensori va NTC termorezistor mavjud. 8-bitli ichki mikrosxema o'lchangan qiymatlarni 40-bitli raqamli paketga aylantirib, bitta Data pini orqali uzatadi.",
    structure: [
      { part: "Gigroskopik dielektrik namlik sensori", desc: "Havo namligiga qarab qarshiligini o'zgartiruvchi polimer plastinka." },
      { part: "NTC Termorezistor", desc: "Harorat ko'tarilganda qarshiligi pasayuvchi harorat sezgichi." },
      { part: "8-bitli OTP Mikrosxemasi", desc: "Analog qiymatlarni kalibrlab, raqamli 40-bit paketga aylantiruvchi kontroller." },
      { part: "Teshikchali ko'k plastik korpus", desc: "Havoni ichki sensorlarga to'siqsiz o'tkazuvchi himoya panjarasi." }
    ],
    specs: {
      "Namlik diapazoni": "20% - 90% RH (±5% aniqlik)",
      "Harorat diapazoni": "0°C dan 50°C gacha (±2°C aniqlik)",
      "Diskretlash chastotasi": "1 Hz (har soniyada 1 marta)",
      "Kuchlanish": "3V - 5.5V DC"
    },
    wiring: "VCC -> 5V / 3.3V\\nDATA -> Arduino Pin 2\\nGND -> GND",
    code_sample: `// DHT11 Harorat va Namlik o'qish kodi
#include <DHT.h>
#define DHTPIN 2
#define DHTTYPE DHT11
DHT dht(DHTPIN, DHTTYPE);

void setup() {
  Serial.begin(9600);
  dht.begin();
}
void loop() {
  float h = dht.readHumidity();
  float t = dht.readTemperature();
  Serial.print("Namlik: "); Serial.print(h);
  Serial.print("% | Harorat: "); Serial.print(t); Serial.println("C");
  delay(2000);
}`,
    applications: "Ob-havo stansiyalari, avtomatlashtirilgan issiqxonalar, aqlli uy iqlim nazorati (HVAC).",
    keywords: ["dht11", "dht22", "temperature", "humidity", "harorat", "namlik", "sensor"]
  },
  {
    id: "relay_module",
    name: "5V Rele Moduli (Relay)",
    category: "Datchiklar va Modullar",
    en_name: "5V Single Channel Relay Module",
    icon: "🧲",
    summary: "Past kuchlanishli mikrokontroller signali bilan 220V tarmoq yuklamalarini (lampochka, nasos, isitgich) xavfsiz yoqib-o'chirish moduli.",
    purpose: "Galvanik ajratish (Optocoupler) orqali mikrokontrollerning 5V zanjirini yuqori kuchlanishli 220V zanjirdan himoyalaydi va katta quvvatli elektr jihozlarini kompyuter orqali boshqarish imkonini beradi.",
    how_it_works: "Mikrokontroller IN piniga signal borganda, optopara orqali ichki elektromagnit g'altakka tok beriladi. Magnit maydoni metall kontaktni o'ziga tortadi va mexanik chertish ovozi bilan 220V zanjir ulanadi (yoki uziladi).",
    structure: [
      { part: "Songle 5V Elektromagnit relesi", desc: "Ichida g'altak, po'lat o'zak va 10A 250V kontaktlar joylashgan ko'k germetik quti." },
      { part: "EL817 Optopara (Optron)", desc: "Mikrokontroller va 220V tarmoqni yorug'lik orqali galvanik ajratuvchi chip." },
      { part: "Tranzistorli kalit", desc: "Rele g'altagiga kerak bo'lgan tokni boshqaruvchi tranzistor." },
      { part: "1N4007 Himoya diodi", desc: "Rele o'chganda hosil bo'luvchi o'z-o'zidan induksiya teskari tokidan sxemani himoyalaydi." },
      { part: "Vintli klemmalar (NO, COM, NC)", desc: "220V simlarni ulash klemmalari: COM (umumiy), NO (odatda ochiq), NC (odatda yopiq)." }
    ],
    specs: {
      "Maksimal yuklama": "AC 250V/10A, DC 30V/10A",
      "G'altak kuchlanishi": "5V DC",
      "Boshqaruv signali": "0V (Low trigger) yoki 5V (High trigger)"
    },
    wiring: "VCC -> 5V\\nGND -> GND\\nIN -> Arduino Pin 7\\nCOM va NO klemmalari -> 220V lampochka simining uzilmasi",
    code_sample: `// 5V Rele boshqarish dasturi
const int relayPin = 7;
void setup() {
  pinMode(relayPin, OUTPUT);
}
void loop() {
  digitalWrite(relayPin, LOW);  // Releni yoqish
  delay(3000);
  digitalWrite(relayPin, HIGH); // Releni o'chirish
  delay(3000);
}`,
    applications: "Aqlli xonadon, avtomatlashtirilgan chiroqlar, nasoslarni yoqish, sanoat boshqaruv shkaflari.",
    keywords: ["relay", "rele", "songle", "optopara", "kalit", "switch"]
  },
  {
    id: "oled_display",
    name: "OLED 0.96 I2C Displey Moduli",
    category: "Datchiklar va Modullar",
    en_name: "0.96 inch I2C OLED Display (SSD1306)",
    icon: "📺",
    summary: "O'zidan yorug'lik taratuvchi organik diodlar asosidagi 128x64 pikselli ultra yorqin va kam quvvatli displey.",
    purpose: "Datchiklar ko'rsatkichlarini, matnlarni, grafik piktogrammalarni va animatsiyalarni mikrokontrollerdan chiqarib ko'rsatish.",
    how_it_works: "Har bir piksel o'zi mustaqil nur chiqaradi (orqa yoritish - backlight talab qilinmaydi), shuning uchun qora rang mutlaqo toza va energiya tejamkor bo'ladi. I2C (SDA, SCL) shinasida bor-yo'g'i 2 ta sim orqali boshqariladi.",
    structure: [
      { part: "SSD1306 Drayver mikrosxemasi", desc: "128x64 matritsali OLED piksellarni I2C protokoli bo'yicha boshqaruvchi chip." },
      { part: "0.96 dyuymli Organik Shisha", desc: "Monoxrom (ko'k yoki oq) yorug'lik taratuvchi diodlar matritsasi." },
      { part: "I2C Ulagich pinlari (VCC, GND, SCL, SDA)", desc: "Mikrokontrollerga ulanuvchi 4 ta kontakt oyoqcha." }
    ],
    specs: {
      "Ruxsat (Resolution)": "128 x 64 piksel",
      "Interfeys": "I2C (Manzili: 0x3C yoki 0x3D)",
      "Ishchi kuchlanish": "3.3V - 5V DC",
      "Quvvat sarfi": "~0.04W (juda kam)"
    },
    wiring: "VCC -> 5V yoki 3.3V\\nGND -> GND\\nSCL -> Arduino A5 (SCL)\\nSDA -> Arduino A4 (SDA)",
    code_sample: `// Adafruit SSD1306 kutubxonasi bilan OLED kodi
#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>

Adafruit_SSD1306 display(128, 64, &Wire, -1);

void setup() {
  display.begin(SSD1306_SWITCHCAPVCC, 0x3C);
  display.clearDisplay();
  display.setTextSize(1);
  display.setTextColor(WHITE);
  display.setCursor(10, 20);
  display.println("TechVision AI");
  display.setCursor(10, 35);
  display.println("Multimediya 2026");
  display.display();
}
void loop() {}`,
    applications: "Portativ aqlli soatlar, termometrlar, tibbiy oksimetrlar, kichik robotlar ekrani.",
    keywords: ["oled", "display", "ssd1306", "i2c", "screen", "ekran", "displey"]
  },
  {
    id: "mouse",
    name: "Kompyuter Sichqonchasi",
    category: "Tashqi Kompyuter Qurilmalari (Kiritish)",
    en_name: "Computer Mouse",
    icon: "🖱️",
    summary: "Ekrandagi kursorni boshqarish va kompyuter buyruqlarini tanlash uchun asosiy kiritish qurilmasi.",
    purpose: "Foydalanuvchi qo'lining harakatini raqamli koordinatalarga aylantirib, ekrandagi kursorni siljitadi hamda tugmalar va g'ildirak yordamida dasturlarni boshqaradi.",
    how_it_works: "Pastki qismidagi optik yoki lazer datchik sirtni soniyasiga minglab marta suratga olib, siljish yo'nalishi va tezligini aniqlaydi va USB yoki Bluetooth orqali kompyuterga uzatadi.",
    structure: [
      { part: "Chap va O'ng Tugmalar", desc: "Ob'ektlarni tanlash, ochish va kontekst menyusini chaqirish uchun mikrotugmalar." },
      { part: "Skroll G'ildiragi (Scroll Wheel)", desc: "Sahifalarni yuqoriga-pastga aylantirish va o'rta tugma vazifasini bajaradi." },
      { part: "Optik/Lazer Sensor", desc: "Stol sirtidagi harakatni yuqori aniqlikda (DPI) o'qiydigan datchik." }
    ],
    specs: {
      "Sezgirlik (DPI)": "800 – 16000 DPI",
      "Ulanish": "USB simli / 2.4GHz / Bluetooth",
      "Tugmalar soni": "3 – 8 ta",
      "Turi": "Optik / Lazer"
    },
    applications: "Ofis ishlari, grafik dizayn, 3D modellashtirish, dasturlash va kompyuter o'yinlari.",
    wiring: "USB HID (Human Interface Device) protokoli orqali 125–1000 Hz chastotada X/Y siljish va tugma holatini uzatadi.",
    code_sample: `# Python (pynput) orqali sichqoncha koordinatasini o'qish
from pynput import mouse

def on_move(x, y):
    print(f"Kursor joylashuvi: ({x}, {y})")

with mouse.Listener(on_move=on_move) as listener:
    listener.join()`,
    keywords: ["mouse", "sichqoncha", "mishka", "optical mouse", "wireless mouse", "cursor"]
  },
  {
    id: "monitor",
    name: "Kompyuter Monitori",
    category: "Tashqi Kompyuter Qurilmalari (Chiqarish)",
    en_name: "Computer Monitor / Display",
    icon: "🖥️",
    summary: "Kompyuterdan kelayotgan grafik, matn va video ma'lumotlarni ekranda tasvirlab beruvchi asosiy chiqarish qurilmasi.",
    purpose: "Videokartadan uzatilgan raqamli signallarni inson ko'zi ko'radigan rangli piksellar tasviriga aylantiradi.",
    how_it_works: "HDMI, DisplayPort yoki VGA kabeli orqali tasvir signali qabul qilinadi. Ekran matritsasidagi (IPS, VA, OLED) millionlab piksellar yoritilib, sekundiga 60–240 marta yangilanadi.",
    structure: [
      { part: "LCD / OLED Matritsa", desc: "Tasvirni hosil qiluvchi asosiy suyuq kristalli yoki organik diodli ekran qatlami." },
      { part: "Orqa Yoritish (LED Backlight)", desc: "Ekranning yorqinligini ta'minlovchi yorug'lik manbai." },
      { part: "Taglik (Stend) va Portlar", desc: "Monitorni ushlab turuvchi oyoq hamda HDMI/DisplayPort ulagichlari." }
    ],
    specs: {
      "O'lchami": "21.5 – 34 dyuym",
      "Ruxsat (Resolution)": "Full HD (1920x1080) / 4K",
      "Yangilanish tezligi": "60 Hz – 240 Hz",
      "Matritsa turi": "IPS / VA / OLED"
    },
    applications: "Ta'lim, dasturlash, video montaj, dizayn, ofis va o'yin tizimlari.",
    wiring: "HDMI 2.1 / DisplayPort 1.4 / USB-C (DisplayPort Alt Mode) orqali 60–240 Hz raqamli video oqimi qabul qiladi.",
    code_sample: `// JavaScript orqali monitor o'lchami va piksellar zichligini aniqlash
console.log("Ekran:", window.screen.width, "x", window.screen.height);
console.log("Pixel Ratio:", window.devicePixelRatio);
console.log("Rang chuqurligi:", window.screen.colorDepth + "-bit");`,
    keywords: ["monitor", "screen", "display", "ekran", "lcd", "led monitor"]
  },
  {
    id: "keyboard",
    name: "Klaviatura",
    category: "Tashqi Kompyuter Qurilmalari (Kiritish)",
    en_name: "Computer Keyboard",
    icon: "⌨️",
    summary: "Matn, raqam va tezkor buyruqlarni kompyuterga kiritish uchun mo'ljallangan tugmalar majmuasi.",
    purpose: "Har bir bosilgan tugma kodini (Scan Code) kompyuterga uzatib, matn yozish va tizimni boshqarish imkonini beradi.",
    how_it_works: "Tugma bosilganda uning ostidagi membrana yoki mexanik kontakt tutashadi. Ichki kontroller qaysi tugma bosilganini aniqlab, USB/Bluetooth orqali operatsion tizimga yuboradi.",
    structure: [
      { part: "Alifbo-Raqam Tugmalari", desc: "Matn va sonlarni kiritish uchun asosiy klavishlar (QWERTY)." },
      { part: "Funksional Tugmalar (F1–F12)", desc: "Tizim va dasturlarda tezkor buyruqlarni bajarish uchun." },
      { part: "Kontroller Platasi", desc: "Tugma signallarini raqamli kodga aylantiruvchi ichki mikrosxema." }
    ],
    specs: {
      "Turi": "Membranali / Mexanik",
      "Tugmalar soni": "104 ta (to'liq) yoki 60-80%",
      "Ulanish": "USB / Bluetooth / 2.4GHz",
      "Yoritish": "RGB / Oq LED (ixtiyoriy)"
    },
    applications: "Matn terish, dasturlash, buxgalteriya, o'yinlar va server boshqaruvi.",
    wiring: "USB HID klaviatura skan-kodlari (Scan Codes) matritsa (Row x Column) skanerlash orqali uzatiladi.",
    code_sample: `// JavaScript da bosilgan klaviatura tugmasini ushlash
window.addEventListener("keydown", (e) => {
  console.log(\`Tugma: \${e.key} | Kod: \${e.code}\`);
});`,
    keywords: ["keyboard", "klaviatura", "qwerty", "mechanical keyboard", "keys"]
  },
  {
    id: "printer",
    name: "Printer",
    category: "Tashqi Kompyuter Qurilmalari (Chiqarish)",
    en_name: "Printer",
    icon: "🖨️",
    summary: "Kompyuterdagi elektron hujjat va rasmlarni qog'ozga chop etuvchi tashqi qurilma.",
    purpose: "Raqamli matn va grafikalarni siyoh yoki toner yordamida qog'oz yuzasiga aniq ko'chirib beradi.",
    how_it_works: "Lazerli printerda lazer nuri barabanga tasvir tushiradi va kukun (toner) qog'ozga qizdirib yopishtiriladi. Siyohli printerda esa mikroskopik teshiklardan suyuq bo'yoq purkaladi.",
    structure: [
      { part: "Qog'oz Tortish Mexanizmi", desc: "Qog'oz varaqlarini navbat bilan ichkariga uzatuvchi roliklar." },
      { part: "Kartrij (Toner / Siyoh)", desc: "Chop etish uchun bo'yoq saqlanadigan almashtiriladigan idish." },
      { part: "Chop Etish Boshi / Baraban", desc: "Tasvirni bevosita qog'ozga tushiruvchi asosiy qism." }
    ],
    specs: {
      "Turi": "Lazerli / Siyohli (Inkjet)",
      "Chop etish tezligi": "15 – 40 bet/daq",
      "Ruxsat": "600x600 – 4800x1200 DPI",
      "Ulanish": "USB / Wi-Fi / Ethernet"
    },
    applications: "Ofis hujjatlari, o'quv materiallari, fotosuratlar va chizmalarni chop etish.",
    keywords: ["printer", "laser printer", "inkjet", "chop etish", "scanner"]
  },
  {
    id: "webcam",
    name: "Veb-kamera",
    category: "Tashqi Kompyuter Qurilmalari (Kiritish)",
    en_name: "Webcam",
    icon: "📷",
    summary: "Real vaqtda video tasvirni kompyuterga uzatuvchi raqamli kamera.",
    purpose: "Videoqo'ng'iroqlar, onlayn darslar, striming va kompyuter ko'rishi (Computer Vision) tizimlari uchun tasvir yozib oladi.",
    how_it_works: "Ob'ektiv orqali tushgan yorug'lik CMOS matritsaga uriladi va elektr signaliga aylanadi. Ichki protsessor uni siqib, USB orqali kompyuterga uzatadi.",
    structure: [
      { part: "Shisha Linza (Ob'ektiv)", desc: "Yorug'likni yig'ib, aniq fokus hosil qiladi." },
      { part: "CMOS Tasvir Sensori", desc: "Yorug'likni raqamli piksel ma'lumotiga aylantiruvchi chip." },
      { part: "O'rnatilgan Mikrofon", desc: "Tasvir bilan birga ovozni ham yozib oladi." }
    ],
    specs: {
      "Ruxsat": "720p HD / 1080p Full HD / 4K",
      "Kadr tezligi": "30 – 60 FPS",
      "Ulanish": "USB 2.0 / USB 3.0",
      "Fokus": "Avtofokus (AF)"
    },
    applications: "Zoom/Teams uchrashuvlari, masofaviy ta'lim, AI yuz/qurilma tanish tizimlari.",
    wiring: "UVC (USB Video Class) standarti bo'yicha MJPEG yoki YUV video oqimini to'g'ridan-to'g'ri OS ga beradi.",
    code_sample: `# Python OpenCV orqali veb-kameradan kadr olish
import cv2
cap = cv2.VideoCapture(0)
ret, frame = cap.read()
if ret:
    cv2.imshow("TechVision Kamera", frame)
    cv2.waitKey(0)
cap.release()`,
    keywords: ["webcam", "veb-kamera", "camera", "web camera", "kamera"]
  },
  {
    id: "speaker",
    name: "Akustik Kalonka (Karnay)",
    category: "Tashqi Kompyuter Qurilmalari (Chiqarish)",
    en_name: "Computer Speakers",
    icon: "🔊",
    summary: "Kompyuterdan kelayotgan elektr audio signallarini eshitiladigan tovush to'lqinlariga aylantiruvchi qurilma.",
    purpose: "Musiqa, video, o'yin va tizim tovushlarini baland va sifatli eshittirish.",
    how_it_works: "Elektr toki g'altak orqali o'tganda magnit maydon hosil bo'ladi va u membranani tebratadi. Tebranish havoda tovush to'lqinlarini yaratadi.",
    structure: [
      { part: "Dinamik (Diffuzor va Magnit)", desc: "Elektr signalini mexanik tebranish va tovushga aylantiruvchi qism." },
      { part: "Kuchaytirgich (Amplifier)", desc: "Kuchsiz audio signalni karnay uchun yetarli quvvatga oshiradi." },
      { part: "Ovoz Boshqaruv Tugmasi", desc: "Tovush balandligi va bass darajasini sozlash uchun." }
    ],
    specs: {
      "Quvvat": "5W – 60W RMS",
      "Chastota diapazoni": "50 Hz – 20 kHz",
      "Ulanish": "3.5mm AUX / USB / Bluetooth",
      "Tizim": "2.0 (Stereo) yoki 2.1 (Sabvuferli)"
    },
    applications: "Multimediya taqdimotlari, musiqa tinglash, kino ko'rish va ovozli ogohlantirishlar.",
    keywords: ["speaker", "speakers", "kalonka", "karnay", "loudspeaker", "audio"]
  },
  {
    id: "headphones",
    name: "Quloqchin (Naushnik)",
    category: "Tashqi Kompyuter Qurilmalari (Chiqarish)",
    en_name: "Headphones / Headset",
    icon: "🎧",
    summary: "Tovushni boshqa odamlarga xalaqit bermasdan individual tinglash uchun mo'ljallangan audio qurilma.",
    purpose: "Shaxsiy audio tinglash, ovoz yozish va shovqinni izolyatsiya qilish.",
    how_it_works: "Har bir quloqchindagi kichik dinamiklar (driver) elektr audio signalini tovushga aylantiradi. Ko'pchiligida muloqot uchun mikrofon ham mavjud.",
    structure: [
      { part: "Akustik Drayverlar", desc: "Chap va o'ng quloq uchun tovush hosil qiluvchi mini-dinamiklar." },
      { part: "Yumshoq Yostiqchalar (Ambushyura)", desc: "Quloqqa qulay o'tirish va tashqi shovqinni to'sish uchun." },
      { part: "Mikrofon (Garniturada)", desc: "Ovozli muloqot va yozuv uchun." }
    ],
    specs: {
      "Chastota": "20 Hz – 20 kHz",
      "Qarshilik": "16 – 32 Om",
      "Ulanish": "3.5mm Jack / USB / Bluetooth",
      "Qo'shimcha": "Shovqin bostirish (ANC)"
    },
    applications: "Onlayn darslar, audio montaj, o'yinlar va videoqo'ng'iroqlar.",
    keywords: ["headphones", "headset", "naushnik", "quloqchin", "earphones"]
  },
  {
    id: "usb_flash",
    name: "USB Fleshka (Flesh-xotira)",
    category: "Tashqi Kompyuter Qurilmalari (Saqlash)",
    en_name: "USB Flash Drive",
    icon: "💾",
    summary: "Ma'lumotlarni saqlash va bir kompyuterdan boshqasiga ko'chirish uchun ixcham energiyaga bog'liq bo'lmagan xotira qurilmasi.",
    purpose: "Hujjatlar, rasmlar, videolar va dasturlarni cho'ntakda olib yurish va tezkor almashish.",
    how_it_works: "Ichidagi NAND flesh-xotira mikrosxemasi elektr zaryadlarini saqlab qoladi, shu sababli tok uzilganda ham ma'lumotlar o'chmaydi.",
    structure: [
      { part: "USB Ulagich (Type-A / Type-C)", desc: "Kompyuter portiga ulanadigan metall kontaktli qism." },
      { part: "NAND Flash Chip", desc: "Barcha fayllar saqlanadigan asosiy xotira kristalli." },
      { part: "USB Kontroller", desc: "Ma'lumotlarni o'qish va yozishni boshqaruvchi mikrosxema." }
    ],
    specs: {
      "Hajmi": "16 GB – 1 TB",
      "Interfeys": "USB 2.0 / USB 3.2",
      "O'qish tezligi": "30 – 400 MB/s",
      "Korpus": "Plastik yoki metall"
    },
    applications: "Fayl almashish, operatsion tizim o'rnatish (Bootable USB), zaxira nusxa saqlash.",
    keywords: ["usb", "flash drive", "fleshka", "thumb drive", "pendrive", "memory stick"]
  },
  {
    id: "laptop",
    name: "Noutbuk",
    category: "Portativ Kompyuter Qurilmalari",
    en_name: "Laptop / Notebook",
    icon: "💻",
    summary: "Ekran, klaviatura, sensor panel va akkumulyatorni bitta ixcham korpusga jamlagan ko'chma kompyuter.",
    purpose: "Istalgan joyda to'laqonli kompyuter vazifalarini (dasturlash, dizayn, ofis, internet) avtonom ravishda bajarish.",
    how_it_works: "Ichki batareya barcha tugunlarni quvvatlaydi. Bitta korpusda ona plata, protsessor, SSD, operativ xotira va sovutish tizimi joylashgan.",
    structure: [
      { part: "Yuqori Qopqoq (Ekran va Veb-kamera)", desc: "Tasvirni ko'rsatuvchi displey va videoaloqa kamerasi." },
      { part: "Klaviatura va Tachpad (Touchpad)", desc: "Matn kiritish va sichqoncha o'rnini bosuvchi sensor panel." },
      { part: "Akkumulyator va Portlar", desc: "Avtonom ishlash batareyasi hamda USB/HDMI ulagichlari." }
    ],
    specs: {
      "Ekran": "13.3 – 17.3 dyuym",
      "Akkumulyator": "4 – 12 soat avtonom ishlash",
      "Xotira": "8–32 GB RAM, 256 GB–2 TB SSD",
      "Vazni": "1.1 – 2.5 kg"
    },
    applications: "Talabalar, dasturchilar, biznes, dizaynerlar va masofaviy ish.",
    keywords: ["laptop", "notebook", "noutbuk", "kompyuter", "macbook", "ultrabook"]
  },
  {
    id: "microphone",
    name: "Mikrofon",
    category: "Tashqi Kompyuter Qurilmalari (Kiritish)",
    en_name: "Microphone",
    icon: "🎙️",
    summary: "Inson ovozi va tashqi tovushlarni elektr signaliga aylantirib kompyuterga kirituvchi qurilma.",
    purpose: "Ovoz yozish, podkastlar, onlayn muloqot va ovozli buyruqlar (Speech-to-Text) tizimlari uchun.",
    how_it_works: "Tovush to'lqinlari yupqa membranani tebratadi. Kondensator yoki dinamik kapsula bu tebranishni elektr signaliga aylantiradi.",
    structure: [
      { part: "Himoya To'ri (Grille)", desc: "Kapsulani zarba va havo oqimidan himoyalaydi." },
      { part: "Akustik Kapsula", desc: "Tovush to'lqinini elektr signaliga aylantiruvchi sezgir element." },
      { part: "Taglik va USB/XLR Ulagich", desc: "Stolda turishini va kompyuterga ulanishini ta'minlaydi." }
    ],
    specs: {
      "Turi": "Kondensatorli / Dinamik",
      "Yo'nalganligi": "Kardioid / Har tomonlama",
      "Chastota": "20 Hz – 20 kHz",
      "Ulanish": "USB / 3.5mm / XLR"
    },
    applications: "Video darslar yozish, striming, studiya ovoz yozuvi, ovozli qidiruv.",
    wiring: "USB Audio Class (ADC 16/24-bit, 48 kHz) yoki 3.5mm TRS analog kirish orqali ulanadi.",
    code_sample: `// Brauzerda Web Audio API orqali mikrofon ovozini olish
navigator.mediaDevices.getUserMedia({ audio: true })
  .then(stream => console.log("Mikrofon faol:", stream.getAudioTracks()[0].label));`,
    keywords: ["microphone", "mic", "mikrofon", "condenser mic", "audio input"]
  },
  {
    id: "scanner",
    name: "Hujjat Skaneri",
    category: "Tashqi Kompyuter Qurilmalari (Kiritish)",
    en_name: "Document Scanner",
    icon: "📠",
    summary: "Qog'ozdagi hujjat, rasm va chizmalarni raqamli tasvirga aylantirib kompyuterga kirituvchi qurilma.",
    purpose: "Matn va fotosuratlarni yuqori aniqlikda (DPI) raqamlashtirish va OCR (matnni tanish) dasturlariga uzatish.",
    how_it_works: "Yorug'lik lampasi qog'ozni yoritadi, qaytgan nur ko'zgular orqali CCD yoki CIS optik datchikka tushib elektr signallariga aylanadi.",
    structure: [
      { part: "Shisha Oyna va Qopqoq", desc: "Hujjatni tekis bosib turish uchun." },
      { part: "Harakatlanuvchi Optik Kareta (CIS/CCD)", desc: "Qog'oz bo'ylab yurib piksellarni o'qiydi." },
      { part: "Qadamli Dvigatel (Stepper Motor)", desc: "Karetani aniq qadamlar bilan siljitadi." }
    ],
    specs: {
      "Optik ruxsat": "1200 – 4800 DPI",
      "Rang chuqurligi": "24-bit / 48-bit",
      "Format": "A4 / A3",
      "Interfeys": "USB 2.0 / USB 3.0 / Wi-Fi"
    },
    applications: "Arxivlashtirish, hujjat aylanishi, OCR matn ajratish, dizayn.",
    wiring: "TWAIN / WIA / SANE drayver protokollari orqali USB orqali tasvir uzatadi.",
    keywords: ["scanner", "skaner", "flatbed", "document scanner"]
  },
  {
    id: "projector",
    name: "Multimediya Proyektor",
    category: "Tashqi Kompyuter Qurilmalari (Chiqarish)",
    en_name: "Multimedia Projector",
    icon: "📽️",
    summary: "Kompyuter tasvirini katta devor yoki maxsus ekranga yorug'lik nuri orqali tushirib beruvchi qurilma.",
    purpose: "Darslar, taqdimotlar, konferensiyalar va uy kinoteatrlarida katta o'lchamli tasvir ko'rsatish.",
    how_it_works: "Kuchli LED yoki lazer lampa nuri DLP mikroyoqlar yoki 3LCD matritsa orqali o'tib, ob'ektiv yordamida katta ekranga fokuslanadi.",
    structure: [
      { part: "Yorug'lik Manbai (Lazer / LED / Lampa)", desc: "Yuqori lyumenli yorug'lik oqimi yaratadi." },
      { part: "DLP / LCD Matritsa", desc: "Tasvir piksellarini shakllantiradi." },
      { part: "Fokuslash Ob'ektivi va Kuler", desc: "Tasvirni tiniqlashtiradi va lampani sovutadi." }
    ],
    specs: {
      "Yorqinlik": "2500 – 5000 ANSI Lumen",
      "Ruxsat": "Full HD (1920x1080) / 4K",
      "Ekran o'lchami": "50 – 300 dyuym",
      "Portlar": "HDMI / VGA / USB"
    },
    applications: "Universitet ma'ruzalari, taqdimotlar, kinoteatrlar.",
    wiring: "HDMI / DisplayPort kabeli orqali kompyuterga ikkinchi ekran sifatida ulanadi.",
    keywords: ["projector", "proyektor", "beamer", "dlp"]
  },
  {
    id: "system_unit",
    name: "Tizim Bloki (Desktop PC)",
    category: "Asosiy Kompyuter Tizimlari",
    en_name: "Desktop Computer System Unit",
    icon: "🖥️",
    summary: "Kompyuterning barcha ichki hisoblash tugunlarini (CPU, GPU, RAM, SSD, PSU) o'zida jamlagan asosiy korpus.",
    purpose: "Og'ir dasturlash, kompyuter grafikasi, AI modellarni o'qitish, server va o'yin vazifalarini yuqori quvvatda bajarish.",
    how_it_works: "Quvvat bloki barcha qismlarni tok bilan ta'minlaydi, ona plata esa protsessor, tezkor xotira va videokarta o'rtasida tezkor ma'lumot almashinuvini boshqaradi.",
    structure: [
      { part: "Metall Korpus va Ventilyatorlar", desc: "Qismlarni himoyalaydi va havo aylanishini ta'minlaydi." },
      { part: "Ona Plata, CPU va RAM", desc: "Asosiy hisoblash va mantiqiy markaz." },
      { part: "Old/Orqa I/O Paneli", desc: "USB, Audio, Ethernet, HDMI/DisplayPort chiqishlari." }
    ],
    specs: {
      "Form-faktor": "ATX / Micro-ATX / Mini-ITX",
      "Sovutish": "Havo (Air) yoki Suyuq (AIO Liquid)",
      "Quvvat": "500W – 1000W",
      "Portlar": "USB 3.2, Type-C, RJ45, Audio"
    },
    applications: "Dasturiy ta'minot ishlab chiqish, 3D render, ML/AI, kibersport.",
    keywords: ["system unit", "tizim bloki", "desktop pc", "computer case", "pc tower"]
  },
  {
    id: "graphics_tablet",
    name: "Grafik Planshet",
    category: "Tashqi Kompyuter Qurilmalari (Kiritish)",
    en_name: "Graphics Drawing Tablet",
    icon: "✏️",
    summary: "Maxsus stilus (ruchka) yordamida kompyuterga qo'lda chizish, 3D haykaltaroshlik va yozish imkonini beruvchi qurilma.",
    purpose: "Raqamli rassomlik, UI/UX dizayn, Blender 3D modellashtirish va onlayn darslarda doska sifatida yozish.",
    how_it_works: "Planshet yuzasi ostidagi elektromagnit rezonans (EMR) panjarasi ruchkaning aniq koordinatasini, egilish burchagini va bosim kuchini o'qiydi.",
    structure: [
      { part: "Sensorli Chizish Maydoni", desc: "EMR datchiklar joylashgan ishchi yuza." },
      { part: "Batareyasiz Stilus (Ruchka)", desc: "8192 darajagacha bosimni sezadi." },
      { part: "Tezkor Tugmalar (ExpressKeys)", desc: "Ctrl+Z, Brush kabi buyruqlar uchun." }
    ],
    specs: {
      "Bosim sezgirligi": "4096 – 8192 daraja",
      "Aniqlik (LPI)": "5080 LPI",
      "Ulanish": "USB-C / Bluetooth",
      "O'lcham": "S / M / L"
    },
    applications: "2D/3D dizayn, animatsiya, elektron imzo, ta'lim.",
    keywords: ["graphics tablet", "wacom", "drawing tablet", "grafik planshet", "stylus"]
  },
  {
    id: "gamepad",
    name: "Geympad (O'yin Kontrolleri)",
    category: "Tashqi Kompyuter Qurilmalari (Kiritish)",
    en_name: "Gamepad Controller",
    icon: "🎮",
    summary: "O'yinlar, dronlar va robotlarni ikki qo'l bilan qulay boshqarish uchun mo'ljallangan kontroller.",
    purpose: "Analog joystiklar, triggerlar va tebranish (vibro) motorlari orqali aniq va qulay boshqaruv.",
    how_it_works: "Analog stiklar ichidagi potentsiometr yoki Hall-effekt datchiklari burchakni o'lchaydi, mikrokontroller esa XInput/HID orqali kompyuterga uzatadi.",
    structure: [
      { part: "Analog Stiklar (L/R)", desc: "360° yo'nalishni silliq boshqarish uchun." },
      { part: "D-Pad va A/B/X/Y Tugmalari", desc: "Raqamli buyruqlar kiritish uchun." },
      { part: "Vibro-motorlar", desc: "Taktil teskari aloqa (Force Feedback) beradi." }
    ],
    specs: {
      "Protokol": "XInput / DirectInput / HID",
      "Ulanish": "USB-C / Bluetooth / 2.4GHz",
      "Datchik": "Potentsiometr / Hall Effect",
      "Batareya": "800 – 1500 mAh"
    },
    applications: "O'yin dasturlash (Unity/Unreal test), robototexnika boshqaruvi, simulyatorlar.",
    code_sample: `// JavaScript Gamepad API orqali geympadni o'qish
window.addEventListener("gamepadconnected", (e) => {
  console.log("Geympad ulandi:", e.gamepad.id);
});`,
    keywords: ["gamepad", "joystick", "controller", "geympad", "xbox controller"]
  },
  {
    id: "ups",
    name: "UPS (Uzluksiz Quvvat Manbai)",
    category: "Elektr Ta'minoti Qurilmalari",
    en_name: "Uninterruptible Power Supply (UPS)",
    icon: "🔋",
    summary: "Elektr toki o'chib qolganda kompyuterni darhol ichki akkumulyatordan quvvatlab turuvchi himoya qurilmasi.",
    purpose: "Kuchlanish sakrashlaridan himoyalash va tok o'chganda ochiq kod/hujjatlarni saqlab olish uchun vaqt berish.",
    how_it_works: "Oddiy holatda tokni filtrlab uzatadi va batareyani zaryadlaydi; tok uzilganda 4–10 millisekundda inverter orqali 220V ga o'tkazadi.",
    structure: [
      { part: "Qo'rg'oshin-kislotali Akkumulyator", desc: "Zaxira energiyani saqlaydi." },
      { part: "Inverter va AVR Stabilizator", desc: "12V DC ni 220V AC ga aylantiradi." },
      { part: "Chiqish Rozetkalari va USB Port", desc: "Kompyuterga batareya holatini xabar beradi." }
    ],
    specs: {
      "Quvvat": "600 VA – 2000 VA",
      "O'tish vaqti": "4 – 8 ms",
      "Avtonom vaqt": "10 – 40 daqiqa",
      "Himoya": "Qisqa tutashuv va kuchlanishdan"
    },
    applications: "Server xonalari, ishchi kompyuterlar, tarmoq uskunalari.",
    keywords: ["ups", "uninterruptible power supply", "bespereboynik", "stabilizator"]
  },
  {
    id: "network_switch",
    name: "Tarmoq Kommutatori (Switch)",
    category: "Tarmoq Qurilmalari",
    en_name: "Network Switch",
    icon: "🔀",
    summary: "Lokal tarmoqdagi (LAN) ko'plab kompyuter, printer va serverlarni bir-biriga bog'lovchi qurilma.",
    purpose: "Ma'lumot paketlarini MAC-manzillar jadvali asosida faqat kerakli portga tezkor yo'naltirish.",
    how_it_works: "Har bir ulangan qurilmaning MAC-manzilini xotirada saqlaydi va kadrni faqat manzil egasiga yuborib tarmoq tirbandligini yo'qotadi.",
    structure: [
      { part: "RJ45 Gigabit Portlari (5–48 ta)", desc: "Ethernet kabellarini ulash uchun." },
      { part: "ASIC Kommutatsiya Chipi", desc: "Paketlar oqimini apparat darajasida tez uzatadi." },
      { part: "Link/Activity LED Indikatorlari", desc: "Har bir port tezligi va faolligini ko'rsatadi." }
    ],
    specs: {
      "Portlar": "8 / 16 / 24 ta RJ45",
      "Tezlik": "100 Mbps / 1 Gbps / 10 Gbps",
      "Ishlash darajasi": "OSI Layer 2 / Layer 3",
      "Qo'shimcha": "PoE (Power over Ethernet)"
    },
    applications: "Universitet laboratoriyalari, ofis tarmoqlari, ma'lumot markazlari.",
    keywords: ["switch", "network switch", "kommutator", "ethernet hub", "lan"]
  },
  {
    id: "smartphone",
    name: "Smartfon (Mobil Qurilma)",
    category: "Portativ Kompyuter Qurilmalari",
    en_name: "Smartphone",
    icon: "📱",
    summary: "Sensorli ekran, kamera, GPS va mobil protsessorga ega cho'ntak kompyuteri.",
    purpose: "Aloqa, internet, mobil ilovalarni ishga tushirish va dasturchilar uchun Android/iOS dasturlarni sinash (USB Debugging).",
    how_it_works: "ARM arxitekturali SoC (CPU+GPU+NPU) operatsion tizimni boshqaradi, sensorli ekran sig'imli (capacitive) teginishni o'qiydi.",
    structure: [
      { part: "AMOLED / IPS Sensorli Ekran", desc: "Bir vaqtning o'zida ham chiqarish, ham kiritish qurilmasi." },
      { part: "ARM SoC va Xotira", desc: "Hisoblash, AI va grafikani bajaradi." },
      { part: "Kamera, Akkumulyator va USB-C", desc: "Tasvir olish, quvvatlash va ADB ma'lumot almashish." }
    ],
    specs: {
      "OS": "Android / iOS",
      "Protsessor": "ARM 64-bit (8 yadroli)",
      "Ulanish": "USB-C, Wi-Fi 6, Bluetooth 5.3, 5G",
      "Sensorlar": "Akselerometr, Giroskop, GPS"
    },
    applications: "Mobil dasturlash (Flutter/React Native), AR/VR, kundalik aloqa.",
    wiring: "USB kabel orqali kompyuterga ADB (Android Debug Bridge) rejimida ulanadi.",
    keywords: ["smartphone", "phone", "smartfon", "iphone", "android", "cellular telephone", "mobile"]
  },
  {
    id: "external_hdd",
    name: "Tashqi Qattiq Disk (External HDD/SSD)",
    category: "Tashqi Kompyuter Qurilmalari (Saqlash)",
    en_name: "External Hard Drive",
    icon: "💽",
    summary: "Katta hajmdagi loyihalar, zaxira nusxalar va ma'lumotlarni saqlash uchun portativ xotira qurilmasi.",
    purpose: "1 TB dan 8 TB gacha bo'lgan ma'lumotlarni USB 3.2 / Type-C orqali tezkor ko'chirish va saqlash.",
    how_it_works: "Ichidagi SATA/NVMe disk USB-to-SATA/NVMe ko'prik kontrolleri orqali kompyuterga ulanadi.",
    structure: [
      { part: "Himoya Korpusi", desc: "Zarba va changdan saqlaydi." },
      { part: "SATA / NVMe Disk", desc: "Asosiy xotira moduli." },
      { part: "USB 3.2 / Type-C Porti", desc: "5–10 Gbps tezlikda ma'lumot uzatadi." }
    ],
    specs: { "Hajmi": "1 TB – 8 TB", "Tezlik": "130 – 1050 MB/s", "Interfeys": "USB 3.2 / USB-C" },
    applications: "Loyiha arxivlari, video montaj, tizim zaxira nusxalari (Backup).",
    keywords: ["external hdd", "external ssd", "tashqi disk", "portable drive"]
  },
  {
    id: "usb_hub",
    name: "USB Hub / Type-C Docking Station",
    category: "Tashqi Kompyuter Qurilmalari (Kengaytirish)",
    en_name: "USB-C Hub / Dock",
    icon: "🔌",
    summary: "Bitta USB-C portini bir nechta USB-A, HDMI, Ethernet va SD-karta portlariga aylantiruvchi adapter.",
    purpose: "Noutbuklarga bir vaqtda monitor, sichqoncha, klaviatura, tarmoq kabeli va fleshka ulash.",
    how_it_works: "Ichki USB Hub kontrolleri va DisplayPort Alt Mode chipi signallarni alohida portlarga taqsimlaydi.",
    structure: [
      { part: "USB-C Asosiy Kabel", desc: "Noutbukka ulanadi va 100W gacha quvvat o'tkazadi." },
      { part: "USB 3.0 & HDMI Portlari", desc: "4K monitor va periferiyani ulash uchun." },
      { part: "RJ45 & SD Reader", desc: "Simli internet va xotira kartalari uchun." }
    ],
    specs: { "Portlar": "6-in-1 dan 12-in-1 gacha", "Video": "4K @ 60Hz HDMI", "Quvvat": "100W Power Delivery" },
    applications: "Zamonaviy ultrabuklar, MacBook va dasturchi ish stollari.",
    keywords: ["usb hub", "docking station", "type-c hub", "adapter"]
  },
  {
    id: "cpu_cooler",
    name: "Protsessor Kuleri (CPU Cooler)",
    category: "Kompyuter jihozlari",
    en_name: "CPU Cooling System",
    icon: "❄️",
    summary: "Protsessordan chiqayotgan kuchli issiqlikni so'rib olib tarqatuvchi sovutish tizimi.",
    purpose: "CPU haroratini xavfsiz darajada (40–80°C) ushlab, qizib ketish (throttling) oldini olish.",
    how_it_works: "Mis issiqlik trubkalari (heatpipes) protsessor issiqligini alyuminiy radiatorga olib chiqadi, ventilyator esa uni sovutadi.",
    structure: [
      { part: "Mis Taglik va Issiqlik Trubkalari", desc: "Issiqlikni tez o'tkazadi." },
      { part: "Alyuminiy Radiator Qanotlari", desc: "Issiqlikni havoga tarqatadi." },
      { part: "PWM Ventilyator", desc: "Haroratga qarab aylanish tezligini o'zgartiradi." }
    ],
    specs: { "TDP quvvati": "95W – 250W", "Tezlik": "800 – 2200 RPM", "Ulanish": "4-pin PWM" },
    applications: "Desktop kompyuterlar, serverlar, render stansiyalari.",
    keywords: ["cpu cooler", "kuler", "heatsink", "fan", "sovutgich"]
  },
  {
    id: "hdd",
    name: "Mexanik Qattiq Disk (HDD)",
    category: "Kompyuter jihozlari",
    en_name: "Hard Disk Drive (HDD)",
    icon: "💿",
    summary: "Magnit plastinalar va o'qish kallagi yordamida katta hajmli ma'lumotlarni arzon narxda saqlovchi disk.",
    purpose: "Arxivlar, video fayllar, server ma'lumotlar bazalarini uzoq muddat saqlash.",
    how_it_works: "Shpindel dvigatel magnit diskni 5400–7200 RPM tezlikda aylantiradi, magnit kallak esa sektorlarga yozadi/o'qiydi.",
    structure: [
      { part: "Magnit Plastinalar", desc: "Ma'lumot bitlarini magnit maydon sifatida saqlaydi." },
      { part: "Harakatlanuvchi O'qish Kallagi", desc: "Nanometr masofada turib ma'lumot o'qiydi." },
      { part: "SATA III Kontroller", desc: "Ona plata bilan 6 Gbps tezlikda bog'lanadi." }
    ],
    specs: { "Hajmi": "1 TB – 20 TB", "Tezlik": "5400 / 7200 RPM", "Interfeys": "SATA III" },
    applications: "Ma'lumotlar markazlari, NAS serverlar, videokuzatuv tizimlari.",
    keywords: ["hdd", "hard disk", "sata hdd", "qattiq disk"]
  },
  {
    id: "ethernet_cable",
    name: "Tarmoq Kabeli (UTP / RJ45)",
    category: "Tarmoq Qurilmalari",
    en_name: "Ethernet Patch Cord (RJ45)",
    icon: "🔗",
    summary: "Kompyuter va router/switch o'rtasida barqaror simli internet aloqasini ta'minlovchi kabel.",
    purpose: "Wi-Fi ga nisbatan past kechikish (ping) va yuqori tezlikda lokal/global tarmoqqa ulanish.",
    how_it_works: "Ichidagi 8 ta (4 juft) o'ralgan mis simlar elektromagnit shovqinlarni kamaytirib, Gigabit signal uzatadi.",
    structure: [
      { part: "RJ45 (8P8C) Konnektor", desc: "Oltin qoplamali 8 ta kontaktli ulagich." },
      { part: "4 Juft O'ralgan Mis Simlar (Twisted Pair)", desc: "Ma'lumot uzatish va qabul qilish juftlari." }
    ],
    specs: { "Kategoriya": "Cat5e / Cat6 / Cat6a", "Tezlik": "1 Gbps – 10 Gbps", "Maksimal uzunlik": "100 metr" },
    applications: "Ofislar, kompyuter xonalari, serverlar, onlayn o'yinlar.",
    keywords: ["ethernet", "rj45", "lan cable", "utp", "cat6"]
  },
  {
    id: "vr_headset",
    name: "VR Shlem (Virtual Reallik Ko'zoynagi)",
    category: "Multimediya va Kelajak Texnologiyalari",
    en_name: "Virtual Reality Headset",
    icon: "🥽",
    summary: "Foydalanuvchini 360° uch o'lchamli virtual muhitga olib kiruvchi interaktiv displey va datchiklar tizimi.",
    purpose: "3D simulyatorlar, o'yinlar, arxitektura vizualizatsiyasi va virtual laboratoriyalar.",
    how_it_works: "Har bir ko'z uchun yuqori aniqlikdagi ekranlar va ichki giroskop/kameralar bosh harakatini real vaqtda kuzatadi.",
    structure: [
      { part: "Ikki Ko'zli OLED/LCD Ekranlar", desc: "Stereoskopik 3D tasvir yaratadi." },
      { part: "Kuzatuv Kameralari (6DoF)", desc: "Bosh va qo'l harakatlarini fazoda aniqlaydi." },
      { part: "Fazoviy Audio Dinamiklar", desc: "360° ovoz effektini beradi." }
    ],
    specs: { "Ruxsat": "4K+ (har ko'zga ~2K)", "Yangilanish": "90 – 120 Hz", "Kuzatuv": "6DoF Inside-Out" },
    applications: "Unity/Unreal 3D dasturlash, tibbiy va muhandislik simulyatorlari.",
    keywords: ["vr", "virtual reality", "oculus", "meta quest", "vr headset"]
  },
  {
    id: "printer_3d",
    name: "3D Printer",
    category: "Raqamli Ishlab Chiqarish",
    en_name: "3D Printer (FDM)",
    icon: "🏗️",
    summary: "Kompyuterdagi 3D modelni (.STL/.OBJ) qatlam-baqatlam eritilgan plastikdan haqiqiy jismga aylantiruvchi qurilma.",
    purpose: "Robot qismlari, korpuslar, prototiplar va o'quv maketlarini chop etish.",
    how_it_works: "G-kod dasturi asosida ekstruuder boshchasi X/Y/Z o'qlari bo'ylab harakatlanib, PLA/ABS plastikni 200°C da eritib quyadi.",
    structure: [
      { part: "Ekstruder va Issiq Uchi (Hotend)", desc: "Plastik ipni (filament) eritib chiqaradi." },
      { part: "Isitiladigan Ishchi Stol (Heatbed)", desc: "Modelning tekis yopishishini ta'minlaydi." },
      { part: "X/Y/Z Qadamli Dvigatellar", desc: "0.1 mm aniqlikda harakatlantiradi." }
    ],
    specs: { "Texnologiya": "FDM / SLA", "Aniqlik": "0.1 – 0.2 mm", "Fayl formati": "STL, OBJ, G-code" },
    applications: "Robototexnika, sanoat dizayni, tibbiyot, universitet laboratoriyalari.",
    keywords: ["3d printer", "fdm", "ender", "prusa", "filament"]
  },
  {
    id: "power_bank",
    name: "Power Bank (Portativ Quvvat Manbai)",
    category: "Elektr Ta'minoti Qurilmalari",
    en_name: "Portable Power Bank",
    icon: "⚡",
    summary: "Smartfon, planshet va noutbuklarni rozetkasiz quvvatlash uchun ko'chma litiy-polimer akkumulyator.",
    purpose: "Safarda yoki elektr yo'q paytda mobil va IoT qurilmalarni quvvat bilan ta'minlash.",
    how_it_works: "3.7V li litiy batareyalarni ichki DC-DC Boost kontrolleri 5V/9V/20V (PD) ga ko'tarib chiqaradi.",
    structure: [
      { part: "Li-Po / Li-Ion Batareya Elementlari", desc: "Elektr energiyasini saqlaydi." },
      { part: "BMS Himoya va PD Kontroller", desc: "Tez zaryadlash (Fast Charge) ni boshqaradi." },
      { part: "USB-A / USB-C Portlari", desc: "Chiqish va qayta quvvatlash uchun." }
    ],
    specs: { "Sig'im": "10,000 – 30,000 mAh", "Quvvat": "18W – 100W PD", "Portlar": "USB-C, USB-A" },
    applications: "Mobil qurilmalar, Raspberry Pi/Arduino portativ loyihalari.",
    keywords: ["power bank", "powerbank", "portable charger", "batareya"]
  },
  {
    id: "wifi_adapter",
    name: "USB Wi-Fi / Bluetooth Adapter",
    category: "Tarmoq Qurilmalari",
    en_name: "USB Wireless Adapter",
    icon: "📶",
    summary: "Simsiz tarmoq moduli bo'lmagan desktop kompyuterlarga Wi-Fi va Bluetooth qo'shuvchi ixcham qurilma.",
    purpose: "Tizim blokini simsiz internetga va Bluetooth quloqchin/sichqonchalarga ulash.",
    how_it_works: "USB portdan quvvat olib, RF transceiver chipi va antenna orqali 2.4/5 GHz radioto'lqinlarda ma'lumot almashadi.",
    structure: [
      { part: "Tashqi Yo'naltirilgan Antenna", desc: "Signal qabul qilish masofasini oshiradi." },
      { part: "Wi-Fi / BT Radio Chipi", desc: "802.11ac/ax (Wi-Fi 6) protokolini qayta ishlaydi." }
    ],
    specs: { "Standart": "Wi-Fi 5 / Wi-Fi 6", "Tezlik": "600 – 1800 Mbps", "Chastota": "2.4 GHz & 5 GHz" },
    applications: "Desktop PC lar, Linux/Kali tarmoq testlari.",
    keywords: ["wifi adapter", "dongle", "wireless usb", "bluetooth adapter"]
  },
  {
    id: "server_rack",
    name: "Server Shkafi / Server Bloki",
    category: "Tarmoq va Server Tizimlari",
    en_name: "Rackmount Server",
    icon: "🗄️",
    summary: "Veb-saytlar, ma'lumotlar bazalari va bulutli xizmatlarni 24/7 uzluksiz ishlatib turuvchi kuchli kompyuter.",
    purpose: "Backend dasturlar, API lar, Docker konteynerlar va katta ma'lumotlar bazalarini joylashtirish.",
    how_it_works: "Ko'p yadroli Xeon/EPYC protsessorlar, ECC xotira va RAID disklar Linux tizimida doimiy xizmat ko'rsatadi.",
    structure: [
      { part: "Hot-Swap RAID Disklar", desc: "Serverni o'chirmasdan disk almashtirish imkoniyati." },
      { part: "Ikki Baravar Quvvat Bloki", desc: "Biri o'chsa ikkinchisi ishlaydi." },
      { part: "Yuqori Tezlikdagi Kulerlar", desc: "24/7 sovutishni ta'minlaydi." }
    ],
    specs: { "Form-faktor": "1U / 2U / 4U Rack", "RAM": "64 GB – 2 TB ECC", "Tarmoq": "10 Gbps Dual SFP+" },
    applications: "Cloud hosting (Render/AWS), ma'lumotlar markazlari, DevOps.",
    keywords: ["server", "rack", "data center", "nas", "mainframe"]
  },
  {
    id: "smartwatch",
    name: "Aqlli Soat (Smartwatch)",
    category: "Portativ Kompyuter Qurilmalari",
    en_name: "Smartwatch",
    icon: "⌚",
    summary: "Bilakka taqiladigan, bildirishnomalar, puls, qadam va dasturlarni boshqaruvchi mini-kompyuter.",
    purpose: "Sog'liqni kuzatish, sport, tezkor bildirishnomalar va NFC to'lovlar.",
    how_it_works: "Past energiyali ARM chipi optik yurak urishi datchigi va Bluetooth Low Energy (BLE) orqali smartfon bilan bog'lanadi.",
    structure: [
      { part: "AMOLED Sensorli Ekran", desc: "Kichik doira yoki to'rtburchak displey." },
      { part: "Optik PPG Sensor", desc: "Yashil/qizil LED bilan puls va kislorodni o'lchaydi." }
    ],
    specs: { "Aloqa": "Bluetooth 5.3, Wi-Fi, NFC", "Batareya": "2 – 14 kun", "Himoya": "IP68 / 5ATM" },
    applications: "WearOS / WatchOS ilovalari, fitnes, IoT.",
    keywords: ["smartwatch", "apple watch", "aqlli soat", "watch"]
  }
];

// Qidirish va aniqlash yordamchi funksiyalari
function findDeviceByKeyword(text) {
  if (!text) return null;
  const clean = text.toLowerCase();
  
  for (const device of DEVICES_DATABASE) {
    if (clean.includes(device.id.toLowerCase())) return device;
    if (clean.includes(device.name.toLowerCase())) return device;
    if (clean.includes(device.en_name.toLowerCase())) return device;
    for (const kw of device.keywords) {
      if (clean.includes(kw.toLowerCase())) return device;
    }
  }
  return null;
}

