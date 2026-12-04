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
let toastTimer = null;
let newsCounter = 0;
let blogCounter = 0;

const VALID_TABS = ['menu', 'inicio', 'blog'];
const TAB_TITLES = {
    inicio: 'La Casa | Bandejita De Lata',
    menu: 'Bandejita De Lata | Cocina de Autor y Delivery en San Cristóbal',
    blog: 'Aguamiel Con Leche — Blog | Bandejita De Lata'
};

function prefersReducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.remove('show');
    }, 2800);
}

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

function normalizeText(str) {
    return String(str || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim();
}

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

function switchTab(tabName, { updateHash = true, scrollTop = true, track = true } = {}) {
    const targetTab = VALID_TABS.includes(tabName) ? tabName : 'menu';
    if (track) {
        gtag('event', 'cambio_pestana', { 'nombre_pestana': targetTab });
    }

    document.body.dataset.tab = targetTab;

    document.querySelectorAll('.view-section').forEach(el => {
        const isActive = el.id === targetTab;
        el.classList.toggle('active', isActive);
        el.hidden = !isActive;
    });

    document.querySelectorAll('.tab-btn').forEach(el => {
        const isActive = el.dataset.tab === targetTab;
        el.classList.toggle('active', isActive);
        el.setAttribute('aria-selected', String(isActive));
        el.setAttribute('tabindex', isActive ? '0' : '-1');
    });

    document.title = TAB_TITLES[targetTab];

    const bandBlogBtnLabel = document.querySelector('#band-blog-btn span');
    if (bandBlogBtnLabel) {
        bandBlogBtnLabel.textContent = targetTab === 'blog' ? 'Explorar La Carta' : 'Leer las historias';
    }

    if (updateHash) {
        const nextHash = `#${targetTab}`;
        if (window.location.hash !== nextHash) {
            history.replaceState(null, '', nextHash);
        }
    }

    if (scrollTop) {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }

    const handleText = document.getElementById('social-handle');
    const groupBandejita = document.getElementById('social-bandejita');
    const groupAngel = document.getElementById('social-angel');

    if (handleText && groupBandejita && groupAngel) {
        if (targetTab === 'blog') {
            handleText.textContent = "@angelchaconcocinero";
            groupBandejita.classList.remove('active');
            groupAngel.classList.add('active');
        } else {
            handleText.textContent = "@bandejitadelata";
            groupAngel.classList.remove('active');
            groupBandejita.classList.add('active');
        }
    }
}

function irAHorarios() {
    switchTab('inicio', { scrollTop: false });
    setTimeout(() => {
        const el = document.getElementById('anchor-horarios');
        if (el) el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }, 100);
}

function sharePage() {
    const isBlog = document.getElementById('blog')?.classList.contains('active');
    const shareData = isBlog
        ? {
            title: 'Aguamiel Con Leche | Ángel Chacón',
            text: 'Reflexiones de un cocinero | Bandejita De Lata',
            url: 'https://bandejitadelata.com/#blog'
        }
        : {
            title: 'Bandejita De Lata',
            text: 'Nuestro menú y precios | Bandejita De Lata',
            url: 'https://bandejitadelata.com/'
        };

    gtag('event', 'compartir_pagina', { 'metodo': navigator.share ? 'Nativo' : 'Portapapeles' });
    if (navigator.share) {
        navigator.share(shareData).catch((err) => {
            if (err && err.name !== 'AbortError') console.error(err);
        });
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareData.url)
            .then(() => showToast('Enlace copiado al portapapeles'))
            .catch(() => showToast('Copia este enlace: ' + shareData.url));
    } else {
        showToast('Copia este enlace: ' + shareData.url);
    }
}

