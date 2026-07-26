#!/usr/bin/env python3
import json

path = r"C:\Users\Admon\Desktop\technology_stack\data\glossary\programming.json"
with open(path, "r", encoding="utf-8") as f:
    terms = json.load(f)


def add(
    title,
    slug,
    subcategory,
    level,
    shortDescription,
    description,
    importance,
    howItWorks,
    example,
    advantages,
    disadvantages,
    bestPractices,
    commonMistakes,
    relatedTools=None,
    relatedTutorials=None,
    relatedCheatSheets=None,
    relatedComparisons=None,
    faq=None,
    tags=None,
):
    terms.append(
        {
            "id": len(terms) + 1,
            "title": title,
            "slug": slug,
            "category": "Programacion",
            "subcategory": subcategory,
            "level": level,
            "shortDescription": shortDescription,
            "description": description,
            "importance": importance,
            "howItWorks": howItWorks,
            "example": example,
            "advantages": advantages,
            "disadvantages": disadvantages,
            "bestPractices": bestPractices,
            "commonMistakes": commonMistakes,
            "relatedTools": relatedTools or [],
            "relatedTutorials": relatedTutorials or [],
            "relatedCheatSheets": relatedCheatSheets or [],
            "relatedComparisons": relatedComparisons or [],
            "faq": faq or [],
            "tags": tags or [],
        }
    )


add(
    "Promise.all",
    "promise-all",
    "Programacion Asincrona",
    "Intermediate",
    "Metodo que espera que todas las promesas se resuelvan o una rechace.",
    "Promise.all retorna un array con los resultados cuando todas resuelven.",
    "Ideal para operaciones paralelas donde se necesitan todos los resultados.",
    "Promise.all([p1, p2, p3]).then(([r1, r2, r3]) => {}).catch(err => {});",
    "Promise.all([fetch(u1), fetch(u2)]).then(([r1, r2]) => ...) ",
    "Paralelismo simple",
    "Falla rapido",
    ["Usar cuando necesitas todos los resultados", "Combinar con try/catch"],
    ["Olvidar manejar el catch"],
    [],
    [],
    [],
    [],
    ["promise", "all", "parallel", "async"],
)

add(
    "Promise.race",
    "promise-race",
    "Programacion Asincrona",
    "Intermediate",
    "Metodo que resuelve con el primer resultado o error de un conjunto de promesas.",
    "Promise.race retorna el valor de la primera promise que se resuelva.",
    "Util para timeouts o competir entre multiples fuentes.",
    "Promise.race([fetch(url), timeout(5000)]).then(result => ...)",
    "Promise.race([fastAPI(), slowAPI()]).then(r => r)",
    "Primer resultado rapido",
    "Descarta otros resultados",
    ["Usar para timeouts", "Combinar con AbortController"],
    ["Usar cuando necesitas todos los resultados"],
    [],
    [],
    [],
    [],
    ["promise", "race", "timeout", "first-settled"],
)

add(
    "Grafo Ponderado",
    "weighted-graph",
    "Estructuras de Datos",
    "Advanced",
    "Grafo donde cada arista tiene un peso o costo asociado.",
    "Un weighted graph asigna valores numericos a las aristas representando costo, distancia o capacidad.",
    "Es esencial para algoritmos de ruta mas corta y optimizacion.",
    "Las aristas tienen peso: A --5--> B.",
    "const g = { A: {B: 5, C: 2}, B: {C: 1}, C: {} };",
    "Modela costos reales",
    "Mas complejo que grafo simple",
    ["Usar Dijkstra para caminos mas cortos", "Bellman-Ford para pesos negativos"],
    ["No usar para grafo no ponderado"],
    [],
    [],
    [],
    [],
    ["weighted-graph", "dijkstra", "shortest-path", "cost"],
)

