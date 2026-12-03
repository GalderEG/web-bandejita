// Google Analytics 4
window.dataLayer = window.dataLayer || [];
function gtag() {
    window.dataLayer.push(arguments);
}
gtag('js', new Date());
gtag('config', 'G-8R15RG0VZJ');

// CONFIGURACIÓN
const TELEFONO = "584120767007";
const SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSfR6ILf3cDq51hVw-GBANJ1wpfH5NrKgBgPvaYMAUeSiWLpWUCsCPJIkA5m-Ok1E7NpPtJtLzfAURH/pub?gid=0&single=true&output=csv";

let timerInterval = null;

// Iconos SVG inline (sin dependencias externas ni riesgos de CDN)
const SVG_NS = "http://www.w3.org/2000/svg";
const SVG_ICONS = {
    bullhorn: {
        viewBox: "0 0 512 512",
        d: "M480 32c0-12.9-7.8-24.6-19.8-29.6s-25.7-2.2-34.9 6.9L381.7 53c-48 48-113.1 75-181 75H192 160 64c-35.3 0-64 28.7-64 64v96c0 35.3 28.7 64 64 64l0 128c0 17.7 14.3 32 32 32h64c17.7 0 32-14.3 32-32V352l8.7 0c67.9 0 133 27 181 75l43.6 43.6c9.2 9.2 22.9 11.9 34.9 6.9s19.8-16.6 19.8-29.6V300.4c18.6-8.8 32-32.5 32-60.4s-13.4-51.6-32-60.4V32zm-64 76.7V240 371.3C357.2 317.8 280.5 288 200.7 288H192V192h8.7c79.8 0 156.5-29.8 215.3-83.3z"
    },
    "chevron-down": {
        viewBox: "0 0 512 512",
        d: "M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"
    },
    "chevron-up": {
        viewBox: "0 0 512 512",
        d: "M233.4 105.4c12.5-12.5 32.8-12.5 45.3 0l192 192c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L256 173.3 86.6 342.6c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3l192-192z"
    },
    star: {
        viewBox: "0 0 576 512",
        d: "M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"
    },
    "fire-burner": {
        viewBox: "0 0 512 512",
        d: "M256 0c17.7 0 32 14.3 32 32V64c0 17.7-14.3 32-32 32s-32-14.3-32-32V32c0-17.7 14.3-32 32-32zM128 64c0-17.7 14.3-32 32-32s32 14.3 32 32V96c0 17.7-14.3 32-32 32s-32-14.3-32-32V64zM352 32c17.7 0 32 14.3 32 32V96c0 17.7-14.3 32-32 32s-32-14.3-32-32V64c0-17.7 14.3-32 32-32zM48 160H464c26.5 0 48 21.5 48 48V432c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V208c0-26.5 21.5-48 48-48zm96 144a64 64 0 1 0 0 128 64 64 0 1 0 0-128zm224 0a64 64 0 1 0 0 128 64 64 0 1 0 0-128z"
    },
    stopwatch: {
        viewBox: "0 0 448 512",
        d: "M176 0c-17.7 0-32 14.3-32 32s14.3 32 32 32h16V98.4C92.3 113.8 16 200 16 304c0 114.9 93.1 208 208 208s208-93.1 208-208c0-41.8-12.3-80.7-33.5-113.2l24.1-24.1c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L355.7 143c-28.1-23-62.2-38.8-99.7-44.6V64h16c17.7 0 32-14.3 32-32s-14.3-32-32-32H224 176zm72 192V320c0 13.3-10.7 24-24 24s-24-10.7-24-24V192c0-13.3 10.7-24 24-24s24 10.7 24 24z"
    }
};

function createSvgIcon(name, extraClass = '') {
    const spec = SVG_ICONS[name];
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', spec.viewBox);
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.setAttribute('class', extraClass ? `svg-icon ${extraClass}` : 'svg-icon');

    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', spec.d);
    svg.appendChild(path);
    return svg;
}

