/**
 * ============================================================================
 * CLIMA AGORA — MOTOR METEOROLÓGICO COMPLETO (v5.0)
 * ============================================================================
 * Funcionalidades integradas:
 *  1. Internacionalização completa (PT-BR, PT-PT, EN-US, EN-GB, DE)
 *  2. Geocodificação direta (busca por cidade) e reversa (GPS / coordenadas)
 *  3. Previsão atual detalhada (temperatura, sensação, umidade, vento, UV, pressão)
 *  4. Previsão horária (próximas 24 horas) e previsão estendida (7 dias)
 *  5. Conversão instantânea entre Celsius (°C) e Fahrenheit (°F)
 *  6. Mapa interativo embutido via OpenStreetMap (iframe sem dependências externas)
 *  7. Histórico de buscas recentes e sistema de cidades favoritas (localStorage)
 *  8. Cache inteligente de requisições para respostas instantâneas
 *  9. Tema visual dinâmico baseado na temperatura e período (dia/noite)
 * 10. Tratamento resiliente de erros de rede, permissões e DOM
 * ============================================================================
 */

'use strict';

/* ==========================================================================
   1. CONFIGURAÇÕES GLOBAIS E CONSTANTES
   ========================================================================== */

const CONFIG = Object.freeze({
  APP_VERSION: '5.0.0',
  STORAGE_KEYS: {
    LANG: 'clima_agora_lang_v5',
    UNIT: 'clima_agora_unit_v5',
    FAVORITES: 'clima_agora_favorites_v5',
    HISTORY: 'clima_agora_history_v5',
    LAST_STATE: 'clima_agora_last_state_v5',
    CACHE: 'clima_agora_cache_v5'
  },
  API: {
    GEOCODING: 'https://geocoding-api.open-meteo.com/v1/search',
    FORECAST: 'https://api.open-meteo.com/v1/forecast',
    REVERSE_GEO: 'https://api.bigdatacloud.net/data/reverse-geocode-client',
    OSM_EMBED: 'https://www.openstreetmap.org/export/embed.html'
  },
  LIMITS: {
    MAX_HISTORY: 6,
    MAX_FAVORITES: 8,
    CACHE_TTL_MS: 10 * 60 * 1000, // 10 minutos
    MAP_DELTA: 0.045,
    HOURLY_SLICE: 12,
    DAILY_SLICE: 7
  },
  DEFAULT_LANG: 'pt-BR',
  DEFAULT_UNIT: 'C'
});

/* ==========================================================================
   2. DICIONÁRIO COMPLETO DE INTERNACIONALIZAÇÃO (I18N)
   ========================================================================== */

