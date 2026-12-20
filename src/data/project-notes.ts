// Optional hand-written details for pinned repositories, keyed by the repository name.
// Anything missing here falls back to GitHub: the repo description and its languages.
// A newly pinned repo appears on the site automatically; add an entry here only for nicer texts.

import type { Lang } from '../i18n/dict';

export interface ProjectNote {
  title?: string;
  stack?: string[];
  desc?: Partial<Record<Lang, string>>;
}

export const notes: Record<string, ProjectNote> = {
  CiniPhille: {
    title: 'CiniPhille',
    stack: ['Vue 3', 'Pinia', 'TMDB', 'Vite'],
    desc: {
      ru: 'Кино-каталог на Vue 3 + Pinia с живыми данными TMDB: фильмы и сериалы, поиск, трейлеры, актёры, «Скоро в кино» и избранное. RU/EN.',
      en: 'A Vue 3 + Pinia movie catalog on live TMDB data: films and series, search, trailers, cast, upcoming releases and favourites. RU/EN.',
      uz: 'Vue 3 + Pinia’da TMDB jonli ma’lumotlari bilan kino katalogi: filmlar va seriallar, qidiruv, treylerlar, aktyorlar, tez kunda va sevimlilar. RU/EN.',
    },
  },
  'Cyberpunk2077-VUE': {
    title: 'Cyberpunk 2077',
    stack: ['Vue', 'SCSS', 'Vite'],
    desc: {
      ru: 'Фан-лендинг Cyberpunk 2077 на Vue: экран загрузки нейроинтерфейса, лор, районы Night City, персонажи, хронология и Phantom Liberty. RU/EN/UZ.',
      en: 'A Cyberpunk 2077 fan landing in Vue: neural-link boot screen, lore, Night City districts, characters, timeline and Phantom Liberty. RU/EN/UZ.',
      uz: 'Vue’da Cyberpunk 2077 fan-landingi: neyrointerfeys yuklanish ekrani, lor, Night City tumanlari, personajlar, xronologiya va Phantom Liberty. RU/EN/UZ.',
    },
  },
  PingPong: {
    title: 'Ping Pong',
    stack: ['JavaScript', 'Canvas', 'PeerJS'],
    desc: {
      ru: 'Пинг-понг в стиле F1 на Canvas: старт по огням, игра против компьютера, вдвоём на одной клавиатуре или онлайн через PeerJS. До 15 очков.',
      en: 'F1-styled ping pong on Canvas: lights-out start, play vs the computer, two players on one keyboard or online via PeerJS. First to 15.',
      uz: 'Canvas’da F1 uslubidagi ping-pong: chiroqlar bo‘yicha start, kompyuterga qarshi, bitta klaviaturada ikki kishi yoki PeerJS orqali onlayn. 15 ochkogacha.',
    },
  },
  'Weather-VUE': {
    title: 'SHA Weather',
    stack: ['Vue', 'OpenWeather', 'Vite'],
    desc: {
      ru: 'Погода в реальном времени на Vue и OpenWeather: геолокация и поиск города, местное время, почасовой и 8-дневный прогноз, живые эффекты дождя, снега и грозы. °C/°F, RU/EN.',
      en: 'Real-time weather on Vue and OpenWeather: geolocation and city search, local time, hourly and 8-day forecast, live rain, snow and storm effects. °C/°F, RU/EN.',
      uz: 'Vue va OpenWeather’da real vaqtdagi ob-havo: geolokatsiya va shahar qidiruvi, mahalliy vaqt, soatlik va 8 kunlik prognoz, yomg‘ir, qor va momaqaldiroqning jonli effektlari. °C/°F, RU/EN.',
    },
  },
  'F1-Maps': {
    title: 'F1 Maps',
    stack: ['JavaScript', 'Three.js', 'Vite'],
    desc: {
      ru: '3D-трассы Формулы-1 на Three.js: все автодромы сезона 2026 с реальным рельефом, симуляция круга с телеметрией, камеры орбита/погоня/онборд и профиль высот. RU/EN/UZ.',
      en: 'Formula 1 circuits in 3D on Three.js: every 2026 track with real elevation, a simulated lap with telemetry, orbit/chase/onboard cameras and an elevation profile. RU/EN/UZ.',
      uz: 'Three.js’da Formula-1 trassalari 3D’da: 2026 mavsumining barcha avtodromlari haqiqiy relyef bilan, telemetriyali aylana simulyatsiyasi, orbita/quvish/onbord kameralari va balandlik profili. RU/EN/UZ.',
    },
  },
};