// Normaliza texto eliminando diacríticos y espacios sobrantes
function normalizeText(str) {
    return String(str || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim();
}

// Renderizado seguro sin innerHTML: solo permite <b>, <i>, <strong>, <em> y <br> sin atributos
function appendSafeFormattedText(container, text) {
    const str = String(text || '');
    const tokenRegex = /<(\/?)(b|i|strong|em|br)\s*\/?>/gi;
    const stack = [container];
    let lastIndex = 0;
    let match;

    while ((match = tokenRegex.exec(str)) !== null) {
        if (match.index > lastIndex) {
            stack[stack.length - 1].appendChild(
                document.createTextNode(str.slice(lastIndex, match.index))
            );
        }

        const isClosing = match[1] === '/';
        const tag = match[2].toLowerCase();

        if (tag === 'br' && !isClosing) {
            stack[stack.length - 1].appendChild(document.createElement('br'));
        } else if (!isClosing && tag !== 'br') {
            const el = document.createElement(tag);
            stack[stack.length - 1].appendChild(el);
            stack.push(el);
        } else if (isClosing && tag !== 'br') {
            for (let i = stack.length - 1; i > 0; i--) {
                if (stack[i].tagName.toLowerCase() === tag) {
                    stack.length = i;
                    break;
                }
            }
        }
        lastIndex = tokenRegex.lastIndex;
    }

    if (lastIndex < str.length) {
        stack[stack.length - 1].appendChild(document.createTextNode(str.slice(lastIndex)));
    }
}

// Sticky nav con IntersectionObserver (sin listener de scroll ni reflows forzados)
function initStickyNavObserver() {
    const headerEl = document.getElementById('main-header');
    const navEl = document.getElementById('sticky-nav');
    if (!headerEl || !navEl) return;

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        navEl.classList.remove('scrolled-mode');
                    } else {
                        navEl.classList.add('scrolled-mode');
                    }
                });
            },
            { root: null, rootMargin: '-50px 0px 0px 0px', threshold: 0 }
        );
        observer.observe(headerEl);
    }
}

// CAMBIO DE PESTAÑAS Y EVENTO GTAG
function switchTab(tabName) {
    gtag('event', 'cambio_pestana', { 'nombre_pestana': tabName });

    document.querySelectorAll('.view-section').forEach(el => el.classList.remove('active'));
    const targetSection = document.getElementById(tabName);
    if (targetSection) targetSection.classList.add('active');

    document.querySelectorAll('.tab-btn').forEach(el => {
        el.classList.toggle('active', el.dataset.tab === tabName);
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });

    const handleText = document.getElementById('social-handle');
    const groupBandejita = document.getElementById('social-bandejita');
    const groupAngel = document.getElementById('social-angel');

    if (tabName === 'blog') {
        handleText.textContent = "@angelchaconcocinero";
        groupBandejita.classList.remove('active');
        groupAngel.classList.add('active');
    } else {
        handleText.textContent = "@bandejitadelata";
        groupAngel.classList.remove('active');
        groupBandejita.classList.add('active');
    }
}

