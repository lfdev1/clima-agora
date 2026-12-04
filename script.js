const form = document.getElementById('form-busca');
const inputCidade = document.getElementById('input-cidade');
const seletorIdioma = document.getElementById('seletor-idioma');
const btnGps = document.getElementById('btn-gps');
const mensagem = document.getElementById('mensagem');
const resultado = document.getElementById('resultado');

const tituloAppEl = document.getElementById('titulo-app');
const btnBuscarEl = document.getElementById('btn-buscar');
const nomeCidadeEl = document.getElementById('nome-cidade');
const tempValorEl = document.getElementById('temp-valor');
const condicaoEl = document.getElementById('condicao');
const sensacaoValorEl = document.getElementById('sensacao-valor');
const umidadeValorEl = document.getElementById('umidade-valor');
const ventoValorEl = document.getElementById('vento-valor');
const labelSensacaoEl = document.getElementById('label-sensacao');
const labelUmidadeEl = document.getElementById('label-umidade');
const labelVentoEl = document.getElementById('label-vento');

const traducoes = {
  'pt-BR': {
    apiLang: 'pt',
    titulo: 'Clima Agora',
    placeholder: 'Digite o nome da cidade...',
    buscar: 'Buscar',
    gps: '📍 Usar minha localização',
    sensacao: 'Sensação',
    umidade: 'Umidade',
    vento: 'Vento',
    buscando: 'Buscando...',
    localizando: 'Obtendo localização...',
    naoEncontrada: 'Cidade não encontrada. Tente novamente.',
    erroRede: 'Erro ao conectar com o servidor. Verifique sua internet.',
    erroGpsSemSuporte: 'Seu navegador não suporta geolocalização.',
    erroGpsPermissao: 'Não foi possível acessar sua localização. Verifique as permissões.',
    suaLocalizacao: 'Sua localização atual',
    climas: {
      0: 'Céu limpo ☀️',
      1: 'Predominantemente limpo 🌤️',
      2: 'Parcialmente nublado ⛅',
      3: 'Nublado ☁️',
      45: 'Neblina 🌫️',
      48: 'Nevoeiro 🌫️',
      51: 'Garoa leve 🌦️',
      53: 'Garoa moderada 🌦️',
      55: 'Garoa intensa 🌧️',
      61: 'Chuva fraca 🌧️',
      63: 'Chuva moderada 🌧️',
      65: 'Chuva forte ⛈️',
      80: 'Pancadas de chuva leves 🌦️',
      81: 'Pancadas de chuva moderadas 🌧️',
      82: 'Pancadas de chuva violentas ⛈️',
      95: 'Trovoada ⛈️',
      default: 'Condição variável 🌡️'
    }
  },
  'pt-PT': {
    apiLang: 'pt',
    titulo: 'Meteorologia Agora',
    placeholder: 'Introduza o nome da cidade...',
    buscar: 'Pesquisar',
    gps: '📍 Usar a minha localização',
    sensacao: 'Sensação',
    umidade: 'Humidade',
    vento: 'Vento',
    buscando: 'A pesquisar...',
    localizando: 'A obter localização...',
    naoEncontrada: 'Cidade não encontrada. Tente novamente.',
    erroRede: 'Erro ao ligar ao servidor. Verifique a sua ligação.',
    erroGpsSemSuporte: 'O seu navegador não suporta geolocalização.',
    erroGpsPermissao: 'Não foi possível aceder à sua localização. Verifique as permissões.',
    suaLocalizacao: 'A sua localização atual',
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
      61: 'Chuva fraca 🌧️',
      63: 'Chuva moderada 🌧️',
      65: 'Chuva forte ⛈️',
      80: 'Aguaceiros fracos 🌦️',
      81: 'Aguaceiros moderados 🌧️',
      82: 'Aguaceiros fortes ⛈️',
      95: 'Trovoada ⛈️',
      default: 'Condição variável 🌡️'
    }
  },
  'en-US': {
    apiLang: 'en',
    titulo: 'Weather Now',
    placeholder: 'Enter city name...',
    buscar: 'Search',
    gps: '📍 Use my location',
    sensacao: 'Feels like',
    umidade: 'Humidity',
    vento: 'Wind',
    buscando: 'Searching...',
    localizando: 'Getting location...',
    naoEncontrada: 'City not found. Please try again.',
    erroRede: 'Failed to connect to server. Check your internet.',
    erroGpsSemSuporte: 'Your browser does not support geolocation.',
    erroGpsPermissao: 'Unable to access your location. Check permissions.',
    suaLocalizacao: 'Your current location',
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
      61: 'Slight rain 🌧️',
      63: 'Moderate rain 🌧️',
      65: 'Heavy rain ⛈️',
      80: 'Slight rain showers 🌦️',
      81: 'Moderate rain showers 🌧️',
      82: 'Violent rain showers ⛈️',
      95: 'Thunderstorm ⛈️',
      default: 'Variable conditions 🌡️'
    }
  },
  'en-GB': {
    apiLang: 'en',
    titulo: 'Weather Now',
    placeholder: 'Enter town or city...',
    buscar: 'Search',
    gps: '📍 Use my location',
    sensacao: 'Feels like',
    umidade: 'Humidity',
    vento: 'Wind',
    buscando: 'Searching...',
    localizando: 'Getting location...',
    naoEncontrada: 'Location not found. Please try again.',
    erroRede: 'Failed to connect to server. Check your connection.',
    erroGpsSemSuporte: 'Your browser does not support geolocation.',
    erroGpsPermissao: 'Unable to access your location. Check permissions.',
    suaLocalizacao: 'Your current location',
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
      61: 'Light rain 🌧️',
      63: 'Moderate rain 🌧️',
      65: 'Heavy rain ⛈️',
      80: 'Light rain showers 🌦️',
      81: 'Moderate rain showers 🌧️',
      82: 'Heavy rain showers ⛈️',
      95: 'Thunderstorm ⛈️',
      default: 'Changeable conditions 🌡️'
    }
  },
  'de': {
    apiLang: 'de',
    titulo: 'Wetter Jetzt',
    placeholder: 'Stadtname eingeben...',
    buscar: 'Suchen',
    gps: '📍 Meinen Standort verwenden',
    sensacao: 'Gefühlt',
    umidade: 'Luftfeuchte',
    vento: 'Wind',
    buscando: 'Suche läuft...',
    localizando: 'Standort wird ermittelt...',
    naoEncontrada: 'Stadt nicht gefunden. Bitte erneut versuchen.',
    erroRede: 'Verbindungsfehler. Bitte Internet prüfen.',
    erroGpsSemSuporte: 'Ihr Browser unterstützt keine Standortbestimmung.',
    erroGpsPermissao: 'Standortzugriff verweigert. Bitte Berechtigungen prüfen.',
    suaLocalizacao: 'Ihr aktueller Standort',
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
      61: 'Leichter Regen 🌧️',
      63: 'Mäßiger Regen 🌧️',
      65: 'Starker Regen ⛈️',
      80: 'Leichte Regenschauer 🌦️',
      81: 'Mäßige Regenschauer 🌧️',
      82: 'Heftige Regenschauer ⛈️',
      95: 'Gewitter ⛈️',
      default: 'Wechselhaft 🌡️'
    }
  }
};

