// Variables globales para el reproductor de YouTube
let player;
let isPlaying = false;

// Función para inicializar la portada del sobre
function initEnvelopeCover() {
    const cover = document.getElementById('cover');
    const mainContent = document.getElementById('main-content');
    
    cover.addEventListener('click', function() {
        // Agregar clase de apertura para animación
        cover.classList.add('open');
        
        // Reproducir sonido de papel (opcional)
        playPaperSound();
        
        // Esperar a que termine la animación y mostrar el contenido principal
        setTimeout(function() {
            cover.classList.add('hidden');
            mainContent.classList.remove('hidden');
            
            // Iniciar confeti después de abrir el sobre
            createConfetti();
            
            // Iniciar música automáticamente (opcional)
            setTimeout(function() {
                if (player && player.playVideo) {
                    player.playVideo();
                    document.getElementById('playBtn').disabled = true;
                    document.getElementById('pauseBtn').disabled = false;
                    document.getElementById('stopBtn').disabled = false;
                }
            }, 1000);
        }, 1000);
    });
}

// Sonido de papel al abrir el sobre (efecto opcional)
function playPaperSound() {
    // Crear un sonido simple de papel
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(200, audioContext.currentTime + 0.3);
    
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
    
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.3);
}

// Crear confeti
function createConfetti() {
    const container = document.getElementById('confetti-container');
    const colors = ['#ff9a9e', '#fad0c4', '#a18cd1', '#fbc2eb', '#8ec5fc'];
    
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.animationDelay = Math.random() * 5 + 's';
        confetti.style.animationDuration = (Math.random() * 3 + 3) + 's';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.width = (Math.random() * 10 + 5) + 'px';
        confetti.style.height = confetti.style.width;
        container.appendChild(confetti);
    }
}

// Modal para imágenes
function initImageModal() {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const closeBtn = document.getElementsByClassName('close')[0];
    const galleryItems = document.querySelectorAll('.gallery-item img');

    // Abrir modal al hacer clic en una imagen
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            modal.style.display = 'block';
            modalImg.src = this.src;
            modalImg.alt = this.alt;
        });
    });

    // Cerrar modal al hacer clic en la X
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });

    // Cerrar modal al hacer clic fuera de la imagen
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Cerrar modal con la tecla Escape
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            modal.style.display = 'none';
        }
    });
}

// Función para cargar la API de YouTube
function onYouTubeIframeAPIReady() {
    player = new YT.Player('youtube-player', {
        height: '0',
        width: '0',
        videoId: '5ar42kauTd8', // ID del video de YouTube
        playerVars: {
            'autoplay': 0,
            'controls': 0,
            'disablekb': 1,
            'fs': 0,
            'modestbranding': 1,
            'rel': 0,
            'showinfo': 0
        },
        events: {
            'onReady': onPlayerReady,
            'onStateChange': onPlayerStateChange
        }
    });
}

// Cuando el reproductor está listo
function onPlayerReady(event) {
    console.log('Reproductor de YouTube listo');
    // Configurar volumen inicial (50%)
    event.target.setVolume(50);
    
    // Mostrar controles de música
    document.querySelectorAll('.music-btn').forEach(btn => {
        btn.style.display = 'inline-block';
    });
}

// Controlar cambios de estado del reproductor
function onPlayerStateChange(event) {
    const indicator = document.getElementById('musicIndicator');
    
    if (event.data === YT.PlayerState.PLAYING) {
        isPlaying = true;
        if (indicator) indicator.style.display = 'block';
    } else if (event.data === YT.PlayerState.PAUSED || event.data === YT.PlayerState.ENDED) {
        isPlaying = false;
        if (indicator) indicator.style.display = 'none';
    }
}