function irAHorarios() {
    switchTab('inicio');
    setTimeout(() => {
        const el = document.getElementById('anchor-horarios');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 300);
}

function sharePage() {
    gtag('event', 'compartir_pagina', { 'metodo': navigator.share ? 'Nativo' : 'Portapapeles' });
    if (navigator.share) {
        navigator.share({
            title: 'Bandejita de Lata',
            text: 'Nuestro menú y precios | Bandejita de Lata',
            url: 'https://bandejitadelata.com'
        }).catch(console.error);
    } else if (navigator.clipboard) {
        navigator.clipboard.writeText('https://bandejitadelata.com')
            .then(() => alert('¡Enlace copiado al portapapeles!'))
            .catch(console.error);
    }
}

function toggleBlogCard(card) {
    const wrapper = card.querySelector('.blog-text-wrapper');
    const btn = card.querySelector('.read-more-btn');
    const tituloBlog = card.querySelector('.blog-title').textContent;

    if (wrapper.classList.contains('collapsed')) {
        wrapper.classList.remove('collapsed');
        wrapper.classList.add('expanded');
        btn.replaceChildren(
            document.createTextNode('Leer menos '),
            createSvgIcon('chevron-up')
        );
        gtag('event', 'leer_blog', { 'titulo': tituloBlog });
    } else {
        wrapper.classList.remove('expanded');
        wrapper.classList.add('collapsed');
        btn.replaceChildren(
            document.createTextNode('Leer historia completa '),
            createSvgIcon('chevron-down')
        );

        setTimeout(() => {
            const navHeight = document.getElementById('sticky-nav').offsetHeight;
            const cardPosition = card.getBoundingClientRect().top + window.scrollY;
            const offset = cardPosition - navHeight - 20;
            window.scrollTo({ top: offset, behavior: 'smooth' });
        }, 100);
    }
}

function toggleNews(header) {
    const wrapper = header.parentElement;
    const body = wrapper.querySelector('.news-body');
    const oldArrow = header.querySelector('.arrow');
    const willOpen = !body.classList.contains('open');

    body.classList.toggle('open', willOpen);
    if (oldArrow) {
        const newArrow = createSvgIcon(willOpen ? 'chevron-up' : 'chevron-down', 'arrow');
        oldArrow.replaceWith(newArrow);
    }
}

function parseCSV(text) {
    const filas = [];
    let filaActual = [];
    let celda = "";
    let enComillas = false;
    const cleanText = text.charCodeAt(0) === 0xFEFF ? text.slice(1) : text;

    for (let i = 0; i < cleanText.length; i++) {
        const char = cleanText[i];
        const nextChar = cleanText[i + 1];
        if (char === '"') {
            if (enComillas && nextChar === '"') {
                celda += '"';
                i++;
            } else {
                enComillas = !enComillas;
            }
        } else if (char === ',' && !enComillas) {
            filaActual.push(celda);
            celda = "";
        } else if (char === '\n' && !enComillas) {
            filaActual.push(celda);
            filas.push(filaActual);
            filaActual = [];
            celda = "";
        } else if (char !== '\r') {
            celda += char;
        }
    }
    if (celda || filaActual.length > 0) {
        filaActual.push(celda);
        filas.push(filaActual);
    }
    return filas;
}

// Zona horaria oficial America/Caracas mediante Intl.DateTimeFormat
function getVenezuelaDate() {
    const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Caracas',
        hourCycle: 'h23',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
    const parts = {};
    for (const part of formatter.formatToParts(new Date())) {
        if (part.type !== 'literal') {
            parts[part.type] = parseInt(part.value, 10);
        }
    }
    return new Date(
        parts.year,
        parts.month - 1,
        parts.day,
        parts.hour,
        parts.minute,
        parts.second
    );
}

function checkEstadoTienda(filasHorario) {
    const diasSemana = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado'];
    const hoy = getVenezuelaDate();
    const diaHoyIndex = hoy.getDay();

    let estado = 'CERRADO';
    let fechaAperturaFutura = null;
    let esDiaLaborable = false;

    for (let i = 0; i < filasHorario.length; i++) {
        const fila = filasHorario[i];
        const rangoDias = normalizeText(fila[0]);
        const rangoHoras = String(fila[1] || '').trim();
        const rangoHorasUpper = rangoHoras.toUpperCase();

        if (rangoHorasUpper.includes('CERRADO') || rangoHorasUpper.includes('DESCANSO')) continue;

        const diasAplica = [];
        if (rangoDias.includes(' a ') || rangoDias.includes('-')) {
            const partes = rangoDias.split(/-| a /).map(d => d.trim().slice(0, 3));
            if (partes.length === 2) {
                const inicioIdx = diasSemana.findIndex(d => d.startsWith(partes[0]));
                const finIdx = diasSemana.findIndex(d => d.startsWith(partes[1]));
                if (inicioIdx !== -1 && finIdx !== -1) {
                    if (inicioIdx <= finIdx) {
                        for (let j = inicioIdx; j <= finIdx; j++) diasAplica.push(j);
                    } else {
                        for (let j = inicioIdx; j <= 6; j++) diasAplica.push(j);
                        for (let j = 0; j <= finIdx; j++) diasAplica.push(j);
                    }
                }
            }
        } else if (rangoDias.includes(',')) {
            const partes = rangoDias.split(',').map(d => d.trim().slice(0, 3));
            partes.forEach(p => {
                const idx = diasSemana.findIndex(d => d.startsWith(p));
                if (idx !== -1) diasAplica.push(idx);
            });
        } else {
            const idx = diasSemana.findIndex(d => d.startsWith(rangoDias.slice(0, 3)));
            if (idx !== -1) diasAplica.push(idx);
        }

        if (diasAplica.includes(diaHoyIndex)) esDiaLaborable = true;

        const partesHora = rangoHoras.split('-');
        if (partesHora.length > 1) {
            const parseTime = (timeStr, isYesterday = false) => {
                const m = timeStr.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
                if (!m) return null;
                let h = parseInt(m[1], 10);
                const min = parseInt(m[2], 10);
                const ap = m[3].toUpperCase();
                if (ap === 'PM' && h < 12) h += 12;
                if (ap === 'AM' && h === 12) h = 0;

                const d = getVenezuelaDate();
                if (isYesterday) d.setDate(d.getDate() - 1);
                d.setHours(h, min, 0, 0);
                return d;
            };

            [false, true].forEach(isYesterday => {
                const checkDayIndex = isYesterday ? (diaHoyIndex === 0 ? 6 : diaHoyIndex - 1) : diaHoyIndex;

                if (diasAplica.includes(checkDayIndex)) {
                    const inicio = parseTime(partesHora[0], isYesterday);
                    const fin = parseTime(partesHora[1], isYesterday);

                    if (inicio && fin) {
                        if (fin <= inicio) fin.setDate(fin.getDate() + 1);

                        const preOrdenTime = new Date(inicio);
                        preOrdenTime.setHours(inicio.getHours() - 3);

                        if (hoy >= inicio && hoy < fin) {
                            estado = 'ABIERTO';
                        } else if (hoy >= preOrdenTime && hoy < inicio && estado !== 'ABIERTO') {
                            estado = 'PRE_ORDEN';
                            if (!fechaAperturaFutura || inicio < fechaAperturaFutura) {
                                fechaAperturaFutura = inicio;
                            }
                        }
                    }
                }
            });
        }
    }

    if (estado === 'CERRADO' && !esDiaLaborable) {
        estado = 'DIA_NO_LABORABLE';
    }
    return { estado, fechaApertura: fechaAperturaFutura };
}

function startCountdown(targetDate) {
    if (timerInterval) clearInterval(timerInterval);
    const update = () => {
        const display = document.getElementById('countdown');
        if (!display) return;
        const now = getVenezuelaDate().getTime();
        const distance = targetDate.getTime() - now;
        if (distance < 0) {
            clearInterval(timerInterval);
            location.reload();
            return;
        }
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        display.textContent =
            (hours < 10 ? "0" + hours : String(hours)) + ":" +
            (minutes < 10 ? "0" + minutes : String(minutes)) + ":" +
            (seconds < 10 ? "0" + seconds : String(seconds));
    };
    update();
    timerInterval = setInterval(update, 1000);
}

// Constructores DOM seguros para cada bloque
function createNewsAccordion(titulo, desc) {
    const accordion = document.createElement('div');
    accordion.className = 'news-accordion';

    const header = document.createElement('div');
    header.className = 'news-header';
    header.setAttribute('role', 'button');
    header.setAttribute('tabindex', '0');

    const titleSpan = document.createElement('span');
    titleSpan.appendChild(createSvgIcon('bullhorn', 'icon-green'));
    titleSpan.appendChild(document.createTextNode(' ' + titulo));

    header.appendChild(titleSpan);
    header.appendChild(createSvgIcon('chevron-down', 'arrow'));

    header.addEventListener('click', () => toggleNews(header));
    header.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleNews(header);
        }
    });

    const body = document.createElement('div');
    body.className = 'news-body';

    const content = document.createElement('div');
    content.className = 'news-content';
    appendSafeFormattedText(content, desc);

    body.appendChild(content);
    accordion.appendChild(header);
    accordion.appendChild(body);
    return accordion;
}

