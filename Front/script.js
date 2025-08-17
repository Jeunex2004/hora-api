async function obtenerHora() {
try {
const res = await fetch('http://localhost:3000/api/time');
const data = await res.json();
document.getElementById('hora').textContent = data.time;
} catch (error) {
document.getElementById('hora').textContent = 'Error al obtener la hora';
}
}

obtenerHora();

setInterval(obtenerHora, 1000);