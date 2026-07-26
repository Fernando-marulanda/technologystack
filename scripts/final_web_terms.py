#!/usr/bin/env python3
import json

d = json.load(
    open(
        r"C:\Users\Admon\Desktop\technology_stack\data\glossary\web-development.json",
        "r",
        encoding="utf-8",
    )
)
max_id = max(t["id"] for t in d)

more = [
    {
        "id": max_id + 1,
        "title": "Progressive Enhancement",
        "slug": "progressive-enhancement",
        "category": "Desarrollo Web",
        "subcategory": "HTML y Estructura",
        "level": "Intermediate",
        "shortDescription": "Estrategia de diseno que funciona en todos los navegadores.",
        "description": "Progressive Enhancement comienza con contenido basico que funciona en todos los navegadores y anade funcionalidad avanzada para los que la soportan.",
        "importance": "Garantiza accesibilidad universal sin sacrificar experiencia moderna.",
        "howItWorks": "Capa basica: HTML semantico. Capa intermedia: CSS. Capa avanzada: JavaScript.",
        "example": "Formulario que funciona con HTML basico pero usa validacion JS cuando esta disponible.",
        "advantages": [
            "Accesibilidad universal",
            "Funciona sin JavaScript",
            "Experiencia enriquecida",
        ],
        "disadvantages": [
            "Mas tiempo de desarrollo",
            "Testing en multiples navegadores",
        ],
        "bestPractices": [
            "Empezar con HTML semantico",
            "CSS como enhancement",
            "JS para interactividad",
        ],
        "commonMistakes": [
            "Depender 100% de JavaScript",
            "Ignorar navegadores antiguos",
        ],
        "relatedTools": ["Modernizr", "caniuse.com"],
        "relatedTutorials": [],
        "relatedCheatSheets": [],
        "relatedComparisons": ["Progressive Enhancement vs Graceful Degradation"],
        "faq": [
            {
                "question": "Que es Progressive Enhancement?",
                "answer": "Estrategia que comienza con lo basico y anade capas de funcionalidad.",
            }
        ],
        "tags": ["progressive-enhancement", "accessibility", "strategy"],
    },
    {
        "id": max_id + 2,
        "title": "Graceful Degradation",
        "slug": "graceful-degradation",
        "category": "Desarrollo Web",
        "subcategory": "HTML y Estructura",
        "level": "Intermediate",
        "shortDescription": "Estrategia que construye para lo ultimo y degrada para lo basico.",
        "description": "Graceful Degradation construye la experiencia completa primero y luego asegura que funcione razonablemente en navegadores antiguos.",
        "importance": "Permite usar features modernas sin excluir usuarios.",
        "howItWorks": "Se construye la experiencia moderna completa. Se detectan features con @supports o feature detection.",
        "example": "Usar CSS Grid con fallback a Flexbox para navegadores antiguos.",
        "advantages": ["Innovacion rapida", "Fallback razonable"],
        "disadvantages": ["Mas codigo de fallback", "Testing adicional"],
        "bestPractices": ["Usar @supports para CSS", "Feature detection en JS"],
        "commonMistakes": ["No probar fallbacks", "Asumir soporte universal"],
        "relatedTools": ["Modernizr", "caniuse.com"],
        "relatedTutorials": [],
        "relatedCheatSheets": [],
        "relatedComparisons": ["Progressive Enhancement vs Graceful Degradation"],
        "faq": [],
        "tags": ["graceful-degradation", "compatibility", "fallback"],
    },
    {
        "id": max_id + 3,
        "title": "WCAG",
        "slug": "wcag",
        "category": "Desarrollo Web",
        "subcategory": "Herramientas y Frameworks",
        "level": "Intermediate",
        "shortDescription": "Estandares internacionales de accesibilidad web.",
        "description": "WCAG (Web Content Accessibility Guidelines) definen como hacer el contenido web accesible para personas con discapacidades.",
        "importance": "Requisito legal en muchos paises y esencial para inclusion digital.",
        "howItWorks": "Niveles A, AA, AAA definen requisitos de percepcion, operabilidad, comprensibilidad y robustez.",
        "example": "Contraste minimo 4.5:1 para texto normal (nivel AA).",
        "advantages": [
            "Inclusion universal",
            "Requisito legal",
            "Mejora UX para todos",
        ],
        "disadvantages": ["Requiere conocimiento especifico", "Testing especializado"],
        "bestPractices": [
            "Apuntar a nivel AA",
            "Usar herramientas automatizadas",
            "Testing manual",
        ],
        "commonMistakes": [
            "Solo testing automatizado",
            "Ignorar navegacion por teclado",
        ],
        "relatedTools": ["axe", "WAVE", "Lighthouse"],
        "relatedTutorials": [],
        "relatedCheatSheets": ["WCAG 2.1"],
        "relatedComparisons": [],
        "faq": [
            {
                "question": "Que es WCAG?",
                "answer": "Web Content Accessibility Guidelines, estandar de accesibilidad web.",
            }
        ],
        "tags": ["wcag", "accessibility", "a11y", "compliance"],
    },
    {
        "id": max_id + 4,
        "title": "Content Security Policy",
        "slug": "csp",
        "category": "Desarrollo Web",
        "subcategory": "APIs y Comunicacion",
        "level": "Advanced",
        "shortDescription": "Politica de seguridad que previene XSS y otros ataques.",
        "description": "CSP es un header de seguridad que define que recursos puede cargar la pagina, previniendo XSS y code injection.",
        "importance": "Una de las defensas mas efectivas contra ataques XSS.",
        "howItWorks": "El header CSP define politicas: script-src, style-src, img-src, etc. El navegador bloquea cargas que no cumplan.",
        "example": "Content-Security-Policy: default-src 'self'; script-src 'self' cdn.example.com",
        "advantages": [
            "Prevencion XSS robusta",
            "Control de recursos",
            "Reporte de violaciones",
        ],
        "disadvantages": [
            "Requiere configuracion cuidadosa",
            "Puede romper funcionalidad",
        ],
        "bestPractices": [
            "Empezar con report-only",
            "Definir politicas estrictas",
            "Usar nonce para scripts inline",
        ],
        "commonMistakes": ["Usar unsafe-inline", "No probar en staging"],
        "relatedTools": ["CSP Evaluator", "report-uri.com"],
        "relatedTutorials": [],
        "relatedCheatSheets": ["CSP"],
        "relatedComparisons": [],
        "faq": [
            {
                "question": "Que es CSP?",
                "answer": "Content Security Policy, header de seguridad para prevenir XSS.",
            }
        ],
        "tags": ["csp", "security", "xss", "headers"],
    },
    {
        "id": max_id + 5,
        "title": "Subresource Integrity",
        "slug": "sri",
        "category": "Desarrollo Web",
        "subcategory": "APIs y Comunicacion",
        "level": "Intermediate",
        "shortDescription": "Mecanismo para verificar integridad de recursos externos.",
        "description": "SRI permite al navegador verificar que un recurso cargado desde un CDN no ha sido modificada, usando un hash criptografico.",
        "importance": "Protege contra ataques de supply chain en CDN comprometidos.",
        "howItWorks": "Se anade atributo integrity con hash SHA-256/384/512 del recurso. El navegador verifica antes de ejecutar.",
        "example": "<script src='cdn.example.com/lib.js' integrity='sha384-...' crossorigin='anonymous'></script>",
        "advantages": [
            "Proteccion contra CDN comprometidos",
            "Verificacion automatica",
        ],
        "disadvantages": ["Requiere hash actualizado", "No funciona con CDN rotativo"],
        "bestPractices": [
            "Usar en todos los CDNs externos",
            "Generar hashes con herramientas oficiales",
        ],
        "commonMistakes": ["Olvidar crossorigin attribute", "No actualizar hashes"],
        "relatedTools": ["SRI Hash Generator", "CSP"],
        "relatedTutorials": [],
        "relatedCheatSheets": [],
        "relatedComparisons": [],
        "faq": [
            {
                "question": "Que es SRI?",
                "answer": "Subresource Integrity, verifica que recursos externos no han sido modificados.",
            }
        ],
        "tags": ["sri", "security", "integrity", "cdn"],
    },
    {
        "id": max_id + 6,
        "title": "Feature Detection",
        "slug": "feature-detection",
        "category": "Desarrollo Web",
        "subcategory": "JavaScript",
        "level": "Intermediate",
        "shortDescription": "Tecnica para verificar si el navegador soporta una feature.",
        "description": "Feature detection permite verificar si el navegador soporta una API antes de usarla, previniendo errores.",
        "importance": "Esencial para progressive enhancement y graceful degradation.",
        "howItWorks": "Se verifica la existencia de una API antes de usarla. @supports para CSS. typeof para JS.",
        "example": "if ('IntersectionObserver' in window) { /* usar lazy loading */ }",
        "advantages": ["Prevencion de errores", "Soporte universal", "Sin UA sniffing"],
        "disadvantages": ["Codigo adicional", "Testing adicional"],
        "bestPractices": [
            "Verificar antes de usar",
            "Usar @supports para CSS",
            "Proveer fallbacks",
        ],
        "commonMistakes": ["User-Agent sniffing", "Asumir soporte"],
        "relatedTools": ["Modernizr", "caniuse.com"],
        "relatedTutorials": [],
        "relatedCheatSheets": [],
        "relatedComparisons": ["Feature Detection vs UA Sniffing"],
        "faq": [
            {
                "question": "Que es Feature Detection?",
                "answer": "Verificar si el navegador soporta una feature antes de usarla.",
            }
        ],
        "tags": ["feature-detection", "compatibility", "javascript"],
    },
]

d.extend(more)

with open(
    r"C:\Users\Admon\Desktop\technology_stack\data\glossary\web-development.json",
    "w",
    encoding="utf-8",
) as f:
    json.dump(d, f, ensure_ascii=False, indent=2)

print(f"Total: {len(d)} terms")

from collections import Counter

subcats = Counter(t["subcategory"] for t in d)
for subcat, count in sorted(subcats.items()):
    print(f"  {subcat}: {count}")
