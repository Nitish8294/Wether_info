document.querySelector('button').addEventListener('click',()=>{

    const place = document.getElementById('location').value;
    
    function updateTemp(data){
        const element = document.getElementById('weatherInfo');
        element.innerHTML = `
           <h2>Weather in ${data.location.name}, ${data.location.region}</h2>
           <p><strong>Temperature:</strong> ${data.current.temp_c}°C</p>
           <p><strong>Condition:</strong> ${data.current.condition.text}</p>
           <p><strong>Humidity:</strong> ${data.current.humidity}%</p>
           <p><strong>Wind:</strong> ${data.current.wind_kph} kph</p>
           <img src="https:${data.current.condition.icon}" />
        `;
     }

    const prom = fetch(`http://api.weatherapi.com/v1/current.json?key=58df4ebd52e94dbba04160125252702&q=${place}&aqi=yes`)

    prom
    .then(response=>response.json())
    .then(data=> updateTemp(data));



})