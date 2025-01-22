import { Platform, NativeModules } from "react-native";

export interface Language {
  id: string;
  name: string;
  nativeName: string;
  direction: "ltr" | "rtl";
  flag: string;
}

export const languages: Language[] = [
  {
    id: "en",
    name: "English",
    nativeName: "English",
    direction: "ltr",
    flag: "🇬🇧",
  },
  {
    id: "tr",
    name: "Turkish",
    nativeName: "Türkçe",
    direction: "ltr",
    flag: "🇹🇷",
  },
  {
    id: "de",
    name: "German",
    nativeName: "Deutsch",
    direction: "ltr",
    flag: "🇩🇪",
  },
  {
    id: "fr",
    name: "French",
    nativeName: "Français",
    direction: "ltr",
    flag: "🇫🇷",
  },
  {
    id: "ar",
    name: "Arabic",
    nativeName: "العربية",
    direction: "rtl",
    flag: "🇸🇦",
  },
];

interface Translations {
  [key: string]: {
    // Noise types and descriptions
    "white-noise": string;
    "white-noise-description": string;
    "pink-noise": string;
    "pink-noise-description": string;
    rain: string;
    "rain-description": string;
    ocean: string;
    "ocean-description": string;
    waterfall: string;
    "waterfall-description": string;
    waves: string;
    "waves-description": string;
    fan: string;
    "fan-description": string;
    underwater: string;
    "underwater-description": string;
    train: string;
    "train-description": string;

    // Use cases
    sleep: string;
    focus: string;
    meditation: string;
    relaxation: string;
    study: string;
    work: string;
    background: string;
    "deep-focus": string;
    "stress-relief": string;
    "peaceful-ambiance": string;
    "travel-ambiance": string;
    "tinnitus-relief": string;

    // UI elements
    "select-noise": string;
    "set-timer": string;
    about: string;
    "common-uses": string;
    cancel: string;
    close: string;
    "select-language": string;
    "timer-ended": string;
    "session-ended": string;
    error: string;
    "audio-error": string;
  };
}

