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
const mapaEl = document.getElementById('mapa');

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
    erroRede: 'Erro ao buscar dados. Verifique sua internet.',
    erroGpsSemSuporte: 'Seu navegador não suporta geolocalização.',
    erroGpsPermissao: 'Permissão de localização negada ou indisponível.',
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
    erroRede: 'Erro ao obter dados. Verifique a sua ligação.',
    erroGpsSemSuporte: 'O seu navegador não suporta geolocalização.',
    erroGpsPermissao: 'Permissão de localização recusada ou indisponível.',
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
    erroRede: 'Error fetching data. Check your internet.',
    erroGpsSemSuporte: 'Your browser does not support geolocation.',
    erroGpsPermissao: 'Location permission denied or unavailable.',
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
    erroRede: 'Error fetching data. Check your connection.',
    erroGpsSemSuporte: 'Your browser does not support geolocation.',
    erroGpsPermissao: 'Location permission denied or unavailable.',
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
    erroRede: 'Fehler beim Abrufen der Daten.',
    erroGpsSemSuporte: 'Ihr Browser unterstützt keine Standortbestimmung.',
    erroGpsPermissao: 'Standortzugriff verweigert oder nicht verfügbar.',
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
  return traducoes[seletorIdioma.value] || traducoes['pt-BR'];
}

function atualizarMapa(lat, lon) {
  if (!mapaEl) return;
  const delta = 0.05;
  const bbox = `${lon - delta},${lat - delta},${lon + delta},${lat + delta}`;
  mapaEl.src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}`;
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

  try {
    let tituloLocal = nomeExibicao;

    if (!tituloLocal) {
      try {
        const revUrl = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=${t.apiLang}`;
        const revRes = await fetch(revUrl);
        const revData = await revRes.json();
        const cidade = revData.city || revData.locality || revData.principalSubdivision;
        const pais = revData.countryName;
        tituloLocal = cidade ? `${cidade}${pais ? ` - ${pais}` : ''}` : t.suaLocalizacao;
      } catch {
        tituloLocal = t.suaLocalizacao;
      }
    }

    const climaUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m`;
    const climaRes = await fetch(climaUrl);
    if (!climaRes.ok) throw new Error('Erro API clima');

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
    atualizarMapa(latitude, longitude);
  } catch (erro) {
    resultado.classList.add('oculto');
    mensagem.textContent = t.erroRede;
    console.error(erro);
  }
}

async function buscarClimaPorCidade(cidade) {
  const t = idiomaAtual();
  mensagem.textContent = t.buscando;

  try {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cidade)}&count=1&language=${t.apiLang}&format=json`;
    const geoRes = await fetch(geoUrl);
    if (!geoRes.ok) throw new Error('Erro API cidade');

    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
      resultado.classList.add('oculto');
      mensagem.textContent = t.naoEncontrada;
      return;
    }

    const { latitude, longitude, name, admin1, country } = geoData.results[0];
    const nomeCompleto = `${name}${admin1 ? `, ${admin1}` : ''} - ${country}`;

    estadoAtual = { tipo: 'cidade', valor: cidade };
    await buscarClimaPorCoordenadas(latitude, longitude, nomeCompleto);
  } catch (erro) {
    resultado.classList.add('oculto');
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

  navigator.geolocation.getCurrentPosition(
    (posicao) => {
      const { latitude, longitude } = posicao.coords;
      estadoAtual = { tipo: 'coords', lat: latitude, lon: longitude };
      buscarClimaPorCoordenadas(latitude, longitude);
    },
    () => {
      resultado.classList.add('oculto');
      mensagem.textContent = t.erroGpsPermissao;
    }
  );
});

seletorIdioma.addEventListener('change', atualizarInterfaceIdioma);
