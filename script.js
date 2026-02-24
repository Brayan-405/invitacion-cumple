const form = document.getElementById('rsvpForm');
const lista = document.getElementById('lista');
const mensajeConf = document.getElementById('mensajeConfirmacion');

form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const asiste = document.getElementById('asiste').value;
    const mensaje = document.getElementById('mensaje').value;
    
    const confirmacion = {
        nombre,
        email,
        asiste,
        mensaje,
        timestamp: new Date().toLocaleString()
    };
    
    // Guardar en LocalStorage
    let asistencias = JSON.parse(localStorage.getItem('asistencias')) || [];
    asistencias.push(confirmacion);
    localStorage.setItem('asistencias', JSON.stringify(asistencias));
    
    mensajeConf.innerHTML = '¡Gracias por confirmar! 🎉';
    mensajeConf.style.color = 'green';
    form.reset();
    
    mostrarAsistencias();
});

function mostrarAsistencias() {
    const asistencias = JSON.parse(localStorage.getItem('asistencias')) || [];
    lista.innerHTML = '';
    
    asistencias.forEach((a, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <strong>${a.nombre}</strong> - ${a.asiste === 'si' ? '✅ Asiste' : '❌ No asiste'}<br>
            <small>${a.timestamp}</small>
            ${a.mensaje ? `<br><em>${a.mensaje}</em>` : ''}
        `;
        lista.appendChild(li);
    });
}

// Cargar al inicio
mostrarAsistencias();
