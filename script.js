const url =
	'https://api.open-meteo.com/v1/forecast?';
const apiKey =
	'f00c38e0279b7bc85480c3fe775d518c';

$(document).ready(function () {
	weatherFn('Pune');
});

async function weatherFn(cName) {
    const c_res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${cName}`);
    const c_data = await c_res.json();
    if (!res.ok) {
			alert('City not found. Please try again.');
		}
	const temp =
		`${url}?&latitude=${c_data.latitude}&longitude=${c_data.longitude}&current=temperature_2m,wind_speed_10m`;
	try {
		const res = await fetch(temp);
		const data = await res.json();
		if (res.ok) {
			weatherShowFn(data);
		} else {
			alert('City not found. Please try again.');
		}
	} catch (error) {
		console.error('Error fetching weather data:', error);
	}
}

function weatherShowFn(data) {
	$('#city-name').text(data.name);
	$('#date').text(moment().
		format('YYYY-Do-MMMMTh:mm'));
	$('#temperature').
		html(`${data.current.tempperature_2m}°C`);
	$('#wind-speed').
		html(`Wind Speed: ${data.current.wind_speed_10m} m/s`);
	$('#weather-icon').
		attr('src',
			`...`);
	$('#weather-info').fadeIn();
}