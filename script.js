
const API_KEY = "AIzaSyDMgLO6w5IE-_3_ANVt4Ubn4kLZM1U_mQw";
const plants = [
    { 
        id: 1, 
        nameKz: "Ақ сексеуіл", nameEn: "White Saxaul",
        difficulty: "HARD", heightAvg: "2-3 метр",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Аз", waterLevelEn: "Low",
        summaryKz: "Ақ сексеуіл (Hard): Өте баяу өседі, суды аз ішеді, бірақ күн сәулесін өте көп талап етеді.",
        summaryEn: "White Saxaul (Hard): Grows very slowly, requires little water, but needs maximum sunlight.",
        maxHeight: 300, growthSpeed: 0.1, waterDrain: 0.2, emoji: "🌵"
    },
    { 
        id: 2, 
        nameKz: "Сиверс алмасы", nameEn: "Sievers Apple",
        difficulty: "NORMAL", heightAvg: "4-5 метр",
        sunLevelKz: "Орташа", sunLevelEn: "Medium",
        waterLevelKz: "Көп", waterLevelEn: "High",
        summaryKz: "Сиверс алмасы (Normal): Тез өседі, бірақ тұрақты суаруды қажет етеді. Күн көзін жақсы көреді.",
        summaryEn: "Sievers Apple (Normal): Grows fast but needs regular watering and moderate sunlight.",
        maxHeight: 500, growthSpeed: 0.4, waterDrain: 0.8, emoji: "🍎"
    },
    { 
        id: 3, 
        nameKz: "Шренк шыршасы", nameEn: "Schrenk's Spruce",
        difficulty: "HARD", heightAvg: "15-20 метр",
        sunLevelKz: "Аз", sunLevelEn: "Low",
        waterLevelKz: "Орташа", waterLevelEn: "Medium",
        summaryKz: "Шренк шыршасы (Hard): Салқынды сүйеді, өте баяу өседі, бірақ күннен көрі көлеңкені ұнатады.",
        summaryEn: "Schrenk's Spruce (Hard): Prefers cold climates, grows slowly, and loves shade over direct sun.",
        maxHeight: 2000, growthSpeed: 0.15, waterDrain: 0.5, emoji: "🌲"
    },
    { 
        id: 4, 
        nameKz: "Грейг қызғалдағы", nameEn: "Greig's Tulip",
        difficulty: "NORMAL", heightAvg: "20-30 см",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Орташа", waterLevelEn: "Medium",
        summaryKz: "Грейг қызғалдағы (Normal): Көктемгі жылуды сүйеді. Бойы кішкентай, бірақ өте нәзік күтімді қалайды.",
        summaryEn: "Greig's Tulip (Normal): Loves spring warmth. Small height, requires very delicate care.",
        maxHeight: 30, growthSpeed: 0.5, waterDrain: 0.4, emoji: "🌷"
    },
    { 
        id: 5, 
        nameKz: "Жантақ", nameEn: "Camel Thorn",
        difficulty: "EASY", heightAvg: "50-80 см",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Аз", waterLevelEn: "Low",
        summaryKz: "Жантақ (Easy): Шөлдің нағыз батыры. Су ішпей-ақ күннің астында жап-жасыл болып тұра береді.",
        summaryEn: "Camel Thorn (Easy): Desert hero. Stays green under intense sun with almost no water.",
        maxHeight: 80, growthSpeed: 0.6, waterDrain: 0.1, emoji: "🌿"
    },
    { 
        id: 6, 
        nameKz: "Алтай раушаны", nameEn: "Altai Rose",
        difficulty: "NORMAL", heightAvg: "1-1.5 метр",
        sunLevelKz: "Орташа", sunLevelEn: "Medium",
        waterLevelKz: "Көп", waterLevelEn: "High",
        summaryKz: "Алтай раушаны (Normal): Тау бөктерінде өседі. Гүлдеуі үшін су мен орташа күн сәулесі қажет.",
        summaryEn: "Altai Rose (Normal): Grows on hillsides. Needs plenty of water and moderate sun to bloom.",
        maxHeight: 150, growthSpeed: 0.4, waterDrain: 0.7, emoji: "🌹"
    },
    { 
        id: 7, 
        nameKz: "Іле бөріқарақаты", nameEn: "Ili Barberry",
        difficulty: "EASY", heightAvg: "1 метр",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Аз", waterLevelEn: "Low",
        summaryKz: "Іле бөріқарақаты (Easy): Ыстыққа өте төзімді бұта. Күтімі өте оңай, күн сүйгіш.",
        summaryEn: "Ili Barberry (Easy): Highly heat-resistant shrub. Very easy to care for, loves the sun.",
        maxHeight: 100, growthSpeed: 0.5, waterDrain: 0.2, emoji: "🌿"
    },
    { 
        id: 8, 
        nameKz: "Қарағай", nameEn: "Pine Tree",
        difficulty: "NORMAL", heightAvg: "10-15 метр",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Аз", waterLevelEn: "Low",
        summaryKz: "Қарағай (Normal): Құмды топырақты жақсы көреді. Жарық сүйгіш, бірақ суды көп қажет етпейді.",
        summaryEn: "Pine Tree (Normal): Prefers sandy soil. Light-loving but doesn't need much water.",
        maxHeight: 1500, growthSpeed: 0.2, waterDrain: 0.3, emoji: "🌲"
    },
    { 
        id: 9, 
        nameKz: "Төмен бадам", nameEn: "Dwarf Almond",
        difficulty: "HARD", heightAvg: "1 метр",
        sunLevelKz: "Орташа", sunLevelEn: "Medium",
        waterLevelKz: "Аз", waterLevelEn: "Low",
        summaryKz: "Төмен бадам (Hard): Сирек кездеседі. Көктемде әдемі гүлдейді, бірақ топырағына өте талғампаз.",
        summaryEn: "Dwarf Almond (Hard): Rare species. Beautiful spring blooms, very picky about soil.",
        maxHeight: 100, growthSpeed: 0.3, waterDrain: 0.2, emoji: "🌸"
    },
    { 
        id: 10, 
        nameKz: "Қазақстан каштаны", nameEn: "Kazakhstan Chestnut",
        difficulty: "NORMAL", heightAvg: "15-18 метр",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Көп", waterLevelEn: "High",
        summaryKz: "Қазақстан каштаны (Normal): Үлкен ағаш. Көлеңке береді, бірақ өзіне күн мен суды көп мөлшерде сұрайды.",
        summaryEn: "Kazakhstan Chestnut (Normal): Large tree. Provides shade but requires lots of sun and water.",
        maxHeight: 1800, growthSpeed: 0.35, waterDrain: 1.0, emoji: "🌳"
    },
    { 
        id: 21, 
        nameKz: "Қазақстан қызғалдағы", nameEn: "Kazakhstan Tulip",
        difficulty: "NORMAL", heightAvg: "25-40 см",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Орташа", waterLevelEn: "Medium",
        summaryKz: "Қазақстан қызғалдағы (Normal): Далалық аймақтарда өседі. Көктемде мол су мен жарықты қажет етеді.",
        summaryEn: "Kazakhstan Tulip (Normal): Grows in steppe regions. Needs plenty of water and light during spring.",
        maxHeight: 40, growthSpeed: 0.5, waterDrain: 0.5, emoji: "🌷"
    },
    { 
        id: 22, 
        nameKz: "Кәдімгі арша", nameEn: "Common Juniper",
        difficulty: "HARD", heightAvg: "1-3 метр",
        sunLevelKz: "Орташа", sunLevelEn: "Medium",
        waterLevelKz: "Аз", waterLevelEn: "Low",
        summaryKz: "Кәдімгі арша (Hard): Өте баяу өседі. Таулы жердің таза ауасы мен аз ылғалды ұнатады.",
        summaryEn: "Common Juniper (Hard): Grows very slowly. Loves clean mountain air and low humidity.",
        maxHeight: 250, growthSpeed: 0.08, waterDrain: 0.2, emoji: "🌲"
    },
    { 
        id: 23, 
        nameKz: "Тянь-Шань шетені", nameEn: "Tien Shan Mountain Ash",
        difficulty: "NORMAL", heightAvg: "3-5 метр",
        sunLevelKz: "Орташа", sunLevelEn: "Medium",
        waterLevelKz: "Көп", waterLevelEn: "High",
        summaryKz: "Тянь-Шань шетені (Normal): Биік тауларда өседі. Суыққа төзімді, бірақ ылғалды топырақты сүйеді.",
        summaryEn: "Mountain Ash (Normal): Grows in high mountains. Cold-resistant but loves moist soil.",
        maxHeight: 500, growthSpeed: 0.3, waterDrain: 0.7, emoji: "🌳"
    },
    { 
        id: 24, 
        nameKz: "Дала талы", nameEn: "Steppe Willow",
        difficulty: "EASY", heightAvg: "2-4 метр",
        sunLevelKz: "Орташа", sunLevelEn: "Medium",
        waterLevelKz: "Өте көп", waterLevelEn: "Very High",
        summaryKz: "Дала талы (Easy): Өзен жағасында тез өседі. Сусыз өмір сүре алмайды, күтімі оңай.",
        summaryEn: "Steppe Willow (Easy): Grows fast near rivers. Cannot survive without water, easy to care for.",
        maxHeight: 400, growthSpeed: 0.6, waterDrain: 1.5, emoji: "🌿"
    },
    { 
        id: 25, 
        nameKz: "Қызыл жидек", nameEn: "Red Currant",
        difficulty: "NORMAL", heightAvg: "1-1.5 метр",
        sunLevelKz: "Орташа", sunLevelEn: "Medium",
        waterLevelKz: "Көп", waterLevelEn: "High",
        summaryKz: "Қызыл жидек (Normal): Орташа биіктіктегі бұта. Тәтті жидек беру үшін күн мен су тең болуы керек.",
        summaryEn: "Red Currant (Normal): Medium shrub. Needs balanced sun and water to produce sweet berries.",
        maxHeight: 150, growthSpeed: 0.4, waterDrain: 0.8, emoji: "🍒"
    },
    { 
        id: 26, 
        nameKz: "Ақ терек", nameEn: "White Poplar",
        difficulty: "EASY", heightAvg: "15-25 метр",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Көп", waterLevelEn: "High",
        summaryKz: "Ақ терек (Easy): Өте жылдам өсетін алып ағаш. Жарық пен суды көп мөлшерде талап етеді.",
        summaryEn: "White Poplar (Easy): A giant tree that grows very fast. Requires a lot of light and water.",
        maxHeight: 2500, growthSpeed: 0.7, waterDrain: 1.2, emoji: "🌳"
    },
    { 
        id: 27, 
        nameKz: "Қазақстан валерианасы", nameEn: "Valerian",
        difficulty: "NORMAL", heightAvg: "60-100 см",
        sunLevelKz: "Аз", sunLevelEn: "Low",
        waterLevelKz: "Орташа", waterLevelEn: "Medium",
        summaryKz: "Валериана (Normal): Емдік шөп. Көлеңкелі және ылғалды жерлерді ұнатады.",
        summaryEn: "Valerian (Normal): Medicinal herb. Prefers shady and moist environments.",
        maxHeight: 100, growthSpeed: 0.35, waterDrain: 0.4, emoji: "🌱"
    },
    { 
        id: 28, 
        nameKz: "Ақ тұңғиық", nameEn: "White Water Lily",
        difficulty: "HARD", heightAvg: "Су бетінде",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Максимум", waterLevelEn: "Maximum",
        summaryKz: "Ақ тұңғиық (Hard): Тек таза суда өседі. Күн сәулесі мен тұрақты су деңгейін қажет етеді.",
        summaryEn: "Water Lily (Hard): Grows only in clean water. Needs sunlight and stable water levels.",
        maxHeight: 10, growthSpeed: 0.2, waterDrain: 2.0, emoji: "🪷"
    },
    { 
        id: 29, 
        nameKz: "Дала шүйгіншөбі", nameEn: "Steppe Sage",
        difficulty: "EASY", heightAvg: "40-70 см",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Аз", waterLevelEn: "Low",
        summaryKz: "Дала шүйгіншөбі (Easy): Қуаңшылыққа төзімді. Күн астында жақсы иіс шығарып өседі.",
        summaryEn: "Steppe Sage (Easy): Drought-resistant. Grows well under the sun with a strong aroma.",
        maxHeight: 70, growthSpeed: 0.5, waterDrain: 0.2, emoji: "🌿"
    },
    { 
        id: 30, 
        nameKz: "Шығыс шыршасы", nameEn: "Oriental Spruce",
        difficulty: "HARD", heightAvg: "10-12 метр",
        sunLevelKz: "Орташа", sunLevelEn: "Medium",
        waterLevelKz: "Орташа", waterLevelEn: "Medium",
        summaryKz: "Шығыс шыршасы (Hard): Сәндік ағаш. Баяу өседі және қатты желден қорғауды қажет етеді.",
        summaryEn: "Oriental Spruce (Hard): Ornamental tree. Grows slowly and needs protection from strong winds.",
        maxHeight: 1200, growthSpeed: 0.12, waterDrain: 0.4, emoji: "🌲"
    },
    { 
        id: 31, 
        nameKz: "Кәдімгі өрік", nameEn: "Common Apricot",
        difficulty: "NORMAL", heightAvg: "3-6 метр",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Орташа", waterLevelEn: "Medium",
        summaryKz: "Өрік (Normal): Күнді жақсы көреді. Жеміс беруі үшін көктемде суды молырақ қажет етеді.",
        summaryEn: "Apricot (Normal): Loves the sun. Needs more water in spring to produce fruit.",
        maxHeight: 600, growthSpeed: 0.4, waterDrain: 0.7, emoji: "🍑"
    },
    { 
        id: 32, 
        nameKz: "Жабайы сарымсақ", nameEn: "Wild Garlic",
        difficulty: "EASY", heightAvg: "30-50 см",
        sunLevelKz: "Орташа", sunLevelEn: "Medium",
        waterLevelKz: "Орташа", waterLevelEn: "Medium",
        summaryKz: "Жабайы сарымсақ (Easy): Тау етегінде өседі. Күтімі оңай, пайдасы өте көп.",
        summaryEn: "Wild Garlic (Easy): Grows at the foot of mountains. Easy to care for, very healthy.",
        maxHeight: 50, growthSpeed: 0.6, waterDrain: 0.3, emoji: "🧄"
    },
    { 
        id: 33, 
        nameKz: "Алтай балқарағайы", nameEn: "Altai Larch",
        difficulty: "HARD", heightAvg: "15-20 метр",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Орташа", waterLevelEn: "Medium",
        summaryKz: "Балқарағай (Hard): Қыста қылқанын төгетін ерекше ағаш. Таза ауа мен жарықты сүйеді.",
        summaryEn: "Altai Larch (Hard): Unique tree that drops needles in winter. Loves fresh air and light.",
        maxHeight: 2000, growthSpeed: 0.18, waterDrain: 0.5, emoji: "🌲"
    },
    { 
        id: 34, 
        nameKz: "Шаған", nameEn: "Ash Tree",
        difficulty: "NORMAL", heightAvg: "12-15 метр",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Көп", waterLevelEn: "High",
        summaryKz: "Шаған (Normal): Мықты ағаш. Топырағы құнарлы және ылғалды болғанын қалайды.",
        summaryEn: "Ash Tree (Normal): Strong tree. Prefers fertile and moist soil.",
        maxHeight: 1500, growthSpeed: 0.3, waterDrain: 0.9, emoji: "🌳"
    },
    { 
        id: 35, 
        nameKz: "Тікенді итмұрын", nameEn: "Prickly Rosehip",
        difficulty: "EASY", heightAvg: "1.5-2 метр",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Аз", waterLevelEn: "Low",
        summaryKz: "Итмұрын (Easy): Төзімді бұта. Күн астында жақсы өседі, суды көп сұрамайды.",
        summaryEn: "Rosehip (Easy): Hardy shrub. Grows well in the sun, doesn't ask for much water.",
        maxHeight: 200, growthSpeed: 0.5, waterDrain: 0.3, emoji: "🌹"
    },
    { 
        id: 36, 
        nameKz: "Тау сағызы", nameEn: "Mountain Chondrilla",
        difficulty: "HARD", heightAvg: "40-60 см",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Аз", waterLevelEn: "Low",
        summaryKz: "Тау сағызы (Hard): Тасты жерлерде өседі. Өте баяу дамиды, ыстыққа төзімді.",
        summaryEn: "Mountain Chondrilla (Hard): Grows in rocky areas. Develops very slowly, heat-resistant.",
        maxHeight: 60, growthSpeed: 0.1, waterDrain: 0.1, emoji: "🌿"
    },
    { 
        id: 37, 
        nameKz: "Қара қарақат", nameEn: "Black Currant",
        difficulty: "NORMAL", heightAvg: "1-1.2 метр",
        sunLevelKz: "Орташа", sunLevelEn: "Medium",
        waterLevelKz: "Көп", waterLevelEn: "High",
        summaryKz: "Қара қарақат (Normal): Дәруменге бай. Ылғалды жақсы көреді, көлеңкеде де өсе алады.",
        summaryEn: "Black Currant (Normal): Rich in vitamins. Loves moisture, can grow in partial shade.",
        maxHeight: 120, growthSpeed: 0.45, waterDrain: 0.9, emoji: "🫐"
    },
    { 
        id: 38, 
        nameKz: "Қарағаш", nameEn: "Elm Tree",
        difficulty: "EASY", heightAvg: "10-12 метр",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Орташа", waterLevelEn: "Medium",
        summaryKz: "Қарағаш (Easy): Қалалық жерге бейімделген. Шаңға төзімді, тез өседі.",
        summaryEn: "Elm Tree (Easy): Adapted to urban environments. Dust-resistant, grows quickly.",
        maxHeight: 1200, growthSpeed: 0.55, waterDrain: 0.6, emoji: "🌳"
    },
    { 
        id: 39, 
        nameKz: "Алтай қоңыраугүлі", nameEn: "Altai Bellflower",
        difficulty: "NORMAL", heightAvg: "30-50 см",
        sunLevelKz: "Орташа", sunLevelEn: "Medium",
        waterLevelKz: "Орташа", waterLevelEn: "Medium",
        summaryKz: "Қоңыраугүл (Normal): Тау шалғындарында өседі. Әсем гүлдеуі үшін тұрақты ылғал керек.",
        summaryEn: "Bellflower (Normal): Grows in mountain meadows. Needs regular moisture for beautiful blooming.",
        maxHeight: 50, growthSpeed: 0.4, waterDrain: 0.5, emoji: "🔔"
    },
    { 
        id: 40, 
        nameKz: "Қызыл қайың", nameEn: "Red Birch",
        difficulty: "HARD", heightAvg: "5-8 метр",
        sunLevelKz: "Орташа", sunLevelEn: "Medium",
        waterLevelKz: "Көп", waterLevelEn: "High",
        summaryKz: "Қызыл қайың (Hard): Сирек кездесетін түрі. Ерекше күтім мен таза суды қажет етеді.",
        summaryEn: "Red Birch (Hard): Rare species. Requires special care and clean water.",
        maxHeight: 800, growthSpeed: 0.2, waterDrain: 0.8, emoji: "🌳"
    },
    { 
        id: 41, 
        nameKz: "Шырша", nameEn: "Fir Tree",
        difficulty: "NORMAL", heightAvg: "15-20 метр",
        sunLevelKz: "Аз", sunLevelEn: "Low",
        waterLevelKz: "Орташа", waterLevelEn: "Medium",
        summaryKz: "Шырша (Normal): Көлеңкені жақсы көреді. Жыл бойы жап-жасыл болып тұрады.",
        summaryEn: "Fir Tree (Normal): Loves shade. Stays green throughout the year.",
        maxHeight: 2000, growthSpeed: 0.25, waterDrain: 0.6, emoji: "🌲"
    },
    { 
        id: 42, 
        nameKz: "Тау шиесі", nameEn: "Mountain Cherry",
        difficulty: "NORMAL", heightAvg: "2-3 метр",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Орташа", waterLevelEn: "Medium",
        summaryKz: "Тау шиесі (Normal): Күн шуағын сүйеді. Тасты топырақта да өсе береді.",
        summaryEn: "Mountain Cherry (Normal): Loves sunlight. Can grow even in rocky soils.",
        maxHeight: 300, growthSpeed: 0.35, waterDrain: 0.5, emoji: "🍒"
    },
    { 
        id: 43, 
        nameKz: "Дүйсенбі жусаны", nameEn: "Wormwood",
        difficulty: "EASY", heightAvg: "30-60 см",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Аз", waterLevelEn: "Low",
        summaryKz: "Жусан (Easy): Дала иісі. Суды мүлдем қажет етпейді десе де болады, өте төзімді.",
        summaryEn: "Wormwood (Easy): The smell of the steppe. Needs almost no water, very hardy.",
        maxHeight: 60, growthSpeed: 0.7, waterDrain: 0.1, emoji: "🌾"
    },
    { 
        id: 44, 
        nameKz: "Алтай маралоты", nameEn: "Maral Root",
        difficulty: "HARD", heightAvg: "1-1.2 метр",
        sunLevelKz: "Орташа", sunLevelEn: "Medium",
        waterLevelKz: "Көп", waterLevelEn: "High",
        summaryKz: "Маралот (Hard): Емдік өсімдік. Тек таза таулы аймақта, ылғалды жерде өседі.",
        summaryEn: "Maral Root (Hard): Medicinal plant. Grows only in clean mountain areas with high moisture.",
        maxHeight: 120, growthSpeed: 0.2, waterDrain: 0.9, emoji: "🌿"
    },
    { 
        id: 45, 
        nameKz: "Кәдімгі емен", nameEn: "English Oak",
        difficulty: "HARD", heightAvg: "20-25 метр",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Орташа", waterLevelEn: "Medium",
        summaryKz: "Емен (Hard): Өте ұзақ өмір сүреді. Мықты тамыр жаю үшін кеңістік пен уақыт керек.",
        summaryEn: "Oak (Hard): Lives very long. Needs space and time to develop strong roots.",
        maxHeight: 2500, growthSpeed: 0.1, waterDrain: 0.7, emoji: "🌳"
    },
    { 
        id: 46, 
        nameKz: "Жабайы таңқурай", nameEn: "Wild Raspberry",
        difficulty: "EASY", heightAvg: "1-1.5 метр",
        sunLevelKz: "Орташа", sunLevelEn: "Medium",
        waterLevelKz: "Көп", waterLevelEn: "High",
        summaryKz: "Таңқурай (Easy): Тез таралады. Суды жиі құйсаң, жемісі тәтті әрі ірі болады.",
        summaryEn: "Wild Raspberry (Easy): Spreads quickly. Sweet and large berries if watered frequently.",
        maxHeight: 150, growthSpeed: 0.65, waterDrain: 1.0, emoji: "🍓"
    },
    { 
        id: 47, 
        nameKz: "Сарыағаш", nameEn: "Barberry",
        difficulty: "NORMAL", heightAvg: "2-3 метр",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Аз", waterLevelEn: "Low",
        summaryKz: "Сарыағаш (Normal): Тікенді бұта. Күн көзін жақсы көреді, құрғақшылыққа шыдамды.",
        summaryEn: "Barberry (Normal): Thorny shrub. Loves the sun, drought-resistant.",
        maxHeight: 300, growthSpeed: 0.4, waterDrain: 0.3, emoji: "🌿"
    },
    { 
        id: 48, 
        nameKz: "Ақбас жусан", nameEn: "White Sagebrush",
        difficulty: "EASY", heightAvg: "30-50 см",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Аз", waterLevelEn: "Low",
        summaryKz: "Ақбас жусан (Easy): Шөлейт жерлердің сәні. Суды аз ішеді, күн астында күміс түске боялады.",
        summaryEn: "White Sagebrush (Easy): Semi-desert beauty. Low water needs, turns silvery under the sun.",
        maxHeight: 50, growthSpeed: 0.6, waterDrain: 0.1, emoji: "🌾"
    },
    { 
        id: 49, 
        nameKz: "Көктерек", nameEn: "Aspen",
        difficulty: "NORMAL", heightAvg: "15-20 метр",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Көп", waterLevelEn: "High",
        summaryKz: "Көктерек (Normal): Жапырақтары үнемі дірілдеп тұрады. Ылғалды топырақ пен жарықты сүйеді.",
        summaryEn: "Aspen (Normal): Leaves always tremble. Prefers moist soil and bright light.",
        maxHeight: 2000, growthSpeed: 0.5, waterDrain: 1.1, emoji: "🌳"
    },
    { 
        id: 50, 
        nameKz: "Қазақстан мақтасы", nameEn: "Kazakh Cotton",
        difficulty: "HARD", heightAvg: "1-1.5 метр",
        sunLevelKz: "Максимум", sunLevelEn: "Maximum",
        waterLevelKz: "Көп", waterLevelEn: "High",
        summaryKz: "Мақта (Hard): Нағыз күннің баласы. Өте көп жылу мен тұрақты суаруды қажет етеді.",
        summaryEn: "Cotton (Hard): Child of the sun. Requires intense heat and consistent irrigation.",
        maxHeight: 150, growthSpeed: 0.3, waterDrain: 1.2, emoji: "☁️"
    },
    { 
        id: 51, nameKz: "Алтай левзеясы", nameEn: "Altai Leuzea",
        difficulty: "HARD", heightAvg: "1-1.5 метр",
        sunLevelKz: "Орташа", sunLevelEn: "Medium",
        waterLevelKz: "Көп", waterLevelEn: "High",
        summaryKz: "Левзея (Hard): Таудың биік белдеуінде өседі. Суыққа төзімді, бірақ ылғалды өте жақсы көреді.",
        summaryEn: "Leuzea (Hard): Grows in high mountain belts. Cold-resistant but loves high humidity.",
        maxHeight: 150, growthSpeed: 0.15, waterDrain: 0.8, emoji: "🌱"
    },
    { 
        id: 52, nameKz: "Қазақстан қөбендиі", nameEn: "Cousinia",
        difficulty: "EASY", heightAvg: "50-70 см",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Аз", waterLevelEn: "Low",
        summaryKz: "Қөбенди (Easy): Тікенді, шөлге бейімделген. Күн астында сусыз ұзақ өмір сүре алады.",
        summaryEn: "Cousinia (Easy): Thorny, desert-adapted. Can survive long periods without water under the sun.",
        maxHeight: 70, growthSpeed: 0.6, waterDrain: 0.1, emoji: "🌵"
    },
    { 
        id: 53, nameKz: "Іле ұшқаты", nameEn: "Ili Honeysuckle",
        difficulty: "NORMAL", heightAvg: "1.5-2 метр",
        sunLevelKz: "Орташа", sunLevelEn: "Medium",
        waterLevelKz: "Орташа", waterLevelEn: "Medium",
        summaryKz: "Іле ұшқаты (Normal): Өзен аңғарларында өседі. Әсем гүлдейтін, орташа күтімді қажет ететін бұта.",
        summaryEn: "Honeysuckle (Normal): Grows in river valleys. A flowering shrub needing moderate care.",
        maxHeight: 200, growthSpeed: 0.4, waterDrain: 0.5, emoji: "🌸"
    },
    { 
        id: 54, nameKz: "Қызыл сексеуіл", nameEn: "Red Saxaul",
        difficulty: "HARD", heightAvg: "3-4 метр",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Аз", waterLevelEn: "Low",
        summaryKz: "Қызыл сексеуіл (Hard): Құмды шөлдің символы. Тамыры терең, суды жер астынан өзі табады.",
        summaryEn: "Red Saxaul (Hard): Symbol of sandy deserts. Deep roots find water far underground.",
        maxHeight: 400, growthSpeed: 0.09, waterDrain: 0.2, emoji: "🌳"
    },
    { 
        id: 55, nameKz: "Тау сағызы", nameEn: "Mountain Rubber",
        difficulty: "HARD", heightAvg: "30-50 см",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Аз", waterLevelEn: "Low",
        summaryKz: "Тау сағызы (Hard): Одан табиғи каучук алынады. Өте баяу өседі, тасты жерді ұнатады.",
        summaryEn: "Mountain Rubber (Hard): Source of natural rubber. Grows very slowly, prefers rocky soil.",
        maxHeight: 50, growthSpeed: 0.1, waterDrain: 0.15, emoji: "🌿"
    },
    { 
        id: 56, nameKz: "Кәдімгі емен", nameEn: "Common Oak",
        difficulty: "HARD", heightAvg: "15-20 метр",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Орташа", waterLevelEn: "Medium",
        summaryKz: "Емен (Hard): Нағыз ұзақ жасаушы. Мықты діңі мен жапырақтары үшін көп жарық керек.",
        summaryEn: "Oak (Hard): A true long-liver. Needs plenty of light for its strong trunk and leaves.",
        maxHeight: 2000, growthSpeed: 0.05, waterDrain: 0.6, emoji: "🌳"
    },
    { 
        id: 57, nameKz: "Сөгеті сарыағашы", nameEn: "Sogety Barberry",
        difficulty: "NORMAL", heightAvg: "1 метр",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Аз", waterLevelEn: "Low",
        summaryKz: "Сарыағаш (Normal): Сөгеті жазығының эндемигі. Ыстық пен құрғақшылыққа өте төзімді.",
        summaryEn: "Barberry (Normal): Endemic to Sogety plain. Highly resistant to heat and drought.",
        maxHeight: 100, growthSpeed: 0.3, waterDrain: 0.2, emoji: "🌿"
    },
    { 
        id: 58, nameKz: "Жабайы жүзім", nameEn: "Wild Grape",
        difficulty: "NORMAL", heightAvg: "5-10 метр (шырмауық)",
        sunLevelKz: "Орташа", sunLevelEn: "Medium",
        waterLevelKz: "Көп", waterLevelEn: "High",
        summaryKz: "Жүзім (Normal): Ағаштарға шырмалып өседі. Көлеңкелі әрі ылғалды жерді ұнатады.",
        summaryEn: "Wild Grape (Normal): Climbs on trees. Prefers shady and moist environments.",
        maxHeight: 1000, growthSpeed: 0.5, waterDrain: 1.0, emoji: "🍇"
    },
    { 
        id: 59, nameKz: "Дала бедесі", nameEn: "Steppe Clover",
        difficulty: "EASY", heightAvg: "20-40 см",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Орташа", waterLevelEn: "Medium",
        summaryKz: "Беде (Easy): Топырақты құнарландырады. Күтімі оңай, далада өздігінен тез өседі.",
        summaryEn: "Clover (Easy): Enriches the soil. Easy to care for, grows quickly in the wild.",
        maxHeight: 40, growthSpeed: 0.7, waterDrain: 0.4, emoji: "☘️"
    },
    { 
        id: 60, nameKz: "Шөлейт жусаны", nameEn: "Desert Wormwood",
        difficulty: "EASY", heightAvg: "30-50 см",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Өте аз", waterLevelEn: "Very Low",
        summaryKz: "Жусан (Easy): Ерекше иісі бар. Суды мүлдем қажет етпейді, күнге өте құмар.",
        summaryEn: "Wormwood (Easy): Has a unique scent. Needs almost no water, thrives in the sun.",
        maxHeight: 50, growthSpeed: 0.8, waterDrain: 0.1, emoji: "🌾"
    },
    { 
        id: 61, nameKz: "Тянь-Шань қайыңы", nameEn: "Tien Shan Birch",
        difficulty: "NORMAL", heightAvg: "10-15 метр",
        sunLevelKz: "Орташа", sunLevelEn: "Medium",
        waterLevelKz: "Көп", waterLevelEn: "High",
        summaryKz: "Қайың (Normal): Тау өзендерінің бойында өседі. Таза су мен ылғалды ауаны сүйеді.",
        summaryEn: "Birch (Normal): Grows near mountain rivers. Loves clean water and humid air.",
        maxHeight: 1500, growthSpeed: 0.35, waterDrain: 0.9, emoji: "🌳"
    },
    { 
        id: 62, nameKz: "Жабайы алмұрт", nameEn: "Wild Pear",
        difficulty: "NORMAL", heightAvg: "4-6 метр",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Орташа", waterLevelEn: "Medium",
        summaryKz: "Алмұрт (Normal): Жемістері кішкентай, бірақ ағашы өте мықты. Жарықты қажет етеді.",
        summaryEn: "Wild Pear (Normal): Small fruits but very strong wood. Requires plenty of light.",
        maxHeight: 600, growthSpeed: 0.3, waterDrain: 0.6, emoji: "🍐"
    },
    { 
        id: 63, nameKz: "Салбыраған гүл", nameEn: "Pulsatilla",
        difficulty: "HARD", heightAvg: "15-25 см",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Аз", waterLevelEn: "Low",
        summaryKz: "Қысқыш (Hard): Ерте көктемде шығады. Қар астынан қылтиып шығатын нәзік гүл.",
        summaryEn: "Pulsatilla (Hard): Appears in early spring. Delicate flower emerging from the snow.",
        maxHeight: 25, growthSpeed: 0.2, waterDrain: 0.3, emoji: "🌸"
    },
    { 
        id: 64, nameKz: "Кәдімгі шетен", nameEn: "Rowan",
        difficulty: "NORMAL", heightAvg: "5-8 метр",
        sunLevelKz: "Орташа", sunLevelEn: "Medium",
        waterLevelKz: "Көп", waterLevelEn: "High",
        summaryKz: "Шетен (Normal): Қыста құстарға азық болады. Ылғалды топырақ пен салқынды ұнатады.",
        summaryEn: "Rowan (Normal): Provides food for birds in winter. Prefers moist soil and cool weather.",
        maxHeight: 800, growthSpeed: 0.4, waterDrain: 0.8, emoji: "🍒"
    },
    { 
        id: 65, nameKz: "Тау қарақаты", nameEn: "Mountain Currant",
        difficulty: "EASY", heightAvg: "1 метр",
        sunLevelKz: "Орташа", sunLevelEn: "Medium",
        waterLevelKz: "Көп", waterLevelEn: "High",
        summaryKz: "Қарақат (Easy): Тастардың арасында өсе береді. Өте төзімді және жемісті бұта.",
        summaryEn: "Currant (Easy): Can grow among rocks. Very hardy and productive shrub.",
        maxHeight: 100, growthSpeed: 0.6, waterDrain: 0.9, emoji: "🫐"
    },
    { 
        id: 66, nameKz: "Ақ қараған", nameEn: "White Acacia",
        difficulty: "EASY", heightAvg: "10-12 метр",
        sunLevelKz: "Максимум", sunLevelEn: "Maximum",
        waterLevelKz: "Аз", waterLevelEn: "Low",
        summaryKz: "Акация (Easy): Хош иісті гүлдейді. Ыстыққа өте төзімді, құрғақ жерде де өседі.",
        summaryEn: "Acacia (Easy): Fragrant blooms. Highly heat-resistant, grows even in dry areas.",
        maxHeight: 1200, growthSpeed: 0.7, waterDrain: 0.3, emoji: "🌳"
    },
    { 
        id: 67, nameKz: "Балқаш қамысы", nameEn: "Balkhash Reed",
        difficulty: "EASY", heightAvg: "2-3 метр",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Максимум", waterLevelEn: "Maximum",
        summaryKz: "Қамыс (Easy): Су жағасында қалың болып өседі. Тамыры үнемі суда болуы керек.",
        summaryEn: "Reed (Easy): Grows thick near water bodies. Roots must always be in water.",
        maxHeight: 300, growthSpeed: 0.9, waterDrain: 2.0, emoji: "🌾"
    },
    { 
        id: 68, nameKz: "Іле сарымсағы", nameEn: "Ili Garlic",
        difficulty: "NORMAL", heightAvg: "30-40 см",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Орташа", waterLevelEn: "Medium",
        summaryKz: "Сарымсақ (Normal): Сирек кездесетін жабайы түрі. Күн нұрын жақсы көреді.",
        summaryEn: "Wild Garlic (Normal): Rare wild species. Loves direct sunlight.",
        maxHeight: 40, growthSpeed: 0.4, waterDrain: 0.4, emoji: "🧄"
    },
    { 
        id: 69, nameKz: "Алтай сиреньі", nameEn: "Altai Lilac",
        difficulty: "NORMAL", heightAvg: "2-3 метр",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Орташа", waterLevelEn: "Medium",
        summaryKz: "Сирень (Normal): Хош иісті бұта. Жақсы өсуі үшін көктемде мол су қажет.",
        summaryEn: "Lilac (Normal): Fragrant shrub. Needs plenty of water in spring for good growth.",
        maxHeight: 300, growthSpeed: 0.5, waterDrain: 0.6, emoji: "🌸"
    },
    { 
        id: 70, nameKz: "Кәдімгі шырша", nameEn: "Common Fir",
        difficulty: "NORMAL", heightAvg: "15-20 метр",
        sunLevelKz: "Аз", sunLevelEn: "Low",
        waterLevelKz: "Орташа", waterLevelEn: "Medium",
        summaryKz: "Шырша (Normal): Қылқан жапырақты, мәңгі жасыл. Көлеңкеде жақсы дамиды.",
        summaryEn: "Fir (Normal): Coniferous evergreen. Develops well in the shade.",
        maxHeight: 2000, growthSpeed: 0.2, waterDrain: 0.5, emoji: "🌲"
    },
    { 
        id: 71, nameKz: "Дала жебіршөбі", nameEn: "Thyme",
        difficulty: "EASY", heightAvg: "10-20 см",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Аз", waterLevelEn: "Low",
        summaryKz: "Жебіршөп (Easy): Хош иісті дәрілік шөп. Күн көзінде, құрғақ тасты жерде өседі.",
        summaryEn: "Thyme (Easy): Fragrant medicinal herb. Grows in sunny, dry, rocky areas.",
        maxHeight: 20, growthSpeed: 0.6, waterDrain: 0.1, emoji: "🌿"
    },
    { 
        id: 72, nameKz: "Қазақстан өрігі", nameEn: "Kazakh Apricot",
        difficulty: "NORMAL", heightAvg: "3-5 метр",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Орташа", waterLevelEn: "Medium",
        summaryKz: "Өрік (Normal): Көктемде ерте гүлдейді. Жылу мен жарықты өте жақсы көреді.",
        summaryEn: "Apricot (Normal): Blooms early in spring. Loves heat and light very much.",
        maxHeight: 500, growthSpeed: 0.45, waterDrain: 0.7, emoji: "🍑"
    },
    { 
        id: 73, nameKz: "Алтай киікоты", nameEn: "Altai Oregano",
        difficulty: "NORMAL", heightAvg: "30-60 см",
        sunLevelKz: "Орташа", sunLevelEn: "Medium",
        waterLevelKz: "Орташа", waterLevelEn: "Medium",
        summaryKz: "Киікот (Normal): Хош иісті шай шөбі. Таулы аймақтарда жақсы өседі.",
        summaryEn: "Oregano (Normal): Fragrant tea herb. Grows well in mountainous regions.",
        maxHeight: 60, growthSpeed: 0.5, waterDrain: 0.4, emoji: "🌿"
    },
    { 
        id: 74, nameKz: "Жабайы таңқурай", nameEn: "Wild Raspberry",
        difficulty: "EASY", heightAvg: "1 метр",
        sunLevelKz: "Орташа", sunLevelEn: "Medium",
        waterLevelKz: "Көп", waterLevelEn: "High",
        summaryKz: "Таңқурай (Easy): Тез таралатын бұта. Тұрақты ылғал болса, жемісі тәтті болады.",
        summaryEn: "Raspberry (Easy): Spreading shrub. Sweet berries with consistent moisture.",
        maxHeight: 100, growthSpeed: 0.7, waterDrain: 1.1, emoji: "🍓"
    },
    { 
        id: 75, nameKz: "Ақ шырша", nameEn: "White Fir",
        difficulty: "HARD", heightAvg: "15-20 метр",
        sunLevelKz: "Аз", sunLevelEn: "Low",
        waterLevelKz: "Орташа", waterLevelEn: "Medium",
        summaryKz: "Шырша (Hard): Ауа тазалығына өте талғампаз. Көлеңкелі, ылғалды жерді сүйеді.",
        summaryEn: "Fir (Hard): Very picky about air purity. Loves shady, moist places.",
        maxHeight: 2000, growthSpeed: 0.1, waterDrain: 0.5, emoji: "🌲"
    },
    { 
        id: 76, nameKz: "Қараған", nameEn: "Caragana",
        difficulty: "EASY", heightAvg: "2 метр",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Аз", waterLevelEn: "Low",
        summaryKz: "Қараған (Easy): Сары гүлді бұта. Желге және құрғақшылыққа өте төзімді.",
        summaryEn: "Caragana (Easy): Yellow-flowered shrub. Very resistant to wind and drought.",
        maxHeight: 200, growthSpeed: 0.6, waterDrain: 0.2, emoji: "🌿"
    },
    { 
        id: 77, nameKz: "Дала қоңырауы", nameEn: "Steppe Bellflower",
        difficulty: "NORMAL", heightAvg: "30-50 см",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Орташа", waterLevelEn: "Medium",
        summaryKz: "Қоңырау (Normal): Ашық далада өседі. Күн сәулесі мен орташа суаруды қалайды.",
        summaryEn: "Bellflower (Normal): Grows in open steppes. Wants sunlight and moderate watering.",
        maxHeight: 50, growthSpeed: 0.4, waterDrain: 0.4, emoji: "🔔"
    },
    { 
        id: 78, nameKz: "Қазақстан бадамы", nameEn: "Kazakh Almond",
        difficulty: "HARD", heightAvg: "1.5-2 метр",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Аз", waterLevelEn: "Low",
        summaryKz: "Бадам (Hard): Ерекше гүлдейді. Суыққа және ыстыққа бірдей төзімді, бірақ баяу өседі.",
        summaryEn: "Almond (Hard): Unique blooms. Resistant to both cold and heat, but grows slowly.",
        maxHeight: 200, growthSpeed: 0.2, waterDrain: 0.2, emoji: "🌸"
    },
    { 
        id: 79, nameKz: "Тау жалбызы", nameEn: "Mountain Mint",
        difficulty: "EASY", heightAvg: "30-50 см",
        sunLevelKz: "Орташа", sunLevelEn: "Medium",
        waterLevelKz: "Көп", waterLevelEn: "High",
        summaryKz: "Жалбыз (Easy): Хош иісті, ылғалды жерді ұнатады. Су жағасында тез өседі.",
        summaryEn: "Mint (Easy): Fragrant, loves moist places. Grows quickly near water.",
        maxHeight: 50, growthSpeed: 0.8, waterDrain: 1.0, emoji: "🌿"
    },
    { 
        id: 80, nameKz: "Көктерек", nameEn: "Aspen",
        difficulty: "NORMAL", heightAvg: "12-15 метр",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Көп", waterLevelEn: "High",
        summaryKz: "Көктерек (Normal): Жапырақтары үнемі қимылдап тұрады. Суды көп ішетін тез өскіш ағаш.",
        summaryEn: "Aspen (Normal): Leaves are always moving. Fast-growing tree that drinks a lot of water.",
        maxHeight: 1500, growthSpeed: 0.6, waterDrain: 1.3, emoji: "🌳"
    },
    { 
        id: 81, nameKz: "Шырғанақ", nameEn: "Sea Buckthorn",
        difficulty: "NORMAL", heightAvg: "2-3 метр",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Көп", waterLevelEn: "High",
        summaryKz: "Шырғанақ (Normal): Витаминге бай жидек. Өзен бойындағы жарық жерлерде жақсы өседі.",
        summaryEn: "Sea Buckthorn (Normal): Vitamin-rich berries. Grows well in bright areas along rivers.",
        maxHeight: 300, growthSpeed: 0.5, waterDrain: 0.9, emoji: "🟠"
    },
    { 
        id: 82, nameKz: "Алтай қалампыры", nameEn: "Altai Pink",
        difficulty: "NORMAL", heightAvg: "20-30 см",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Орташа", waterLevelEn: "Medium",
        summaryKz: "Қалампыр (Normal): Сәндік гүл. Күн көзін және құрғақтау топырақты ұнатады.",
        summaryEn: "Pink (Normal): Ornamental flower. Prefers sun and drier soil.",
        maxHeight: 30, growthSpeed: 0.4, waterDrain: 0.3, emoji: "🌸"
    },
    { 
        id: 83, nameKz: "Жабайы раушан", nameEn: "Wild Rose",
        difficulty: "EASY", heightAvg: "1.5 метр",
        sunLevelKz: "Орташа", sunLevelEn: "Medium",
        waterLevelKz: "Орташа", waterLevelEn: "Medium",
        summaryKz: "Раушан (Easy): Төзімді, кез келген жерде өсе береді. Күтімі өте қарапайым.",
        summaryEn: "Wild Rose (Easy): Hardy, grows almost anywhere. Very simple to care for.",
        maxHeight: 150, growthSpeed: 0.6, waterDrain: 0.5, emoji: "🌹"
    },
    { 
        id: 84, nameKz: "Кәдімгі шетен", nameEn: "Mountain Ash",
        difficulty: "NORMAL", heightAvg: "5-7 метр",
        sunLevelKz: "Орташа", sunLevelEn: "Medium",
        waterLevelKz: "Көп", waterLevelEn: "High",
        summaryKz: "Шетен (Normal): Қызыл жидектерімен әдемі. Суды жақсы көргенімен, күнге де мұқтаж.",
        summaryEn: "Mountain Ash (Normal): Beautiful with red berries. Loves water but also needs sun.",
        maxHeight: 700, growthSpeed: 0.4, waterDrain: 0.8, emoji: "🌳"
    },
    { 
        id: 85, nameKz: "Қазақстан лилиясы", nameEn: "Kazakhstan Lily",
        difficulty: "HARD", heightAvg: "50-70 см",
        sunLevelKz: "Орташа", sunLevelEn: "Medium",
        waterLevelKz: "Көп", waterLevelEn: "High",
        summaryKz: "Лилия (Hard): Нәзік гүл. Топырағының құнарлылығы мен ылғалдылығына өте сезімтал.",
        summaryEn: "Lily (Hard): Delicate flower. Very sensitive to soil fertility and moisture.",
        maxHeight: 70, growthSpeed: 0.25, waterDrain: 0.9, emoji: "🌺"
    },
    { 
        id: 86, nameKz: "Аққайың", nameEn: "White Birch",
        difficulty: "NORMAL", heightAvg: "12-15 метр",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Көп", waterLevelEn: "High",
        summaryKz: "Аққайың (Normal): Қазақстанның солтүстігінде көп. Күнді жақсы көретін ылғал сүйгіш ағаш.",
        summaryEn: "White Birch (Normal): Common in North Kazakhstan. Sun-loving tree that craves water.",
        maxHeight: 1500, growthSpeed: 0.4, waterDrain: 1.0, emoji: "🌳"
    },
    { 
        id: 87, nameKz: "Дала қалампыры", nameEn: "Steppe Carnation",
        difficulty: "EASY", heightAvg: "30-40 см",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Аз", waterLevelEn: "Low",
        summaryKz: "Қалампыр (Easy): Құрғақшылыққа төзімді. Даланың ыстық күніне бейімделген.",
        summaryEn: "Carnation (Easy): Drought-resistant. Adapted to the hot steppe sun.",
        maxHeight: 40, growthSpeed: 0.5, waterDrain: 0.2, emoji: "🌸"
    },
    { 
        id: 88, nameKz: "Төмен бадам", nameEn: "Dwarf Almond",
        difficulty: "NORMAL", heightAvg: "1 метр",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Аз", waterLevelEn: "Low",
        summaryKz: "Бадам (Normal): Көктемде қызғылт гүлге оранады. Күтімі оңай, бірақ баяу өседі.",
        summaryEn: "Almond (Normal): Covered in pink flowers in spring. Easy care but slow growth.",
        maxHeight: 100, growthSpeed: 0.3, waterDrain: 0.3, emoji: "🌸"
    },
    { 
        id: 89, nameKz: "Қазақстан жусаны", nameEn: "Kazakh Sagebrush",
        difficulty: "EASY", heightAvg: "40-60 см",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Өте аз", waterLevelEn: "Very Low",
        summaryKz: "Жусан (Easy): Емдік қасиеті бар. Күн астында өте жақсы иіс шығарады.",
        summaryEn: "Sagebrush (Easy): Has medicinal properties. Releases a strong scent under the sun.",
        maxHeight: 60, growthSpeed: 0.7, waterDrain: 0.1, emoji: "🌾"
    },
    { 
        id: 90, nameKz: "Тау қарағаны", nameEn: "Mountain Caragana",
        difficulty: "NORMAL", heightAvg: "1.5 метр",
        sunLevelKz: "Орташа", sunLevelEn: "Medium",
        waterLevelKz: "Аз", waterLevelEn: "Low",
        summaryKz: "Қараған (Normal): Тасты беткейлерде өседі. Топырақты нығайтуға көмектеседі.",
        summaryEn: "Caragana (Normal): Grows on rocky slopes. Helps to stabilize the soil.",
        maxHeight: 150, growthSpeed: 0.4, waterDrain: 0.2, emoji: "🌿"
    },
    { 
        id: 91, nameKz: "Дала бедесі", nameEn: "Steppe Clover",
        difficulty: "EASY", heightAvg: "20-30 см",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Орташа", waterLevelEn: "Medium",
        summaryKz: "Беде (Easy): Жайылымдық шөп. Тез өседі және топыраққа пайдалы.",
        summaryEn: "Clover (Easy): Pasture grass. Grows quickly and is beneficial for the soil.",
        maxHeight: 30, growthSpeed: 0.8, waterDrain: 0.4, emoji: "☘️"
    },
    { 
        id: 92, nameKz: "Жабайы қарақат", nameEn: "Wild Currant",
        difficulty: "NORMAL", heightAvg: "1.2 метр",
        sunLevelKz: "Аз", sunLevelEn: "Low",
        waterLevelKz: "Көп", waterLevelEn: "High",
        summaryKz: "Қарақат (Normal): Көлеңкелі орман ішін ұнатады. Жидектері қышқылдау, бірақ пайдалы.",
        summaryEn: "Currant (Normal): Prefers shady forest interiors. Sour but healthy berries.",
        maxHeight: 120, growthSpeed: 0.4, waterDrain: 0.9, emoji: "🫐"
    },
    { 
        id: 93, nameKz: "Дала қамысы", nameEn: "Steppe Reed",
        difficulty: "EASY", heightAvg: "1-1.5 метр",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Орташа", waterLevelEn: "Medium",
        summaryKz: "Қамыс (Easy): Құрғақ дала мен көл жағасында кездеседі. Өте төзімді өсімдік.",
        summaryEn: "Reed (Easy): Found in dry steppes and near lakes. Very resilient plant.",
        maxHeight: 150, growthSpeed: 0.7, waterDrain: 0.5, emoji: "🌾"
    },
    { 
        id: 94, nameKz: "Қазақстан емені", nameEn: "Kazakh Oak",
        difficulty: "HARD", heightAvg: "12-15 метр",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Орташа", waterLevelEn: "Medium",
        summaryKz: "Емен (Hard): Баяу өсетін мықты ағаш. Күтіміне шыдамдылық керек.",
        summaryEn: "Oak (Hard): Strong tree that grows slowly. Care requires patience.",
        maxHeight: 1500, growthSpeed: 0.1, waterDrain: 0.6, emoji: "🌳"
    },
    { 
        id: 95, nameKz: "Жабайы шие", nameEn: "Wild Cherry",
        difficulty: "NORMAL", heightAvg: "2-3 метр",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Орташа", waterLevelEn: "Medium",
        summaryKz: "Шие (Normal): Көктемде әдемі гүлдейді. Күн көзінде жидектері тез піседі.",
        summaryEn: "Cherry (Normal): Blooms beautifully in spring. Berries ripen fast in the sun.",
        maxHeight: 300, growthSpeed: 0.4, waterDrain: 0.6, emoji: "🍒"
    },
    { 
        id: 96, nameKz: "Дала талы", nameEn: "Steppe Willow",
        difficulty: "EASY", heightAvg: "3-5 метр",
        sunLevelKz: "Орташа", sunLevelEn: "Medium",
        waterLevelKz: "Көп", waterLevelEn: "High",
        summaryKz: "Тал (Easy): Су жағасында өседі. Тез өсетін және күтімі оңай ағаш.",
        summaryEn: "Willow (Easy): Grows near water. Fast-growing and easy-to-care-for tree.",
        maxHeight: 500, growthSpeed: 0.8, waterDrain: 1.2, emoji: "🌿"
    },
    { 
        id: 97, nameKz: "Алтай левзеясы", nameEn: "Maral Root",
        difficulty: "HARD", heightAvg: "1 метр",
        sunLevelKz: "Орташа", sunLevelEn: "Medium",
        waterLevelKz: "Көп", waterLevelEn: "High",
        summaryKz: "Левзея (Hard): Таудың таза ауасы мен суын сүйеді. Сирек кездесетін дәрілік өсімдік.",
        summaryEn: "Maral Root (Hard): Loves clean mountain air and water. Rare medicinal plant.",
        maxHeight: 100, growthSpeed: 0.2, waterDrain: 0.8, emoji: "🌱"
    },
    { 
        id: 98, nameKz: "Дала шүйгіншөбі", nameEn: "Steppe Valerian",
        difficulty: "NORMAL", heightAvg: "60-80 см",
        sunLevelKz: "Аз", sunLevelEn: "Low",
        waterLevelKz: "Орташа", waterLevelEn: "Medium",
        summaryKz: "Шүйгіншөп (Normal): Көлеңкелі жерлерде жақсы өседі. Емдік тамыры үшін бағаланады.",
        summaryEn: "Valerian (Normal): Grows well in shady places. Valued for its medicinal roots.",
        maxHeight: 80, growthSpeed: 0.35, waterDrain: 0.5, emoji: "🌱"
    },
    { 
        id: 99, nameKz: "Қазақстан қарағаны", nameEn: "Kazakh Pea Shrub",
        difficulty: "EASY", heightAvg: "1.5 метр",
        sunLevelKz: "Көп", sunLevelEn: "High",
        waterLevelKz: "Аз", waterLevelEn: "Low",
        summaryKz: "Қараған (Easy): Шөлге және желге төзімді. Сары гүлдерімен ерекшеленеді.",
        summaryEn: "Pea Shrub (Easy): Desert and wind-resistant. Known for its yellow flowers.",
        maxHeight: 150, growthSpeed: 0.6, waterDrain: 0.2, emoji: "🌿"
    },
    { 
        id: 100, nameKz: "Алтын тамыр", nameEn: "Rhodiola Rosea",
        difficulty: "HARD", heightAvg: "30-40 см",
        sunLevelKz: "Орташа", sunLevelEn: "Medium",
        waterLevelKz: "Орташа", waterLevelEn: "Medium",
        summaryKz: "Алтын тамыр (Hard): Қазақстанның Қызыл кітабында. Биік тауда өседі, күтімі өте қиын.",
        summaryEn: "Rhodiola (Hard): In Kazakhstan's Red Data Book. Grows in high mountains, very hard to care for.",
        maxHeight: 40, growthSpeed: 0.15, waterDrain: 0.4, emoji: "🌟"
    }
];