function createHourItem(dias, horas) {
    const item = document.createElement('div');
    item.className = 'hours-item';

    const spanDias = document.createElement('span');
    spanDias.style.fontWeight = '600';
    spanDias.style.color = 'var(--blue)';
    spanDias.textContent = dias;

    const spanHoras = document.createElement('span');
    spanHoras.style.fontSize = '0.9rem';
    spanHoras.textContent = horas;

    item.appendChild(spanDias);
    item.appendChild(spanHoras);
    return item;
}

function createReviewCard(autor, estrellas, desc) {
    const card = document.createElement('div');
    card.className = 'review-card';

    const header = document.createElement('div');
    header.className = 'review-header';

    const authorEl = document.createElement('div');
    authorEl.className = 'review-author';
    authorEl.textContent = autor;

    const starsEl = document.createElement('div');
    starsEl.className = 'review-stars';
    starsEl.textContent = estrellas;

    header.appendChild(authorEl);
    header.appendChild(starsEl);

    const textEl = document.createElement('p');
    textEl.className = 'review-text';
    textEl.textContent = `"${desc}"`;

    card.appendChild(header);
    card.appendChild(textEl);
    return card;
}

function createBlogCard(fecha, titulo, desc) {
    const card = document.createElement('div');
    card.className = 'blog-card';
    card.addEventListener('click', () => toggleBlogCard(card));

    const dateEl = document.createElement('span');
    dateEl.className = 'blog-date';
    dateEl.textContent = fecha;

    const titleEl = document.createElement('h3');
    titleEl.className = 'blog-title';
    titleEl.textContent = titulo;

    const wrapper = document.createElement('div');
    wrapper.className = 'blog-text-wrapper collapsed';

    const content = document.createElement('div');
    content.className = 'blog-content';
    appendSafeFormattedText(content, desc);
    wrapper.appendChild(content);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'read-more-btn';
    btn.appendChild(document.createTextNode('Leer historia completa '));
    btn.appendChild(createSvgIcon('chevron-down'));

    card.appendChild(dateEl);
    card.appendChild(titleEl);
    card.appendChild(wrapper);
    card.appendChild(btn);
    return card;
}