function toggleBlogCard(card) {
    const wrapper = card.querySelector('.blog-text-wrapper');
    const btn = card.querySelector('.read-more-btn');
    const tituloBlog = card.querySelector('.blog-title').textContent;
    const willExpand = wrapper.classList.contains('collapsed');

    wrapper.classList.toggle('collapsed', !willExpand);
    wrapper.classList.toggle('expanded', willExpand);
    btn.setAttribute('aria-expanded', String(willExpand));

    if (willExpand) {
        btn.replaceChildren(
            document.createTextNode('Leer menos '),
            createSvgIcon('chevron-up')
        );
        gtag('event', 'leer_blog', { 'titulo': tituloBlog });
    } else {
        btn.replaceChildren(
            document.createTextNode('Leer historia completa '),
            createSvgIcon('chevron-down')
        );

        setTimeout(() => {
            const navHeight = document.getElementById('sticky-nav').offsetHeight;
            const cardPosition = card.getBoundingClientRect().top + window.scrollY;
            const offset = cardPosition - navHeight - 20;
            window.scrollTo({ top: offset, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
        }, 100);
    }
}

function toggleNews(header) {
    const wrapper = header.parentElement;
    const body = wrapper.querySelector('.news-body');
    const oldArrow = header.querySelector('.arrow');
    const willOpen = !body.classList.contains('open');

    body.classList.toggle('open', willOpen);
    body.inert = !willOpen;
    header.setAttribute('aria-expanded', String(willOpen));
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

function createNewsAccordion(titulo, desc) {
    newsCounter += 1;
    const bodyId = `news-body-${newsCounter}`;

    const accordion = document.createElement('div');
    accordion.className = 'news-accordion';

    const header = document.createElement('button');
    header.type = 'button';
    header.className = 'news-header';
    header.setAttribute('aria-expanded', 'false');
    header.setAttribute('aria-controls', bodyId);

    const titleSpan = document.createElement('span');
    titleSpan.appendChild(createSvgIcon('bullhorn', 'icon-green'));
    titleSpan.appendChild(document.createTextNode(' ' + titulo));

    header.appendChild(titleSpan);
    header.appendChild(createSvgIcon('chevron-down', 'arrow'));
    header.addEventListener('click', () => toggleNews(header));

    const body = document.createElement('div');
    body.className = 'news-body';
    body.id = bodyId;
    body.inert = true;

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
    spanDias.className = 'hours-days';
    spanDias.textContent = dias;

    const spanHoras = document.createElement('span');
    spanHoras.className = 'hours-time';
    spanHoras.textContent = horas;

    item.appendChild(spanDias);
    item.appendChild(spanHoras);
    return item;
}

function createReviewCard(autor, estrellasRaw, desc) {
    const card = document.createElement('article');
    card.className = 'review-card';

    const top = document.createElement('div');

    const starMatches = String(estrellasRaw || '').match(/★/g);
    const starCount = starMatches ? Math.min(Math.max(starMatches.length, 1), 5) : 5;
    const starsEl = document.createElement('div');
    starsEl.className = 'review-stars';
    starsEl.setAttribute('aria-label', `${starCount} de 5 estrellas`);
    for (let i = 0; i < starCount; i++) {
        starsEl.appendChild(createSvgIcon('star'));
    }

    const textEl = document.createElement('blockquote');
    textEl.className = 'review-text';
    textEl.textContent = `«${desc}»`;

    top.appendChild(starsEl);
    top.appendChild(textEl);

    const authorEl = document.createElement('cite');
    authorEl.className = 'review-author';
    authorEl.textContent = autor;

    card.appendChild(top);
    card.appendChild(authorEl);
    return card;
}

function createBlogCard(fecha, titulo, desc) {
    blogCounter += 1;
    const bodyId = `blog-body-${blogCounter}`;

    const card = document.createElement('article');
    card.className = 'blog-card';

    const dateEl = document.createElement('span');
    dateEl.className = 'blog-date';
    dateEl.textContent = fecha;

    const titleEl = document.createElement('h3');
    titleEl.className = 'blog-title';
    titleEl.textContent = titulo;

    const wrapper = document.createElement('div');
    wrapper.className = 'blog-text-wrapper collapsed';
    wrapper.id = bodyId;

    const content = document.createElement('div');
    content.className = 'blog-content';
    appendSafeFormattedText(content, desc);
    wrapper.appendChild(content);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'read-more-btn';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', bodyId);
    btn.appendChild(document.createTextNode('Leer historia completa '));
    btn.appendChild(createSvgIcon('chevron-down'));

    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleBlogCard(card);
    });
    card.addEventListener('click', () => {
        if (window.getSelection && window.getSelection().toString().length > 0) return;
        toggleBlogCard(card);
    });

    card.appendChild(dateEl);
    card.appendChild(titleEl);
    card.appendChild(wrapper);
    card.appendChild(btn);
    return card;
}

function createDishCard(plato, delaySeconds = null) {
    const item = document.createElement('article');
    item.className = 'dish-item';

    if (delaySeconds !== null) {
        item.classList.add('card-enter');
        item.style.setProperty('--enter-delay', `${delaySeconds}s`);
    }

    const top = document.createElement('div');
    top.className = 'dish-top';

    const titleWrap = document.createElement('div');
    titleWrap.className = 'dish-title-wrap';

    const dishName = document.createElement('span');
    dishName.className = 'dish-name';
    dishName.textContent = plato.nombre;
    titleWrap.appendChild(dishName);

    if (plato.destacado) {
        const recTag = document.createElement('span');
        recTag.className = 'dish-tag dish-tag--rec';
        recTag.textContent = 'Especialidad';
        titleWrap.appendChild(recTag);
    }

    if (plato.cantidad > 0 && plato.cantidad <= 5) {
        const lowTag = document.createElement('span');
        lowTag.className = 'dish-tag dish-tag--low';
        lowTag.textContent = `Últimas ${plato.cantidad}`;
        titleWrap.appendChild(lowTag);
    }

    const priceEl = document.createElement('span');
    priceEl.className = 'dish-price';
    priceEl.textContent = `${plato.simbolo}${plato.precio}`;

    top.appendChild(titleWrap);
    top.appendChild(priceEl);
    item.appendChild(top);

    if (plato.desc) {
        const descEl = document.createElement('p');
        descEl.className = 'dish-desc';
        descEl.textContent = plato.desc;
        item.appendChild(descEl);
    }

    if (plato.cantidad > 5) {
        const stockEl = document.createElement('p');
        stockEl.className = 'dish-stock-note';
        stockEl.textContent = `Disponibles: ${plato.cantidad}`;
        item.appendChild(stockEl);
    }

    return item;
}

function renderMenuCategorySection(titleText, platos, withStagger = false) {
    const section = document.createElement('section');
    section.className = 'menu-category';

    const catTitle = document.createElement('h2');
    catTitle.className = 'category-title';
    catTitle.textContent = titleText;
    section.appendChild(catTitle);

    const grid = document.createElement('div');
    grid.className = 'menu-grid';

    platos.forEach((plato, i) => {
        const delay = withStagger ? Math.min(i * 0.04, 0.4) : null;
        grid.appendChild(createDishCard(plato, delay));
    });

    section.appendChild(grid);
    return section;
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

function truncateQuote(text, maxLen = 170) {
    const clean = String(text || '').trim();
    if (clean.length <= maxLen) return clean;
    const sliced = clean.slice(0, maxLen).replace(/\s+\S*$/, '');
    return `${sliced}…`;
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
        const newsBox = document.getElementById('news-box');
        const newsContent = document.getElementById('news-content');
        const heroSchedule = document.getElementById('hero-schedule');

        const noticiasData = [];
        const horariosNodes = [];
        const reviewsData = [];
        const blogData = [];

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
                noticiasData.push({ nombre, desc });
                return;
            }
            if (catNorm === 'horarios') {
                horariosNodes.push(createHourItem(nombre, desc));
                filasHorarios.push([nombre, desc]);
                return;
            }
            if (catNorm === 'testimonios') {
                reviewsData.push({
                    autor: nombre,
                    estrellas: fila[2] ? fila[2].trim() : '',
                    desc
                });
                return;
            }
            if (catNorm === 'blog') {
                blogData.push({
                    fecha: fila[2] ? fila[2].trim() : '',
                    titulo: nombre,
                    desc
                });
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
            if (heroSchedule) {
                heroSchedule.textContent = filasHorarios.map(([d, h]) => `${d} · ${h}`).join(' / ');
            }
        } else {
            const emptyHours = document.createElement('p');
            emptyHours.className = 'empty-state';
            emptyHours.textContent = 'Consultar por WhatsApp';
            hoursContainer.replaceChildren(emptyHours);
            if (heroSchedule) {
                heroSchedule.textContent = 'Horarios disponibles vía WhatsApp';
            }
        }

        const bandReview = document.getElementById('band-review');
        const featuredQuote = document.getElementById('featured-review-quote');
        const featuredAuthor = document.getElementById('featured-review-author');

        if (reviewsData.length > 0) {
            const reviewsNodes = reviewsData.map(r => createReviewCard(r.autor, r.estrellas, r.desc));
            reviewsContainer.replaceChildren(...reviewsNodes);
            reviewsBox.style.display = 'block';

            if (bandReview && featuredQuote && featuredAuthor) {
                const topReview = reviewsData[0];
                featuredQuote.textContent = `«${truncateQuote(topReview.desc)}»`;
                featuredAuthor.textContent = `— ${topReview.autor}`;
                bandReview.hidden = false;
            }
        } else if (bandReview) {
            bandReview.hidden = true;
        }

        const featuredBlogTitle = document.getElementById('featured-blog-title');
        if (blogData.length > 0) {
            const blogNodes = blogData.map(b => createBlogCard(b.fecha, b.titulo, b.desc));
            blogContainer.replaceChildren(...blogNodes);
            if (featuredBlogTitle) {
                featuredBlogTitle.textContent = `Último relato: «${blogData[0].titulo}»`;
            }
        } else if (featuredBlogTitle) {
            featuredBlogTitle.textContent = 'Reflexiones de un cocinero';
        }

        const datosTienda = checkEstadoTienda(filasHorarios);
        const estado = datosTienda.estado;

        const menuFragment = document.createDocumentFragment();
        if (noticiasData.length > 0) {
            if (newsBox && newsContent) {
                const principalNews = noticiasData.map(n => createNewsAccordion(n.nombre, n.desc));
                newsContent.replaceChildren(...principalNews);
                newsBox.style.display = 'block';
            }
            noticiasData.forEach(n => menuFragment.appendChild(createNewsAccordion(n.nombre, n.desc)));
        } else if (newsBox) {
            newsBox.style.display = 'none';
        }

        if (estado === 'CERRADO' || estado === 'DIA_NO_LABORABLE') {
            let tituloCierre = "Fogones apagados por hoy";
            let mensajeCierre = "Mi servicio por hoy ha finalizado. Ya preparo los ingredientes más frescos para mañana.";
            if (estado === 'DIA_NO_LABORABLE') {
                tituloCierre = "Hoy descansan los fogones";
                mensajeCierre = "Hoy apago los fogones para recargar energías y volver con más sabor. Te espero en mi próximo día de servicio.";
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
            closedBtn.textContent = 'Ver horarios';
            closedBtn.addEventListener('click', irAHorarios);

            closedState.appendChild(closedTitle);
            closedState.appendChild(closedText);
            closedState.appendChild(closedBtn);
            menuFragment.appendChild(closedState);

            const postresCat = ordenCategorias.find(c => normalizeText(c) === 'postres');
            if (postresCat && menuPorCategoria[postresCat]) {
                const postresHeader = document.createElement('div');
                postresHeader.className = 'postres-closed-header';
                const pSub = document.createElement('p');
                pSub.className = 'postres-closed-sub';
                pSub.textContent = 'Aunque cerré la cocina, la vitrina de postres sigue activa:';
                postresHeader.appendChild(pSub);
                menuFragment.appendChild(postresHeader);
                menuFragment.appendChild(renderMenuCategorySection(postresCat, menuPorCategoria[postresCat], false));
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

                const infoWrap = document.createElement('div');
                const preTitle = document.createElement('span');
                preTitle.className = 'pre-order-title';
                const swIcon = createSvgIcon('stopwatch');
                swIcon.style.marginRight = '6px';
                preTitle.appendChild(swIcon);
                preTitle.appendChild(document.createTextNode('Calentando fogones'));

                const preMsg = document.createElement('p');
                preMsg.className = 'pre-order-msg';
                preMsg.textContent = `Puedes apartar tu pedido desde ya. Empiezo a cocinar a las ${horaStr}.`;

                infoWrap.appendChild(preTitle);
                infoWrap.appendChild(preMsg);

                const countdown = document.createElement('span');
                countdown.className = 'countdown-timer';
                countdown.id = 'countdown';
                countdown.textContent = '00:00:00';

                banner.appendChild(infoWrap);
                banner.appendChild(countdown);
                menuFragment.appendChild(banner);
            }

            if (ordenCategorias.length === 0) {
                const emptyWrap = document.createElement('div');
                emptyWrap.className = 'closed-state';
                const emptyP = document.createElement('p');
                emptyP.className = 'empty-state';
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

                    menuFragment.appendChild(renderMenuCategorySection(cat, platos, true));
                });
            }
        }

        menuContainer.replaceChildren(menuFragment);

        const isIdleState = estado === 'CERRADO' || estado === 'DIA_NO_LABORABLE' || ordenCategorias.length === 0;
        const mobileCtaText = document.querySelector('#whatsapp-btn span');
        if (mobileCtaText) {
            mobileCtaText.textContent = isIdleState ? 'WhatsApp' : 'Pedir por WhatsApp';
        }

        if (estado === 'PRE_ORDEN' && datosTienda.fechaApertura) {
            startCountdown(datosTienda.fechaApertura);
        }
    } catch (error) {
        console.error(error);
        const menuContent = document.getElementById('menu-content');
        if (!menuContent) return;

        const errBox = document.createElement('div');
        errBox.className = 'closed-state';

        const p1 = document.createElement('p');
        p1.textContent = 'Ups, hubo un problema cargando el menú.';

        const p2 = document.createElement('p');
        p2.style.fontSize = '0.82rem';
        p2.style.color = 'var(--alert)';
        p2.textContent = `Error: ${error.message}`;

        const retryBtn = document.createElement('button');
        retryBtn.type = 'button';
        retryBtn.className = 'closed-btn';
        retryBtn.textContent = 'Reintentar';
        retryBtn.addEventListener('click', () => location.reload());

        errBox.appendChild(p1);
        errBox.appendChild(p2);
        errBox.appendChild(retryBtn);
        menuContent.replaceChildren(errBox);
    }
}

