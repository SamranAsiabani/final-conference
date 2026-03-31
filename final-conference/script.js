(() => {
  const faviconPath = 'assets/favicon.png';
  let icon = document.querySelector("link[rel='icon']");

  if (!icon) {
    icon = document.createElement('link');
    icon.rel = 'icon';
    document.head.appendChild(icon);
  }

  icon.type = 'image/png';
  icon.href = faviconPath;
})();
const copy = {
  en: {
    navHome: 'Home',
    navProgramme: 'Programme',
    navInstructions: 'Instructions',
    eyebrow: 'SPP-2176 · The Iranian Highlands',
    homeTitle: 'Resilience and Integration in Premodern Societies',
    homeMeta: '7–10 April 2026 · Orient-Institut Istanbul',
    buttonProgramme: 'View programme',
    buttonInstructions: 'Read instructions',
    buttonSchedulePdf: 'Download programme PDF',
    buttonVenue: 'View venue',
    keynoteLabel: 'Keynote Lecture',
    keynoteSpeakerName: 'Claudia Glatz',
    keynoteMeta: '7 April 2026 · 18:00 · To participate online, please register',
    keynoteTitleShort: 'Mountains Re-Imagined',
    keynoteRegister: 'Register for the online keynote:',
    registrationEmail: 'fellows@iranhighlands.com',

    overviewTitle: 'The Iranian Highlands: Ways of Life in Premodern Societies. Results and Perspectives ',
    overviewP1: 'Throughout its long history, societies in the Iranian highlands have developed cultural traditions characterized by varying degrees of resilience as well as by an openness to surrounding cultural areas. Relations with Mesopotamia, the Caucasus, Central Asia and the Indian subcontinent saw ups and downs in the spheres of economic exchange, migration and political inclusion. Ancient outsiders considered the highlands as a source of raw materials and resources or as the home of “unruly mountain peoples”, have deeply influenced the way scholars view this region.',
    overviewP2: 'Societies of the Iranian highlands were, however, adept at integrating external relations into their own cultural and political networks, reshaping or resisting them. Some had an impact beyond the territory of present-day Iran, restructuring far-flung political and cultural fabrics (such as the Achaemenid and Sasanian empires), while at other times (e.g., during the Chalcolithic and Iron Ages), social groups developed small-scale but resilient agropastoral highland ways of life with strong internal cohesion.',
    overviewP3: 'The closing conference of SPP 2176 ‘The Iranian Highlands: Resilience and Integration of Premodern Societies’ traces the various economic, social and cultural processes in this region. The cultural and social patchwork of crisis management and resilience, as well as the capacity for integration into new cultural hybrids, will be guiding themes discussed as key elements of the SPP’s core interest in past Iranian highland societies. In particular, we examine how strategies of resource acquisition, institutional organization, daily life, and mobility were shaped by highland societies; and in what ways they differed from those of neighbouring lowland societies.',

    conferenceFacts: 'Conference',
    labelDate: 'Date',
    factDate: '7–10 April 2026',
    labelVenue: 'Venue',
    factVenue: 'Orient-Institut Istanbul',
    labelAddress: 'Address',
    factAddress: 'Şahkulu Mah., Galip Dede Cad. No. 65, 34421 Beyoğlu – Istanbul',

    themesTitle: 'SPP 2176 Topics and Themes for the Final Conference',
    themesLead: 'The programme is organised around several thematic strands that bring the individual projects into conversation with one another.',
    theme1Label: 'Theme 1',
    theme1Title: 'Resilience',
    theme1Text: 'The term Resilience, originally from the field of material physics, is used in various disciplines (systems ecology, psychology, environmental studies, sustainability; political economy, etc.). In research, there is a controversial…',
    theme2Label: 'Theme 2',
    theme2Title: 'Landscapes and raw material regimes',
    theme2Text: 'The Iranian Highlands are being examined in a diachronic manner and in its diversity and are being analysed according to their effects on economic and social practices. Which highland-specific resource…',
    theme3Label: 'Theme 3',
    theme3Title: 'Daily life and institution',
    theme3Text: 'Current understandings in the social sciences regard not only political, religious, economic or military establishments as institutions, but also kinship units and some forms of short-term cooperation anchored in daily…',
    theme4Label: 'Theme 4',
    theme4Title: 'Mobility and networks',
    theme4Text: 'In landscapes with difficult and unstable environmental conditions, mobility often plays a vital role. Despite its topographic diversity and variety of ecological niches (for example the oases of the central…',

    venueTitle: 'Venue and map',
    venueLead: 'The conference will be held at the Orient-Institut Istanbul. You can explore the interactive map or use the Google Maps link for directions.',
    venueLeadShort: 'Use the address below together with the embedded map for access and route planning.',
    openGoogleMaps: 'Open in Google Maps',
    mapLabel: 'Interactive map',
    cardProgrammeLabel: 'Programme',
    cardProgrammeTitle: 'Current schedule',
    cardProgrammeText: 'The programme page presents the current conference timetable in a clean reading format, alongside the downloadable poster.',
    cardInfoLabel: 'Participant information',
    cardInfoTitle: 'Practical details',
    cardInfoText: 'The instructions page gathers the most important practical and online participation information in one place for quick consultation.',
    cardNoteLabel: 'Editorial note',
    cardNoteTitle: 'Future homepage text',
    cardNoteText: 'Once the coordinators send the final homepage introduction, it can replace the overview block above without requiring any redesign of the page structure.',

    programmeTitle: 'Programme',
    programmeMeta: ' ',
    programmeLead: 'The schedule below follows the current conference poster and is presented here in a structured reading format.',

    instructionsTitle: 'Instructions',
    instructionsMeta: 'Participant information and online access',
    instructionsBlockTitle: 'Participant information',
    instructionsText1: 'This page brings together the main practical information currently available for participants. It can be expanded later with local logistical details, contact information, Wi-Fi notes, or venue-specific guidance if the coordinators decide to add them.',
    instructionsText2: 'At present, the structure has been kept intentionally clean so that future edits can be made quickly without disturbing the design or the bilingual layout.',
    onlineAccessTitle: 'Online access',
    onlineAccess1: 'Public keynote: Zoom',
    onlineAccess2: 'Conference sessions: BigBlueButton where needed',
    onlineRegistrationLabel: 'To register for online participation, please contact:',
    onsiteTitle: 'On-site participation',
    onsiteText: 'Participants attending in person can use the programme and venue sections of the website as the primary reference points. Additional instructions, such as arrival guidance or local practical notes, can be inserted here later if required.',

    footerText: 'SPP-2176 Final Conference:Resilience and Integration in Premodern Societies',
    footerDate: '7–10 April 2026 · Orient-Institut Istanbul',

    tableTime: 'Time',
    tableSession: 'Session',
    tableSpeaker: 'Speaker',
    day1Date: '7 April 2026',
    day1Title: 'Keynote and welcome',
    day2Date: '8 April 2026',
    day2Title: 'Mobility and networks',
    day3Date: '9 April 2026',
    day3Title: 'Landscapes and raw material regimes / Daily life and institutions',
    day4Date: '10 April 2026',
    day4Title: 'Daily life and institutions'
  },

  fa: {
    navHome: 'خانه',
    navProgramme: 'برنامه',
    navInstructions: 'راهنما',
    eyebrow: 'SPP-2176 · ارتفاعات ایران',
    homeTitle: 'همایش نهایی',
    homeMeta: '۷ تا ۱۰ آوریل ۲۰۲۶ · مؤسسه شرق استانبول',
    buttonProgramme: 'مشاهده برنامه',
    buttonInstructions: 'مطالعه راهنما',
    buttonSchedulePdf: 'دریافت PDF برنامه',
    buttonVenue: 'مشاهده محل برگزاری',
    keynoteLabel: 'سخنرانی کلیدی عمومی آنلاین',
    keynoteSpeakerName: 'کلودیا گلاتز',
    keynoteMeta: '۷ آوریل ۲۰۲۶ · ۱۸:۰۰ · Zoom',
    keynoteTitleShort: 'Mountains Re-Imagined',
    keynoteRegister: 'برای ثبت‌نام در سخنرانی آنلاین:',
    registrationEmail: 'fellows@iranhighlands.com',

    overviewTitle: 'فلات ایران: شیوه‌های زندگی در جوامع پیشامدرن؛ دستاوردها و چشم‌اندازها',
    overviewP1: 'در سراسر تاریخ طولانی خود، جوامع ساکن در فلات ایران سنت‌های فرهنگی‌ای را پدید آورده‌اند که هم با درجات گوناگونی از تاب‌آوری شناخته می‌شوند و هم با گشودگی نسبت به حوزه‌های فرهنگی پیرامون. روابط با میان‌رودان، قفقاز، آسیای مرکزی و شبه‌قارهٔ هند در عرصه‌های مبادلات اقتصادی، مهاجرت و ادغام سیاسی، فراز و فرودهای بسیاری را تجربه کرده است. نگاه بیگانگانِ باستانی به این سرزمین‌ها ــ خواه به‌مثابه منبعی از مواد خام و منابع، خواه به‌عنوان موطنِ «مردمان سرکش کوهستانی» ــ تأثیری عمیق بر شیوه‌ای گذاشته است که پژوهشگران این منطقه را می‌نگرند.',
    overviewP2: 'با این همه، جوامع فلات ایران در ادغام روابط بیرونی در درون شبکه‌های فرهنگی و سیاسی خود، و نیز در بازشکل‌دهی یا مقاومت در برابر آن‌ها، مهارت داشتند. برخی از این جوامع فراتر از قلمرو ایرانِ امروز اثرگذار بودند و بافت‌های گستردهٔ سیاسی و فرهنگی را بازسامان دادند؛ چنان‌که در امپراتوری‌های هخامنشی و ساسانی می‌بینیم. در دوره‌هایی دیگر، برای نمونه در عصر مس‌وسنگ و عصر آهن، گروه‌های اجتماعی شیوه‌های زیستِ کوهستانیِ کشاورزی-دامداریِ کوچک‌مقیاس اما تاب‌آور را توسعه دادند که از انسجام درونی بالایی برخوردار بود.',
    overviewP3: 'کنفرانس پایانی برنامهٔ SPP 2176 با عنوان «فلات ایران: تاب‌آوری و ادغام جوامع پیشامدرن» فرایندهای گوناگون اقتصادی، اجتماعی و فرهنگی این منطقه را دنبال می‌کند. موزاییک فرهنگی و اجتماعیِ مدیریت بحران و تاب‌آوری، و نیز ظرفیت ادغام در هیبریدهای فرهنگیِ نوپدید، از محورهای راهنمای این نشست خواهد بود و به‌عنوان عناصر کلیدیِ دغدغهٔ اصلی این برنامه دربارهٔ جوامع گذشتهٔ فلات ایران بررسی می‌شود. به‌ویژه، ما بررسی می‌کنیم که راهبردهای تأمین منابع، سازمان‌یابی نهادی، زندگی روزمره و تحرک، چگونه به‌دست جوامع کوهستانی شکل گرفته‌اند و این راهبردها از چه جهاتی با جوامع همسایهٔ دشت‌نشین تفاوت داشته‌اند.',

    conferenceFacts: 'اطلاعات همایش',
    labelDate: 'تاریخ',
    factDate: '۷ تا ۱۰ آوریل ۲۰۲۶',
    labelVenue: 'محل برگزاری',
    factVenue: 'Orient-Institut Istanbul',
    labelAddress: 'نشانی',
    factAddress: 'Şahkulu Mah., Galip Dede Cad. No. 65, 34421 Beyoğlu – Istanbul',

    themesTitle: 'محورهای همایش',
    themesLead: 'برنامه همایش بر چند محور موضوعی سازمان یافته است که پروژه‌های مختلف را در گفت‌وگو با یکدیگر قرار می‌دهد.',
    theme1Label: 'محور ۱',
    theme1Title: 'تاب‌آوری',
    theme1Text: 'اصطلاح تاب‌آوری، از سرچشمه فیزیک مواد، در رشته‌های مختلف (بوم‌شناسی سیستم‌ها، روان‌شناسی، مطالعات محیطی، پایداری و...) استفاده می‌شود.',
    theme2Label: 'محور ۲',
    theme2Title: 'منظرها و رژیم‌های مواد خام',
    theme2Text: 'ارتفاعات ایران به‌صورت زمان‌درخت و در تنوع آن مورد بررسی قرار می‌گیرند و بر اساس اثرات آن‌ها بر کنش‌های اقتصادی و اجتماعی تحلیل می‌شوند.',
    theme3Label: 'محور ۳',
    theme3Title: 'زندگی روزمره و نهاد',
    theme3Text: 'فهم کنونی در علوم اجتماعی نه‌تنها موسسات سیاسی، مذهبی، اقتصادی و نظامی، بلکه واحدهای خویشاوندی و برخی اشکال همکاری کوتاه‌مدتی را نیز نهاد می‌داند.',
    theme4Label: 'محور ۴',
    theme4Title: 'تحرک و شبکه‌ها',
    theme4Text: 'در منظرهایی با شرایط محیطی دشوار و ناپایدار، تحرک اغلب نقشی حیاتی دارا می‌باشد. علیرغم تنوع توپوگرافیک و ایکولوژیکی این ناحیه...',

    venueTitle: 'محل برگزاری و نقشه',
    venueLead: 'این همایش در مؤسسه شرق‌شناسی استانبول برگزار خواهد شد. می‌توانید نقشه را بررسی کنید یا برای مسیر‌یابی از لینک گوگل مپس استفاده کنید.',
    venueLeadShort: 'برای دسترسی و برنامه‌ریزی مسیر، از نشانی زیر و نقشه تعبیه‌شده استفاده کنید.',
    openGoogleMaps: 'باز کردن در Google Maps',
    mapLabel: 'نقشه تعاملی',
    cardProgrammeLabel: 'برنامه',
    cardProgrammeTitle: 'زمان‌بندی کنونی',
    cardProgrammeText: 'صفحه برنامه، جدول زمانی کنونی همایش را در قالبی خوانا و در کنار پوستر قابل دانلود نمایش می‌دهد.',
    cardInfoLabel: 'اطلاعات شرکت‌کنندگان',
    cardInfoTitle: 'جزئیات اجرایی',
    cardInfoText: 'صفحه راهنما مهم‌ترین اطلاعات اجرایی و نحوه مشارکت آنلاین را در یک محل گردآوری می‌کند.',
    cardNoteLabel: 'یادداشت ویرایشی',
    cardNoteTitle: 'متن نهایی صفحه اصلی',
    cardNoteText: 'پس از ارسال متن نهایی صفحه اصلی از سوی هماهنگ‌کنندگان، می‌توان آن را بدون نیاز به بازطراحی صفحه جایگزین بخش معرفی بالاتر کرد.',

    programmeTitle: 'برنامه',
    programmeMeta: 'زمان‌بندی کنونی همایش',
    programmeLead: 'جدول زیر بر اساس پوستر فعلی همایش تنظیم شده و در اینجا در قالبی ساختارمند ارائه می‌شود.',

    instructionsTitle: 'راهنما',
    instructionsMeta: 'اطلاعات شرکت‌کنندگان و دسترسی آنلاین',
    instructionsBlockTitle: 'اطلاعات شرکت‌کنندگان',
    instructionsText1: 'این صفحه مهم‌ترین اطلاعات اجراییِ در حال حاضر موجود را برای شرکت‌کنندگان گردآوری می‌کند. در آینده می‌توان جزئیات محلی، اطلاعات تماس، نکات مربوط به وای‌فای یا راهنمای اختصاصی محل برگزاری را نیز به آن افزود.',
    instructionsText2: 'در حال حاضر ساختار این صفحه به‌صورت آگاهانه ساده نگه داشته شده تا ویرایش‌های بعدی بدون برهم زدن طراحی یا ساختار دوزبانه به‌سرعت انجام شوند.',
    onlineAccessTitle: 'دسترسی آنلاین',
    onlineAccess1: 'سخنرانی کلیدی عمومی: Zoom',
    onlineAccess2: 'نشست‌های همایش: BigBlueButton در صورت نیاز',
    onlineRegistrationLabel: 'برای ثبت‌نام در حضور آنلاین، لطفاً با موارد زیر تماس بگیرید:',
    onsiteTitle: 'حضور در محل',
    onsiteText: 'شرکت‌کنندگانی که حضوری در همایش شرکت می‌کنند، می‌توانند از بخش برنامه و محل برگزاریِ سایت به‌عنوان مرجع اصلی استفاده کنند. در صورت نیاز، اطلاعات تکمیلی مانند راهنمای ورود یا یادداشت‌های محلی نیز بعداً به این بخش افزوده خواهد شد.',

    footerText: 'همایش نهایی SPP-2176: تاب‌آوری و یکپارچگی در جوامع پیشامدرن',
    footerDate: '۷ تا ۱۰ آوریل ۲۰۲۶ · مؤسسه شرق‌شناسی استانبول',

    tableTime: 'زمان',
    tableSession: 'نشست',
    tableSpeaker: 'سخنران',
    day1Date: '۷ آوریل ۲۰۲۶',
    day1Title: 'سخنرانی کلیدی و خوش‌آمدگویی',
    day2Date: '۸ آوریل ۲۰۲۶',
    day2Title: 'تحرک و شبکه‌ها',
    day3Date: '۹ آوریل ۲۰۲۶',
    day3Title: 'منظرها و رژیم‌های مواد خام / زندگی روزمره و نهادها',
    day4Date: '۱۰ آوریل ۲۰۲۶',
    day4Title: 'زندگی روزمره و نهادها'
  }
};