let lang = 'kz';
let active = null;
let stats = { water: 50, temp: 22, hp: 100, height: 0 };
let timer = null;

const ui = {
    kz: {
        d: "Қиындығы:", h: "Биіктігі:", w: "Су керектігі:", s: "Күн керектігі:",
        btnG: "ӨСІРУ", lblH: "Биіктігі:", lblW: "Су", lblT: "Темп", lblHp: "HP",
        btnW: "Су құю", btnS: "Күн көзі", btnA: "ИИ ЕМДЕУ",
        ph1: "Өсімдік атын іздеу...", ph2: "ИИ-ден сұраңыз..."
    },
    en: {
        d: "Difficulty:", h: "Height:", w: "Water Need:", s: "Sun Need:",
        btnG: "GROW", lblH: "Height:", lblW: "Water", lblT: "Temp", lblHp: "HP",
        btnW: "Watering", btnS: "Sunlight", btnA: "AI HEAL",
        ph1: "Search plants...", ph2: "Ask AI..."
    }
};

function renderGrid(list) {
    const grid = document.getElementById('plant-grid');
    if(!grid) return;
    grid.innerHTML = "";
    const t = ui[lang];

    list.forEach(p => {
        grid.innerHTML += `
            <div class="card">
                <div style="font-size:50px">${p.emoji}</div>
                <h3>${lang === 'kz' ? p.nameKz : p.nameEn}</h3>
                <div class="card-info">
                    <div><b>${t.d}</b> ${p.difficulty}</div>
                    <div><b>${t.h}</b> ${p.heightAvg}</div>
                    <div><b>${t.w}</b> ${lang === 'kz' ? p.waterLevelKz : p.waterLevelEn}</div>
                    <div><b>${t.s}</b> ${lang === 'kz' ? p.sunLevelKz : p.sunLevelEn}</div>
                </div>
                <button onclick="openGrow(${p.id})">${t.btnG}</button>
            </div>`;
    });
}

