const translations = {
  hu: {
    navHome: "Főoldal", navProjects: "Projektjeim", navAbout: "Rólam", navContact: "Kapcsolat",
    eyebrow: "Business Process Automation",
    heroTitle: "Ötletekből működő megoldások.",
    heroLead: "Üzleti folyamatok automatizálása, adatfeldolgozás és egyedi alkalmazások fejlesztése.",
    heroDescription: "Szeretem megérteni, hogyan működnek a folyamatok, megtalálni a fejlesztési lehetőségeket, és olyan technikai megoldásokat készíteni, amelyek valódi problémákra adnak választ.",
    heroButton: "Projektjeim megtekintése", visualCaption: "Gyakorlati problémákra szabott digitális megoldások",
    projectsEyebrow: "Selected work", projectsTitle: "Kiemelt projektjeim",
    projectsLead: "Néhány példa arra, hogyan alakítom a felmerülő igényeket működő megoldásokká.",
    invoiceTitle: "Számlafeldolgozó alkalmazás",
    invoiceText: "PDF-számlák adatainak automatikus kinyerése, ellenőrzése és adatbázisban történő tárolása.",
    productionTitle: "Termelési és árbevételi riport",
    productionText: "Adatok feldolgozása és összesítése automatizált riportok készítéséhez.",
    biTitle: "Adatvizualizáció és üzleti riportok",
    biText: "Adatokból készített áttekinthető vizualizációk és üzleti kimutatások.",
    vbaTitle: "Excel VBA üzleti alkalmazás",
    vbaText: "Egyedi Excel-alapú megoldások munkafolyamatok támogatására, adatkezelésre és ismétlődő feladatok automatizálására.",
    vbaEyebrow: "Business Process Automation",
    vbaPageTitle: "Excel VBA üzleti alkalmazás",
    vbaIntro: "Egyedi Excel-alapú megoldások munkafolyamatok támogatására, adatkezelésre és ismétlődő feladatok automatizálására.",
    vbaComingSoon: "Demo hamarosan",
    vbaDemoText: "A projekt részletes bemutatója jelenleg előkészítés alatt áll. Addig is nézd meg a többi bemutató projektemet!",
    vbaFeature1: "Adatösszesítés",
    vbaFeature1Text: "Adatok feldolgozása és összesítése különböző munkalapokról és adatforrásokból.",
    vbaFeature2: "Automatikus dokumentumgenerálás",
    vbaFeature2Text: "Dokumentumok előállítása előre meghatározott adatok és feltételek alapján.",
    vbaFeature3: "Automatikus e-mail-küldés",
    vbaFeature3Text: "E-mailek automatikus összeállítása és küldése a feldolgozott adatok alapján.",
    vbaOtherTitle: "További bemutató projektek",
    vbaInvoiceLink: "Számlafeldolgozó →",
    vbaProductionLink: "Termelési riport →",
    vbaPowerbiLink: "Power BI riportok →",
    // googleTitle: "Munkaidő-nyilvántartás és automatizálás",
    //googleText: "Google-alapú adatkezelés, automatizált lekérdezések és vezetői áttekintőfelület.",
    details: "Részletek", aboutEyebrow: "About my approach",
    aboutTitle: "A technológia eszköz. A megoldás a cél.",
    aboutText: "A munkámban az üzleti folyamatok megértése, a problémamegoldás és a technikai megvalósítás kapcsolódik össze. Szeretem megtalálni az egyszerűbb, átláthatóbb és hatékonyabb működés lehetőségét.",
    contactEyebrow: "Get in touch", contactTitle: "Van egy megoldandó feladatod?",
    contactText: "Itt találod az elérhetőségeimet és szakmai profiljaimat.",
    footer: "Készült saját szakmai portfólióként."
  },
  en: {
    navHome: "Home", navProjects: "Projects", navAbout: "About", navContact: "Contact",
    eyebrow: "Business Process Automation",
    heroTitle: "Turning ideas into practical solutions.",
    heroLead: "Business process automation, data processing and custom application development.",
    heroDescription: "I enjoy understanding how processes work, identifying opportunities for improvement, and building practical technical solutions to real-world problems.",
    heroButton: "Explore my projects", visualCaption: "Practical digital solutions for real-world challenges",
    projectsEyebrow: "Selected work", projectsTitle: "Featured projects",
    projectsLead: "A few examples of how I turn business needs into practical solutions.",
    invoiceTitle: "Invoice Processing Application",
    invoiceText: "Automatic extraction, validation and database storage of data from PDF invoices.",
    productionTitle: "Production and Revenue Reporting",
    productionText: "Data processing and aggregation for automated reporting.",
    biTitle: "Data Visualization and Business Reporting",
    biText: "Clear visualizations and business reports built from data.",
    vbaTitle: "Excel VBA Business Application",
    vbaText: "Custom Excel-based solutions for workflow support, data management and automation of repetitive tasks.",
    vbaEyebrow: "Business Process Automation",
    vbaPageTitle: "Excel VBA Business Application",
    vbaIntro: "Custom Excel-based solutions supporting business workflows, data management and repetitive task automation.",
    vbaComingSoon: "Demo coming soon",
    vbaDemoText: "The detailed project showcase is currently in preparation. In the meantime, feel free to explore my other projects!",
    vbaFeature1: "Data consolidation",
    vbaFeature1Text: "Processing and consolidating data from different worksheets and data sources.",
    vbaFeature2: "Automated document generation",
    vbaFeature2Text: "Generating documents based on predefined data and conditions.",
    vbaFeature3: "Automated email sending",
    vbaFeature3Text: "Automatically preparing and sending emails based on processed data.",
    vbaOtherTitle: "More project showcases",
    vbaInvoiceLink: "Invoice processing →",
    vbaProductionLink: "Production reporting →",
    vbaPowerbiLink: "Power BI reports →",
    // googleTitle: "Time Tracking and Automation",
  // googleText: "Google-based data management, automated queries and a management dashboard.",
    details: "Details", aboutEyebrow: "About my approach",
    aboutTitle: "Technology is the tool. The solution is the goal.",
    aboutText: "My work brings together understanding business processes, problem-solving and technical implementation. I enjoy finding ways to make everyday work simpler, clearer and more efficient.",
    contactEyebrow: "Get in touch", contactTitle: "Have a process to improve?",
    contactText: "My contact details and professional profiles will be available here soon.",
    footer: "Created as a personal professional portfolio."
  }
};

function setLanguage(lang) {
  localStorage.setItem("preferredLanguage", lang);
  const dictionary = translations[lang] || translations.hu;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (dictionary[key]) {
      if (key === "heroButton" || key === "details") {
        const arrow = element.querySelector("span");
        element.textContent = dictionary[key] + " ";
        if (arrow) element.appendChild(arrow);
      } else {
        element.textContent = dictionary[key];
      }
    }
    document.querySelectorAll(".project-image img").forEach((image) => {
    const newSrc = image.getAttribute(`data-${lang}-src`);

    if (newSrc) {
      image.src = newSrc;
    }
  });
  });
  document.querySelectorAll(".lang-button").forEach((button) => {
    const active = button.dataset.lang === lang;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  document.title = lang === "hu" ? "Portfólió | Business Process Automation" : "Portfolio | Business Process Automation";
}

document.querySelectorAll(".lang-button").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});
document.getElementById("year").textContent = new Date().getFullYear();
const savedLanguage = localStorage.getItem("preferredLanguage") || "hu";
setLanguage(savedLanguage);