const programmeData = [
  {
    dateKey: 'day1Date', titleKey: 'day1Title', rows: [
      { time: '17:00', session: { en: 'Registration', fa: 'ثبت‌نام' }, speaker: { en: '✍️', fa: '✍️' } },
      { time: '18:00', session: { en: 'Keynote Lecture: Mountains Re-imagined - from topographic tropes to creative communities and vibrant relations', fa: 'سخنرانی کلیدی عمومی آنلاین: بازاندیشی کوهستان‌ها؛ از کلیشه‌های توپوگرافیک تا جوامع خلاق و روابط پویا' }, speaker: { en: 'Claudia Glatz', fa: 'کلودیا گلاتز' } },
      { time: '19:30', session: { en: 'Reception', fa: 'پذیرایی' }, speaker: { en: '🛎️', fa: '🛎️' } },
      { time: '20:30', session: { en: 'Restaurant – Conference Guests Only', fa: 'رستوران - فقط مهمانان کنفرانس' }, speaker: { en: '🍽️', fa: '🍽️' } }
    ]
  },
  {
    dateKey: 'day2Date', titleKey: 'day2Title', rows: [
      { time: '09:00', session: { en: 'Welcome/ Programme Committee', fa: 'خوشامدگویی' }, speaker: { en: '', fa: '' } },
      { time: '09:05', session: { en: 'DRP (Data Reference Platform)', fa: 'راه‌اندازی سکوی ارجاع دادهٔ DRP' }, speaker: { en: 'Christoph Forster, Miriam Skowronek, Kristina A Franke', fa: 'Christoph Forster, Miriam Skowronek, Kristina A Franke' } },
      { time: '09:15', session: { en: 'Introduction / Programme Committee', fa: 'مقدمه / کمیته برنامه' }, speaker: { en: '', fa: '' } },
      { time: '●●●', session: { en: 'Session 1: Topic: Mobility and Networks', fa: 'نشست ۱: موضوع: پویایی و شبکه‌ها' }, speaker: { en: 'chair: Marjan Mashkour, Stefan Hauser', fa: 'مدیریت نشست: مرجان مشکور، استپان هاوزر' } },

      { time: '09:45', session: { en: 'Neolithic Dynamics across Lake Urmia', fa: 'پویایی‌های نوسنگی در گستره دریاچه ارومیه' }, speaker: { en: 'Judith Thomalsky', fa: 'یودیت تومالسکی' } },
      { time: '10:10', session: { en: 'Mobile Villages and Dynamic Landscapes', fa: 'روستاهای متحرک و منظرهای پویا' }, speaker: { en: 'Reinhard Bernbeck, Susan Pollock', fa: 'سوزان پولاک, رینهارد برنبک' } },
      { time: '10:35', session: { en: 'Short break', fa: 'استراحت کوتاه' }, speaker: { en: '⏳', fa: '⏳' } },
      { time: '11:05', session: { en: 'Kura-Araxes in Iran', fa: 'فرهنگ کورا-ارس در ایران' }, speaker: { en: 'Sepideh Maziar', fa: 'سپیده مازیار' } },
      { time: '11:30', session: { en: 'PostDoc Lecture: Mobility', fa: 'سخنرانی پست‌داک: پویایی‌' }, speaker: { en: 'Shelir Amelirad', fa: 'شلیر عاملی راد' } },
      { time: '11:55', session: { en: 'Affiliates Impuls Lectures', fa: 'سخنرانی‌های کوتاه همکاران' }, speaker: { en: 'Coordination Project', fa: 'پروژه هماهنگی' } },
      { time: '12:15', session: { en: 'Discussion', fa: 'بحث' }, speaker: { en: '', fa: '' } },
      { time: '13:15', session: { en: 'Lunch', fa: 'ناهار' }, speaker: { en: '🍽️', fa: '🍽️' } },
      { time: '●●●', session: { en: 'Session 2: Topic: Mobility and Networks', fa: 'نشست ۲: موضوع: پویایی و شبکه‌ها' }, speaker: { en: 'Chair: Sepideh Maziar, Mohammad Masoumian', fa: 'مدیریت نشست: سپیده مازیار، محمد معصومیان' } },
      { time: '14:15', session: { en: 'Last Neanderthal and Early Homo sapiens', fa: 'آخرین نئاندرتال و هوموساپینس‌های آغازین' }, speaker: { en: 'Saman Heydari Guran', fa: 'سامان حیدری‑گوران' } },
      { time: '14:40', session: { en: 'Reconstructing Paleo-Environments', fa: 'بازسازی محیط‌های باستانی' }, speaker: { en: 'Martin Kehl', fa: 'مارتین کِل' } },
      { time: '15:05', session: { en: 'Mining Landscapes', fa: 'منظرهای معدنی' }, speaker: { en: 'Thomas Stöllner', fa: 'توماس اشتولنر' } },
      { time: '15:30', session: { en: 'Short break', fa: 'استراحت کوتاه' }, speaker: { en: '⏳', fa: '⏳' } },
      { time: '16:00', session: { en: 'PostDoc Lecture: Resources', fa: 'سخنرانی پست‌داک: منابع' }, speaker: { en: 'Kristina Anna Franke', fa: 'کریستینا آنا فرانکه' } },
      { time: '16:25', session: { en: 'Affiliates Impuls Lectures', fa: 'سخنرانی‌های کوتاه همکاران' }, speaker: { en: 'Coordination Project', fa: 'پروژه هماهنگی' } },
      { time: '16:45', session: { en: 'Discussion', fa: 'بحث' }, speaker: { en: '', fa: '' } },
      { time: '17:45', session: { en: 'End of Day 1', fa: 'پایان روز اول' }, speaker: { en: '', fa: '' } }
    ]
  },
  {
    dateKey: 'day3Date', titleKey: 'day3Title', rows: [
      { time: '09:00', session: { en: 'Welcome/ Programme Committee', fa: 'خوش آمدید' }, speaker: { en: ' ', fa: ' ' } },
      { time: '09:05', session: { en: 'Patrimonies - Affilates - Gender, Impulse Lectures', fa: 'میراث - وابستگی - جنسیت، سخنرانی های تکانه' }, speaker: { en: 'Natascha Bagherpour Kashani, Zohreh Poorkarimi', fa: 'ناتاشا باقرپور کاشانی، زهره پورکریمی' } },
      { time: '●●●', session: { en: 'Session 3: Topics: Landscapes and Raw Material Regimes, Daily Life and Institutions', fa: 'نشست ۳: موضوعات: مناظر، رژیم‌های مواد خام، زندگی روزمره و نهادها' }, speaker: { en: 'Chair: Claudia Glatz, Michael Brown', fa: 'مدیریت نشست: کلودیا گلاتز, مایکل براون' } },
      { time: '09:20', session: { en: 'Highsteplands', fa: 'های‌استپ‌لندز' }, speaker: { en: 'Andrea Ricci', fa: 'آندرآ ریچی' } },
      { time: '09:45', session: { en: 'Ilkhanid Iran', fa: 'ایران ایلخانی' }, speaker: { en: 'Birgitt Hoffmann, Lorenz Korn', fa: 'بیرگیت هوفمن, لورنز کُرن' } },
      { time: '10:10', session: { en: 'Short break', fa: 'استراحت کوتاه' }, speaker: { en: '⏳', fa: '⏳' } },
      { time: '10:40', session: { en: 'PostDoc Lecture: Institutions', fa: 'سخنرانی پست‌داک: نهادها' }, speaker: { en: 'Mohammad Masoumian', fa: 'محمد معصومیان' } },
      { time: '11:05', session: { en: 'Discussion', fa: 'بحث' }, speaker: { en: '', fa: '' } },
      { time: '12:05', session: { en: 'Lunch', fa: 'ناهار' }, speaker: { en: '🍽️', fa: '🍽️' } },
      { time: '13:15', session: { en: 'trip', fa: 'گردش' }, speaker: { en: '🔜🏛️', fa: '🔜🏛️' } }
    ]
  },
  {
    dateKey: 'day4Date', titleKey: 'day4Title', rows: [
      { time: '09:00', session: { en: 'Introduction/ Programme Committee', fa: 'مقدمه / کمیته برنامه' }, speaker: { en: '', fa: '' } },
      { time: '●●●', session: { en: 'Session 4: Topic: Daily Life and Institutions', fa: 'نشست ۴: موضوع: زندگی روزمره و نهادها' }, speaker: { en: 'Chair: Kristina Anna Franke, Nolwen Rol', fa: 'مدیریت نشست: کریستینا آنا فرانکه، نولون رول' } },

      { time: '09:05', session: { en: 'Fragile Images: Clay Media in Early Iran', fa: 'تصاویر شکننده: رسانه‌های سرامیکی در ایران باستان' }, speaker: { en: 'Barbara Helwing', fa: 'باربارا هلوینگ' } },
      { time: '09:30', session: { en: 'Resilience of Iron Age Communities', fa: 'تاب‌آوری جوامع عصر آهن' }, speaker: { en: 'Florian Janoscha Kreppner', fa: 'فلوریان یانوشا کرپنر' } },
      { time: '09:55', session: { en: 'A New Elamite Archive', fa: 'یک آرشیو تازهٔ ایلامی' }, speaker: { en: 'Walther Sallaberger, Shabnam Rayat', fa: 'والتر زالابرگر، شبنم رایت' } },
      { time: '10:20', session: { en: 'Short break', fa: 'استراحت کوتاه' }, speaker: { en: '⏳', fa: '⏳' } },
      { time: '10:50', session: { en: 'Institutional Landscapes and Networks', fa: 'منظرها و شبکه‌های نهادی' }, speaker: { en: 'Wouter Henkelman, Kai Kaniuth', fa: 'ووتر هنکلمن، کای کانیوت' } },
      { time: '11:15', session: { en: 'Discussion', fa: 'بحث' }, speaker: { en: '', fa: '' } },
      { time: '12:15', session: { en: 'Lunch', fa: 'ناهار' }, speaker: { en: '🍽️', fa: '🍽️' } },
      { time: '●●●', session: { en: 'Session 5: Topic: Daily Life and Institutions', fa: 'نشست ۵: موضوع: زندگی روزمره و نهادها' }, speaker: { en: 'Chair: Walther Sallaberger, Barbara Helwing', fa: ' مدیریت نشست: والتر زالابرگر، باربارا هلوینگ' } },
      { time: '13:15', session: { en: 'Settlement Developments and Transformation of Land Ownership', fa: 'تحولات استقرار و دگرگونی مالکیت زمین' }, speaker: { en: 'Stefan Hauser', fa: 'استپان هاوزر' } },
      { time: '13:40', session: { en: 'Transformation of Institutional Landscapes', fa: 'دگرگونی منظرهای نهادی' }, speaker: { en: 'Zohreh Zehbari', fa: 'زهره زهبری' } },
      { time: '14:05', session: { en: 'Parthian Imperial Control and Local Agency', fa: 'کنترل امپراتوری اشکانی و عاملیت محلی' }, speaker: { en: 'Michael Brown', fa: 'مایکل براون' } },
      { time: '14:30', session: { en: 'Short break', fa: 'استراحت کوتاه' }, speaker: { en: '⏳', fa: '⏳' } },
      { time: '15:00', session: { en: 'Discussion', fa: 'بحث' }, speaker: { en: '', fa: '' } },
      { time: '16:00', session: { en: 'Summary / Programme Committee', fa: 'جمع‌بندی / کمیته برنامه' }, speaker: { en: '📝', fa: '📝' } },
      { time: '16:30', session: { en: 'The End', fa: 'پایان' }, speaker: { en: '🔚', fa: '🔚' } },
      { time: '17:00', session: { en: 'The Very End', fa: 'پایان نهایی' }, speaker: { en: '⏹️', fa: '⏹️' } }
    ]
  }
];