function createDishCard(plato, delaySeconds = null) {
    const card = document.createElement('div');
    card.className = plato.destacado ? 'card destacado' : 'card';

    if (delaySeconds !== null) {
        card.style.animation = 'fadeUp 0.5s ease-out forwards';
        card.style.animationDelay = `${delaySeconds}s`;
        card.style.opacity = '0';
    } else {
        card.style.opacity = '1';
    }

    if (plato.destacado) {
        const badge = document.createElement('div');
        badge.className = 'badge-rec';
        badge.appendChild(createSvgIcon('star'));
        badge.appendChild(document.createTextNode(' Recomendado'));
        card.appendChild(badge);
    }

    const info = document.createElement('div');
    info.className = 'info';

    const dishName = document.createElement('div');
    dishName.className = 'dish-name';
    dishName.textContent = plato.nombre;

    const dishDesc = document.createElement('p');
    dishDesc.className = 'dish-desc';
    dishDesc.textContent = plato.desc;

    info.appendChild(dishName);
    info.appendChild(dishDesc);

    const priceContainer = document.createElement('div');
    priceContainer.className = 'price-container';

    const pricePill = document.createElement('div');
    pricePill.className = 'price-pill';
    pricePill.textContent = `${plato.simbolo}${plato.precio}`;
    priceContainer.appendChild(pricePill);

    if (plato.cantidad > 0) {
        const isLowStock = plato.cantidad <= 5;
        const stockLabel = document.createElement('div');
        stockLabel.className = `stock-label ${isLowStock ? 'stock-alert' : 'stock-normal'}`;
        stockLabel.textContent = isLowStock
            ? `¡Solo quedan ${plato.cantidad}!`
            : `Disponibles: ${plato.cantidad}`;
        priceContainer.appendChild(stockLabel);
    }

    card.appendChild(info);
    card.appendChild(priceContainer);
    return card;
}

function formatPrice(precioRaw, modoMoneda, tasaBCV) {
    const limpio = precioRaw.replace('$', '').replace(',', '.');
    const precioUSD = parseFloat(limpio);

    if (isNaN(precioUSD)) {
        return { precio: precioRaw, simbolo: '$' };
    }

    if (modoMoneda === 'usd') {
        let precioFinal = precioUSD.toFixed(2);
        if (precioFinal.endsWith('.00')) precioFinal = precioFinal.slice(0, -3);
        return { precio: precioFinal, simbolo: '$' };
    }

    if (modoMoneda === 'cop') {
        const montoCOP = Math.round(precioUSD * tasaBCV);
        return {
            precio: montoCOP.toLocaleString('en-US', { maximumFractionDigits: 0 }),
            simbolo: 'COP '
        };
    }

    return {
        precio: (precioUSD * tasaBCV).toFixed(2),
        simbolo: 'Bs '
    };
}