function initEventListeners() {
    const tabButtons = Array.from(document.querySelectorAll('.tab-btn[data-tab]'));
    tabButtons.forEach((btn, idx) => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
        btn.addEventListener('keydown', (e) => {
            let nextIdx = null;
            if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabButtons.length;
            else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabButtons.length) % tabButtons.length;
            else if (e.key === 'Home') nextIdx = 0;
            else if (e.key === 'End') nextIdx = tabButtons.length - 1;

            if (nextIdx !== null) {
                e.preventDefault();
                const nextBtn = tabButtons[nextIdx];
                switchTab(nextBtn.dataset.tab);
                nextBtn.focus();
            }
        });
    });

    document.querySelectorAll('[data-tab-link]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            switchTab(link.dataset.tabLink);
        });
    });

    document.querySelectorAll('[data-open-reviews]').forEach(btn => {
        btn.addEventListener('click', () => {
            switchTab('inicio', { scrollTop: false });
            setTimeout(() => {
                const el = document.getElementById('reviews-box');
                if (el) el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
            }, 100);
        });
    });

    document.querySelectorAll('[data-open-blog]').forEach(btn => {
        btn.addEventListener('click', () => {
            const isBlogActive = document.getElementById('blog')?.classList.contains('active');
            switchTab(isBlogActive ? 'menu' : 'blog');
        });
    });

    const reviewsContainer = document.getElementById('reviews-container');
    document.querySelectorAll('.carousel-btn[data-carousel]').forEach(btn => {
        btn.addEventListener('click', () => {
            if (!reviewsContainer) return;
            const direction = btn.dataset.carousel === 'prev' ? -1 : 1;
            reviewsContainer.scrollBy({
                left: direction * 300,
                behavior: prefersReducedMotion() ? 'auto' : 'smooth'
            });
        });
    });

    const params = new URLSearchParams(window.location.search);
    const origen = params.get('origen') || 'web';
    const whatsappHref = `https://wa.me/${TELEFONO}?text=${encodeURIComponent("Hola Ángel, vengo de " + origen + " y quisiera hacer un pedido.")}`;
    ['whatsapp-btn', 'whatsapp-btn-desktop'].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.href = whatsappHref;
            el.addEventListener('click', () => {
                gtag('event', 'iniciar_pedido', { 'event_category': 'ventas', 'metodo': 'Boton WhatsApp' });
            });
        }
    });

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

    window.addEventListener('hashchange', () => {
        const hashTab = window.location.hash.slice(1);
        if (VALID_TABS.includes(hashTab)) {
            switchTab(hashTab, { updateHash: false });
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {
    initEventListeners();
    const initialHash = window.location.hash.slice(1);
    if (VALID_TABS.includes(initialHash)) {
        switchTab(initialHash, { updateHash: false, scrollTop: false, track: false });
    } else {
        switchTab('menu', { updateHash: false, scrollTop: false, track: false });
    }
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