// Controlar la música
function initMusicControls() {
    const playBtn = document.getElementById('playBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    const stopBtn = document.getElementById('stopBtn');
    
    // Crear indicador de música
    const musicIndicator = document.createElement('div');
    musicIndicator.id = 'musicIndicator';
    musicIndicator.className = 'music-indicator';
    musicIndicator.innerHTML = '🎵 Música reproduciéndose';
    document.body.appendChild(musicIndicator);
    
    // Reproducir música
    playBtn.addEventListener('click', function() {
        if (player && player.playVideo) {
            player.playVideo();
            playBtn.disabled = true;
            pauseBtn.disabled = false;
            stopBtn.disabled = false;
        }
    });
    
    // Pausar música
    pauseBtn.addEventListener('click', function() {
        if (player && player.pauseVideo) {
            player.pauseVideo();
            playBtn.disabled = false;
            pauseBtn.disabled = true;
            stopBtn.disabled = false;
        }
    });
    
    // Detener música
    stopBtn.addEventListener('click', function() {
        if (player && player.stopVideo) {
            player.stopVideo();
            playBtn.disabled = false;
            pauseBtn.disabled = true;
            stopBtn.disabled = true;
            musicIndicator.style.display = 'none';
        }
    });
    
    // Inicialmente deshabilitar los botones de pausa y stop
    pauseBtn.disabled = true;
    stopBtn.disabled = true;
}

// Control de volumen
function createVolumeControl() {
    const volumeContainer = document.createElement('div');
    volumeContainer.className = 'volume-control';
    volumeContainer.innerHTML = `
        <label for="volumeSlider">Volumen: </label>
        <input type="range" id="volumeSlider" min="0" max="100" value="50">
        <span id="volumeValue">50%</span>
    `;
    
    volumeContainer.style.cssText = `
        text-align: center;
        margin: 15px 0;
        color: #6f42c1;
        font-weight: bold;
    `;
    
    document.querySelector('.music-controls').parentNode.insertBefore(volumeContainer, document.querySelector('.music-controls').nextSibling);
    
    const volumeSlider = document.getElementById('volumeSlider');
    const volumeValue = document.getElementById('volumeValue');
    
    volumeSlider.addEventListener('input', function() {
        const volume = this.value;
        volumeValue.textContent = volume + '%';
        
        if (player && player.setVolume) {
            player.setVolume(volume);
        }
    });
}

// Efecto de escritura para el título
function typeWriter(element, text, speed) {
    let i = 0;
    element.innerHTML = '';
    
    function typing() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(typing, speed);
        }
    }
    
    typing();
}

// Efecto de aparición suave para las secciones
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Aplicar animación a las secciones
    const sections = document.querySelectorAll('.message-section, .gallery, .wishes-section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
}

// Cambiar el título dinámicamente según la hora del día
function updateGreeting() {
    const hour = new Date().getHours();
    const title = document.querySelector('h1');
    let greeting = '¡Feliz Cumpleaños Mamá!';
    
    if (hour >= 5 && hour < 12) {
        greeting = '¡Feliz Cumpleaños Mamá! 🌅';
    } else if (hour >= 12 && hour < 18) {
        greeting = '¡Feliz Cumpleaños Mamá! ☀️';
    } else {
        greeting = '¡Feliz Cumpleaños Mamá! 🌙';
    }
    
    typeWriter(title, greeting, 100);
}

// Inicializar todos los efectos cuando la página cargue
document.addEventListener('DOMContentLoaded', function() {
    initEnvelopeCover();
    initImageModal();
    initScrollAnimations();
    updateGreeting();
    initMusicControls();
    createVolumeControl();
    
    // Ocultar contenido principal inicialmente
    document.getElementById('main-content').classList.add('hidden');
    
    // Ocultar controles de música inicialmente hasta que el reproductor esté listo
    document.querySelectorAll('.music-btn').forEach(btn => {
        btn.style.display = 'none';
    });
    
    // Efecto adicional: cambiar color de fondo gradualmente
    setInterval(function() {
        const hue = Math.floor(Math.random() * 360);
        document.body.style.background = `linear-gradient(135deg, hsl(${hue}, 100%, 85%) 0%, hsl(${hue + 30}, 100%, 90%) 100%)`;
    }, 10000);
});