const form = document.getElementById('form-busca');
const inputCidade = document.getElementById('input-cidade');
const mensagem = document.getElementById('mensagem');
const resultado = document.getElementById('resultado');

const nomeCidadeEl = document.getElementById('nome-cidade');
const tempValorEl = document.getElementById('temp-valor');
const condicaoEl = document.getElementById('condicao');
const ventoEl = document.getElementById('vento');

// Traduz os códigos meteorológicos padrão (WMO) para português
function traduzirCodigoClima(codigo) {
  const codigos = {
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
    95: 'Trovoada ⛈️'
  };
  return codigos[codigo] || 'Condição variável 🌡️';
}

async function buscarClima(cidade) {
  mensagem.textContent = 'Buscando...';
  resultado.classList.add('oculto');

  try {
    // 1. Converte o nome da cidade em latitude e longitude (Geocoding)
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cidade)}&count=1&language=pt&format=json`;
    const geoRes = await fetch(geoUrl);
    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
      mensagem.textContent = 'Cidade não encontrada. Tente novamente.';
      return;
    }

    const { latitude, longitude, name, admin1, country } = geoData.results[0];

    // 2. Busca o clima atual usando as coordenadas obtidas
    const climaUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
    const climaRes = await fetch(climaUrl);
    const climaData = await climaRes.json();

    const climaAtual = climaData.current_weather;

    // 3. Atualiza os elementos na tela
    mensagem.textContent = '';
    nomeCidadeEl.textContent = `${name}${admin1 ? `, ${admin1}` : ''} - ${country}`;
    tempValorEl.textContent = Math.round(climaAtual.temperature);
    condicaoEl.textContent = traduzirCodigoClima(climaAtual.weathercode);
    ventoEl.textContent = climaAtual.windspeed;

    resultado.classList.remove('oculto');
  } catch (erro) {
    mensagem.textContent = 'Erro ao conectar com o servidor. Verifique sua internet.';
    console.error(erro);
  }
}

form.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const cidade = inputCidade.value.trim();
  if (cidade) {
    buscarClima(cidade);
  }
});
