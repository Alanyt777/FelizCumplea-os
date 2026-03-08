// LISTA DE TUS FOTOS (Cambia estos nombres por tus archivos reales)
const misFotos = ['foto1.jpg.jpeg', 'foto2.jpg.jpeg', 'foto3.jpg.jpeg', 'foto4.jpg.jpeg', 'foto5.jpg.jpeg'];

function abrirCarta() {
    const wrapper = document.querySelector('.envelope-wrapper');
    const musica = document.getElementById('musica');
    
    if (!wrapper.classList.contains('open')) {
        wrapper.classList.add('open');
        musica.play(); 
        iniciarFuegos(); 
        
        // Inicia la lluvia de recuerdos cada 2.5 segundos
        setInterval(crearRecuerdo, 2500);
    }
}

function crearRecuerdo() {
    const contenedor = document.getElementById('contenedor-recuerdos');
    const foto = document.createElement('div');
    foto.className = 'recuerdo';
    
    const ruta = misFotos[Math.floor(Math.random() * misFotos.length)];
    foto.innerHTML = `<img src="${ruta}" onerror="this.parentElement.style.display='none'">`;

    foto.style.left = Math.random() * 85 + '%';
    const rot = (Math.random() - 0.5) * 40;
    foto.style.setProperty('--rot', rot + 'deg');

    if (Math.random() > 0.5) {
        foto.style.top = (Math.random() * 60 + 10) + '%';
        foto.style.animation = "flotarRecuerdo 4s infinite ease-in-out";
        setTimeout(() => { foto.style.opacity = "0.6"; }, 100);
    } else {
        foto.style.animation = `caerRecuerdo ${Math.random() * 6 + 4}s linear forwards`;
    }

    contenedor.appendChild(foto);
    setTimeout(() => { foto.remove(); }, 12000);
}

// Lógica de Fuegos Artificiales
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function iniciarFuegos() {
    const particles = [];
    const colors = ['#ff4d6d', '#ffb3c1', '#ff758f', '#ffffff'];

    function createFirework() {
        const x = Math.random() * canvas.width;
        const y = Math.random() * (canvas.height / 2);
        for (let i = 0; i < 30; i++) {
            particles.push({
                x: x, y: y,
                dx: (Math.random() - 0.5) * 8,
                dy: (Math.random() - 0.5) * 8,
                color: colors[Math.floor(Math.random() * colors.length)],
                life: 100
            });
        }
    }

    function animate() {
        ctx.fillStyle = 'rgba(252, 228, 236, 0.2)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        particles.forEach((p, i) => {
            p.x += p.dx; p.y += p.dy; p.dy += 0.05; p.life--;
            ctx.fillStyle = p.color;
            ctx.beginPath(); ctx.arc(p.x, p.y, 3, 0, Math.PI * 2); ctx.fill();
            if (p.life <= 0) particles.splice(i, 1);
        });
        if (Math.random() < 0.05) createFirework();
        requestAnimationFrame(animate);
    }
    animate();
}