async function cargarTodo() {
    try {
        const cacheBuster = Math.floor(Date.now() / 300000);
        const sheetResponse = await fetch(SHEET_CSV_URL + '&t=' + cacheBuster);
        if (!sheetResponse.ok) {
            throw new Error(`HTTP ${sheetResponse.status}`);
        }
        const csvData = await sheetResponse.text();
        const filas = parseCSV(csvData);

        let tasaBCV = 0;
        try {
            if (filas.length > 1 && filas[1].length > 8) {
                const valorCelda = filas[1][8];
                if (valorCelda) {
                    tasaBCV = parseFloat(valorCelda.replace(',', '.').trim());
                }
            }
        } catch (e) {
            console.error("Error leyendo tasa manual:", e);
        }

        if (!tasaBCV || isNaN(tasaBCV)) {
            console.warn("No se encontró tasa en I2, usando 1 por defecto");
            tasaBCV = 1;
        }

        let modoMoneda = 'bs';
        if (filas.length > 1 && filas[1].length > 6) {
            const celdaG2 = filas[1][6];
            if (celdaG2) {
                const configSheet = celdaG2.trim().toLowerCase();
                if (configSheet === 'usd') modoMoneda = 'usd';
                else if (configSheet === 'cop') modoMoneda = 'cop';
                else if (configSheet === 'bs') modoMoneda = 'bs';
            }
        }

        const statusMsg = document.getElementById('status-msg');
        if (statusMsg) {
            const mensajesCarga = ["Afilando cuchillos...", "Probando la salsa...", "Horneando ideas...", "Sirviendo la mesa..."];
            statusMsg.textContent = mensajesCarga[Math.floor(Math.random() * mensajesCarga.length)];
        }

        const menuContainer = document.getElementById('menu-content');
        const hoursContainer = document.getElementById('hours-content');
        const reviewsContainer = document.getElementById('reviews-container');
        const reviewsBox = document.getElementById('reviews-box');
        const blogContainer = document.getElementById('blog-content');

        const noticiasNodes = [];
        const horariosNodes = [];
        const reviewsNodes = [];
        const blogNodes = [];

        const menuPorCategoria = {};
        const ordenCategorias = [];
        const filasHorarios = [];

        filas.forEach((fila, index) => {
            if (index === 0) return;

            const nombre = fila[0] ? fila[0].trim() : '';
            const desc = fila[1] ? fila[1].trim() : '';
            const precioRaw = fila[2] ? fila[2].trim() : '0';
            const categoria = fila[3] ? fila[3].trim() : 'Otros';
            const disponible = fila[4] ? normalizeText(fila[4]) : '';
            const destacado = fila[5] ? normalizeText(fila[5]) : '';
            const cantidadRaw = fila[7] ? fila[7].trim() : '';
            const cantidad = parseInt(cantidadRaw, 10);

            if (!nombre || disponible !== 'si') return;

            const catNorm = normalizeText(categoria);

            if (catNorm === 'noticias') {
                noticiasNodes.push(createNewsAccordion(nombre, desc));
                return;
            }
            if (catNorm === 'horarios') {
                horariosNodes.push(createHourItem(nombre, desc));
                filasHorarios.push([nombre, desc]);
                return;
            }
            if (catNorm === 'testimonios') {
                reviewsNodes.push(createReviewCard(nombre, fila[2] ? fila[2].trim() : '', desc));
                return;
            }
            if (catNorm === 'blog') {
                blogNodes.push(createBlogCard(fila[2] ? fila[2].trim() : '', nombre, desc));
                return;
            }

            const { precio, simbolo } = formatPrice(precioRaw, modoMoneda, tasaBCV);

            if (!menuPorCategoria[categoria]) {
                menuPorCategoria[categoria] = [];
                ordenCategorias.push(categoria);
            }
            menuPorCategoria[categoria].push({
                nombre,
                desc,
                precio,
                simbolo,
                destacado: destacado === 'si',
                cantidad: !isNaN(cantidad) && cantidad > 0 ? cantidad : 0
            });
        });

        if (horariosNodes.length > 0) {
            hoursContainer.replaceChildren(...horariosNodes);
        } else {
            const emptyHours = document.createElement('p');
            emptyHours.className = 'empty-state';
            emptyHours.textContent = 'Consultar WhatsApp';
            hoursContainer.replaceChildren(emptyHours);
        }

        if (reviewsNodes.length > 0) {
            reviewsContainer.replaceChildren(...reviewsNodes);
            reviewsBox.style.display = 'block';
        }

        if (blogNodes.length > 0) {
            blogContainer.replaceChildren(...blogNodes);
        }

        const datosTienda = checkEstadoTienda(filasHorarios);
        const estado = datosTienda.estado;

        const menuFragment = document.createDocumentFragment();
        noticiasNodes.forEach(node => menuFragment.appendChild(node));

        if (estado === 'CERRADO' || estado === 'DIA_NO_LABORABLE') {
            let tituloCierre = "Fogones Apagados por Hoy";
            let mensajeCierre = "Nuestro servicio ha finalizado. Estamos preparando los ingredientes más frescos para mañana. ¡Te esperamos!";
            if (estado === 'DIA_NO_LABORABLE') {
                tituloCierre = "Hoy Descansamos";
                mensajeCierre = "Hoy los fogones descansan para recargar energías y volver con más sabor. ¡Nos vemos en nuestro próximo día de servicio!";
            }

            const closedState = document.createElement('div');
            closedState.className = 'closed-state';
            closedState.appendChild(createSvgIcon('fire-burner', 'closed-icon'));

            const closedTitle = document.createElement('h2');
            closedTitle.className = 'closed-title';
            closedTitle.textContent = tituloCierre;

            const closedText = document.createElement('p');
            closedText.className = 'closed-text';
            closedText.textContent = mensajeCierre;

            const closedBtn = document.createElement('button');
            closedBtn.type = 'button';
            closedBtn.className = 'closed-btn';
            closedBtn.textContent = 'Ver Horarios';
            closedBtn.addEventListener('click', irAHorarios);

            closedState.appendChild(closedTitle);
            closedState.appendChild(closedText);
            closedState.appendChild(closedBtn);
            menuFragment.appendChild(closedState);

            const postresCat = ordenCategorias.find(c => normalizeText(c) === 'postres');
            if (postresCat && menuPorCategoria[postresCat]) {
                const postresHeader = document.createElement('div');
                postresHeader.style.textAlign = 'center';
                postresHeader.style.margin = '40px 0 20px 0';

                const h3 = document.createElement('h3');
                h3.style.color = 'var(--blue)';
                h3.style.fontSize = '1.2rem';
                h3.style.marginBottom = '5px';
                h3.textContent = '🍰 Nuestros postres siguen disponibles 🧁';

                const p = document.createElement('p');
                p.style.fontSize = '0.9rem';
                p.style.color = '#666';
                p.textContent = 'Aunque la cocina cerró, nuestra vitrina de postres sigue activa:';

                postresHeader.appendChild(h3);
                postresHeader.appendChild(p);
                menuFragment.appendChild(postresHeader);

                menuPorCategoria[postresCat].forEach(plato => {
                    menuFragment.appendChild(createDishCard(plato));
                });
            }
        } else {
            if (estado === 'PRE_ORDEN' && datosTienda.fechaApertura) {
                const horaStr = datosTienda.fechaApertura.toLocaleTimeString('es-VE', {
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: true
                });

                const banner = document.createElement('div');
                banner.className = 'pre-order-banner';

                const preTitle = document.createElement('span');
                preTitle.className = 'pre-order-title';
                const swIcon = createSvgIcon('stopwatch');
                swIcon.style.marginRight = '5px';
                preTitle.appendChild(swIcon);
                preTitle.appendChild(document.createTextNode(' Calentando Fogones'));

                const countdown = document.createElement('span');
                countdown.className = 'countdown-timer';
                countdown.id = 'countdown';
                countdown.textContent = '00:00:00';

                const preMsg = document.createElement('p');
                preMsg.className = 'pre-order-msg';
                preMsg.textContent = `Puedes ir apartando tu pedido. Empezamos a cocinar a las ${horaStr}`;

                banner.appendChild(preTitle);
                banner.appendChild(countdown);
                banner.appendChild(preMsg);
                menuFragment.appendChild(banner);
            }

            if (ordenCategorias.length === 0) {
                const emptyWrap = document.createElement('div');
                emptyWrap.style.textAlign = 'center';
                emptyWrap.style.padding = '40px';
                const emptyP = document.createElement('p');
                emptyP.textContent = 'No hay platos disponibles en este momento.';
                emptyWrap.appendChild(emptyP);
                menuFragment.appendChild(emptyWrap);
            } else {
                ordenCategorias.forEach(cat => {
                    const platos = menuPorCategoria[cat];
                    platos.sort((a, b) => {
                        if (a.destacado && !b.destacado) return -1;
                        if (!a.destacado && b.destacado) return 1;
                        return a.nombre.localeCompare(b.nombre);
                    });

                    const catTitle = document.createElement('h2');
                    catTitle.className = 'category-title';
                    catTitle.textContent = cat;
                    menuFragment.appendChild(catTitle);

                    platos.forEach((plato, i) => {
                        const delay = Math.min(i * 0.05, 0.5);
                        menuFragment.appendChild(createDishCard(plato, delay));
                    });
                });
            }
        }

        menuContainer.replaceChildren(menuFragment);

        if (estado === 'PRE_ORDEN' && datosTienda.fechaApertura) {
            startCountdown(datosTienda.fechaApertura);
        }
    } catch (error) {
        console.error(error);
        const menuContent = document.getElementById('menu-content');
        if (!menuContent) return;

        const errBox = document.createElement('div');
        errBox.style.textAlign = 'center';
        errBox.style.padding = '40px';

        const p1 = document.createElement('p');
        p1.textContent = 'Ups, hubo un problema cargando el menú.';

        const p2 = document.createElement('p');
        p2.style.fontSize = '0.8rem';
        p2.style.color = 'red';
        p2.textContent = `Error: ${error.message}`;

        const retryBtn = document.createElement('button');
        retryBtn.type = 'button';
        retryBtn.textContent = 'Reintentar';
        retryBtn.style.padding = '10px 20px';
        retryBtn.style.background = 'var(--blue)';
        retryBtn.style.color = 'white';
        retryBtn.style.border = 'none';
        retryBtn.style.borderRadius = '5px';
        retryBtn.style.marginTop = '10px';
        retryBtn.style.cursor = 'pointer';
        retryBtn.addEventListener('click', () => location.reload());

        errBox.appendChild(p1);
        errBox.appendChild(p2);
        errBox.appendChild(retryBtn);
        menuContent.replaceChildren(errBox);
    }
}