const I18N = Object.freeze({
  'pt-BR': {
    code: 'pt-BR',
    apiLang: 'pt',
    locale: 'pt-BR',
    titulo: 'Clima Agora',
    placeholder: 'Digite o nome da cidade...',
    buscar: 'Buscar',
    gps: '📍 Usar minha localização',
    sensacao: 'Sensação',
    umidade: 'Umidade',
    vento: 'Vento',
    pressao: 'Pressão',
    uv: 'Índice UV',
    nascerSol: 'Nascer do sol',
    porSol: 'Pôr do sol',
    previsaoHoraria: 'Próximas horas',
    previsaoDias: 'Previsão para 7 dias',
    favoritosTitulo: '⭐ Cidades Favoritas',
    historicoTitulo: '🕒 Buscas Recentes',
    btnFavoritar: '☆ Favoritar',
    btnFavoritado: '★ Favorita',
    btnLimparHistorico: 'Limpar',
    semFavoritos: 'Nenhuma cidade favorita salva.',
    semHistorico: 'Nenhuma busca recente.',
    buscando: 'Buscando dados meteorológicos...',
    localizando: 'Obtendo sua localização via GPS...',
    carregadoCache: 'Exibindo dados recentes em cache.',
    naoEncontrada: 'Cidade não encontrada. Verifique a ortografia e tente novamente.',
    erroRede: 'Não foi possível conectar ao serviço de clima. Verifique sua conexão.',
    erroGpsSemSuporte: 'Seu navegador não possui suporte para geolocalização.',
    erroGpsNegado: 'Permissão de localização negada. Ative o GPS nas configurações do navegador.',
    erroGpsIndisponivel: 'Sinal de localização indisponível no momento.',
    erroGpsTimeout: 'Tempo esgotado ao tentar obter sua localização.',
    suaLocalizacao: 'Sua localização atual',
    hoje: 'Hoje',
    amanha: 'Amanhã',
    uvNiveis: {
      baixo: 'Baixo',
      moderado: 'Moderado',
      alto: 'Alto',
      muitoAlto: 'Muito Alto',
      extremo: 'Extremo'
    },
    direcoesVento: ['N', 'NNE', 'NE', 'ENE', 'L', 'ESE', 'SE', 'SSE', 'S', 'SSO', 'SO', 'OSO', 'O', 'ONO', 'NO', 'NNO'],
    climas: {
      0: 'Céu limpo ☀️',
      1: 'Predominantemente limpo 🌤️',
      2: 'Parcialmente nublado ⛅',
      3: 'Nublado ☁️',
      45: 'Neblina 🌫️',
      48: 'Nevoeiro com geada 🌫️',
      51: 'Garoa leve 🌦️',
      53: 'Garoa moderada 🌦️',
      55: 'Garoa intensa 🌧️',
      56: 'Garoa congelante leve 🌧️',
      57: 'Garoa congelante intensa 🌧️',
      61: 'Chuva fraca 🌧️',
      63: 'Chuva moderada 🌧️',
      65: 'Chuva forte ⛈️',
      66: 'Chuva congelante leve 🌧️',
      67: 'Chuva congelante forte ⛈️',
      71: 'Neve fraca 🌨️',
      73: 'Neve moderada 🌨️',
      75: 'Neve intensa ❄️',
      77: 'Grãos de neve 🌨️',
      80: 'Pancadas de chuva leves 🌦️',
      81: 'Pancadas de chuva moderadas 🌧️',
      82: 'Pancadas de chuva violentas ⛈️',
      85: 'Pancadas de neve leves 🌨️',
      86: 'Pancadas de neve fortes ❄️',
      95: 'Trovoada ⛈️',
      96: 'Trovoada com granizo leve ⛈️',
      99: 'Trovoada com granizo forte ⛈️',
      default: 'Condição variável 🌡️'
    }
  },

  'pt-PT': {
    code: 'pt-PT',
    apiLang: 'pt',
    locale: 'pt-PT',
    titulo: 'Meteorologia Agora',
    placeholder: 'Introduza o nome da cidade...',
    buscar: 'Pesquisar',
    gps: '📍 Usar a minha localização',
    sensacao: 'Sensação',
    umidade: 'Humidade',
    vento: 'Vento',
    pressao: 'Pressão',
    uv: 'Índice UV',
    nascerSol: 'Nascer do sol',
    porSol: 'Pôr do sol',
    previsaoHoraria: 'Próximas horas',
    previsaoDias: 'Previsão para 7 dias',
    favoritosTitulo: '⭐ Cidades Favoritas',
    historicoTitulo: '🕒 Pesquisas Recentes',
    btnFavoritar: '☆ Adicionar aos favoritos',
    btnFavoritado: '★ Nos favoritos',
    btnLimparHistorico: 'Limpar',
    semFavoritos: 'Nenhuma cidade favorita guardada.',
    semHistorico: 'Nenhuma pesquisa recente.',
    buscando: 'A obter dados meteorológicos...',
    localizando: 'A obter a sua localização via GPS...',
    carregadoCache: 'A apresentar dados guardados recentemente.',
    naoEncontrada: 'Cidade não encontrada. Verifique o nome e tente novamente.',
    erroRede: 'Não foi possível ligar ao serviço meteorológico. Verifique a sua ligação.',
    erroGpsSemSuporte: 'O seu navegador não suporta geolocalização.',
    erroGpsNegado: 'Permissão de localização recusada. Ative a localização no navegador.',
    erroGpsIndisponivel: 'Sinal de localização indisponível de momento.',
    erroGpsTimeout: 'Tempo esgotado ao tentar obter a sua localização.',
    suaLocalizacao: 'A sua localização atual',
    hoje: 'Hoje',
    amanha: 'Amanhã',
    uvNiveis: {
      baixo: 'Baixo',
      moderado: 'Moderado',
      alto: 'Elevado',
      muitoAlto: 'Muito Elevado',
      extremo: 'Extremo'
    },
    direcoesVento: ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSO', 'SO', 'OSO', 'O', 'ONO', 'NO', 'NNO'],
    climas: {
      0: 'Céu limpo ☀️',
      1: 'Pouco nublado 🌤️',
      2: 'Parcialmente nublado ⛅',
      3: 'Muito nublado ☁️',
      45: 'Nevoeiro 🌫️',
      48: 'Nevoeiro gelado 🌫️',
      51: 'Chuvisco fraco 🌦️',
      53: 'Chuvisco moderado 🌦️',
      55: 'Chuvisco intenso 🌧️',
      56: 'Chuvisco gelado fraco 🌧️',
      57: 'Chuvisco gelado intenso 🌧️',
      61: 'Chuva fraca 🌧️',
      63: 'Chuva moderada 🌧️',
      65: 'Chuva forte ⛈️',
      66: 'Chuva gelada fraca 🌧️',
      67: 'Chuva gelada forte ⛈️',
      71: 'Neve fraca 🌨️',
      73: 'Neve moderada 🌨️',
      75: 'Neve intensa ❄️',
      77: 'Grãos de neve 🌨️',
      80: 'Aguaceiros fracos 🌦️',
      81: 'Aguaceiros moderados 🌧️',
      82: 'Aguaceiros fortes ⛈️',
      85: 'Aguaceiros de neve fracos 🌨️',
      86: 'Aguaceiros de neve fortes ❄️',
      95: 'Trovoada ⛈️',
      96: 'Trovoada com granizo fraco ⛈️',
      99: 'Trovoada com granizo forte ⛈️',
      default: 'Condição variável 🌡️'
    }
  },

  'en-US': {
    code: 'en-US',
    apiLang: 'en',
    locale: 'en-US',
    titulo: 'Weather Now',
    placeholder: 'Enter city name...',
    buscar: 'Search',
    gps: '📍 Use my location',
    sensacao: 'Feels like',
    umidade: 'Humidity',
    vento: 'Wind',
    pressao: 'Pressure',
    uv: 'UV Index',
    nascerSol: 'Sunrise',
    porSol: 'Sunset',
    previsaoHoraria: 'Next hours',
    previsaoDias: '7-Day Forecast',
    favoritosTitulo: '⭐ Favorite Cities',
    historicoTitulo: '🕒 Recent Searches',
    btnFavoritar: '☆ Favorite',
    btnFavoritado: '★ Favorited',
    btnLimparHistorico: 'Clear',
    semFavoritos: 'No favorite cities saved.',
    semHistorico: 'No recent searches.',
    buscando: 'Fetching weather data...',
    localizando: 'Getting your GPS location...',
    carregadoCache: 'Showing recently cached data.',
    naoEncontrada: 'City not found. Please check the spelling and try again.',
    erroRede: 'Unable to reach weather service. Check your internet connection.',
    erroGpsSemSuporte: 'Your browser does not support geolocation.',
    erroGpsNegado: 'Location permission denied. Enable location access in your browser.',
    erroGpsIndisponivel: 'Location signal is currently unavailable.',
    erroGpsTimeout: 'Location request timed out.',
    suaLocalizacao: 'Your current location',
    hoje: 'Today',
    amanha: 'Tomorrow',
    uvNiveis: {
      baixo: 'Low',
      moderado: 'Moderate',
      alto: 'High',
      muitoAlto: 'Very High',
      extremo: 'Extreme'
    },
    direcoesVento: ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'],
    climas: {
      0: 'Clear sky ☀️',
      1: 'Mainly clear 🌤️',
      2: 'Partly cloudy ⛅',
      3: 'Overcast ☁️',
      45: 'Fog 🌫️',
      48: 'Depositing rime fog 🌫️',
      51: 'Light drizzle 🌦️',
      53: 'Moderate drizzle 🌦️',
      55: 'Dense drizzle 🌧️',
      56: 'Light freezing drizzle 🌧️',
      57: 'Dense freezing drizzle 🌧️',
      61: 'Slight rain 🌧️',
      63: 'Moderate rain 🌧️',
      65: 'Heavy rain ⛈️',
      66: 'Light freezing rain 🌧️',
      67: 'Heavy freezing rain ⛈️',
      71: 'Slight snowfall 🌨️',
      73: 'Moderate snowfall 🌨️',
      75: 'Heavy snowfall ❄️',
      77: 'Snow grains 🌨️',
      80: 'Slight rain showers 🌦️',
      81: 'Moderate rain showers 🌧️',
      82: 'Violent rain showers ⛈️',
      85: 'Slight snow showers 🌨️',
      86: 'Heavy snow showers ❄️',
      95: 'Thunderstorm ⛈️',
      96: 'Thunderstorm with slight hail ⛈️',
      99: 'Thunderstorm with heavy hail ⛈️',
      default: 'Variable conditions 🌡️'
    }
  },

  'en-GB': {
    code: 'en-GB',
    apiLang: 'en',
    locale: 'en-GB',
    titulo: 'Weather Now',
    placeholder: 'Enter town or city...',
    buscar: 'Search',
    gps: '📍 Use my location',
    sensacao: 'Feels like',
    umidade: 'Humidity',
    vento: 'Wind',
    pressao: 'Pressure',
    uv: 'UV Index',
    nascerSol: 'Sunrise',
    porSol: 'Sunset',
    previsaoHoraria: 'Next hours',
    previsaoDias: '7-Day Forecast',
    favoritosTitulo: '⭐ Favourite Cities',
    historicoTitulo: '🕒 Recent Searches',
    btnFavoritar: '☆ Favourite',
    btnFavoritado: '★ Favourited',
    btnLimparHistorico: 'Clear',
    semFavoritos: 'No favourite cities saved.',
    semHistorico: 'No recent searches.',
    buscando: 'Fetching weather data...',
    localizando: 'Getting your GPS location...',
    carregadoCache: 'Showing recently cached data.',
    naoEncontrada: 'Location not found. Please check the spelling and try again.',
    erroRede: 'Unable to reach weather service. Check your internet connection.',
    erroGpsSemSuporte: 'Your browser does not support geolocation.',
    erroGpsNegado: 'Location permission denied. Enable location access in your browser.',
    erroGpsIndisponivel: 'Location signal is currently unavailable.',
    erroGpsTimeout: 'Location request timed out.',
    suaLocalizacao: 'Your current location',
    hoje: 'Today',
    amanha: 'Tomorrow',
    uvNiveis: {
      baixo: 'Low',
      moderado: 'Moderate',
      alto: 'High',
      muitoAlto: 'Very High',
      extremo: 'Extreme'
    },
    direcoesVento: ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'],
    climas: {
      0: 'Clear sky ☀️',
      1: 'Mainly clear 🌤️',
      2: 'Partly cloudy ⛅',
      3: 'Overcast ☁️',
      45: 'Fog 🌫️',
      48: 'Freezing fog 🌫️',
      51: 'Light drizzle 🌦️',
      53: 'Moderate drizzle 🌦️',
      55: 'Heavy drizzle 🌧️',
      56: 'Light freezing drizzle 🌧️',
      57: 'Heavy freezing drizzle 🌧️',
      61: 'Light rain 🌧️',
      63: 'Moderate rain 🌧️',
      65: 'Heavy rain ⛈️',
      66: 'Light freezing rain 🌧️',
      67: 'Heavy freezing rain ⛈️',
      71: 'Light snow 🌨️',
      73: 'Moderate snow 🌨️',
      75: 'Heavy snow ❄️',
      77: 'Snow grains 🌨️',
      80: 'Light rain showers 🌦️',
      81: 'Moderate rain showers 🌧️',
      82: 'Heavy rain showers ⛈️',
      85: 'Light snow showers 🌨️',
      86: 'Heavy snow showers ❄️',
      95: 'Thunderstorm ⛈️',
      96: 'Thunderstorm with light hail ⛈️',
      99: 'Thunderstorm with heavy hail ⛈️',
      default: 'Changeable conditions 🌡️'
    }
  },

  'de': {
    code: 'de',
    apiLang: 'de',
    locale: 'de-DE',
    titulo: 'Wetter Jetzt',
    placeholder: 'Stadtname eingeben...',
    buscar: 'Suchen',
    gps: '📍 Meinen Standort verwenden',
    sensacao: 'Gefühlt',
    umidade: 'Luftfeuchte',
    vento: 'Wind',
    pressao: 'Luftdruck',
    uv: 'UV-Index',
    nascerSol: 'Sonnenaufgang',
    porSol: 'Sonnenuntergang',
    previsaoHoraria: 'Nächste Stunden',
    previsaoDias: '7-Tage-Vorhersage',
    favoritosTitulo: '⭐ Favoriten',
    historicoTitulo: '🕒 Letzte Suchen',
    btnFavoritar: '☆ Favorit',
    btnFavoritado: '★ Gespeichert',
    btnLimparHistorico: 'Löschen',
    semFavoritos: 'Keine Favoriten gespeichert.',
    semHistorico: 'Keine letzten Suchen.',
    buscando: 'Wetterdaten werden abgerufen...',
    localizando: 'GPS-Standort wird ermittelt...',
    carregadoCache: 'Zwischengespeicherte Daten werden angezeigt.',
    naoEncontrada: 'Stadt nicht gefunden. Bitte Schreibweise prüfen.',
    erroRede: 'Verbindung zum Wetterdienst fehlgeschlagen. Internet prüfen.',
    erroGpsSemSuporte: 'Ihr Browser unterstützt keine Standortbestimmung.',
    erroGpsNegado: 'Standortzugriff verweigert. Bitte im Browser erlauben.',
    erroGpsIndisponivel: 'Standortsignal derzeit nicht verfügbar.',
    erroGpsTimeout: 'Zeitüberschreitung bei der Standortermittlung.',
    suaLocalizacao: 'Ihr aktueller Standort',
    hoje: 'Heute',
    amanha: 'Morgen',
    uvNiveis: {
      baixo: 'Niedrig',
      moderado: 'Mäßig',
      alto: 'Hoch',
      muitoAlto: 'Sehr hoch',
      extremo: 'Extrem'
    },
    direcoesVento: ['N', 'NNO', 'NO', 'ONO', 'O', 'OSO', 'SO', 'SSO', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'],
    climas: {
      0: 'Klarer Himmel ☀️',
      1: 'Überwiegend klar 🌤️',
      2: 'Teilweise bewölkt ⛅',
      3: 'Bedeckt ☁️',
      45: 'Nebel 🌫️',
      48: 'Reifnebel 🌫️',
      51: 'Leichter Nieselregen 🌦️',
      53: 'Mäßiger Nieselregen 🌦️',
      55: 'Starker Nieselregen 🌧️',
      56: 'Leichter gefrierender Nieselregen 🌧️',
      57: 'Starker gefrierender Nieselregen 🌧️',
      61: 'Leichter Regen 🌧️',
      63: 'Mäßiger Regen 🌧️',
      65: 'Starker Regen ⛈️',
      66: 'Leichter gefrierender Regen 🌧️',
      67: 'Starker gefrierender Regen ⛈️',
      71: 'Leichter Schneefall 🌨️',
      73: 'Mäßiger Schneefall 🌨️',
      75: 'Starker Schneefall ❄️',
      77: 'Schneegriesel 🌨️',
      80: 'Leichte Regenschauer 🌦️',
      81: 'Mäßige Regenschauer 🌧️',
      82: 'Heftige Regenschauer ⛈️',
      85: 'Leichte Schneeschauer 🌨️',
      86: 'Starke Schneeschauer ❄️',
      95: 'Gewitter ⛈️',
      96: 'Gewitter mit leichtem Hagel ⛈️',
      99: 'Gewitter mit starkem Hagel ⛈️',
      default: 'Wechselhaft 🌡️'
    }
  }
});

/* ==========================================================================
   3. GERENCIADOR DE ARMAZENAMENTO LOCAL (LOCALSTORAGE + CACHE)
   ========================================================================== */

class StorageManager {
  static get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : fallback;
    } catch (error) {
      console.warn(`[StorageManager] Falha ao ler chave "${key}":`, error);
      return fallback;
    }
  }

  static set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.warn(`[StorageManager] Falha ao gravar chave "${key}":`, error);
      return false;
    }
  }

  static remove(key) {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.warn(`[StorageManager] Falha ao remover chave "${key}":`, error);
    }
  }

  static getCachedWeather(cacheKey) {
    const cache = this.get(CONFIG.STORAGE_KEYS.CACHE, {});
    const entry = cache[cacheKey];
    if (!entry) return null;

    const isExpired = Date.now() - entry.timestamp > CONFIG.LIMITS.CACHE_TTL_MS;
    if (isExpired) {
      delete cache[cacheKey];
      this.set(CONFIG.STORAGE_KEYS.CACHE, cache);
      return null;
    }
    return entry.data;
  }

  static setCachedWeather(cacheKey, data) {
    const cache = this.get(CONFIG.STORAGE_KEYS.CACHE, {});
    const keys = Object.keys(cache);
    if (keys.length >= 15) {
      delete cache[keys[0]];
    }
    cache[cacheKey] = {
      timestamp: Date.now(),
      data
    };
    this.set(CONFIG.STORAGE_KEYS.CACHE, cache);
  }
}