function openGrow(id) {
    active = plants.find(p => p.id === id);
    stats = { water: 50, temp: 22, hp: 100, height: 0 };
    updateModalUI();
    document.getElementById('grow-modal').classList.remove('hidden');
    if(timer) clearInterval(timer);
    timer = setInterval(gameLoop, 1000);
}

function gameLoop() {
    if(!active) return;
    stats.water -= active.waterDrain;
    stats.temp -= 0.05;
    if(stats.water > 10 && stats.hp > 0) stats.height += active.growthSpeed;
    if(stats.water <= 0) { stats.water = 0; stats.hp -= 1; }
    if(stats.hp <= 0) { stats.hp = 0; alert("Game Over!"); closeModal(); }
    updateStatsDisplay();
}

function handleAction(type) {
    if(type === 'water') stats.water = Math.min(100, stats.water + 20);
    if(type === 'sun') stats.temp = Math.min(50, stats.temp + 5);
    updateStatsDisplay();
}

function updateStatsDisplay() {
    document.getElementById('v-water').innerText = Math.round(stats.water);
    document.getElementById('v-temp').innerText = Math.round(stats.temp);
    document.getElementById('v-hp').innerText = Math.round(stats.hp);
    document.getElementById('val-height').innerText = stats.height.toFixed(2);
}