function initEventListeners() {
    initStickyNavObserver();

    // Pestañas de navegación
    document.querySelectorAll('.tab-btn[data-tab]').forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Enlace de WhatsApp dinámico
    const params = new URLSearchParams(window.location.search);
    const origen = params.get('origen') || 'web';
    const whatsappBtn = document.getElementById('whatsapp-btn');
    if (whatsappBtn) {
        whatsappBtn.href = `https://wa.me/${TELEFONO}?text=${encodeURIComponent("Hola Ángel, vengo de " + origen + " y quisiera hacer un pedido.")}`;
        whatsappBtn.addEventListener('click', () => {
            gtag('event', 'iniciar_pedido', { 'event_category': 'ventas', 'metodo': 'Boton WhatsApp' });
        });
    }

    // Tracking de redes sociales y botones de compartir
    document.querySelectorAll('[data-track-event]').forEach(el => {
        el.addEventListener('click', () => {
            const eventName = el.dataset.trackEvent;
            if (eventName === 'click_social') {
                gtag('event', 'click_social', {
                    'network': el.dataset.network,
                    'perfil': el.dataset.perfil
                });
            } else if (eventName === 'click_ubicacion') {
                gtag('event', 'click_ubicacion', { 'event_category': 'contacto' });
            } else if (eventName === 'click_email') {
                gtag('event', 'click_email', { 'perfil': el.dataset.perfil });
            }
        });
    });

    document.querySelectorAll('[data-action="share"]').forEach(btn => {
        btn.addEventListener('click', sharePage);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    initEventListeners();
    cargarTodo();
});

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').then(() => {
            console.log('ServiceWorker registrado con éxito.');
        }).catch(error => {
            console.log('Fallo al registrar el ServiceWorker: ', error);
        });
    });
}