/* ==========================================================================
   4. UTILITÁRIOS DE CONVERSÃO E FORMATAÇÃO METEOROLÓGICA
   ========================================================================== */

class WeatherUtils {
  static formatTemperature(celsius, unit = 'C') {
    if (typeof celsius !== 'number' || Number.isNaN(celsius)) return '--';
    if (unit === 'F') {
      return Math.round((celsius * 9) / 5 + 32);
    }
    return Math.round(celsius);
  }

  static getUnitSymbol(unit = 'C') {
    return unit === 'F' ? '°F' : '°C';
  }

  static degreesToCardinal(degrees, langObj) {
    if (typeof degrees !== 'number' || Number.isNaN(degrees)) return '';
    const index = Math.round(((degrees %= 360) < 0 ? degrees + 360 : degrees) / 22.5) % 16;
    return langObj.direcoesVento[index] || '';
  }

  static getUvDescription(uvValue, langObj) {
    if (typeof uvValue !== 'number' || Number.isNaN(uvValue)) return '--';
    const rounded = Math.round(uvValue * 10) / 10;
    let level = langObj.uvNiveis.baixo;
    if (uvValue >= 11) level = langObj.uvNiveis.extremo;
    else if (uvValue >= 8) level = langObj.uvNiveis.muitoAlto;
    else if (uvValue >= 6) level = langObj.uvNiveis.alto;
    else if (uvValue >= 3) level = langObj.uvNiveis.moderado;
    return `${rounded} (${level})`;
  }

