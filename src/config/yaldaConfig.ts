export interface YaldaBlessing {
  id: 'pomegranate' | 'candle' | 'watermelon';
  title: string;
  subtitle: string;
  wish: string;
  closingLine: string;
}

export interface YaldaTradition {
  id: 'mithra' | 'sofreh' | 'poetry' | 'hospitality';
  title: string;
  subtitle: string;
  summary: string;
  detail: string;
  symbolMeaning: string;
}

export interface PersianWisdomQuote {
  id: string;
  poet: string;
  theme: string;
  first: string;
  second: string;
}

/**
 * Editable configuration block.
 * Change sender details, postcard greeting, or live API toggle here in seconds.
 */
export const YALDA_CONFIG = {
  SENDER_NAME: 'ارادتمند شما',
  SENDER_ROLE: 'با آرزوی بهترین‌ها برای شما و عزیزانتان',
  SEAL_DEDICATION: 'تقدیم به دوستان گرامی',
  DATE_LABEL: 'شب یلدا · سی‌ام آذرماه',
  SEAL_MOTTO: 'شبی به بلندای مهر و همدلی',
  POSTCARD_KICKER: 'یادداشت یلدایی',
  POSTCARD_TITLE: 'بلندترین شب سال، آغاز روشنایی است',
  POSTCARD_MESSAGE:
    'دوستان گرامی، یلدا بهانه‌ای است برای مکثی کوتاه میان روزهای پرشتاب، تا قدردان رفاقت، همدلی و لحظه‌های ارزشمندی باشیم که در کنار یکدیگر ساختیم. از صمیم قلب برای شما شبی گرم و آرام، دلی سرشار از امید و سپیده‌دمانی روشن در روزهای پیش رو آرزو دارم.',
  POSTCARD_SECOND_PARAGRAPH:
    'باشد که از این پس نیز همچون همیشه، کنار هم لبخند بزنیم، از لحظه‌های خوب شاد شویم و هر صبح را با انگیزه و آرامش بیشتری آغاز کنیم. یلدایتان فرخنده و پربرکت باد.',
  ENABLE_LIVE_HAFEZ_API: false,
  LIVE_HAFEZ_API_URL: 'https://api.ganjoor.net/api/ganjoor/hafez/faal',
  LIVE_API_TIMEOUT_MS: 2500,
  GITHUB_REPO_URL: 'https://github.com/AHM-ID/Yalda-Friends',
  LIVE_SITE_URL: 'https://ahm-id.github.io/Yalda-Friends/',
  CREDIT_TEXT: 'ساخته شده با مهر توسط امیرحسین ملکی · تقدیم به دوستان گرامی در شب یلدا',
} as const;

export interface PersianAudioTrack {
  id: string;
  title: string;
  instrument: string;
  artist: string;
  url: string;
}

/**
 * Curated real instrumental Persian classical recordings (zero vocals).
 * Streamed directly from Internet Archive with CORS enabled.
 */
export const PERSIAN_AUDIO_TRACKS: readonly PersianAudioTrack[] = [
  {
    id: 'payvar-chahargah',
    title: 'دستگاه چهارگاه',
    instrument: 'سنتور و تار',
    artist: 'فرامرز پایور و هوشنگ ظریف',
    url: 'https://archive.org/download/santur-faramarz-payvar/03Dastgah_Chahargah.mp3',
  },
  {
    id: 'majd-esfahan',
    title: 'آواز اصفهان',
    instrument: 'تکنوازی تار',
    artist: 'استاد لطف‌الله مجد',
    url: 'https://archive.org/download/Asatid_Musighi_Iran_-_Lotfollah_Majd_Tar/05.%20Esfahan.mp3',
  },
  {
    id: 'payvar-homayoun',
    title: 'دستگاه همایون',
    instrument: 'تکنوازی سنتور',
    artist: 'استاد فرامرز پایور',
    url: 'https://archive.org/download/santur-faramarz-payvar/02Dastgah_Homayoun.mp3',
  },
] as const;

export const YALDA_BLESSINGS: readonly YaldaBlessing[] = [
  {
    id: 'pomegranate',
    title: 'انار',
    subtitle: 'فراوانی و همدلی',
    wish: 'همچون دانه‌های سرخ انار که در کنار هم جلوه و معنا می‌یابند، آرزو می‌کنم پیوند دوستی و صمیمیت‌مان همواره استوار، گرم و پربرکت بماند و روزگارانتان سرشار از فراوانی و خبرهای خوش باشد.',
    closingLine: 'برکت و همراهی، همراه همیشگی‌تان',
  },
  {
    id: 'candle',
    title: 'شمع',
    subtitle: 'روشنایی و امید',
    wish: 'در بلندترین شب سال، شعله امید و آرامش در دل و زندگی‌تان فروزان باد. برایتان ذهنی روشن، تصمیم‌هایی درست، ایده‌هایی الهام‌بخش و مسیرهایی هموار در تمام آرزوهای پیش رو می‌خواهم.',
    closingLine: 'نورِ آگاهی و امید، چراغ راهتان',
  },
  {
    id: 'watermelon',
    title: 'هندوانه',
    subtitle: 'شادی و سرزندگی',
    wish: 'شیرینی و طراوت این شب کهن، مهمان تمام فصل‌های سالتان باشد. آرزو می‌کنم تن‌درستی، لبخندهای بی‌دلیل، نشاط روزانه و دل‌گرمی کنار عزیزانتان، سرما را از زمستان‌های پیش رو دور کند.',
    closingLine: 'سلامتی و لبخند، سهم هر روزتان',
  },
] as const;