function updateModalUI() {
    const t = ui[lang];
    document.getElementById('m-name').innerText = lang === 'kz' ? active.nameKz : active.nameEn;
    document.getElementById('m-desc').innerText = lang === 'kz' ? active.summaryKz : active.summaryEn;
    document.getElementById('m-emoji').innerText = active.emoji;
    document.getElementById('lbl-height').innerText = t.lblH;
    document.getElementById('lbl-water').innerText = t.lblW;
    document.getElementById('lbl-temp').innerText = t.lblT;
    document.getElementById('lbl-hp').innerText = t.lblHp;
    document.getElementById('btn-w-txt').innerText = t.btnW;
    document.getElementById('btn-s-txt').innerText = t.btnS;
    document.getElementById('btn-ai-txt').innerText = t.btnA;
}

// ИИ БӨЛІМІ (ТҰРАҚТЫ)
async function callGemini(prompt) {
    try {
        const url = `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${API_KEY}`;
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
        });
        const data = await response.json();
        return data.candidates[0].content.parts[0].text;
    } catch (e) {
        return lang === 'kz' ? "ИИ қатесі. Кілтті тексер!" : "AI Error. Check Key!";
    }
}

async function aiDoctor() {
    const d = document.getElementById('m-desc');
    d.innerText = "...";
    const res = await callGemini(`Өсімдік: ${active.nameEn}. Су: ${stats.water}%. Қазақша қысқа кеңес бер.`);
    d.innerHTML = "<b>🤖 AI:</b> " + res;
}

async function aiSearch() {
    const input = document.getElementById('ai-input');
    if(!input.value) return;
    const res = await callGemini(input.value + " (жауапты қазақша бер)");
    alert("🤖 AI: " + res);
    input.value = "";
}

function toggleLang() {
    lang = lang === 'kz' ? 'en' : 'kz';
    document.getElementById('lang-btn').innerText = "TİL: " + lang.toUpperCase();
    document.getElementById('local-filter').placeholder = ui[lang].ph1;
    document.getElementById('ai-input').placeholder = ui[lang].ph2;
    renderGrid(plants);
    if(active) updateModalUI();
}

function filterPlants() {
    const val = document.getElementById('local-filter').value.toLowerCase();
    const filtered = plants.filter(p => p.nameKz.toLowerCase().includes(val) || p.nameEn.toLowerCase().includes(val));
    renderGrid(filtered);
}

function closeModal() {
    document.getElementById('grow-modal').classList.add('hidden');
    clearInterval(timer);
}

window.onload = () => renderGrid(plants);