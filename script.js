const url =
	'https://api.open-meteo.com/v1/forecast?';

$(document).ready(function () {
	weatherFn('Miami');
});

async function weatherFn(cName) {
    const c_res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${cName}`);
    const c_data = await c_res.json();
	console.log(c_res)
	console.log(cName)
    if (!c_res.ok || cName == "") {
			alert('City not found. Please try again.');
		}
	const temp =
		`${url}?&latitude=${c_data.results[0].latitude}&longitude=${c_data.results[0].longitude}&current=temperature_2m,wind_speed_10m,rain,apparent_temperature`;
	try {
		const res = await fetch(temp);
		const data = await res.json();
		console.log(data)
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
		format('MMMM Do YYYY, h:mm:ss a'));
	$('#temperature').
		html(`${data.current.temperature_2m}${data.current_units.temperature_2m}`);
	$('#feels-like').
		html(`Feels Like: ${data.current.apparent_temperature}${data.current_units.temperature_2m}`);
	$('#wind-speed').
		html(`Wind Speed: ${data.current.wind_speed_10m} ${data.current_units.wind_speed_10m}`);
	$('#rain').
		html(`Rain Amount: ${data.current.rain} ${data.current_units.rain}`);

	$('#weather-icon').
		attr('src',
			`...`);
	$('#weather-info').fadeIn();
}