export const translations: Translations = {
  en: {
    "white-noise": "White Noise",
    "white-noise-description":
      "A uniform blend of all audible frequencies that creates a consistent, steady sound. Particularly effective at masking sudden or irregular noises, making it ideal for improving concentration and sleep quality.",
    "pink-noise": "Pink Noise",
    "pink-noise-description":
      "A softer, more balanced variation of white noise with reduced high frequencies. Similar to the sound of steady rainfall or wind, it's often considered more natural and soothing than white noise.",
    rain: "Rain",
    "rain-description":
      "A gentle, continuous rainfall sound without thunder or harsh elements. Creates a cozy, peaceful atmosphere that helps reduce stress and anxiety while promoting natural relaxation.",
    ocean: "Ocean",
    "ocean-description":
      "Deep, rolling waves with a balanced mix of low and high frequencies. This sound recreates the peaceful atmosphere of a calm beach, combining the rhythmic pattern of waves with subtle water movements.",
    waterfall: "Waterfall",
    "waterfall-description":
      "A powerful, consistent flow of water that combines both white noise elements and natural water sounds. Creates an immersive sound barrier that's excellent for concentration and masking environmental noise.",
    waves: "Waves",
    "waves-description":
      "Rhythmic ocean waves with a slower tempo than the ocean sound, focusing on the gentle ebb and flow of water on a peaceful shore. Perfect for meditation and deep relaxation.",
    fan: "Fan",
    "fan-description":
      "A smooth, consistent mechanical whir that mimics the sound of a high-quality electric fan. Provides familiar, comfortable background noise that's effective for sleep and productive environments.",
    underwater: "Underwater",
    "underwater-description":
      "A unique combination of muffled, low-frequency sounds that recreate the sensation of being submerged. Creates a deeply immersive environment that blocks out external distractions and promotes focused relaxation.",
    train: "Train",
    "train-description":
      "A rhythmic, distant train sound combining wheel clicks, rail sounds, and gentle mechanical noises. Creates a nostalgic, tranquil atmosphere perfect for reading, focusing, or peaceful relaxation.",

    sleep: "Sleep",
    focus: "Focus",
    meditation: "Meditation",
    relaxation: "Relaxation",
    study: "Study",
    work: "Work",
    background: "Background noise",
    "deep-focus": "Deep focus",
    "stress-relief": "Stress relief",
    "peaceful-ambiance": "Peaceful ambiance",
    "travel-ambiance": "Travel ambiance",
    "tinnitus-relief": "Tinnitus relief",

    "select-noise": "Select Sound",
    "set-timer": "Set Timer",
    about: "About",
    "common-uses": "Common Uses",
    cancel: "Cancel",
    close: "Close",
    "select-language": "Select Language",
    "timer-ended": "Timer Ended",
    "session-ended": "Your sound session has ended.",
    error: "Error",
    "audio-error": "Failed to initialize audio. Please restart the app.",
  },
  tr: {
    "white-noise": "Beyaz Gürültü",
    "white-noise-description":
      "Tüm duyulabilir frekansların dengeli bir karışımı ile oluşan sürekli ve istikrarlı bir ses. Özellikle ani veya düzensiz sesleri maskelemede etkilidir, konsantrasyon ve uyku kalitesini artırmak için idealdir.",
    "pink-noise": "Pembe Gürültü",
    "pink-noise-description":
      "Yüksek frekansları azaltılmış, beyaz gürültünün daha yumuşak ve dengeli bir varyasyonu. Sabit yağmur veya rüzgar sesine benzer, genellikle beyaz gürültüden daha doğal ve rahatlatıcı bulunur.",
    rain: "Yağmur",
    "rain-description":
      "Gök gürültüsü veya sert elementler olmadan yumuşak, sürekli bir yağmur sesi. Stresi ve kaygıyı azaltırken doğal rahatlamayı teşvik eden rahat ve huzurlu bir atmosfer yaratır.",
    ocean: "Okyanus",
    "ocean-description":
      "Alçak ve yüksek frekansların dengeli bir karışımı ile derin, yuvarlanan dalgalar. Bu ses, dalgaların ritmik paterni ile hafif su hareketlerini birleştirerek sakin bir plajın huzurlu atmosferini yeniden yaratır.",
    waterfall: "Şelale",
    "waterfall-description":
      "Hem beyaz gürültü elementlerini hem de doğal su seslerini birleştiren güçlü, tutarlı bir su akışı. Konsantrasyon için mükemmel olan ve çevresel gürültüyü maskeleyen sürükleyici bir ses bariyeri oluşturur.",
    waves: "Dalgalar",
    "waves-description":
      "Okyanus sesinden daha yavaş tempolu, sakin bir kıyıdaki suyun gelgitine odaklanan ritmik okyanus dalgaları. Meditasyon ve derin rahatlama için mükemmeldir.",
    fan: "Vantilatör",
    "fan-description":
      "Yüksek kaliteli bir elektrikli vantilatörün sesini taklit eden pürüzsüz, tutarlı bir mekanik uğultu. Hem uyku hem de çalışma ortamları için etkili olan tanıdık, rahat bir arka plan gürültüsü sağlar.",
    underwater: "Su Altı",
    "underwater-description":
      "Su altında olma hissini yeniden yaratan boğuk, düşük frekanslı seslerin benzersiz bir kombinasyonu. Dış dikkat dağıtıcıları engelleyen ve odaklanmış rahatlamayı teşvik eden derin bir sürükleyici ortam yaratır.",
    train: "Tren",
    "train-description":
      "Tekerlek tıkırtıları, ray sesleri ve yumuşak mekanik gürültüleri birleştiren ritmik, uzak bir tren sesi. Okuma, çalışma veya huzurlu rahatlama için mükemmel olan nostaljik, sakin bir atmosfer yaratır.",

    sleep: "Uyku",
    focus: "Odak",
    meditation: "Meditasyon",
    relaxation: "Rahatlama",
    study: "Çalışma",
    work: "Çalışma",
    background: "Arka plan gürültüsü",
    "deep-focus": "Derin odak",
    "stress-relief": "Stres azaltma",
    "peaceful-ambiance": "Huzurlu hava",
    "travel-ambiance": "Seyahat havası",
    "tinnitus-relief": "Kulak çınlaması rahatlatma",

    "select-noise": "Gürültü Seç",
    "set-timer": "Zamanlayıcı Ayarla",
    about: "Hakkında",
    "common-uses": "Yaygın Kullanımlar",
    cancel: "İptal",
    close: "Kapat",
    "select-language": "Dil Seçin",
    "timer-ended": "Zamanlayıcı Bitti",
    "session-ended": "Gürültü oturumunuz sona erdi.",
    error: "Hata",
    "audio-error": "Ses başlatılamadı. Lütfen uygulamayı yeniden başlatın.",
  },
  de: {
    "white-noise": "Weißes Rauschen",
    "white-noise-description":
      "Eine gleichmäßige Mischung aller hörbaren Frequenzen, die einen konstanten, stetigen Klang erzeugt. Besonders effektiv bei der Maskierung plötzlicher oder unregelmäßiger Geräusche und ideal zur Verbesserung der Konzentration und Schlafqualität.",
    "pink-noise": "Rosa Rauschen",
    "pink-noise-description":
      "Eine weichere, ausgewogenere Variation des weißen Rauschens mit reduzierten hohen Frequenzen. Ähnlich wie gleichmäßiger Regen oder Wind, wird es oft als natürlicher und beruhigender als weißes Rauschen empfunden.",
    rain: "Regen",
    "rain-description":
      "Ein sanfter, kontinuierlicher Regensound ohne Donner oder störende Elemente. Schafft eine gemütliche, friedliche Atmosphäre, die Stress und Angst reduziert und natürliche Entspannung fördert.",
    ocean: "Ozean",
    "ocean-description":
      "Tiefe, rollende Wellen mit einer ausgewogenen Mischung aus tiefen und hohen Frequenzen. Dieser Klang recreiert die friedliche Atmosphäre eines ruhigen Strandes, kombiniert mit dem rhythmischen Muster der Wellen und subtilen Wasserbewegungen.",
    waterfall: "Wasserfall",
    "waterfall-description":
      "Ein kraftvoller, konstanter Wasserfluss, der sowohl Elemente des weißen Rauschens als auch natürliche Wassergeräusche vereint. Erzeugt eine immersive Klangbarriere, die hervorragend für Konzentration und die Maskierung von Umgebungsgeräuschen geeignet ist.",
    waves: "Wellen",
    "waves-description":
      "Rhythmische Meereswellen mit einem langsameren Tempo als der Ozeansound, fokussiert auf das sanfte Kommen und Gehen des Wassers an einem friedlichen Ufer. Perfekt für Meditation und tiefe Entspannung.",
    fan: "Ventilator",
    "fan-description":
      "Ein gleichmäßiges, konstantes mechanisches Surren, das den Klang eines hochwertigen elektrischen Ventilators nachahmt. Bietet vertraute, angenehme Hintergrundgeräusche, die sowohl für Schlaf- als auch für Arbeitsumgebungen effektiv sind.",
    underwater: "Unterwasser",
    "underwater-description":
      "Eine einzigartige Kombination aus gedämpften, niederfrequenten Klängen, die das Gefühl des Eintauchens nachbilden. Erzeugt eine tief immersive Umgebung, die äußere Ablenkungen blockiert und fokussierte Entspannung fördert.",
    train: "Zug",
    "train-description":
      "Ein rhythmischer, entfernter Zugsound, der Radklicken, Schienengeräusche und sanfte mechanische Geräusche kombiniert. Erzeugt eine nostalgische, ruhige Atmosphäre, die perfekt zum Lesen, Arbeiten oder zur friedlichen Entspannung geeignet ist.",

    sleep: "Schlaf",
    focus: "Fokus",
    meditation: "Meditation",
    relaxation: "Entspannung",
    study: "Studium",
    work: "Arbeit",
    background: "Hintergrundgeräusch",
    "deep-focus": "Tiefer Fokus",
    "stress-relief": "Stressabbau",
    "peaceful-ambiance": "Friedliche Atmosphäre",
    "travel-ambiance": "Reiseatmosphäre",
    "tinnitus-relief": "Tinnitus-Linderung",

    "select-noise": "Geräuschmodus auswählen",
    "set-timer": "Timer einstellen",
    about: "Über",
    "common-uses": "Häufige Anwendungen",
    cancel: "Abbrechen",
    close: "Schließen",
    "select-language": "Sprache auswählen",
    "timer-ended": "Timer beendet",
    "session-ended": "Ihre Geräuschsitzung ist beendet.",
    error: "Fehler",
    "audio-error":
      "Audio konnte nicht initialisiert werden. Bitte starten Sie die App neu.",
  },
  fr: {
    "white-noise": "Bruit Blanc",
    "white-noise-description":
      "Un mélange uniforme de toutes les fréquences audibles créant un son constant et régulier. Particulièrement efficace pour masquer les bruits soudains ou irréguliers, idéal pour améliorer la concentration et la qualité du sommeil.",
    "pink-noise": "Bruit Rose",
    "pink-noise-description":
      "Une variation plus douce et équilibrée du bruit blanc avec des hautes fréquences réduites. Similaire au son d'une pluie régulière ou du vent, il est souvent considéré comme plus naturel et apaisant que le bruit blanc.",
    rain: "Pluie",
    "rain-description":
      "Un son de pluie doux et continu sans tonnerre ni éléments perturbants. Crée une atmosphère chaleureuse et paisible qui aide à réduire le stress et l'anxiété tout en favorisant la relaxation naturelle.",
    ocean: "Océan",
    "ocean-description":
      "Des vagues profondes et ondulantes avec un mélange équilibré de basses et hautes fréquences. Ce son recrée l'atmosphère paisible d'une plage calme, combinant le motif rythmique des vagues avec de subtils mouvements d'eau.",
    waterfall: "Cascade",
    "waterfall-description":
      "Un flux d'eau puissant et constant qui combine des éléments de bruit blanc et des sons d'eau naturels. Crée une barrière sonore immersive excellente pour la concentration et le masquage des bruits environnants.",
    waves: "Vagues",
    "waves-description":
      "Des vagues océaniques rythmiques avec un tempo plus lent que le son océanique, se concentrant sur le doux va-et-vient de l'eau sur un rivage paisible. Parfait pour la méditation et la relaxation profonde.",
    fan: "Ventilateur",
    "fan-description":
      "Un ronronnement mécanique doux et constant qui imite le son d'un ventilateur électrique de haute qualité. Fournit un bruit de fond familier et confortable, efficace tant pour l'environnement de sommeil que de travail.",
    underwater: "Sous-Marin",
    "underwater-description":
      "Une combinaison unique de sons étouffés et de basses fréquences qui recréent la sensation d'immersion. Crée un environnement profondément immersif qui bloque les distractions externes et favorise une relaxation ciblée.",
    train: "Train",
    "train-description":
      "Un son de train rythmique et distant combinant cliquetis de roues, bruits de rails et doux sons mécaniques. Crée une atmosphère nostalgique et tranquille, parfaite pour la lecture, le travail ou la relaxation paisible.",

    sleep: "Sommeil",
    focus: "Concentration",
    meditation: "Méditation",
    relaxation: "Relaxation",
    study: "Étude",
    work: "Travail",
    background: "Bruit de fond",
    "deep-focus": "Concentration profonde",
    "stress-relief": "Réduction du stress",
    "peaceful-ambiance": "Ambiance paisible",
    "travel-ambiance": "Ambiance de voyage",
    "tinnitus-relief": "Soulagement des acouphènes",

    "select-noise": "Sélectionner le mode de bruit",
    "set-timer": "Régler la minuterie",
    about: "À propos",
    "common-uses": "Utilisations courantes",
    cancel: "Annuler",
    close: "Fermer",
    "select-language": "Sélectionner la langue",
    "timer-ended": "Minuterie terminée",
    "session-ended": "Votre session de bruit est terminée.",
    error: "Erreur",
    "audio-error":
      "Impossible d'initialiser l'audio. Veuillez redémarrer l'application.",
  },
  ar: {
    "white-noise": "الضوضاء البيضاء",
    "white-noise-description":
      "مزيج متناسق من جميع الترددات المسموعة يخلق صوتاً ثابتاً ومستمراً. فعال بشكل خاص في حجب الأصوات المفاجئة أو غير المنتظمة، مما يجعله مثالياً لتحسين التركيز وجودة النوم.",
    "pink-noise": "الضوضاء الوردية",
    "pink-noise-description":
      "نسخة أكثر نعومة وتوازناً من الضوضاء البيضاء مع ترددات عالية مخفضة. يشبه صوت المطر المنتظم أو الرياح، وغالباً ما يعتبر أكثر طبيعية وتهدئة من الضوضاء البيضاء.",
    rain: "المطر",
    "rain-description":
      "صوت مطر لطيف ومستمر بدون رعد أو عناصر حادة. يخلق جواً دافئاً وهادئاً يساعد في تقليل التوتر والقلق مع تعزيز الاسترخاء الطبيعي.",
    ocean: "المحيط",
    "ocean-description":
      "أمواج عميقة ومتدحرجة مع مزيج متوازن من الترددات المنخفضة والعالية. يعيد هذا الصوت خلق الأجواء الهادئة لشاطئ هادئ، يجمع بين النمط الإيقاعي للأمواج مع حركات الماء الخفيفة.",
    waterfall: "الشلال",
    "waterfall-description":
      "تدفق قوي ومستمر للمياه يجمع بين عناصر الضوضاء البيضاء وأصوات المياه الطبيعية. يخلق حاجزاً صوتياً غامراً ممتازاً للتركيز وحجب الضوضاء المحيطة.",
    waves: "الأمواج",
    "waves-description":
      "أمواج محيطية إيقاعية بإيقاع أبطأ من صوت المحيط، تركز على الحركة اللطيفة للمياه على شاطئ هادئ. مثالي للتأمل والاسترخاء العميق.",
    fan: "المروحة",
    "fan-description":
      "هدير ميكانيكي ناعم ومستمر يحاكي صوت مروحة كهربائية عالية الجودة. يوفر ضوضاء خلفية مألوفة ومريحة، فعالة لكل من بيئات النوم والعمل.",
    underwater: "تحت الماء",
    "underwater-description":
      "مزيج فريد من الأصوات المكتومة والترددات المنخفضة التي تعيد خلق إحساس الغمر. يخلق بيئة غامرة بعمق تحجب المشتتات الخارجية وتعزز الاسترخاء المركز.",
    train: "القطار",
    "train-description":
      "صوت قطار إيقاعي وبعيد يجمع بين نقرات العجلات وأصوات السكك الحديدية والأصوات الميكانيكية اللطيفة. يخلق جواً حنينياً وهادئاً، مثالي للقراءة والعمل أو الاسترخاء الهادئ.",

    sleep: "النوم",
    focus: "التركيز",
    meditation: "التأمل",
    relaxation: "الراحة",
    study: "الدراسة",
    work: "العمل",
    background: "ضوضاء الخلفية",
    "deep-focus": "تركيز عميق",
    "stress-relief": "تخفيف التوتر",
    "peaceful-ambiance": "بيئة سلسة",
    "travel-ambiance": "بيئة سفر",
    "tinnitus-relief": "تخفيف طنين الأذن",

    "select-noise": "اختر نوع الضوضاء",
    "set-timer": "ضبط المؤقت",
    about: "حول",
    "common-uses": "الاستخدامات الشائعة",
    cancel: "إلغاء",
    close: "إغلاق",
    "select-language": "اختر اللغة",
    "timer-ended": "انتهى المؤقت",
    "session-ended": "انتهت جلسة الضوضاء الخاصة بك.",
    error: "خطأ",
    "audio-error": "فشل في تهيئة الصوت. يرجى إعادة تشغيل التطبيق.",
  },
};

export const getTranslation = (
  languageId: string,
  key: keyof Translations["en"]
): string => {
  return translations[languageId]?.[key] || translations["en"][key];
};

export const getDeviceLanguage = (): Language => {
  try {
    let locale;
    if (Platform.OS === "ios") {
      locale =
        NativeModules.SettingsManager?.settings?.AppleLocale ||
        NativeModules.SettingsManager?.settings?.AppleLanguages?.[0] ||
        "en";
    } else {
      locale = NativeModules.I18nManager?.localeIdentifier || "en";
    }

    const languageCode = locale.split("_")[0].toLowerCase();
    return languages.find((lang) => lang.id === languageCode) || languages[0];
  } catch (error) {
    console.warn("Error detecting device language:", error);
    return languages[0]; // Default to English
  }
};
