// Replace 'YOUR_OPENWEATHERMAP_API_KEY' with your actual OpenWeatherMap API key.
const apiKey = 'YOUR_OPENWEATHERMAP_API_KEY';

const btn = document.getElementById('btn');
const cityInput = document.getElementById('city');
const resultDiv = document.getElementById('result');

btn.addEventListener('click', () => {
  const city = cityInput.value.trim();
  if (!city) {
    showMessage('لطفاً نام شهر را وارد کنید / Please enter a city name');
    return;
  }
  fetchWeather(city);
});

cityInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') btn.click();
});

function showMessage(msg) {
  resultDiv.innerHTML = `<p class="hint">${escapeHtml(msg)}</p>`;
}

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, (m) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]));
}

async function fetchWeather(city) {
  showMessage('در حال دریافت اطلاعات... / Fetching data...');
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`;
    const res = await fetch(url);
    if (!res.ok) {
      if (res.status === 404) {
        showMessage('شهر پیدا نشد — City not found');
      } else {
        showMessage('خطا در دریافت اطلاعات — Error fetching data');
      }
      return;
    }
    const data = await res.json();
    renderWeather(data);
  } catch (err) {
    showMessage('اتصال به اینترنت برقرار نیست یا خطا رخ داد — Network / error');
    console.error(err);
  }
}

function renderWeather(data) {
  const name = data.name;
  const country = data.sys && data.sys.country ? data.sys.country : '';
  const temp = data.main && data.main.temp !== undefined ? data.main.temp : 'N/A';
  const feels = data.main && data.main.feels_like !== undefined ? data.main.feels_like : 'N/A';
  const humidity = data.main && data.main.humidity !== undefined ? data.main.humidity : 'N/A';
  const weather = data.weather && data.weather[0] && data.weather[0].description ? data.weather[0].description : '';

  resultDiv.innerHTML = `
    <div class="big">${escapeHtml(name)} ${escapeHtml(country)} — ${escapeHtml(weather)}</div>
    <div class="small">Temperature: ${escapeHtml(String(temp))} °C | Feels like: ${escapeHtml(String(feels))} °C</div>
    <div class="small">Humidity: ${escapeHtml(String(humidity))}%</div>
  `;
}
