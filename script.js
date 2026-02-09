// ========================== NEXSUS EVOLUTION FUTURE - JAVASCRIPT ========================== //

// ========================== MATRIX ANIMATION ========================== //
const canvas = document.getElementById('matrixCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letters = 'ABCDEFGHIJKLMNOPQRSTUVXYZ0123456789';
const fontSize = 18;
const columns = canvas.width / fontSize;
const drops = [];
const colors = ["#32ff32", "#00ffff"];

for (let x = 0; x < columns; x++) {
    drops[x] = 1;
}

function draw() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.06)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.font = fontSize + 'px monospace';
    
    for (let i = 0; i < drops.length; i++) {
        const text = letters[Math.floor(Math.random() * letters.length)];
        ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}

setInterval(draw, 80);

window.addEventListener('resize', function() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// ========================== MENU HAMBURGER ========================== //
let menuTimeout;

function toggleMenu() {
    const dropdown = document.getElementById('menuDropdown');
    dropdown.classList.toggle('active');
    
    // Auto-hide dopo 13 secondi
    if (dropdown.classList.contains('active')) {
        clearTimeout(menuTimeout);
        menuTimeout = setTimeout(() => {
            dropdown.classList.remove('active');
        }, 13000);
    } else {
        clearTimeout(menuTimeout);
    }
}

function showSection(sectionId) {
    // Nascondi tutte le sezioni
    const sections = document.querySelectorAll('.section, .talk-record-section, .logo-container');
    sections.forEach(section => {
        section.style.display = 'none';
    });
    
    // Mostra la sezione richiesta
    if (sectionId === 'home') {
        // Mostra tutte le sezioni per la home
        sections.forEach(section => {
            section.style.display = 'flex';
        });
        document.querySelector('.logo-container').style.display = 'flex';
    } else {
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.style.display = 'flex';
        }
    }
    
    // Chiudi il menu
    document.getElementById('menuDropdown').classList.remove('active');
    clearTimeout(menuTimeout);
}

// ========================== CHATBOT ALISON AI ========================== //
function openChatbot() {
    document.getElementById('chatbotOverlay').style.display = 'flex';
}

function closeChatbot() {
    document.getElementById('chatbotOverlay').style.display = 'none';
}

function sendChatMessage() {
    const input = document.getElementById('chatbotInput');
    const messages = document.getElementById('chatbotMessages');
    const message = input.value.trim();
    
    if (message) {
        // Aggiungi messaggio utente
        const userMessage = document.createElement('div');
        userMessage.style.cssText = 'color: #fff; padding: 10px; background: rgba(0, 200, 255, 0.2); border-radius: 10px; margin-bottom: 10px; text-align: right;';
        userMessage.textContent = message;
        messages.appendChild(userMessage);
        
        // Simula risposta Alison
        setTimeout(() => {
            const alisonResponse = document.createElement('div');
            alisonResponse.style.cssText = 'color: #2aff40; padding: 10px; background: rgba(42, 255, 64, 0.1); border-radius: 10px; margin-bottom: 10px;';
            alisonResponse.textContent = getAlisonResponse(message);
            messages.appendChild(alisonResponse);
            messages.scrollTop = messages.scrollHeight;
        }, 1000);
        
        input.value = '';
        messages.scrollTop = messages.scrollHeight;
    }
}

function getAlisonResponse(message) {
    const responses = {
        'ciao': 'Ciao! Sono Alison, come posso aiutarti con NEXSUS?',
        'community': 'La Community NEXSUS è un team di aiuto di gruppo per la crescita personale.',
        'academy': 'NEXSUS Academy offre formazione digitale online e offline.',
        'coaching': 'Il Coaching NEXSUS ti aiuta a capire chi sei e quanto vali.',
        'networking': 'Il Networking NEXSUS ti aiuta a superare i tuoi limiti.',
        'prezzi': 'Abbiamo 4 piani: Basic €69, Premium €149, Elite €199, Elegance €249.',
        'contatti': 'Puoi contattarci via WhatsApp al 3474429091 o email evolutionacademy2026@virgilio.it'
    };
    
    const lowerMessage = message.toLowerCase();
    for (let key in responses) {
        if (lowerMessage.includes(key)) {
            return responses[key];
        }
    }
    
    return 'Grazie per la tua domanda! Per informazioni dettagliate contatta la nostra segreteria al 3474429091.';
}

// ========================== FORM E REGISTRAZIONI ========================== //
function openRegistrationForm(type) {
    const formData = {
        community: 'Registrazione Community NEXSUS',
        academy: 'Registrazione Academy NEXSUS',
        coaching: 'Registrazione Coaching NEXSUS',
        networking: 'Registrazione Networking NEXSUS'
    };
    
    alert(`${formData[type]}\n\nPer completare la registrazione, contatta:\nWhatsApp: 3474429091\nEmail: evolutionacademy2026@virgilio.it`);
}

function openEmailForm() {
    const email = 'evolutionacademy2026@virgilio.it';
    const subject = 'Contatto da NEXSUS Website';
    const body = 'Ciao, vi contatto dal sito NEXSUS per...';
    
    window.open(`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
}

function openWhatsApp(number) {
    const message = 'Ciao, vi contatto dal sito NEXSUS per informazioni.';
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`);
}

// ========================== SISTEMA CARRELLO ========================== //
let cart = [];

function addToCart(plan, price) {
    cart.push({ plan: plan.toUpperCase(), price: price });
    alert(`${plan.toUpperCase()} aggiunto al carrello!\nPrezzo: €${price}\n\nPer completare l'acquisto contatta:\nWhatsApp: 3474429091`);
}

// ========================== LINK ESTERNI ========================== //
function openExternalLink(type) {
    const links = {
        facebook: '#',
        instagram: '#',
        tiktok: '#',
        youtube: '#',
        'vinci-premiati': '#'
    };
    
    if (links[type] === '#') {
        alert('Link in configurazione. Contatta 3474429091 per informazioni.');
    } else {
        window.open(links[type], '_blank');
    }
}

// ========================== ADMIN LOGIN ========================== //
function openAdminLogin() {
    const password = prompt('Inserisci la password admin:');
    if (password === 'EVOLUTIONnexsusTEAM2026@') {
        const verification = prompt('Nome dell\'assistente virtuale:');
        if (verification === 'ALISON AI') {
            alert('Admin autorizzato: Giuliano Caratelli\n\nPanel Admin in preparazione...');
        } else {
            alert('Verifica fallita.');
        }
    } else {
        alert('Password errata.');
    }
}

// ========================== INIZIALIZZAZIONE ========================== //
document.addEventListener('DOMContentLoaded', function() {
    // Mostra tutte le sezioni all'avvio
    showSection('home');
    
    // Event listener per input chatbot
    document.getElementById('chatbotInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendChatMessage();
        }
    });
});

// ========================== SERVICE WORKER ========================== //
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registrato con successo');
            })
            .catch(function(err) {
                console.log('ServiceWorker registrazione fallita');
            });
    });
}