function q(selector, root = document) { return root.querySelector(selector); }
function qa(selector, root = document) { return [...root.querySelectorAll(selector)]; }

function renderProgramme(lang) {
  const shell = q('#programme-shell');
  if (!shell) return;
  const dict = copy[lang] || copy.en;
  shell.innerHTML = programmeData.map(day => {
    const rows = day.rows.map(row => `
      <tr>
        <td class="time" data-label="${dict.tableTime}">${row.time}</td>
        <td class="session" data-label="${dict.tableSession}">${row.session[lang]}</td>
        <td data-label="${dict.tableSpeaker}">${row.speaker[lang]}</td>
      </tr>
    `).join('');
    return `
      <section class="programme-day reveal">
        <div class="programme-head">
          <p class="programme-date">${dict[day.dateKey]}</p>
          <h2>${dict[day.titleKey]}</h2>
        </div>
        <div class="table-wrap">
          <table class="programme-table">
            <thead>
              <tr>
                <th>${dict.tableTime}</th>
                <th>${dict.tableSession}</th>
                <th>${dict.tableSpeaker}</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </section>
    `;
  }).join('');
  observeReveal();
}

function setLanguage(lang) {
  const dict = copy[lang] || copy.en;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
  localStorage.setItem('conference-lang', lang);

  qa('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });

  qa('.lang-toggle button').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  const page = document.body.dataset.page;
  if (page === 'home') document.title = lang === 'fa' ? 'همایش نهایی SPP-2176' : 'SPP-2176 Final Conference';
  if (page === 'programme') document.title = lang === 'fa' ? 'برنامه · همایش نهایی SPP-2176' : 'Programme · SPP-2176 Final Conference';
  if (page === 'instructions') document.title = lang === 'fa' ? 'راهنما · همایش نهایی SPP-2176' : 'Instructions · SPP-2176 Final Conference';

  renderProgramme(lang);
}

function observeReveal() {
  const items = qa('.reveal');
  if (!items.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach(el => el.classList.add('visible'));
    return;
  }

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  items.forEach(item => io.observe(item));
}

function initHeaderAndHero() {
  const header = q('.site-header');
  const panel = q('.header-panel');
  const toggle = q('.menu-toggle');
  const media = q('[data-hero-media]');
  const content = q('[data-hero-content]');

  function onScroll() {
    const y = window.scrollY || 0;
    header?.classList.toggle('scrolled', y > 16);
    const progress = Math.min(y, 240);
    if (media) {
      media.style.setProperty('--hero-media-shift', `${progress * -0.12}px`);
      media.style.setProperty('--hero-scale', `${1 + progress * 0.00022}`);
    }
    if (content) {
      content.style.setProperty('--hero-content-shift', `${progress * -0.06}px`);
    }
  }

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (toggle && panel) {
    toggle.addEventListener('click', () => {
      const isOpen = panel.classList.toggle('open');
      toggle.classList.toggle('open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    qa('.nav a, .lang-toggle button', panel).forEach(el => {
      el.addEventListener('click', () => {
        panel.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

function initLanguage() {
  const saved = localStorage.getItem('conference-lang');
  const lang = saved === 'fa' ? 'fa' : 'en';
  qa('.lang-toggle button').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });
  setLanguage(lang);
}

function initTheme() {
  const saved = localStorage.getItem('conference-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = saved === 'dark' || (saved === null && prefersDark) ? 'dark' : 'light';
  
  function applyTheme(t) {
    if (t === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      qa('.theme-btn').forEach(btn => btn.textContent = '☀️');
    } else {
      document.documentElement.removeAttribute('data-theme');
      qa('.theme-btn').forEach(btn => btn.textContent = '🌙');
    }
    localStorage.setItem('conference-theme', t);
  }
  
  qa('.theme-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  });
  
  applyTheme(theme);
}

document.addEventListener('DOMContentLoaded', () => {
  initHeaderAndHero();
  initLanguage();
  initTheme();
  observeReveal();
});
