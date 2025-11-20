async function loadCities(){
  const res = await fetch('cities.json');
  let rawCities = await res.json();

  // Remove duplicates (based on name + country)
  const seen = new Set();
  cities = rawCities.filter(c => {
    const key = c.name.toLowerCase() + ',' + c.country.toLowerCase();
    if(seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  cityListEl.innerHTML = cities.map(c=>`<option value="${c.name}, ${c.country}"></option>`).join('');

  // Create scrollable chips for top cities (first 20)
  const quickCitiesContainer = document.querySelector('.quick-cities');
  quickCitiesContainer.innerHTML = '';
  cities.slice(0,20).forEach(c=>{
    const btn = document.createElement('button');
    btn.className='city-btn';
    btn.textContent=c.name;
    btn.addEventListener('click',()=>fetchWeatherByCoords(c.lat,c.lon,`${c.name}, ${c.country}`));
    quickCitiesContainer.appendChild(btn);
  });
}