let estadoAtual = null;

function idiomaAtual() {
  return traducoes[seletorIdioma.value];
}

function atualizarInterfaceIdioma() {
  const t = idiomaAtual();
  document.documentElement.lang = seletorIdioma.value;
  document.title = t.titulo;
  tituloAppEl.textContent = t.titulo;
  inputCidade.placeholder = t.placeholder;
  btnBuscarEl.textContent = t.buscar;
  btnGps.textContent = t.gps;
  labelSensacaoEl.textContent = t.sensacao;
  labelUmidadeEl.textContent = t.umidade;
  labelVentoEl.textContent = t.vento;

  // Se já houver um resultado na tela, atualiza a tradução dele na hora
  if (estadoAtual) {
    if (estadoAtual.tipo === 'cidade') {
      buscarClimaPorCidade(estadoAtual.valor);
    } else if (estadoAtual.tipo === 'coords') {
      buscarClimaPorCoordenadas(estadoAtual.lat, estadoAtual.lon);
    }
  }
}

async function buscarClimaPorCoordenadas(latitude, longitude, nomeExibicao = null) {
  const t = idiomaAtual();
  mensagem.textContent = t.buscando;
  resultado.classList.add('oculto');

  try {
    // Se não veio o nome da cidade (caso do GPS), faz geocodificação reversa
    let tituloLocal = nomeExibicao;
    if (!tituloLocal) {
      const revUrl = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json&accept-language=${t.apiLang}`;
      const revRes = await fetch(revUrl);
      const revData = await revRes.json();
      const addr = revData.address || {};
      const cidade = addr.city || addr.town || addr.village || addr.municipality;
      const pais = addr.country;
      tituloLocal = cidade ? `${cidade}${pais ? ` - ${pais}` : ''}` : t.suaLocalizacao;
    }

    // Busca temperatura, sensação térmica, umidade, código do clima e vento
    const climaUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m`;
    const climaRes = await fetch(climaUrl);
    const climaData = await climaRes.json();
    const atual = climaData.current;

    mensagem.textContent = '';
    nomeCidadeEl.textContent = tituloLocal;
    tempValorEl.textContent = Math.round(atual.temperature_2m);
    sensacaoValorEl.textContent = Math.round(atual.apparent_temperature);
    umidadeValorEl.textContent = atual.relative_humidity_2m;
    ventoValorEl.textContent = Math.round(atual.wind_speed_10m);
    condicaoEl.textContent = t.climas[atual.weather_code] || t.climas.default;

    resultado.classList.remove('oculto');
  } catch (erro) {
    mensagem.textContent = t.erroRede;
    console.error(erro);
  }
}

async function buscarClimaPorCidade(cidade) {
  const t = idiomaAtual();
  mensagem.textContent = t.buscando;
  resultado.classList.add('oculto');

  try {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cidade)}&count=1&language=${t.apiLang}&format=json`;
    const geoRes = await fetch(geoUrl);
    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
      mensagem.textContent = t.naoEncontrada;
      return;
    }

    const { latitude, longitude, name, admin1, country } = geoData.results[0];
    const nomeCompleto = `${name}${admin1 ? `, ${admin1}` : ''} - ${country}`;
    
    estadoAtual = { tipo: 'cidade', valor: cidade };
    await buscarClimaPorCoordenadas(latitude, longitude, nomeCompleto);
  } catch (erro) {
    mensagem.textContent = t.erroRede;
    console.error(erro);
  }
}

form.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const cidade = inputCidade.value.trim();
  if (cidade) {
    buscarClimaPorCidade(cidade);
  }
});

btnGps.addEventListener('click', () => {
  const t = idiomaAtual();
  if (!navigator.geolocation) {
    mensagem.textContent = t.erroGpsSemSuporte;
    return;
  }

  mensagem.textContent = t.localizando;
  resultado.classList.add('oculto');

  navigator.geolocation.getCurrentPosition(
    (posicao) => {
      const { latitude, longitude } = posicao.coords;
      estadoAtual = { tipo: 'coords', lat: latitude, lon: longitude };
      buscarClimaPorCoordenadas(latitude, longitude);
    },
    () => {
      mensagem.textContent = t.erroGpsPermissao;
    }
  );
});

seletorIdioma.addEventListener('change', atualizarInterfaceIdioma);