  static formatHour(isoString, locale) {
    try {
      const date = new Date(isoString);
      return date.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });
    } catch {
      return isoString.slice(11, 16);
    }
  }

  static formatDayLabel(isoDateString, index, langObj) {
    if (index === 0) return langObj.hoje;
    if (index === 1) return langObj.amanha;
    try {
      const [year, month, day] = isoDateString.split('-').map(Number);
      const date = new Date(year, month - 1, day);
      const weekday = date.toLocaleDateString(langObj.locale, { weekday: 'short' });
      return weekday.charAt(0).toUpperCase() + weekday.slice(1).replace('.', '');
    } catch {
      return isoDateString;
    }
  }

  static computeDynamicGradient(tempCelsius, isDay = 1) {
    if (!isDay) {
      return 'linear-gradient(135deg, #0f172a, #1e293b, #312e81)';
    }
    if (tempCelsius <= 10) {
      return 'linear-gradient(135deg, #1d4ed8, #0284c7, #38bdf8)';
    }
    if (tempCelsius <= 22) {
      return 'linear-gradient(135deg, #1e3c72, #2a5298)';
    }
    if (tempCelsius <= 30) {
      return 'linear-gradient(135deg, #0f766e, #0284c7)';
    }
    return 'linear-gradient(135deg, #b45309, #dc2626)';
  }
}

/* ==========================================================================
   5. SERVIÇO DE APIS (GEOCODING, CLIMA E GEOCODIFICAÇÃO REVERSA)
   ========================================================================== */

class WeatherApiService {
  static async searchCityCoordinates(cityName, apiLang) {
    const url = new URL(CONFIG.API.GEOCODING);
    url.searchParams.set('name', cityName);
    url.searchParams.set('count', '1');
    url.searchParams.set('language', apiLang);
    url.searchParams.set('format', 'json');

    const response = await fetch(url.toString());
    if (!response.ok) {
      throw new Error(`HTTP_GEO_${response.status}`);
    }

    const data = await response.json();
    if (!data.results || data.results.length === 0) {
      return null;
    }

    const place = data.results[0];
    return {
      latitude: place.latitude,
      longitude: place.longitude,
      name: place.name,
      admin1: place.admin1 || '',
      country: place.country || '',
      displayName: `${place.name}${place.admin1 ? `, ${place.admin1}` : ''}${place.country ? ` - ${place.country}` : ''}`
    };
  }

  static async reverseGeocode(latitude, longitude, apiLang, fallbackLabel) {
    try {
      const url = new URL(CONFIG.API.REVERSE_GEO);
      url.searchParams.set('latitude', String(latitude));
      url.searchParams.set('longitude', String(longitude));
      url.searchParams.set('localityLanguage', apiLang);

      const response = await fetch(url.toString());
      if (!response.ok) return fallbackLabel;

      const data = await response.json();
      const city = data.city || data.locality || data.principalSubdivision;
      const country = data.countryName;
      if (!city) return fallbackLabel;
      return `${city}${country ? ` - ${country}` : ''}`;
    } catch {
      return fallbackLabel;
    }
  }

  static async fetchFullForecast(latitude, longitude) {
    const cacheKey = `${latitude.toFixed(3)}_${longitude.toFixed(3)}`;
    const cached = StorageManager.getCachedWeather(cacheKey);
    if (cached) {
      return { payload: cached, fromCache: true };
    }

    const url = new URL(CONFIG.API.FORECAST);
    url.searchParams.set('latitude', String(latitude));
    url.searchParams.set('longitude', String(longitude));
    url.searchParams.set(
      'current',
      [
        'temperature_2m',
        'relative_humidity_2m',
        'apparent_temperature',
        'is_day',
        'weather_code',
        'surface_pressure',
        'wind_speed_10m',
        'wind_direction_10m'
      ].join(',')
    );
    url.searchParams.set('hourly', 'temperature_2m,weather_code,precipitation_probability');
    url.searchParams.set(
      'daily',
      'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max'
    );
    url.searchParams.set('timezone', 'auto');
    url.searchParams.set('forecast_days', '7');

    const response = await fetch(url.toString());
    if (!response.ok) {
      throw new Error(`HTTP_FORECAST_${response.status}`);
    }

    const data = await response.json();
    StorageManager.setCachedWeather(cacheKey, data);
    return { payload: data, fromCache: false };
  }
}

/* ==========================================================================
   6. CONTROLADOR PRINCIPAL DA APLICAÇÃO E INTERFACE (UI)
   ========================================================================== */

class ClimaAgoraApp {
  constructor() {
    this.state = {
      lang: StorageManager.get(CONFIG.STORAGE_KEYS.LANG, CONFIG.DEFAULT_LANG),
      unit: StorageManager.get(CONFIG.STORAGE_KEYS.UNIT, CONFIG.DEFAULT_UNIT),
      favorites: StorageManager.get(CONFIG.STORAGE_KEYS.FAVORITES, []),
      history: StorageManager.get(CONFIG.STORAGE_KEYS.HISTORY, []),
      currentLocation: null, // { type: 'city'|'coords', query, lat, lon, displayName }
      lastWeatherData: null
    };

    if (!I18N[this.state.lang]) {
      this.state.lang = CONFIG.DEFAULT_LANG;
    }

    this.dom = this.cacheDomElements();
    this.injectExtendedStyles();
    this.ensureExtendedContainers();
    this.bindEvents();
    this.syncLanguageSelector();
    this.applyTranslations();
    this.renderSavedLists();
    this.restorePreviousSession();
  }

