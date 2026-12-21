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
 * Change sender details, postcard greeting, music, and message content here.
 */
export const YALDA_CONFIG = {
  SENDER_NAME: 'از طرف رفیقت',
  SENDER_ROLE: 'با عشق، برای تو',
  SEAL_DEDICATION: 'برای ریحان، از طرف رفیقش',
  DATE_LABEL: 'شب یلدا · سی‌ام آذرماه',
  SEAL_MOTTO: 'یه شب یلدایی، با یه یادگاری مخصوص تو',
  POSTCARD_KICKER: 'یادداشت یلدایی',
  POSTCARD_TITLE: 'یه گوشه از یلدا، برای تو',
  POSTCARD_MESSAGE:
    'ریحان، خواستم امسال به‌جای یه تبریک تکراری، یه گوشه از یلدا رو مخصوص تو نگه دارم. از اون آدم‌هایی هستی که بودن و حرف زدن باهاشون، بی‌سروصدا حال آدم رو بهتر می‌کنه. شاید این فقط یه کارت یلدایی باشه، ولی انتخاب اینکه برای چه کسی ساخته بشه، اتفاقی نبوده.',
  POSTCARD_SECOND_PARAGRAPH:
    'امیدوارم زمستونت پر از خبرهای خوب، خنده‌های واقعی و لحظه‌هایی باشه که دلت بخواد چند بار دیگه زندگی‌شون کنی. و یه چیز کوچیک هم بگم: بعضی آدم‌ها حتی وقتی خودشون خبر ندارن، برای یکی دیگه یه ذره بیشتر از بقیه عزیزن.',
  GITHUB_REPO_URL: 'https://github.com/MHDLabs/Yalda-Friends',
  LIVE_SITE_URL: 'https://mhdlabs.github.io/Yalda-Friends/',
  CREDIT_TEXT: 'ساخته شده در MHDLabs با کمی اعصاب خوردی از AI و شکستن کیبورد... · From Mahdi · To Qween Reyhan ♕',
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
 * Streamed directly from Internet Archive using standard browser media playback.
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
    subtitle: 'برای روزهای پربرکت',
    wish: 'امیدوارم خبرهای خوب یکی پس از دیگری سراغت بیان و هر دونه از آرزوهات، یه روز به یه اتفاق قشنگ تبدیل بشه.',
    closingLine: 'سهمت از روزگار، کلی اتفاق خوب.',
  },
  {
    id: 'candle',
    title: 'شمع',
    subtitle: 'برای آرزوهای روشن',
    wish: 'حتی روزهایی که همه‌چیز طبق برنامه پیش نمی‌ره، امیدوارم یه دلیل خوب برای لبخند زدن داشته باشی و هیچ‌وقت از دنبال کردن چیزهایی که دوست داری دست نکشی.',
    closingLine: 'روشنایی، همیشه همراهت.',
  },
  {
    id: 'watermelon',
    title: 'هندوانه',
    subtitle: 'برای خنده‌های واقعی',
    wish: 'امیدوارم بهونه‌های خوشحال بودنت زیاد باشن؛ از خنده‌های بی‌مقدمه گرفته تا اتفاق‌های کوچیکی که کل روزت رو می‌سازن.',
    closingLine: 'لبخندت کم نشه، ریحان.',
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
