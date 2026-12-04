import csv
import html
import io
import re
import sys
import unicodedata
import urllib.error
import urllib.request

CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSfR6ILf3cDq51hVw-GBANJ1wpfH5NrKgBgPvaYMAUeSiWLpWUCsCPJIkA5m-Ok1E7NpPtJtLzfAURH/pub?gid=0&single=true&output=csv"

SAFE_INLINE_TAGS_RE = re.compile(r"&lt;(/?)(b|i|strong|em)&gt;|&lt;br\s*/?&gt;", re.IGNORECASE)


def normalize_text(text):
    normalized = unicodedata.normalize("NFD", text or "")
    return "".join(ch for ch in normalized if unicodedata.category(ch) != "Mn").strip().lower()


def escape_html(text):
    return html.escape(str(text or ""), quote=True)


def sanitize_rich_text(text):
    escaped = escape_html(text)

    def _restore_safe_tag(match):
        if match.group(2):
            closing = match.group(1)
            tag = match.group(2).lower()
            return f"<{closing}{tag}>"
        return "<br>"

    return SAFE_INLINE_TAGS_RE.sub(_restore_safe_tag, escaped)


def build_html(csv_url=CSV_URL, output_path="menu-estatico.html"):
    try:
        req = urllib.request.Request(csv_url, headers={"User-Agent": "BandejitaMenuGenerator/1.0"})
        with urllib.request.urlopen(req, timeout=20) as response:
            if response.status != 200:
                print(f"Error descargando el CSV: HTTP {response.status}")
                return False
            csv_text = response.read().decode("utf-8-sig")
    except (urllib.error.URLError, TimeoutError, UnicodeDecodeError) as exc:
        print(f"Error descargando el CSV: {exc}")
        return False

    with io.StringIO(csv_text, newline="") as csv_stream:
        lector = csv.reader(csv_stream)
        filas = list(lector)

    if len(filas) <= 1:
        return False

    # Configuración global desde la fila 2 (índice 1)
    try:
        tasa_bcv = float(filas[1][8].replace(",", ".").strip())
    except (IndexError, ValueError, AttributeError):
        tasa_bcv = 1.0

    modo_moneda = "bs"
    if len(filas[1]) > 6:
        moneda_str = filas[1][6].strip().lower()
        if moneda_str == "usd":
            modo_moneda = "usd"
        elif moneda_str == "cop":
            modo_moneda = "cop"

    menu_por_categoria = {}
    bloque_horarios = []
    bloque_testimonios = []
    bloque_blog = []

    for index, fila in enumerate(filas):
        if index == 0 or len(fila) < 5 or not fila[0].strip():
            continue

        nombre = fila[0].strip()
        descripcion = fila[1].strip()
        precio_raw = fila[2].strip()
        categoria = fila[3].strip() or "Otros"
        disponible = normalize_text(fila[4])

        if disponible != "si":
            continue

        cat_lower = normalize_text(categoria)
        if cat_lower == "horarios":
            bloque_horarios.append({"dias": nombre, "horas": descripcion})
            continue
        if cat_lower == "testimonios":
            bloque_testimonios.append({"autor": nombre, "texto": descripcion, "estrellas": precio_raw})
            continue
        if cat_lower == "blog":
            bloque_blog.append({"titulo": nombre, "texto": descripcion, "fecha": precio_raw})
            continue
        if cat_lower == "noticias":
            continue

        # Procesamiento financiero (soporta bs, usd y cop)
        try:
            limpio = precio_raw.replace("$", "").replace(",", ".")
            precio_usd = float(limpio)
            if modo_moneda == "usd":
                precio_final = f"${precio_usd:.2f}"
                if precio_final.endswith(".00"):
                    precio_final = precio_final[:-3]
            elif modo_moneda == "cop":
                precio_final = f"COP {(precio_usd * tasa_bcv):,.0f}"
            else:
                precio_final = f"Bs {(precio_usd * tasa_bcv):.2f}"
        except ValueError:
            precio_final = f"${precio_raw}"

        if categoria not in menu_por_categoria:
            menu_por_categoria[categoria] = []

        menu_por_categoria[categoria].append({
            "nombre": nombre,
            "descripcion": descripcion,
            "precio": precio_final,
        })

    html_content = """<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Menú, Horarios e Historias | Bandejita De Lata San Cristóbal</title>
    <meta name="description" content="Carta de platos activos, opiniones de clientes, horarios de atención en la Urb. Mérida y reflexiones de cocina en Bandejita de Lata.">
    <meta name="author" content="Ángel Chacón">
    <link rel="canonical" href="https://bandejitadelata.com/menu-estatico.html">
    <meta property="og:title" content="Menú, Horarios e Historias | Bandejita De Lata">
    <meta property="og:description" content="Carta de platos activos, opiniones de clientes, horarios de atención en la Urb. Mérida y reflexiones de cocina en Bandejita de Lata.">
    <meta property="og:image" content="https://bandejitadelata.com/og-image.jpg">
    <meta property="og:url" content="https://bandejitadelata.com/menu-estatico.html">
    <meta property="og:type" content="website">
    <meta property="og:locale" content="es_VE">
    <meta property="og:site_name" content="Bandejita De Lata">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="Menú, Horarios e Historias | Bandejita De Lata">
    <meta name="twitter:description" content="Carta de platos activos, opiniones de clientes, horarios de atención en la Urb. Mérida y reflexiones de cocina en Bandejita de Lata.">
    <meta name="twitter:image" content="https://bandejitadelata.com/og-image.jpg">
    <style>
        body { font-family: sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; color: #333; line-height: 1.6; }
        .banner-aviso { background: #f4f8f0; border: 1px solid #96b754; padding: 15px; border-radius: 8px; margin-bottom: 30px; text-align: center; }
        .banner-aviso a { color: #135c96; font-weight: bold; text-decoration: underline; }
        h1, h2, h3 { color: #135c96; }
        h1 { text-align: center; border-bottom: 3px solid #135c96; padding-bottom: 10px; }
        .categoria-bloque { margin-top: 40px; border-bottom: 2px solid #96b754; padding-bottom: 5px; }
        .item-row { margin: 20px 0; padding-left: 15px; border-left: 3px solid #135c96; }
        .item-header { display: flex; justify-content: space-between; font-weight: bold; }
        .item-desc { color: #555; font-size: 0.95rem; margin-top: 5px; text-align: justify; white-space: pre-wrap; }
        .meta-info { font-size: 0.8rem; color: #888; font-style: italic; }
    </style>
</head>
<body>

    <div class="banner-aviso">
        <p><strong>Versión de Lectura Directa:</strong> Este mapa de contenido está optimizado para motores de búsqueda. Para verificar disponibilidad de stock en tiempo real, ver imágenes o gestionar pedidos por WhatsApp, ingresa a nuestro <a href="/">Menú Digital Interactivo de Bandejita De Lata</a>.</p>
    </div>

    <h1>Bandejita De Lata — Resumen de Contenidos</h1>
    <p class="meta-info" style="text-align: center; font-size: 0.92rem;">Cocina de autor en San Cristóbal, Táchira, a cargo de Ángel Chacón, cocinero.</p>
"""

    if menu_por_categoria:
        html_content += "\n    <h2>Nuestra Carta Activa</h2>"
        for cat, platos in menu_por_categoria.items():
            html_content += f'\n    <div class="categoria-bloque">\n        <h3>{escape_html(cat)}</h3>\n    </div>\n'
            for p in platos:
                html_content += f"""    <div class="item-row">
        <div class="item-header">
            <span>{escape_html(p['nombre'])}</span>
            <span>{escape_html(p['precio'])}</span>
        </div>
        <p class="item-desc">{escape_html(p['descripcion'])}</p>
    </div>\n"""

    if bloque_horarios:
        html_content += '\n    <div class="categoria-bloque">\n        <h2>Horarios de Atención</h2>\n    </div>\n'
        for h in bloque_horarios:
            html_content += f"""    <div class="item-row">
        <div class="item-header">
            <span>{escape_html(h['dias'])}</span>
            <span>{escape_html(h['horas'])}</span>
        </div>
    </div>\n"""

    if bloque_testimonios:
        html_content += '\n    <div class="categoria-bloque">\n        <h2>Lo que dicen nuestros comensales</h2>\n    </div>\n'
        for t in bloque_testimonios:
            html_content += f"""    <div class="item-row">
        <div class="item-header">
            <span>{escape_html(t['autor'])}</span>
            <span style="color: #96b754;">{escape_html(t['estrellas'])}</span>
        </div>
        <p class="item-desc">"{escape_html(t['texto'])}"</p>
    </div>\n"""

    if bloque_blog:
        html_content += '\n    <div class="categoria-bloque">\n        <h2>Aguamiel Con Leche — Reflexiones de Ángel Chacón, cocinero</h2>\n    </div>\n'
        for b in bloque_blog:
            html_content += f"""    <div class="item-row">
        <div class="item-header">
            <span>{escape_html(b['titulo'])}</span>
            <span class="meta-info">Publicado el: {escape_html(b['fecha'])}</span>
        </div>
        <p class="item-desc">{sanitize_rich_text(b['texto'])}</p>
    </div>\n"""

    html_content += """
</body>
</html>"""

    with open(output_path, "w", encoding="utf-8") as f:
        f.write(html_content)
    print(f"{output_path} compilado con éxito.")
    return True


if __name__ == "__main__":
    sys.exit(0 if build_html() else 1)