  cacheDomElements() {
    return {
      card: document.querySelector('.card'),
      form: document.getElementById('form-busca'),
      inputCidade: document.getElementById('input-cidade'),
      seletorIdioma: document.getElementById('seletor-idioma'),
      btnGps: document.getElementById('btn-gps'),
      mensagem: document.getElementById('mensagem'),
      resultado: document.getElementById('resultado'),
      tituloApp: document.getElementById('titulo-app'),
      btnBuscar: document.getElementById('btn-buscar'),
      nomeCidade: document.getElementById('nome-cidade'),
      tempValor: document.getElementById('temp-valor'),
      condicao: document.getElementById('condicao'),
      sensacaoValor: document.getElementById('sensacao-valor'),
      umidadeValor: document.getElementById('umidade-valor'),
      ventoValor: document.getElementById('vento-valor'),
      labelSensacao: document.getElementById('label-sensacao'),
      labelUmidade: document.getElementById('label-umidade'),
      labelVento: document.getElementById('label-vento'),
      mapa: document.getElementById('mapa')
    };
  }

  injectExtendedStyles() {
    if (document.getElementById('clima-agora-v5-styles')) return;

    const style = document.createElement('style');
    style.id = 'clima-agora-v5-styles';
    style.textContent = `
      .ca-toolbar-extra {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        margin-bottom: 12px;
      }
      .ca-pill-btn {
        padding: 6px 12px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.3);
        background: rgba(255, 255, 255, 0.14);
        color: #fff;
        font-size: 0.8rem;
        cursor: pointer;
        transition: background 0.2s, transform 0.1s;
      }
      .ca-pill-btn:hover {
        background: rgba(255, 255, 255, 0.28);
      }
      .ca-pill-btn.active {
        background: #ff9800;
        border-color: #ff9800;
        font-weight: 600;
      }
      .ca-extra-metrics {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 8px;
        margin-bottom: 16px;
      }
      .ca-metric-box {
        background: rgba(0, 0, 0, 0.18);
        padding: 9px 10px;
        border-radius: 8px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 0.82rem;
      }
      .ca-metric-box span {
        opacity: 0.85;
      }
      .ca-section-box {
        margin-top: 16px;
        padding-top: 14px;
        border-top: 1px solid rgba(255, 255, 255, 0.2);
        text-align: left;
      }
      .ca-section-title {
        font-size: 0.88rem;
        font-weight: 600;
        margin-bottom: 10px;
        opacity: 0.92;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .ca-hourly-strip {
        display: flex;
        gap: 8px;
        overflow-x: auto;
        padding-bottom: 6px;
      }
      .ca-hourly-strip::-webkit-scrollbar {
        height: 5px;
      }
      .ca-hourly-strip::-webkit-scrollbar-thumb {
        background: rgba(255, 255, 255, 0.3);
        border-radius: 4px;
      }
      .ca-hour-card {
        min-width: 68px;
        background: rgba(0, 0, 0, 0.2);
        border-radius: 8px;
        padding: 8px 6px;
        text-align: center;
        font-size: 0.78rem;
        flex-shrink: 0;
      }
      .ca-hour-card .icon {
        font-size: 1.15rem;
        margin: 4px 0;
      }
      .ca-daily-list {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .ca-daily-row {
        display: grid;
        grid-template-columns: 1.2fr 0.7fr 1.1fr;
        align-items: center;
        background: rgba(0, 0, 0, 0.16);
        padding: 7px 10px;
        border-radius: 8px;
        font-size: 0.84rem;
      }
      .ca-daily-row .temps {
        text-align: right;
      }
      .ca-daily-row .min {
        opacity: 0.72;
        margin-left: 6px;
      }
      .ca-chips-wrap {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .ca-chip {
        background: rgba(255, 255, 255, 0.14);
        border: 1px solid rgba(255, 255, 255, 0.25);
        color: #fff;
        padding: 5px 10px;
        border-radius: 999px;
        font-size: 0.78rem;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .ca-chip:hover {
        background: rgba(255, 255, 255, 0.26);
      }
      .ca-chip .del {
        opacity: 0.75;
        font-weight: bold;
      }
      .ca-chip .del:hover {
        color: #ff8a80;
        opacity: 1;
      }
      .ca-empty-note {
        font-size: 0.78rem;
        opacity: 0.72;
      }
      iframe#mapa, .mapa {
        display: block;
        width: 100%;
        height: 220px;
        border: 0;
        border-radius: 12px;
        margin-top: 14px;
        background: rgba(0, 0, 0, 0.2);
      }
    `;
    document.head.appendChild(style);
  }

  ensureExtendedContainers() {
    if (!this.dom.card) return;

    // 1. Barra de controles rápidos (Unidade °C/°F e Favoritar)
    if (!document.getElementById('ca-toolbar-extra') && this.dom.btnGps) {
      const toolbar = document.createElement('div');
      toolbar.id = 'ca-toolbar-extra';
      toolbar.className = 'ca-toolbar-extra';
      toolbar.innerHTML = `
        <button type="button" id="ca-btn-unit" class="ca-pill-btn">°C / °F</button>
        <button type="button" id="ca-btn-fav" class="ca-pill-btn" style="display:none;">☆ Favoritar</button>
      `;
      this.dom.btnGps.insertAdjacentElement('afterend', toolbar);
    }

    // 2. Métricas extras e previsões dentro de #resultado
    if (this.dom.resultado) {
      // Garante que #mapa seja um <iframe> funcional mesmo se o HTML tiver <div>
      if (this.dom.mapa && this.dom.mapa.tagName.toLowerCase() !== 'iframe') {
        const iframe = document.createElement('iframe');
        iframe.id = 'mapa';
        iframe.className = 'mapa';
        iframe.loading = 'lazy';
        this.dom.mapa.replaceWith(iframe);
        this.dom.mapa = iframe;
      }

      if (!document.getElementById('ca-extra-metrics')) {
        const extraMetrics = document.createElement('div');
        extraMetrics.id = 'ca-extra-metrics';
        extraMetrics.className = 'ca-extra-metrics';
        extraMetrics.innerHTML = `
          <div class="ca-metric-box">
            <span id="ca-label-uv">Índice UV</span>
            <strong id="ca-val-uv">--</strong>
          </div>
          <div class="ca-metric-box">
            <span id="ca-label-pressao">Pressão</span>
            <strong id="ca-val-pressao">--</strong>
          </div>
          <div class="ca-metric-box">
            <span id="ca-label-nascer">Nascer do sol</span>
            <strong id="ca-val-nascer">--</strong>
          </div>
          <div class="ca-metric-box">
            <span id="ca-label-por">Pôr do sol</span>
            <strong id="ca-val-por">--</strong>
          </div>
        `;

        const detalhesEl = this.dom.resultado.querySelector('.detalhes');
        if (detalhesEl) {
          detalhesEl.insertAdjacentElement('afterend', extraMetrics);
        } else {
          this.dom.resultado.appendChild(extraMetrics);
        }
      }

      if (!document.getElementById('ca-hourly-section')) {
        const hourlySec = document.createElement('div');
        hourlySec.id = 'ca-hourly-section';
        hourlySec.className = 'ca-section-box';
        hourlySec.innerHTML = `
          <div class="ca-section-title" id="ca-title-hourly">Próximas horas</div>
          <div class="ca-hourly-strip" id="ca-hourly-strip"></div>
        `;
        if (this.dom.mapa) {
          this.dom.mapa.insertAdjacentElement('beforebegin', hourlySec);
        } else {
          this.dom.resultado.appendChild(hourlySec);
        }
      }

      if (!document.getElementById('ca-daily-section')) {
        const dailySec = document.createElement('div');
        dailySec.id = 'ca-daily-section';
        dailySec.className = 'ca-section-box';
        dailySec.innerHTML = `
          <div class="ca-section-title" id="ca-title-daily">Previsão para 7 dias</div>
          <div class="ca-daily-list" id="ca-daily-list"></div>
        `;
        if (this.dom.mapa) {
          this.dom.mapa.insertAdjacentElement('beforebegin', dailySec);
        } else {
          this.dom.resultado.appendChild(dailySec);
        }
      }
    }

    // 3. Painel de Favoritos e Histórico no final do card
    if (!document.getElementById('ca-saved-lists')) {
      const savedBox = document.createElement('div');
      savedBox.id = 'ca-saved-lists';
      savedBox.className = 'ca-section-box';
      savedBox.innerHTML = `
        <div class="ca-section-title">
          <span id="ca-title-favs">⭐ Cidades Favoritas</span>
        </div>
        <div class="ca-chips-wrap" id="ca-favs-wrap"></div>

        <div class="ca-section-title" style="margin-top: 14px;">
          <span id="ca-title-history">🕒 Buscas Recentes</span>
          <button type="button" id="ca-btn-clear-history" class="ca-pill-btn" style="padding: 2px 8px; font-size: 0.72rem;">Limpar</button>
        </div>
        <div class="ca-chips-wrap" id="ca-history-wrap"></div>
      `;
      this.dom.card.appendChild(savedBox);
    }
  }