export const YALDA_TRADITIONS: readonly YaldaTradition[] = [
  {
    id: 'mithra',
    title: 'زایش خورشید',
    subtitle: 'فلسفه شب چله',
    summary:
      'واژه یلدا به معنای زایش است؛ ایرانیان باستان آخرین شب پاییز را شب پیروزی روشنایی بر تاریکی می‌دانستند و تا سپیده‌دم به امید خورشید نو بیدار می‌ماندند.',
    detail:
      'از بامداد یکم دی‌ماه، روزها به‌آرامی بلندتر می‌شوند و چله بزرگ آغاز می‌گردد. این آیین کهن یادآور آن است که هیچ شب درازی همیشگی نیست و صبح، بی‌گمان در راه است.',
    symbolMeaning: 'نماد امید، پایداری و نو شدن نور در زندگی',
  },
  {
    id: 'sofreh',
    title: 'سفره شب چله',
    subtitle: 'انار، هندوانه و آجیل',
    summary:
      'سفره یلدا سرشار از رنگ سرخ و سبز است؛ میوه‌هایی که یادگار گرمای تابستان و برکت پاییزند تا در آستانه زمستان، تندرستی و شادی را به خانه بیاورند.',
    detail:
      'انار دانه شده نشانه فراوانی و یکدلی است، هندوانه یادآور طراوت و سلامتی در سرمای زمستان و آجیل شب چله همراه با پسته، بادام و کشمش، نماد بخشش و شریک شدن در خیر و برکت است.',
    symbolMeaning: 'رنگ سرخ: طلوع و شادکامی · رنگ سبز: سرزندگی و تداوم',
  },
  {
    id: 'poetry',
    title: 'حافظ و شاهنامه',
    subtitle: 'میراث شعر و داستان',
    summary:
      'یکی از دلنشین‌ترین رسوم یلدا، نشستن کنار بزرگان، خواندن حکایت‌های شاهنامه فردوسی و گشودن دیوان حافظ برای گرفتن فال با نیتی نیک و دلی امیدوار است.',
    detail:
      'در شب‌های بلند زمستان، ادبیات و موسیقی ایرانی گرمای جمع را دوچندان می‌کند و هر بیت حافظ همچون گفت‌وگویی صمیمی با آرزوها و امیدهای دل ماست.',
    symbolMeaning: 'پیوند خرد، شعر پارسی و خاطرات ماندگار جمعی',
  },
  {
    id: 'hospitality',
    title: 'کرسی، چای و همدلی',
    subtitle: 'گرمای محفل دوستان',
    summary:
      'در خانه سنتی ایرانی، کرسی گرم، استکان‌های چای لب‌سوز و گفت‌وگوهای صمیمانه تا پاسی از شب، بهانه اصلی گردهم آمدن خانواده‌ها و دوستان بود.',
    detail:
      'مهم‌ترین گوهر شب یلدا نه خوراکی‌های سفره، بلکه همین باهم بودن، شنیدن یکدیگر، بخشیدن دلخوری‌ها و زنده نگه داشتن چراغ مهر و دوستی میان دل‌هاست.',
    symbolMeaning: 'ارزش دیدار، محبت و پاسداشت دوستی‌های دیرین',
  },
] as const;

export const PERSIAN_WISDOM_QUOTES: readonly PersianWisdomQuote[] = [
  {
    id: 'saadi-friendship',
    poet: 'سعدی شیرازی',
    theme: 'همدلی و رفاقت',
    first: 'مرا به هیچ بدادی و من هنوز بر آنم',
    second: 'که از وجود تو مویی به عالمی نفروشم',
  },
  {
    id: 'hafez-dawn',
    poet: 'حافظ شیرازی',
    theme: 'روشنایی پس از شب',
    first: 'در تیره شب هجر تو جانم به لب آمد',
    second: 'وقت است که همچون مه تابنده برآیی',
  },
  {
    id: 'rumi-joy',
    poet: 'مولانا',
    theme: 'شادی و طراوت جان',
    first: 'امروز خنده‌روییم همچون گل از شکفتن',
    second: 'زیرا که در بهاریم و اندر زمانِ شادی',
  },
  {
    id: 'ferdowsi-light',
    poet: 'فردوسی توسی',
    theme: 'بزرگی و سپیدی',
    first: 'به نام خداوند جان و خرد',
    second: 'کزین برتر اندیشه برنگذرد',
  },
] as const;