add(
    "Arbol Rojo-Negro",
    "red-black-tree",
    "Estructuras de Datos",
    "Advanced",
    "BST auto-balanceado con nodos coloreados rojo o negro.",
    "Un Red-Black tree mantiene balance con reglas de color, garantizando O(log n).",
    "Se usa en mapas y conjuntos de muchas librerias estandar.",
    "Reglas: raiz negra, hojas null negras, rojo sin hijos rojos, caminos con misma cantidad de negros.",
    "Java TreeMap, C++ std::map usan Red-Black trees internamente.",
    "O(log n) garantizado",
    "Mas complejo que AVL",
    ["Usar para mapas/conjuntos ordenados", "Entender rotaciones"],
    ["Implementar desde cero sin necesidad"],
    [],
    [],
    [],
    [],
    ["red-black-tree", "balanced", "BST", "self-balancing"],
)

add(
    "Arbol B-Tree",
    "b-tree",
    "Estructuras de Datos",
    "Advanced",
    "Arbol auto-balanceado optimizado para sistemas de almacenamiento.",
    "Los B-trees minimizan accesos a disco al tener multiples hijos por nodo.",
    "Son la base de indices en bases de datos y sistemas de archivos.",
    "Cada nodo contiene multiples claves e hijos.",
    "SQLite, MySQL InnoDB, NTFS usan B-trees para indices.",
    "Optimo para almacenamiento",
    "Complejo de implementar",
    ["Usar para indices de DB", "B+ tree para rangos"],
    ["No usar para datos en memoria"],
    [],
    [],
    [],
    [],
    ["b-tree", "bplus-tree", "database-index", "disk"],
)

add(
    "Tabla Hash Abierta",
    "open-addressing",
    "Estructuras de Datos",
    "Advanced",
    "Estrategia de resolucion de colisiones donde los elementos se almacenan en la tabla.",
    "En open addressing, las colisiones se resuelven buscando la siguiente posicion vacia.",
    "Mas eficiente en memoria que chaining para pocas colisiones.",
    "Linear probing, quadratic probing, double hashing.",
    "Si hash('a') colisiona con hash('b'), se busca la siguiente posicion libre.",
    "Eficiente en cache",
    "Clustering, peor rendimiento con alta carga",
    ["Usar con load factor bajo", "Double hashing para mejor distribucion"],
    ["No usar con alta carga"],
    [],
    [],
    [],
    [],
    ["open-addressing", "linear-probing", "collision", "hashing"],
)

add(
    "Closure en Loops",
    "closure-in-loops",
    "Programacion Funcional",
    "Intermediate",
    "Problema comun donde los closures capturan variables por referencia en loops.",
    "En JS, var en for loop comparte el mismo scope, causando closures con valor final.",
    "Se resuelve con let/const o IIFE.",
    "for (var i=0; i<5; i++) { setTimeout(() => console.log(i), 100); } // 5 5 5 5 5",
    "for (let i=0; i<5; i++) { setTimeout(() => console.log(i), 100); } // 0 1 2 3 4",
    "Bug comun",
    "Facil de evitar con let",
    ["Usar let/const en loops", "Entender scope lexical"],
    ["Usar var en for loops"],
    [],
    [],
    [],
    [],
    ["closure", "scope", "var", "let", "loop"],
)

add(
    "Tail Call Optimization",
    "tail-call-optimization",
    "Programacion Funcional",
    "Advanced",
    "Optimizacion del compilador donde la ultima llamada reutiliza el frame actual.",
    "TCO permite que funciones recursivas no crezcan el stack.",
    "Permite recursion infinita sin stack overflow.",
    "La funcion recursiva debe ser la ultima operacion (tail position).",
    "function factorial(n, acc=1) { return n <= 1 ? acc : factorial(n-1, n*acc); } // tail recursive",
    "Sin stack overflow",
    "No soportado en todos los lenguajes",
    ["Escribir en tail position", "Usar accumulator"],
    ["No todos los motores soportan TCO"],
    [],
    [],
    [],
    [],
    ["tail-call", "TCO", "optimization", "recursion"],
)


with open(path, "w", encoding="utf-8") as f:
    json.dump(terms, f, ensure_ascii=False, indent=2)

print(f"Total: {len(terms)} terms")

from collections import Counter

subcats = Counter(t["subcategory"] for t in terms)
for subcat, count in sorted(subcats.items()):
    print(f"  {subcat}: {count}")