  bindEvents() {
    if (this.dom.form) {
      this.dom.form.addEventListener('submit', (event) => {
        event.preventDefault();
        const city = this.dom.inputCidade ? this.dom.inputCidade.value.trim() : '';
        if (city) {
          this.searchByCity(city);
        }
      });
    }

    if (this.dom.btnGps) {
      this.dom.btnGps.addEventListener('click', () => this.searchByGps());
    }

    if (this.dom.seletorIdioma) {
      this.dom.seletorIdioma.addEventListener('change', () => {
        const selected = this.dom.seletorIdioma.value;
        if (I18N[selected]) {
          this.state.lang = selected;
          StorageManager.set(CONFIG.STORAGE_KEYS.LANG, selected);
          this.applyTranslations();
          this.retranslateActiveLocation();
        }
      });
    }

    const btnUnit = document.getElementById('ca-btn-unit');
    if (btnUnit) {
      btnUnit.addEventListener('click', () => {
        this.state.unit = this.state.unit === 'C' ? 'F' : 'C';
        StorageManager.set(CONFIG.STORAGE_KEYS.UNIT, this.state.unit);
        this.updateUnitButtonLabel();
        if (this.state.lastWeatherData && this.state.currentLocation) {
          this.renderWeather(this.state.lastWeatherData, this.state.currentLocation.displayName);
        }
      });
    }

    const btnFav = document.getElementById('ca-btn-fav');
    if (btnFav) {
      btnFav.addEventListener('click', () => this.toggleCurrentFavorite());
    }

    const btnClearHist = document.getElementById('ca-btn-clear-history');
    if (btnClearHist) {
      btnClearHist.addEventListener('click', () => {
        this.state.history = [];
        StorageManager.set(CONFIG.STORAGE_KEYS.HISTORY, []);
        this.renderSavedLists();
      });
    }
  }

  getLang() {
    return I18N[this.state.lang] || I18N[CONFIG.DEFAULT_LANG];
  }

  syncLanguageSelector() {
    if (this.dom.seletorIdioma && I18N[this.state.lang]) {
      this.dom.seletorIdioma.value = this.state.lang;
    }
  }

  updateUnitButtonLabel() {
    const btnUnit = document.getElementById('ca-btn-unit');
    if (!btnUnit) return;
    btnUnit.textContent = this.state.unit === 'C' ? '🌡️ Unidade: °C' : '🌡️ Unidade: °F';
  }

  applyTranslations() {
    const t = this.getLang();
    document.documentElement.lang = t.code;
    document.title = t.titulo;

    if (this.dom.tituloApp) this.dom.tituloApp.textContent = t.titulo;
    if (this.dom.inputCidade) this.dom.inputCidade.placeholder = t.placeholder;
    if (this.dom.btnBuscar) this.dom.btnBuscar.textContent = t.buscar;
    if (this.dom.btnGps) this.dom.btnGps.textContent = t.gps;
    if (this.dom.labelSensacao) this.dom.labelSensacao.textContent = t.sensacao;
    if (this.dom.labelUmidade) this.dom.labelUmidade.textContent = t.umidade;
    if (this.dom.labelVento) this.dom.labelVento.textContent = t.vento;

    const mapLabels = {
      'ca-label-uv': t.uv,
      'ca-label-pressao': t.pressao,
      'ca-label-nascer': t.nascerSol,
      'ca-label-por': t.porSol,
      'ca-title-hourly': t.previsaoHoraria,
      'ca-title-daily': t.previsaoDias,
      'ca-title-favs': t.favoritosTitulo,
      'ca-title-history': t.historicoTitulo,
      'ca-btn-clear-history': t.btnLimparHistorico
    };

    Object.entries(mapLabels).forEach(([id, text]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    });

    this.updateUnitButtonLabel();
    this.updateFavoriteButtonState();
    this.renderSavedLists();
  }

  setMessage(text) {
    if (this.dom.mensagem) {
      this.dom.mensagem.textContent = text || '';
    }
  }

  async retranslateActiveLocation() {
    const loc = this.state.currentLocation;
    if (!loc) return;

    if (loc.type === 'city' && loc.query) {
      await this.searchByCity(loc.query, true);
    } else if (loc.type === 'coords') {
      await this.searchByCoordinates(loc.lat, loc.lon, null, true);
    }
  }

  async searchByCity(cityQuery, silent = false) {
    const t = this.getLang();
    if (!silent) this.setMessage(t.buscando);

    try {
      const geo = await WeatherApiService.searchCityCoordinates(cityQuery, t.apiLang);
      if (!geo) {
        if (this.dom.resultado) this.dom.resultado.classList.add('oculto');
        this.setMessage(t.naoEncontrada);
        return;
      }

      const locationObj = {
        type: 'city',
        query: cityQuery,
        lat: geo.latitude,
        lon: geo.longitude,
        displayName: geo.displayName
      };

      this.state.currentLocation = locationObj;
      StorageManager.set(CONFIG.STORAGE_KEYS.LAST_STATE, locationObj);

      this.addToHistory({
        name: geo.name,
        displayName: geo.displayName,
        lat: geo.latitude,
        lon: geo.longitude
      });

      await this.fetchAndRenderWeather(geo.latitude, geo.longitude, geo.displayName);
    } catch (error) {
      console.error('[ClimaAgora] Erro em searchByCity:', error);
      if (this.dom.resultado) this.dom.resultado.classList.add('oculto');
      this.setMessage(t.erroRede);
    }
  }

