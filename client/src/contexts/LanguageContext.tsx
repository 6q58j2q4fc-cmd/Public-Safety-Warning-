import { createContext, useContext, useState, ReactNode } from "react";

export type Language = "en" | "ru" | "he";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Header
    "header.title": "PUBLIC SAFETY WARNING",
    "header.alert": "IMMEDIATE ALERT: REVAZ SHMERTZ",
    "header.downloadFlyer": "Download Flyer",
    "header.reportSighting": "Report Sighting",
    
    // Profile
    "profile.title": "Individual Profile",
    "profile.identifySubject": "Identify Subject",
    "profile.personalInfo": "Personal Information",
    "profile.name": "Name",
    "profile.citizenship": "Citizenship",
    "profile.status": "Status",
    "profile.statusValue": "Recently Released from Custody",
    "profile.criminalRecord": "Criminal Record",
    "profile.primaryConviction": "Primary Conviction",
    "profile.convictionValue": "Especially Large-Scale Fraud",
    "profile.prisonSentence": "Prison Sentence Served",
    "profile.prisonValue": "10 Months (Russian Prison)",
    "profile.additionalCharges": "Additional Charges",
    "profile.chargesValue": "Theft of property from 16 companies previously owned by the Russian Ministry of Defense",
    
    // Critical Warning
    "warning.title": "Critical Safety Concern",
    "warning.subtitle": "Suspicious Death of Key Witness",
    "warning.description": "A critical aspect of the criminal case against Revaz Shmertz involves the suspicious death of Valeriy Kulish, a lawyer who provided evidence against Shmertz.",
    "warning.role": "Professional Role:",
    "warning.roleValue": "Lawyer for the Military Construction Department of Moscow",
    "warning.action": "Critical Action:",
    "warning.actionValue": "Provided evidence to investigators against Revaz Shmertz",
    "warning.outcome": "Outcome:",
    "warning.outcomeValue": "Died after falling from the window of the Main Investigation Department of the Ministry of Internal Affairs of Russia in October 2021",
    "warning.connection": "Connection:",
    "warning.connectionValue": "The provided court document explicitly links Mr. Kulish's death to the defendant's criminal activities",
    
    // Report Form
    "report.title": "Report Sighting / Information",
    "report.anonymousTitle": "Anonymous Reporting",
    "report.description": "If you have seen Revaz Shmertz or have information regarding his activities or associated companies, please report it immediately.",
    "report.safetyPriority": "Your safety is priority:",
    "report.noApproach": "Do not approach the subject",
    "report.encrypted": "Submissions are encrypted",
    "report.anonymity": "Anonymity is respected",
    "report.shareAlert": "Share This Alert",
    "report.location": "Sighting Location",
    "report.locationPlaceholder": "City, Country, or Address",
    "report.dateTime": "Date & Time",
    "report.details": "Description / Details",
    "report.detailsPlaceholder": "Please provide specific details about what you saw...",
    "report.contact": "Contact Info (Optional)",
    "report.contactPlaceholder": "Email or Phone (if you wish to be contacted)",
    "report.submit": "Submit Secure Report",
    "report.success": "Report submitted securely. Authorities have been notified. Thank you for your vigilance.",
    "report.error": "Failed to submit report. Please try again.",
    
    // Companies
    "companies.title": "Associated Companies & Entities",
    "companies.caution": "Caution:",
    "companies.cautionText": "The following entities have been identified as being associated with Revaz Shmertz through direct ownership, management roles, or investment activities.",
    "companies.note": "NOTE: This list is not exhaustive. Revaz Shmertz may operate through other shell companies or new entities not yet identified in public records.",
    
    // Map
    "map.title": "Recent Sightings Map",
    "map.loading": "Loading sightings map...",
    "map.noSightings": "No Verified Sightings Yet",
    "map.noSightingsDesc": "Reported sightings will appear on this map once verified by authorities.",
    "map.verifiedCount": "Verified Sighting",
    "map.verifiedCountPlural": "Verified Sightings",
    "map.description": "Red markers indicate verified sighting locations. Click on a marker for details.",
    
    // Safety Advisory
    "advisory.title": "Public Safety Advisory",
    "advisory.description": "Due to the serious nature of the criminal activities, the conviction, and the connection to the death of a key witness, the public is advised to exercise extreme caution regarding any interaction with Revaz Shmertz.",
    "advisory.caution": "Exercise Extreme Caution",
    "advisory.cautionDesc": "Do not engage in any business or personal dealings with Revaz Shmertz without thorough verification and legal counsel.",
    "advisory.report": "Report Information",
    "advisory.reportDesc": "If you have any information regarding Revaz Shmertz's current activities or location, please contact your local law enforcement agency immediately.",
    "advisory.verify": "Verify Claims",
    "advisory.verifyDesc": "Be skeptical of any claims or business proposals from individuals claiming to be associated with or representing Revaz Shmertz.",
  },
  ru: {
    // Header
    "header.title": "ПРЕДУПРЕЖДЕНИЕ ОБЩЕСТВЕННОЙ БЕЗОПАСНОСТИ",
    "header.alert": "СРОЧНОЕ ОПОВЕЩЕНИЕ: РЕВАЗ ШМЕРЦ",
    "header.downloadFlyer": "Скачать листовку",
    "header.reportSighting": "Сообщить о наблюдении",
    
    // Profile
    "profile.title": "Профиль лица",
    "profile.identifySubject": "Идентифицировать субъекта",
    "profile.personalInfo": "Личная информация",
    "profile.name": "Имя",
    "profile.citizenship": "Гражданство",
    "profile.status": "Статус",
    "profile.statusValue": "Недавно освобожден из-под стражи",
    "profile.criminalRecord": "Криминальное прошлое",
    "profile.primaryConviction": "Основное обвинение",
    "profile.convictionValue": "Мошенничество в особо крупном размере",
    "profile.prisonSentence": "Отбытый срок",
    "profile.prisonValue": "10 месяцев (российская тюрьма)",
    "profile.additionalCharges": "Дополнительные обвинения",
    "profile.chargesValue": "Хищение имущества 16 компаний, ранее принадлежавших Министерству обороны России",
    
    // Critical Warning
    "warning.title": "Критическая угроза безопасности",
    "warning.subtitle": "Подозрительная смерть ключевого свидетеля",
    "warning.description": "Критическим аспектом уголовного дела против Реваза Шмерца является подозрительная смерть Валерия Кулиша, адвоката, предоставившего доказательства против Шмерца.",
    "warning.role": "Профессиональная роль:",
    "warning.roleValue": "Адвокат Управления военного строительства Москвы",
    "warning.action": "Критическое действие:",
    "warning.actionValue": "Предоставил доказательства следователям против Реваза Шмерца",
    "warning.outcome": "Результат:",
    "warning.outcomeValue": "Погиб после падения из окна Главного следственного управления МВД России в октябре 2021 года",
    "warning.connection": "Связь:",
    "warning.connectionValue": "Предоставленный судебный документ явно связывает смерть г-на Кулиша с преступной деятельностью обвиняемого",
    
    // Report Form
    "report.title": "Сообщить о наблюдении / информации",
    "report.anonymousTitle": "Анонимное сообщение",
    "report.description": "Если вы видели Реваза Шмерца или имеете информацию о его деятельности или связанных компаниях, немедленно сообщите об этом.",
    "report.safetyPriority": "Ваша безопасность - приоритет:",
    "report.noApproach": "Не приближайтесь к субъекту",
    "report.encrypted": "Сообщения зашифрованы",
    "report.anonymity": "Анонимность соблюдается",
    "report.shareAlert": "Поделиться оповещением",
    "report.location": "Место наблюдения",
    "report.locationPlaceholder": "Город, страна или адрес",
    "report.dateTime": "Дата и время",
    "report.details": "Описание / Детали",
    "report.detailsPlaceholder": "Пожалуйста, предоставьте конкретные детали того, что вы видели...",
    "report.contact": "Контактная информация (необязательно)",
    "report.contactPlaceholder": "Email или телефон (если хотите, чтобы с вами связались)",
    "report.submit": "Отправить защищенный отчет",
    "report.success": "Отчет отправлен безопасно. Власти уведомлены. Спасибо за бдительность.",
    "report.error": "Не удалось отправить отчет. Пожалуйста, попробуйте еще раз.",
    
    // Companies
    "companies.title": "Связанные компании и организации",
    "companies.caution": "Внимание:",
    "companies.cautionText": "Следующие организации были идентифицированы как связанные с Ревазом Шмерцом через прямое владение, управленческие роли или инвестиционную деятельность.",
    "companies.note": "ПРИМЕЧАНИЕ: Этот список не является исчерпывающим. Реваз Шмерц может действовать через другие подставные компании или новые организации, еще не идентифицированные в публичных записях.",
    
    // Map
    "map.title": "Карта недавних наблюдений",
    "map.loading": "Загрузка карты наблюдений...",
    "map.noSightings": "Пока нет проверенных наблюдений",
    "map.noSightingsDesc": "Сообщенные наблюдения появятся на этой карте после проверки властями.",
    "map.verifiedCount": "Проверенное наблюдение",
    "map.verifiedCountPlural": "Проверенных наблюдений",
    "map.description": "Красные маркеры указывают проверенные места наблюдений. Нажмите на маркер для подробностей.",
    
    // Safety Advisory
    "advisory.title": "Рекомендации по общественной безопасности",
    "advisory.description": "В связи с серьезным характером преступной деятельности, осуждением и связью со смертью ключевого свидетеля, общественности рекомендуется проявлять крайнюю осторожность при любом взаимодействии с Ревазом Шмерцем.",
    "advisory.caution": "Проявляйте крайнюю осторожность",
    "advisory.cautionDesc": "Не вступайте в какие-либо деловые или личные отношения с Ревазом Шмерцем без тщательной проверки и юридической консультации.",
    "advisory.report": "Сообщайте информацию",
    "advisory.reportDesc": "Если у вас есть какая-либо информация о текущей деятельности или местонахождении Реваза Шмерца, немедленно свяжитесь с местными правоохранительными органами.",
    "advisory.verify": "Проверяйте заявления",
    "advisory.verifyDesc": "Будьте скептичны к любым заявлениям или деловым предложениям от лиц, утверждающих, что они связаны с Ревазом Шмерцем или представляют его.",
  },
  he: {
    // Header
    "header.title": "אזהרת בטיחות ציבורית",
    "header.alert": "התראה מיידית: רבז שמרץ",
    "header.downloadFlyer": "הורד עלון",
    "header.reportSighting": "דווח על תצפית",
    
    // Profile
    "profile.title": "פרופיל אישי",
    "profile.identifySubject": "זהה נושא",
    "profile.personalInfo": "מידע אישי",
    "profile.name": "שם",
    "profile.citizenship": "אזרחות",
    "profile.status": "סטטוס",
    "profile.statusValue": "שוחרר לאחרונה ממעצר",
    "profile.criminalRecord": "רקורד פלילי",
    "profile.primaryConviction": "הרשעה עיקרית",
    "profile.convictionValue": "הונאה בקנה מידה גדול במיוחד",
    "profile.prisonSentence": "עונש מאסר שריצה",
    "profile.prisonValue": "10 חודשים (כלא רוסי)",
    "profile.additionalCharges": "האשמות נוספות",
    "profile.chargesValue": "גניבת רכוש מ-16 חברות שהיו בבעלות משרד ההגנה הרוסי",
    
    // Critical Warning
    "warning.title": "חשש בטיחותי קריטי",
    "warning.subtitle": "מוות חשוד של עד מפתח",
    "warning.description": "היבט קריטי בתיק הפלילי נגד רבז שמרץ כולל את המוות החשוד של ולרי קוליש, עורך דין שסיפק ראיות נגד שמרץ.",
    "warning.role": "תפקיד מקצועי:",
    "warning.roleValue": "עורך דין למחלקת הבנייה הצבאית של מוסקבה",
    "warning.action": "פעולה קריטית:",
    "warning.actionValue": "סיפק ראיות לחוקרים נגד רבז שמרץ",
    "warning.outcome": "תוצאה:",
    "warning.outcomeValue": "נפטר לאחר נפילה מחלון המחלקה הראשית לחקירות של משרד הפנים הרוסי באוקטובר 2021",
    "warning.connection": "קשר:",
    "warning.connectionValue": "המסמך השיפוטי שסופק מקשר במפורש את מותו של מר קוליש לפעילות הפלילית של הנאשם",
    
    // Report Form
    "report.title": "דווח על תצפית / מידע",
    "report.anonymousTitle": "דיווח אנונימי",
    "report.description": "אם ראית את רבז שמרץ או יש לך מידע על פעילותו או חברות קשורות, דווח על כך מיד.",
    "report.safetyPriority": "הבטיחות שלך היא עדיפות:",
    "report.noApproach": "אל תתקרב לנושא",
    "report.encrypted": "הגשות מוצפנות",
    "report.anonymity": "אנונימיות מכובדת",
    "report.shareAlert": "שתף התראה",
    "report.location": "מיקום תצפית",
    "report.locationPlaceholder": "עיר, מדינה או כתובת",
    "report.dateTime": "תאריך ושעה",
    "report.details": "תיאור / פרטים",
    "report.detailsPlaceholder": "אנא ספק פרטים ספציפיים על מה שראית...",
    "report.contact": "פרטי קשר (אופציונלי)",
    "report.contactPlaceholder": "דוא\"ל או טלפון (אם ברצונך שיצרו איתך קשר)",
    "report.submit": "שלח דוח מאובטח",
    "report.success": "הדוח הוגש בצורה מאובטחת. הרשויות קיבלו הודעה. תודה על ערנותך.",
    "report.error": "שליחת הדוח נכשלה. אנא נסה שוב.",
    
    // Companies
    "companies.title": "חברות וישויות קשורות",
    "companies.caution": "זהירות:",
    "companies.cautionText": "הישויות הבאות זוהו כקשורות לרבז שמרץ באמצעות בעלות ישירה, תפקידי ניהול או פעילות השקעה.",
    "companies.note": "הערה: רשימה זו אינה ממצה. רבז שמרץ עשוי לפעול דרך חברות מעטפת אחרות או ישויות חדשות שטרם זוהו ברישומים ציבוריים.",
    
    // Map
    "map.title": "מפת תצפיות אחרונות",
    "map.loading": "טוען מפת תצפיות...",
    "map.noSightings": "אין תצפיות מאומתות עדיין",
    "map.noSightingsDesc": "תצפיות מדווחות יופיעו במפה זו לאחר אימות על ידי הרשויות.",
    "map.verifiedCount": "תצפית מאומתת",
    "map.verifiedCountPlural": "תצפיות מאומתות",
    "map.description": "סמנים אדומים מציינים מיקומי תצפית מאומתים. לחץ על סמן לפרטים.",
    
    // Safety Advisory
    "advisory.title": "ייעוץ בטיחות ציבורית",
    "advisory.description": "בשל האופי החמור של הפעילות הפלילית, ההרשעה והקשר למותו של עד מפתח, מומלץ לציבור לנקוט זהירות יתרה בכל אינטראקציה עם רבז שמרץ.",
    "advisory.caution": "נקוט זהירות יתרה",
    "advisory.cautionDesc": "אל תעסוק בכל עסקים או קשרים אישיים עם רבז שמרץ ללא אימות יסודי וייעוץ משפטי.",
    "advisory.report": "דווח על מידע",
    "advisory.reportDesc": "אם יש לך מידע כלשהו על הפעילות הנוכחית או המיקום של רבז שמרץ, צור קשר עם סוכנות אכיפת החוק המקומית שלך מיד.",
    "advisory.verify": "אמת טענות",
    "advisory.verifyDesc": "היה ספקן לגבי כל טענות או הצעות עסקיות מאנשים הטוענים שהם קשורים לרבז שמרץ או מייצגים אותו.",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
