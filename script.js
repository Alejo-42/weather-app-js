// Se declaran las variables para la url base, la API_KEY y la diferenia de K°
let urlBase = 'https://api.openweathermap.org/data/2.5/weather'
let api_key = '7f09035390066eedd7b0992983a65be3'
let difKelvin = 273.15
// Se declara una variable para el boton de busqueda y se le añade un evento que
// al hacer clic, si hay una ciudad ingresada en la entrada se ejecute la funcion
let botonBusqueda = document.getElementById('botonBusqueda').addEventListener('click', () => {
    const ciudad = document.getElementById('ciudadEntrada').value
    if (ciudad) {
        fetchDatosClima(ciudad)
    }
})
// La funcion que permite obtener todos los datos
function fetchDatosClima(ciudad) {   
    fetch(`${urlBase}?q=${ciudad}&appid=${api_key}`)
    .then(data => data.json())
    .then(data => mostrarDatosClima(data))
}
// La funcion que permite mostrar en el DOM los datos obtenidos
function mostrarDatosClima(data) {
    // Se declara el contenedor principal
    const divDatosClima = document.getElementById('datosClima')
    divDatosClima.innerHTML = ''
    // Se declaran las variables con la info para mostrar
    const ciudadNombre = data.name
    const paisNombre = data.sys.country
    const temperatura = data.main.temp
    const humedad = data.main.humidity
    const descripcion = data.weather[0].description
    const icono = data.weather[0].icon
    // Se declara el titulo con el nombre de la ciudad y el pais
    const ciudadTitulo = document.createElement('h2')
    ciudadTitulo.textContent = `${ciudadNombre}, ${paisNombre}`
    // Se declara un parrafo donde se coloca la temperatura
    const temperaturaInfo = document.createElement('p')
    temperaturaInfo.textContent = `Temperature is ${Math.floor(temperatura-difKelvin)}°C`
    // Se declara un parrafo donde se coloca la humedad
    const humedadInfo = document.createElement('p')
    humedadInfo.textContent = `Humidity is ${humedad}%`
    // Se declara una imagen representativa de el clima de dicha ciudad
    const iconoInfo = document.createElement('img')
    iconoInfo.src = `https://openweathermap.org/img/wn/${icono}@2x.png`
    // Se declara un parrafo donde se detalla la descripcion meteorologica de dicha ciudad
    const descripcionInfo = document.createElement('p')
    descripcionInfo.textContent = `Meteorological description is ${descripcion}`
    // Se ingresa todos esos datos en el contenedor principal
    divDatosClima.appendChild(ciudadTitulo)
    divDatosClima.appendChild(temperaturaInfo)
    divDatosClima.appendChild(iconoInfo)
    divDatosClima.appendChild(humedadInfo)
    divDatosClima.appendChild(descripcionInfo)
}