  async searchByCoordinates(latitude, longitude, fixedDisplayName = null, silent = false) {
    const t = this.getLang();
    if (!silent) this.setMessage(t.buscando);

    try {
      const resolvedName =
        fixedDisplayName ||
        (await WeatherApiService.reverseGeocode(latitude, longitude, t.apiLang, t.suaLocalizacao));

      const locationObj = {
        type: 'coords',
        query: null,
        lat: latitude,
        lon: longitude,
        displayName: resolvedName
      };

      this.state.currentLocation = locationObj;
      StorageManager.set(CONFIG.STORAGE_KEYS.LAST_STATE, locationObj);

      await this.fetchAndRenderWeather(latitude, longitude, resolvedName);
    } catch (error) {
      console.error('[ClimaAgora] Erro em searchByCoordinates:', error);
      if (this.dom.resultado) this.dom.resultado.classList.add('oculto');
      this.setMessage(t.erroRede);
    }
  }

  searchByGps() {
    const t = this.getLang();
    if (!navigator.geolocation) {
      this.setMessage(t.erroGpsSemSuporte);
      return;
    }

    this.setMessage(t.localizando);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        this.searchByCoordinates(latitude, longitude);
      },
      (geoError) => {
        if (this.dom.resultado) this.dom.resultado.classList.add('oculto');
        if (geoError.code === geoError.PERMISSION_DENIED) {
          this.setMessage(t.erroGpsNegado);
        } else if (geoError.code === geoError.TIMEOUT) {
          this.setMessage(t.erroGpsTimeout);
        } else {
          this.setMessage(t.erroGpsIndisponivel);
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000
      }
    );
  }

  async fetchAndRenderWeather(latitude, longitude, displayName) {
    const t = this.getLang();
    const { payload, fromCache } = await WeatherApiService.fetchFullForecast(latitude, longitude);
    this.state.lastWeatherData = payload;

    this.setMessage(fromCache ? t.carregadoCache : '');
    this.renderWeather(payload, displayName);
    this.updateMapFrame(latitude, longitude);
    this.updateFavoriteButtonState();
  }

  renderWeather(data, displayName) {
    const t = this.getLang();
    const unit = this.state.unit;
    const unitSymbol = WeatherUtils.getUnitSymbol(unit);
    const current = data.current;

    if (!current) return;

    // Tema dinâmico conforme temperatura e dia/noite
    document.body.style.background = WeatherUtils.computeDynamicGradient(
      current.temperature_2m,
      current.is_day
    );

    if (this.dom.nomeCidade) {
      this.dom.nomeCidade.textContent = displayName;
    }

    if (this.dom.tempValor) {
      this.dom.tempValor.textContent = WeatherUtils.formatTemperature(current.temperature_2m, unit);
      const tempParent = this.dom.tempValor.parentElement;
      if (tempParent && tempParent.lastChild && tempParent.lastChild.nodeType === Node.TEXT_NODE) {
        tempParent.lastChild.textContent = unitSymbol;
      }
    }

    if (this.dom.condicao) {
      this.dom.condicao.textContent = t.climas[current.weather_code] || t.climas.default;
    }

    if (this.dom.sensacaoValor) {
      this.dom.sensacaoValor.textContent = WeatherUtils.formatTemperature(
        current.apparent_temperature,
        unit
      );
      const sensParent = this.dom.sensacaoValor.parentElement;
      if (sensParent && sensParent.lastChild && sensParent.lastChild.nodeType === Node.TEXT_NODE) {
        sensParent.lastChild.textContent = unitSymbol;
      }
    }

    if (this.dom.umidadeValor) {
      this.dom.umidadeValor.textContent = Math.round(current.relative_humidity_2m);
    }

    if (this.dom.ventoValor) {
      const cardinal = WeatherUtils.degreesToCardinal(current.wind_direction_10m, t);
      this.dom.ventoValor.textContent = `${Math.round(current.wind_speed_10m)} (${cardinal})`;
    }

    // Métricas complementares (UV, Pressão, Nascer e Pôr do sol)
    const uvEl = document.getElementById('ca-val-uv');
    const pressaoEl = document.getElementById('ca-val-pressao');
    const nascerEl = document.getElementById('ca-val-nascer');
    const porEl = document.getElementById('ca-val-por');

    if (uvEl && data.daily && Array.isArray(data.daily.uv_index_max)) {
      uvEl.textContent = WeatherUtils.getUvDescription(data.daily.uv_index_max[0], t);
    }

    if (pressaoEl && typeof current.surface_pressure === 'number') {
      pressaoEl.textContent = `${Math.round(current.surface_pressure)} hPa`;
    }

    if (nascerEl && data.daily && Array.isArray(data.daily.sunrise)) {
      nascerEl.textContent = WeatherUtils.formatHour(data.daily.sunrise[0], t.locale);
    }

    if (porEl && data.daily && Array.isArray(data.daily.sunset)) {
      porEl.textContent = WeatherUtils.formatHour(data.daily.sunset[0], t.locale);
    }

    this.renderHourlyStrip(data.hourly, current.time);
    this.renderDailyList(data.daily);

    if (this.dom.resultado) {
      this.dom.resultado.classList.remove('oculto');
    }
  }

  renderHourlyStrip(hourlyData, currentIsoTime) {
    const container = document.getElementById('ca-hourly-strip');
    if (!container || !hourlyData || !Array.isArray(hourlyData.time)) return;

    const t = this.getLang();
    const unit = this.state.unit;
    const unitSymbol = WeatherUtils.getUnitSymbol(unit);

    let startIndex = hourlyData.time.findIndex((timeStr) => timeStr >= currentIsoTime);
    if (startIndex < 0) startIndex = 0;

    const endIndex = Math.min(startIndex + CONFIG.LIMITS.HOURLY_SLICE, hourlyData.time.length);
    const fragments = [];

    for (let i = startIndex; i < endIndex; i++) {
      const hourLabel = WeatherUtils.formatHour(hourlyData.time[i], t.locale);
      const code = hourlyData.weather_code[i];
      const condText = t.climas[code] || t.climas.default;
      const emoji = condText.split(' ').pop();
      const temp = WeatherUtils.formatTemperature(hourlyData.temperature_2m[i], unit);
      const rainProb = hourlyData.precipitation_probability
        ? hourlyData.precipitation_probability[i]
        : null;

      fragments.push(`
        <div class="ca-hour-card" title="${condText}">
          <div>${hourLabel}</div>
          <div class="icon">${emoji}</div>
          <strong>${temp}${unitSymbol}</strong>
          ${typeof rainProb === 'number' ? `<div style="opacity:0.75;font-size:0.7rem;">💧${rainProb}%</div>` : ''}
        </div>
      `);
    }

    container.innerHTML = fragments.join('');
  }

  renderDailyList(dailyData) {
    const container = document.getElementById('ca-daily-list');
    if (!container || !dailyData || !Array.isArray(dailyData.time)) return;

    const t = this.getLang();
    const unit = this.state.unit;
    const unitSymbol = WeatherUtils.getUnitSymbol(unit);
    const count = Math.min(CONFIG.LIMITS.DAILY_SLICE, dailyData.time.length);
    const rows = [];

    for (let i = 0; i < count; i++) {
      const dayLabel = WeatherUtils.formatDayLabel(dailyData.time[i], i, t);
      const code = dailyData.weather_code[i];
      const condText = t.climas[code] || t.climas.default;
      const emoji = condText.split(' ').pop();
      const maxT = WeatherUtils.formatTemperature(dailyData.temperature_2m_max[i], unit);
      const minT = WeatherUtils.formatTemperature(dailyData.temperature_2m_min[i], unit);

      rows.push(`
        <div class="ca-daily-row" title="${condText}">
          <span>${dayLabel}</span>
          <span style="text-align:center;">${emoji}</span>
          <span class="temps">
            <strong>${maxT}${unitSymbol}</strong>
            <span class="min">${minT}${unitSymbol}</span>
          </span>
        </div>
      `);
    }

    container.innerHTML = rows.join('');
  }

  updateMapFrame(latitude, longitude) {
    const mapEl = document.getElementById('mapa');
    if (!mapEl) return;

    const d = CONFIG.LIMITS.MAP_DELTA;
    const minLon = (longitude - d).toFixed(5);
    const minLat = (latitude - d).toFixed(5);
    const maxLon = (longitude + d).toFixed(5);
    const maxLat = (latitude + d).toFixed(5);

    const embedUrl = `${CONFIG.API.OSM_EMBED}?bbox=${minLon}%2C${minLat}%2C${maxLon}%2C${maxLat}&layer=mapnik&marker=${latitude.toFixed(5)}%2C${longitude.toFixed(5)}`;
    mapEl.src = embedUrl;
  }

  /* ------------------------------------------------------------------------
     GERENCIAMENTO DE FAVORITOS E HISTÓRICO
     ------------------------------------------------------------------------ */

  isLocationFavorited(loc) {
    if (!loc) return false;
    return this.state.favorites.some(
      (fav) =>
        Math.abs(fav.lat - loc.lat) < 0.02 && Math.abs(fav.lon - loc.lon) < 0.02
    );
  }

  updateFavoriteButtonState() {
    const btnFav = document.getElementById('ca-btn-fav');
    if (!btnFav) return;

    const t = this.getLang();
    if (!this.state.currentLocation) {
      btnFav.style.display = 'none';
      return;
    }

    btnFav.style.display = 'inline-block';
    const isFav = this.isLocationFavorited(this.state.currentLocation);
    btnFav.textContent = isFav ? t.btnFavoritado : t.btnFavoritar;
    btnFav.classList.toggle('active', isFav);
  }

  toggleCurrentFavorite() {
    const loc = this.state.currentLocation;
    if (!loc) return;

    const existingIndex = this.state.favorites.findIndex(
      (fav) =>
        Math.abs(fav.lat - loc.lat) < 0.02 && Math.abs(fav.lon - loc.lon) < 0.02
    );

    if (existingIndex >= 0) {
      this.state.favorites.splice(existingIndex, 1);
    } else {
      if (this.state.favorites.length >= CONFIG.LIMITS.MAX_FAVORITES) {
        this.state.favorites.shift();
      }
      this.state.favorites.push({
        displayName: loc.displayName,
        lat: loc.lat,
        lon: loc.lon
      });
    }

    StorageManager.set(CONFIG.STORAGE_KEYS.FAVORITES, this.state.favorites);
    this.updateFavoriteButtonState();
    this.renderSavedLists();
  }

  addToHistory(item) {
    const filtered = this.state.history.filter(
      (entry) => entry.displayName.toLowerCase() !== item.displayName.toLowerCase()
    );
    filtered.unshift(item);
    this.state.history = filtered.slice(0, CONFIG.LIMITS.MAX_HISTORY);
    StorageManager.set(CONFIG.STORAGE_KEYS.HISTORY, this.state.history);
    this.renderSavedLists();
  }

  renderSavedLists() {
    const t = this.getLang();
    const favsWrap = document.getElementById('ca-favs-wrap');
    const histWrap = document.getElementById('ca-history-wrap');

    if (favsWrap) {
      if (this.state.favorites.length === 0) {
        favsWrap.innerHTML = `<span class="ca-empty-note">${t.semFavoritos}</span>`;
      } else {
        favsWrap.innerHTML = this.state.favorites
          .map(
            (fav, idx) => `
            <button type="button" class="ca-chip" data-fav-idx="${idx}">
              <span>${fav.displayName}</span>
              <span class="del" data-del-fav="${idx}" title="Remover">×</span>
            </button>
          `
          )
          .join('');

        favsWrap.querySelectorAll('[data-fav-idx]').forEach((btn) => {
          btn.addEventListener('click', (e) => {
            const delAttr = e.target.getAttribute('data-del-fav');
            if (delAttr !== null) {
              e.stopPropagation();
              this.state.favorites.splice(Number(delAttr), 1);
              StorageManager.set(CONFIG.STORAGE_KEYS.FAVORITES, this.state.favorites);
              this.updateFavoriteButtonState();
              this.renderSavedLists();
              return;
            }
            const item = this.state.favorites[Number(btn.getAttribute('data-fav-idx'))];
            if (item) {
              this.searchByCoordinates(item.lat, item.lon, item.displayName);
            }
          });
        });
      }
    }

    if (histWrap) {
      if (this.state.history.length === 0) {
        histWrap.innerHTML = `<span class="ca-empty-note">${t.semHistorico}</span>`;
      } else {
        histWrap.innerHTML = this.state.history
          .map(
            (item, idx) => `
            <button type="button" class="ca-chip" data-hist-idx="${idx}">
              <span>${item.displayName}</span>
            </button>
          `
          )
          .join('');

        histWrap.querySelectorAll('[data-hist-idx]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const item = this.state.history[Number(btn.getAttribute('data-hist-idx'))];
            if (item) {
              this.searchByCoordinates(item.lat, item.lon, item.displayName);
            }
          });
        });
      }
    }
  }

  restorePreviousSession() {
    const savedState = StorageManager.get(CONFIG.STORAGE_KEYS.LAST_STATE, null);
    if (!savedState) return;

    if (savedState.type === 'city' && savedState.query) {
      if (this.dom.inputCidade) this.dom.inputCidade.value = savedState.query;
      this.searchByCity(savedState.query);
    } else if (
      savedState.type === 'coords' &&
      typeof savedState.lat === 'number' &&
      typeof savedState.lon === 'number'
    ) {
      this.searchByCoordinates(savedState.lat, savedState.lon, savedState.displayName || null);
    }
  }
}

/* ==========================================================================
   7. INICIALIZAÇÃO SEGURA DO APLICATIVO
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  window.climaAgoraApp = new ClimaAgoraApp();
});
  );
});

seletorIdioma.addEventListener('change', atualizarInterfaceIdioma);
