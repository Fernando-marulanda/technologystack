#!/usr/bin/env python3
import json
import os

path = os.path.join("C:", os.sep, "Users", "Admon", "Desktop", "technology_stack", "data", "glossary", "artificial-intelligence.json")
os.makedirs(os.path.dirname(path), exist_ok=True)

terms = []

def add(title, slug, subcategory, level, shortDescription, description, importance, howItWorks, example, advantages, disadvantages, bestPractices, commonMistakes, relatedTools=None, relatedTutorials=None, relatedCheatSheets=None, relatedComparisons=None, faq=None, tags=None):
    terms.append({
        "id": len(terms) + 1,
        "title": title,
        "slug": slug,
        "category": "Inteligencia Artificial",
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
        "tags": tags or []
    })



# ─── 1. Conceptos Fundamentales (12) ────────────────────────────────────────

add(
    "Inteligencia Artificial", "inteligencia-artificial",
    "Conceptos Fundamentales", "Básico",
    "Rama de la informática que crea sistemas capaces de realizar tareas que requieren inteligencia humana.",
    "La Inteligencia Artificial (IA) es una disciplina de la informática que busca desarrollar sistemas capaces de realizar tareas que normalmente requieren inteligencia humana. Esto incluye aprendizaje, razonamiento, percepción, comprensión del lenguaje natural y toma de decisiones. La IA se subdivide en IA débil (sistemas diseñados para tareas específicas) e IA fuerte (sistemas con conciencia y autonomía general). Actualmente, toda la IA existente es débil, aunque ha alcanzado niveles impresionantes en dominios particulares como el juego, la visión por computadora y el procesamiento de lenguaje.",
    "La IA está transformando todas las industrias, desde la medicina hasta las finanzas. Comprender sus fundamentos es esencial para cualquier profesional tecnológico del siglo XXI.",
    "La IA opera mediante algoritmos que procesan datos, identifican patrones y toman decisiones. Los sistemas de IA modernos utilizan aprendizaje automático, donde los modelos se entrenan con grandes volúmenes de datos para mejorar su rendimiento sin ser programados explícitamente para cada escenario.",
    "Un asistente virtual como Siri o Alexa que entiende y responde preguntas en lenguaje natural.",
    "Automatización de tareas repetitivas, análisis de grandes volúmenes de datos, detección de patrones complejos.",
    "Costo de implementación alto, necesita grandes cantidades de datos, puede reemplazar empleos, riesgos éticos.",
    ["Comenzar con problemas pequeños y bien definidos", "Invertir en calidad de datos antes que en algoritmos", "Evaluar el impacto ético desde el inicio"],
    ["Asumir que la IA puede resolver cualquier problema", "Ignorar la calidad de los datos de entrenamiento", "No considerar el sesgo algorítmico"],
    [], [], [], [],
    ["¿La IA puede pensar?", "¿Cuál es la diferencia entre IA fuerte y débil?"],
    ["ia", "inteligencia-artificial", "fundamentos", "machine-learning"]
)

add(
    "Machine Learning", "machine-learning",
    "Conceptos Fundamentales", "Básico",
    "Subcampo de la IA que permite a las máquinas aprender de datos sin ser programadas explícitamente.",
    "El Machine Learning (Aprendizaje Automático) es un subcampo de la inteligencia artificial que se centra en desarrollar algoritmos que permiten a las máquinas aprender y mejorar a partir de la experiencia. En lugar de seguir instrucciones preprogramadas, los sistemas de ML identifican patrones en los datos y toman decisiones basadas en ellos. Se divide principalmente en aprendizaje supervisado, no supervisado y por refuerzo.",
    "El ML es el motor detrás de las recomendaciones de Netflix, los filtros de spam, los diagnósticos médicos asistidos y muchas más aplicaciones cotidianas.",
    "El ML funciona entrenando modelos con datos históricos. El modelo ajusta sus parámetros internos para minimizar un error o maximizar una métrica. Una vez entrenado, puede hacer predicciones sobre datos nuevos nunca vistos.",
    "Un sistema de recomendación de Spotify que aprende tus gustos musicales y sugiere canciones nuevas basándose en tu historial de escucha.",
    "Escala con grandes volúmenes de datos, identifica patrones que los humanos podrían pasar por alto, se adapta a nuevos datos.",
    "Necesita grandes cantidades de datos etiquetados, puede ser una caja negra difícil de interpretar, requiere habilidades especializadas.",
    ["Comenzar con modelos simples antes de complejizar", "Validar siempre con datos de prueba separados", "Documentar cada experimento y resultado"],
    ["Usar el mismo conjunto de datos para entrenar y evaluar", "No considerar el sobreajuste (overfitting)", "Ignorar la limpieza de datos"],
    ["Scikit-learn", "TensorFlow", "PyTorch"], [], [], [],
    ["¿Qué tipos de ML existen?", "¿Cuándo usar ML en lugar de reglas?"],
    ["machine-learning", "aprendizaje-automatico", "algoritmos", "datos"]
)

add(
    "Deep Learning", "deep-learning",
    "Conceptos Fundamentales", "Intermedio",
    "Subcampo del ML que utiliza redes neuronales con múltiples capas para modelar abstracciones complejas.",
    "El Deep Learning (Aprendizaje Profundo) es un subcampo del aprendizaje automático que utiliza redes neuronales artificiales con múltiples capas (profundas) para aprender representaciones jerárquicas de los datos. Cada capa extrae características cada vez más abstractas: desde bordes simples en una imagen hasta conceptos complejos como rostros o objetos. Ha revolucionado campos como la visión por computadora, el procesamiento de lenguaje natural y la generación de contenido.",
    "El Deep Learning ha impulsado avances como los coches autónomos, asistentes de diagnóstico médico por imágenes y traducción automática de alta calidad.",
    "Funciona apilando capas de neuronas artificiales. Los datos de entrada pasan por cada capa, que aplica pesos y funciones de activación. Durante el entrenamiento, los pesos se ajustan mediante retropropagación para minimizar la función de pérdida.",
    "Una red neuronal convolucional (CNN) que clasifica imágenes de rayos X para detectar neumonía.",
    "Extrae características automáticamente, rendimiento excepcional en tareas complejas, mejora con más datos.",
    "Requiere grandes cantidades de datos y cómputo, modelos difíciles de interpretar, riesgo de sobreajuste con pocos datos.",
    ["Usar transfer learning cuando los datos son limitados", "Monitorear el entrenamiento para evitar sobreajuste", "Optimizar el uso de GPU"],
    ["Entrenar desde cero cuando hay modelos preentrenados disponibles", "Ignorar la arquitectura adecuada para el problema", "No regularizar la red"],
    ["TensorFlow", "PyTorch", "Keras"], [], [], [],
    ["¿Cuándo usar Deep Learning en lugar de ML clásico?", "¿Qué hardware se necesita?"],
    ["deep-learning", "redes-neuronales", "neural-networks"]
)

add(
    "Red Neuronal", "red-neuronal",
    "Conceptos Fundamentales", "Intermedio",
    "Modelo computacional inspirado en la estructura del cerebro humano, compuesto por capas de neuronas artificiales.",
    "Una Red Neuronal Artificial (RNA) es un modelo computacional inspirado en las redes neuronales biológicas del cerebro. Está compuesta por nodos (neuronas) organizados en capas: entrada, ocultas y salida. Cada neurona recibe entradas, las pondera por pesos, aplica una función de activación y produce una salida. Las redes neuronales son la base del Deep Learning y pueden aproximar funciones matemáticas complejas.",
    "Las redes neuronales son la columna vertebral de la IA moderna. Entender su funcionamiento es fundamental para desarrollar sistemas inteligentes.",
    "Una red neuronal funciona en tres fases: propagación hacia adelante (forward pass) donde los datos fluyen desde la entrada hasta la salida, cálculo de la función de pérdida que mide el error, y retropropagación (backpropagation) que ajusta los pesos para reducir ese error. Este ciclo se repite durante el entrenamiento.",
    "Una red neuronal simple que predice el precio de una vivienda basándose en características como metros cuadrados, ubicación y número de habitaciones.",
    "Capacidad de aprender patrones no lineales, flexible y adaptable a diferentes problemas, base de todas las arquitecturas de Deep Learning.",
    "Requiere ajuste cuidadoso de hiperparámetros, puede ser computacionalmente costosa, interpretabilidad limitada.",
    ["Visualizar la arquitectura antes de entrenar", "Comenzar con redes simples y escalar gradualmente", "Monitorizar la loss curve durante el entrenamiento"],
    ["Usar demasiadas capas sin justificación", "No normalizar las entradas", "Ignorar el riesgo de vanishing gradient"],
    ["TensorFlow", "PyTorch", "Keras"], [], [], [],
    ["¿Cuántas capas necesita una red?", "¿Qué es la retropropagación?"],
    ["red-neuronal", "neural-network", "deep-learning", "neuronas"]
)

add(
    "Aprendizaje Supervisado", "aprendizaje-supervisado",
    "Conceptos Fundamentales", "Básico",
    "Tipo de ML donde el modelo se entrena con datos etiquetados para predecir resultados.",
    "El Aprendizaje Supervisado es el tipo de aprendizaje automático más utilizado. El modelo se entrena con un conjunto de datos que incluye tanto las entradas como las salidas esperadas (etiquetas). El objetivo es aprender una función que mapee entradas a salidas de manera precisa. Se usa para clasificación (categorías discretas) y regresión (valores continuos).",
    "Es el enfoque más directo y comprobado para resolver problemas de predicción en entornos empresariales y científicos.",
    "El algoritmo recibe pares de entrada-etiqueta, ajusta sus parámetros para minimizar la diferencia entre sus predicciones y las etiquetas reales, y luego se usa para predecir etiquetas de datos nuevos.",
    "Un modelo que clasifica correos electrónicos como 'spam' o 'no spam' basándose en ejemplos previamente etiquetados.",
    "Alto rendimiento cuando hay buenos datos, resultados medibles y evaluables, amplia variedad de algoritmos disponibles.",
    "Dependencia de datos etiquetados costosos, puede fallar ante datos muy diferentes a los de entrenamiento, riesgo de sobreajuste.",
    ["Asegurar calidad y diversidad en las etiquetas", "Dividir datos en entrenamiento, validación y prueba", "Usar validación cruzada para evaluar el modelo"],
    ["No separar datos de entrenamiento y prueba", "Usar demasiadas características irrelevantes", "Ignorar el desbalance de clases"],
    ["Scikit-learn", "TensorFlow", "XGBoost"], [], [], [],
    ["¿Cuándo usar aprendizaje supervisado?", "¿Cómo obtener datos etiquetados?"],
    ["supervisado", "clasificacion", "regresion", "labels"]
)

add(
    "Aprendizaje No Supervisado", "aprendizaje-no-supervisado",
    "Conceptos Fundamentales", "Intermedio",
    "Tipo de ML donde el modelo encuentra patrones ocultos en datos sin etiquetas.",
    "El Aprendizaje No Supervisado es un enfoque del ML donde el modelo recibe datos sin etiquetas y debe descubrir estructuras, patrones o agrupaciones ocultas por sí mismo. Sus principales técnicas incluyen clustering (agrupamiento), reducción de dimensionalidad y detección de anomalías. Es especialmente útil cuando no se dispone de etiquetas o cuando se busca explorar la estructura subyacente de los datos.",
    "Es fundamental para la segmentación de clientes, detección de fraude, compresión de datos y exploración de datos de alta dimensionalidad.",
    "El algoritmo analiza las características de los datos y los agrupa según similitudes estadísticas sin guía externa. No hay una función de pérdida basada en etiquetas; en su lugar, optimiza métricas como la compacidad intra-cluster o la separación entre clusters.",
    "Segmentar clientes de un e-commerce en grupos con comportamientos de compra similares para campañas de marketing personalizadas.",
    "No necesita datos etiquetados, útil para exploración de datos, puede descubrir patrones no evidentes.",
    "Resultados difíciles de validar sin etiquetas, requiere selección cuidadosa de métricas de distancia, número de clusters puede ser difícil de determinar.",
    ["Estandarizar las variables antes de agrupar", "Usar el método del codo o silhouette para elegir número de clusters", "Visualizar los resultados con reducción de dimensionalidad"],
    ["Asumir que los clusters son esféricos siempre", "No escalar los datos numéricos", "Usar clustering sin comprender los supuestos del algoritmo"],
    ["Scikit-learn", "DBSCAN", "K-Means"], [], [], [],
    ["¿Qué algoritmos de clustering existen?", "¿Cómo validar resultados sin etiquetas?"],
    ["no-supervisado", "clustering", "clusterizacion", "exploracion-datos"]
)

add(
    "Aprendizaje por Refuerzo", "aprendizaje-por-refuerzo",
    "Conceptos Fundamentales", "Avanzado",
    "Tipo de ML donde un agente aprende a tomar decisiones maximizando una recompensa acumulada.",
    "El Aprendizaje por Refuerzo (Reinforcement Learning) es un paradigma de ML donde un agente aprende a interactuar con un entorno para maximizar una recompensa acumulativa. El agente realiza acciones, recibe recompensas o penalizaciones, y ajusta su estrategia (política) para obtener la mayor recompensa posible a largo plazo. No necesita datos etiquetados, sino un sistema de recompensas bien definido.",
    "Ha logrado resultados superiores a los humanos en juegos como Go y ajedrez, y se aplica en robótica, navegación autónoma y optimización de procesos.",
    "El agente observa el estado del entorno, elige una acción, recibe una recompensa y transiciona a un nuevo estado. Utiliza técnicas como Q-Learning, Policy Gradient o Actor-Critic para aprender la mejor política de acción en cada estado.",
    "Un robot que aprende a caminar ensayando movimientos, recibiendo recompensa por avanzar y penalización por caer.",
    "No necesita datos etiquetados, puede resolver problemas secuenciales complejos, adaptable a entornos dinámicos.",
    "Inestable durante el entrenamiento, requiere definir funciones de recompensa cuidadosamente, muestreo ineficiente del espacio de estados.",
    ["Definir una función de recompensa clara y equilibrada", "Usar exploración suficiente al inicio", "Implementar mecanismos de estabilización como Experience Replay"],
    ["Diseñar recompensas que lleven a comportamientos no deseados", "No explorar lo suficiente el espacio de acciones", "Ignorar la exploración vs. explotación"],
    ["OpenAI Gym", "Stable Baselines3", "RLlib"], [], [], [],
    ["¿Qué es la recompensa en RL?", "¿Cómo se aplica RL en la vida real?"],
    ["refuerzo", "reinforcement-learning", "agente", "q-learning"]
)

add(
    "Entrenamiento (Training)", "entrenamiento",
    "Conceptos Fundamentales", "Básico",
    "Proceso de ajustar los parámetros de un modelo de ML utilizando datos para optimizar su rendimiento.",
    "El entrenamiento (training) es el proceso central del aprendizaje automático donde un modelo ajusta sus parámetros internos (pesos) utilizando datos de entrenamiento para minimizar una función de pérdida. Incluye la propagación hacia adelante, el cálculo del error, la retropropagación y la actualización de pesos. El proceso se repite en iteraciones (épocas) hasta que el modelo converge o alcanza el rendimiento deseado.",
    "Sin un entrenamiento adecuado, ningún modelo puede hacer predicciones útiles. Es el paso que transforma un algoritmo genérico en un modelo específico para un problema concreto.",
    "Se presentan lotes (batches) de datos al modelo, se calculan las predicciones, se compara con los valores reales mediante la función de pérdida, y se ajustan los pesos usando optimizadores como SGD o Adam. Este ciclo se repite hasta la convergencia.",
    "Entrenar un modelo de clasificación de imágenes durante 50 épocas con un dataset de 10,000 imágenes, monitoreando la precisión en cada época.",
    "Permite crear modelos personalizados, proceso automatizable y escalable, métricas de evaluación claras.",
    "Requiere grandes cantidades de datos y cómputo, riesgo de sobreajuste o infraajuste, selección de hiperparámetros compleja.",
    ["Dividir los datos en entrenamiento, validación y prueba", "Usar early stopping para evitar sobreajuste", "Monitorear métricas en el conjunto de validación"],
    ["Entrenar y evaluar con los mismos datos", "No guardar checkpoints durante el entrenamiento", "Ignorar la tasa de aprendizaje"],
    ["TensorFlow", "PyTorch", "Weights & Biases"], [], [], [],
    ["¿Cuánto tiempo dura el entrenamiento?", "¿Qué es el early stopping?"],
    ["entrenamiento", "training", "epochs", "hiperparametros"]
)

add(
    "Inferencia", "inferencia",
    "Conceptos Fundamentales", "Básico",
    "Fase donde un modelo entrenado se utiliza para hacer predicciones sobre datos nuevos.",
    "La inferencia es la fase del ML donde un modelo ya entrenado se utiliza para generar predicciones o decisiones a partir de datos nuevos y no vistos. A diferencia del entrenamiento, la inferencia no ajusta pesos; simplemente ejecuta el modelo en modo de predicción. Es la fase que genera valor real del modelo en producción.",
    "La inferencia es donde el modelo cumple su propósito: convertir datos en predicciones accionables para usuarios y sistemas.",
    "Los datos nuevos pasan por el modelo (propagación hacia adelante sin retropropagación) y se genera una salida: una clase, un valor numérico, una probabilidad, etc. La latencia y el rendimiento de inferencia son críticos en producción.",
    "Un modelo de detección de fraude que analiza transacciones en tiempo real y marca las sospechosas.",
    "Genera valor directo del modelo, se puede optimizar para baja latencia, escalable en la nube.",
    "Latencia puede ser un problema en tiempo real, requiere optimización para producción, degradación si los datos cambian (data drift).",
    ["Optimizar el modelo para inferencia (quantización, poda)", "Monitorear la calidad de predicciones en producción", "Usar infraestructura de servidores especializados"],
    ["No monitorear la degradación del modelo en producción", "Usar el mismo modelo para entrenamiento e inferencia sin optimizar", "Ignorar la latencia en aplicaciones en tiempo real"],
    ["TensorFlow Serving", "ONNX Runtime", "Triton Inference Server"], [], [], [],
    ["¿Cómo optimizar la inferencia?", "¿Qué es el data drift?"],
    ["inferencia", "inference", "produccion", "despliegue"]
)

add(
    "Modelo (de ML)", "modelo",
    "Conceptos Fundamentales", "Básico",
    "Representación matemática de un patrón aprendido a partir de datos durante el entrenamiento.",
    "Un modelo en ML es la representación matemática del conocimiento aprendido a partir de los datos. Puede ser una ecuación lineal, una red neuronal, un árbol de decisiones, o cualquier otra estructura matemática con parámetros ajustables. El modelo captura los patrones en los datos y se utiliza para hacer predicciones sobre datos nuevos. La calidad del modelo depende de los datos, la arquitectura y el proceso de entrenamiento.",
    "El modelo es el resultado tangible del proceso de ML. Es el artefacto que se despliega en producción para resolver problemas reales.",
    "Un modelo se define por su arquitectura (estructura), sus parámetros (pesos aprendidos) y sus hiperparámetros (configuración). Se entrena con datos, se evalúa con métricas y se optimiza mediante ajuste de hiperparámetros.",
    "Un modelo de regresión lineal que predice ventas futuras basándose en datos históricos de marketing y estacionalidad.",
    "Representa conocimiento aprendido de los datos, reusable y desplegable en producción, evaluables con métricas objetivas.",
    "Puede ser una caja negra, calidad limitada por la calidad de los datos, necesita reentrenamiento periódico.",
    ["Versionar los modelos desde el inicio", "Evaluar con métricas relevantes para el negocio", "Guardar metadatos del entrenamiento junto con el modelo"],
    ["No versionar los modelos", "Evaluar solo con métricas técnicas sin considerar el negocio", "No reentrenar cuando los datos cambian"],
    ["MLflow", "DVC", "Model Registry"], [], [], [],
    ["¿Cómo se evalúa un modelo?", "¿Cuándo reentrenar un modelo?"],
    ["modelo", "model", "parametros", "evaluacion"]
)

add(
    "Algoritmo", "algoritmo",
    "Conceptos Fundamentales", "Básico",
    "Conjunto de reglas y procedimientos matemáticos que un modelo de ML sigue para aprender de los datos.",
    "Un algoritmo de ML es el procedimiento o conjunto de reglas que define cómo el modelo aprende de los datos. Los algoritmos varían en complejidad, rendimiento y aplicabilidad: desde regresión lineal hasta redes neuronales profundas. La elección del algoritmo adecuado depende del tipo de problema, la cantidad de datos, los recursos disponibles y los requisitos de rendimiento.",
    "Elegir el algoritmo correcto es crucial para el éxito de un proyecto de ML. Un buen algoritmo mal aplicado puede dar peores resultados que uno simple bien ejecutado.",
    "Cada algoritmo tiene supuestos sobre la estructura de los datos y una función de optimización específica. Durante el entrenamiento, el algoritmo busca los parámetros que mejor se ajustan a los datos según su criterio de optimización.",
    "Usar Random Forest para clasificar clientes de alto riesgo financiero basándose en múltiples variables demográficas y de comportamiento.",
    "Diversos algoritmos para diferentes problemas, bibliotecas bien establecidas y documentadas, comparables mediante métricas estándar.",
    "No hay un algoritmo universalmente superior, algunos son difíciles de interpretar, rendimiento depende de los hiperparámetros.",
    ["Probar múltiples algoritmos para el mismo problema", "Entender los supuestos de cada algoritmo", "Usar validación cruzada para comparaciones justas"],
    ["Usar un algoritmo complejo sin justificación", "No ajustar los hiperparámetros", "Ignorar el tiempo de entrenamiento y inferencia"],
    ["Scikit-learn", "XGBoost", "LightGBM"], [], [], [],
    ["¿Cómo elegir el algoritmo adecuado?", "¿Qué es un hiperparámetro?"],
    ["algoritmo", "algorithm", "modelos", "seleccion-modelo"]
)

add(
    "Feature (Característica)", "feature",
    "Conceptos Fundamentales", "Básico",
    "Variable o atributo de entrada que se utiliza como dato de entrada para un modelo de ML.",
    "Una feature (característica) es una variable individual o atributo que se utiliza como entrada en un modelo de ML. Las features son las columnas de un dataset y representan las propiedades relevantes del problema. El proceso de seleccionar, transformar y crear nuevas features se denomina Feature Engineering y es una de las tareas más importantes para mejorar el rendimiento de un modelo.",
    "Las features determinan qué información tiene el modelo para tomar decisiones. La selección y calidad de las features tiene un impacto mayor que la elección del algoritmo en muchos casos.",
    "Las features se extraen de los datos crudos mediante procesos de transformación: normalización, codificación de variables categóricas, extracción de atributos de texto o imágenes, y creación de nuevas variables derivadas. Se pueden clasificar en numéricas, categóricas, binarias o de texto.",
    "Para predecir el precio de una casa, las features podrían ser: metros cuadrados, número de habitaciones, distancia al centro, antigüedad y zona geográfica.",
    "Determinan directamente el rendimiento del modelo, el feature engineering puede mejorar la precisión significativamente, permiten interpretar qué variables son importantes.",
    "Requiere conocimiento del dominio, puede introducir sesgos si no se maneja correctamente, el proceso puede ser manual y tedioso.",
    ["Explorar la correlación entre features y la variable objetivo", "Usar técnicas de selección de features automáticas", "Crear features basadas en conocimiento del dominio"],
    ["Incluir features irrelevantes sin filtro", "No normalizar features con diferentes escalas", "Ignorar el leakage de información entre features"],
    ["Featuretools", "Scikit-learn", "Pandas"], [], [], [],
    ["¿Qué es el feature engineering?", "¿Cómo seleccionar las mejores features?"],
    ["features", "caracteristicas", "feature-engineering", "atributos"]
)


# ─── 2. Deep Learning (12) ───────────────────────────────────────────────────

add(
    "Red Neuronal Convolucional (CNN)", "cnn",
    "Deep Learning", "Intermedio",
    "Red neuronal especializada en procesar datos con topología de cuadrícula como imágenes.",
    "Las Redes Neuronales Convolucionales (CNN) son un tipo de red neuronal diseñada específicamente para procesar datos con estructura de cuadrícula, como imágenes. Utilizan capas de convolución que aplican filtros para extraer características espaciales: bordes, texturas, formas y objetos. Las CNN son la base de la visión por computadora moderna y han revolucionado tareas como clasificación, detección y segmentación de imágenes.",
    "Las CNN son fundamentales para aplicaciones de visión por computadora: reconocimiento facial, conducción autónoma, diagnóstico médico por imagen y más.",
    "Una CNN procesa imágenes en capas: capas de convolución extraen características locales, capas de pooling reducen dimensionalidad, y capas fully connected toman decisiones finales. Los filtros se aprenden automáticamente durante el entrenamiento.",
    "Una CNN que clasifica imágenes de dermatología como benignas o malignas analizando patrones visuales en lesiones cutáneas.",
    "Eficaz para datos con estructura espacial, comparte parámetros (pesos compartidos), invariante a traslaciones en la entrada.",
    "Requiere grandes volúmenes de datos de imagen, computacionalmente costosa, interpretabilidad limitada.",
    ["Usar data augmentation para aumentar el dataset", "Aplicar transfer learning con modelos preentrenados", "Usar arquitecturas probadas como ResNet o EfficientNet"],
    ["Entrenar una CNN desde cero con pocas imágenes", "No aplicar normalización a los píxeles", "Ignorar el balanceo de clases en datasets de imagen"],
    ["TensorFlow", "PyTorch", "OpenCV"], [], [], [],
    ["¿Cómo funciona la convolución?", "¿Qué es el stride y el padding?"],
    ["cnn", "convolucional", "vision-por-computadora", "imagenes"]
)

add(
    "Red Neuronal Recurrente (RNN)", "rnn",
    "Deep Learning", "Intermedio",
    "Red neuronal con conexiones cíclicas diseñada para procesar secuencias de datos temporales.",
    "Las Redes Neuronales Recurrentes (RNN) son un tipo de red neuronal con conexiones cíclicas que les permiten mantener un estado interno (memoria) a lo largo de secuencias de datos. Son especialmente adecuadas para datos secuenciales como series de tiempo, texto y audio. Sin embargo, las RNN básicas sufren del problema de vanishing gradient que dificulta el aprendizaje de dependencias a largo plazo.",
    "Las RNN son esenciales para cualquier tarea que involucre secuencias temporales: predicción de series de tiempo, generación de texto, reconocimiento de voz.",
    "En una RNN, la salida de cada paso de tiempo se alimenta como entrada al siguiente paso, junto con un estado oculto que actúa como memoria. Durante el entrenamiento, los gradientes se propagan a través del tiempo (BPTT), pero pueden desvanecerse o explotar.",
    "Una RNN que predice el precio de acciones basándose en los últimos 30 días de datos históricos de mercado.",
    "Procesa datos secuenciales, mantiene contexto a través de la secuencia, puede manejar entradas de longitud variable.",
    "Problema de vanishing gradient en secuencias largas, entrenamiento lento en secuencias muy largas, memoria limitada a corto plazo.",
    ["Usar LSTM o GRU en lugar de RNN básica para secuencias largas", "Aplicar gradient clipping para evitar exploding gradient", "Normalizar las entradas de la secuencia"],
    ["Usar RNN básica para secuencias largas sin LSTM/GRU", "No considerar la dirección de la secuencia", "Ignorar el problema de vanishing gradient"],
    ["TensorFlow", "PyTorch", "Keras"], [], [], [],
    ["¿Cuándo usar LSTM en lugar de RNN?", "¿Qué es el BPTT?"],
    ["rnn", "recurrente", "secuencias", "series-temporales"]
)

add(
    "LSTM", "lstm",
    "Deep Learning", "Intermedio",
    "Variante de RNN con puertas que capturan dependencias a largo plazo en secuencias.",
    "LSTM (Long Short-Term Memory) es una variante de las RNN diseñada para resolver el problema de vanishing gradient. Utiliza tres puertas (olvido, entrada y salida) que controlan qué información se guarda, se actualiza y se lee de la memoria a largo plazo. Las LSTMs son capaces de aprender dependencias en secuencias mucho más largas que las RNN básicas.",
    "Las LSTMs son el estándar para tareas secuenciales como traducción automática, generación de música, predicción de series de tiempo y reconocimiento de voz.",
    "Las tres puertas de una LSTM regulan el flujo de información: la puerta de olvido decide qué información descartar de la memoria, la puerta de entrada qué nueva información almacenar, y la puerta de salida qué parte de la memoria usar para la salida.",
    "Un modelo LSTM que genera texto literario aprendiendo estilos de escritores clásicos a partir de miles de páginas de texto.",
    "Captura dependencias a largo plazo, más estable que RNN básica, ampliamente utilizada y probada.",
    "Más compleja y lenta que RNN básica, requiere más datos para entrenar, aún puede tener problemas con secuencias muy largas.",
    ["Usar bidireccional LSTM para contextos completos", "Combinar LSTM con mecanismos de atención", "Aplicar regularización para evitar sobreajuste"],
    ["Usar LSTM simple para secuencias cortas donde RNN básica basta", "No ajustar el tamaño de la memoria", "Ignorar el problema de gradientes en secuencias muy largas"],
    ["TensorFlow", "PyTorch", "Keras"], [], [], [],
    ["¿Qué son las puertas en LSTM?", "¿Cuándo usar GRU en lugar de LSTM?"],
    ["lstm", "memoria-largo-plazo", "secuencias", "rnn"]
)

add(
    "Transformer", "transformer",
    "Deep Learning", "Avanzado",
    "Arquitectura basada en mecanismos de atención que ha revolucionado el NLP y más allá.",
    "El Transformer es una arquitectura de red neuronal introducida en el paper 'Attention Is All You Need' (2017). Utiliza mecanismos de atención (self-attention) en lugar de recursividad para procesar secuencias de datos de manera paralela. Es la base de modelos como BERT, GPT y muchos otros. Ha revolucionado el NLP y se está extendiendo a visión por computadora (ViT) y otros campos.",
    "Los Transformers son la arquitectura dominante en IA moderna. Son la base de GPT-4, BERT, y prácticamente todos los grandes modelos de lenguaje actuales.",
    "El Transformer procesa toda la secuencia simultáneamente (paralelismo) usando mecanismos de auto-atención que permiten que cada token attenda a todos los demás. Esto captura relaciones de largo alcance eficientemente. Utiliza codificador y decodificador con capas de atención multi-cabeza.",
    "GPT-4, que utiliza una arquitectura Transformer para generar texto coherente y responder preguntas complejas.",
    "Paralelismo completo en entrenamiento, captura relaciones de largo alcance, escalable a modelos enormes.",
    "Requiere mucha memoria para secuencias largas, complejidad cuadrática con la longitud de secuencia, costoso de entrenar desde cero.",
    ["Usar positional encoding para mantener el orden", "Aplicar attention masking para secuencias de longitud variable", "Usar modelos preentrenados y hacer fine-tuning"],
    ["Ignorar la posición de los tokens en la secuencia", "No usar attention masking adecuadamente", "Intentar entrenar un Transformer desde cero sin recursos suficientes"],
    ["Hugging Face Transformers", "TensorFlow", "PyTorch"], [], [], [],
    ["¿Cómo funciona el self-attention?", "¿Por qué los Transformers son más eficientes que las RNN?"],
    ["transformer", "attention", "bert", "gpt"]
)

add(
    "GAN (Red Generativa Antagónica)", "gan",
    "Deep Learning", "Avanzado",
    "Dos redes compiten: una genera datos y otra distingue reales de falsos, logrando resultados realistas.",
    "Una GAN (Generative Adversarial Network) consta de dos redes neuronales que compiten entre sí: el generador crea muestras sintéticas y el discriminador intenta distinguir entre datos reales y generados. A través de esta competencia, el generador aprende a producir datos cada vez más realistas. Las GAN han logrado resultados impresionantes en generación de imágenes, super-resolución, transferencia de estilo y más.",
    "Las GAN son la tecnología detrás de los deepfakes, la generación de rostros ficticios, el arte por IA y la super-resolución de imágenes.",
    "El generador toma ruido aleatorio y lo transforma en datos (imágenes, audio). El discriminador evalúa si la muestra es real o generada. Ambos se entrenan adversarialmente: cuando el discriminador mejora, el generador también debe mejorar para engañarlo. El equilibrio Nash entre ambos produce muestras realistas.",
    "Generar rostros de personas ficticias que no existen pero lucen completamente reales.",
    "Genera datos sintéticos realistas, no necesita modelar la distribución explícitamente, versátil para múltiples tipos de datos.",
    "Inestable durante el entrenamiento (mode collapse), difícil de evaluar la calidad de generación, puede generar contenido problemático (deepfakes).",
    ["Usar técnicas de estabilización como Wasserstein GAN", "Monitorear visualmente la calidad de las muestras generadas", "Implementar métricas de evaluación como FID"],
    ["No monitorear el mode collapse", "Usar arquitectura inadecuada para el tipo de dato", "No considerar los riesgos éticos de la generación"],
    ["StyleGAN", "ProGAN", "TensorFlow"], [], [], [],
    ["¿Qué es el mode collapse?", "¿Cómo se evalúa una GAN?"],
    ["gan", "generativa", "generacion-datos", "deepfakes"]
)

add(
    "Autoencoder", "autoencoder",
    "Deep Learning", "Intermedio",
    "Red neuronal que aprende una representación comprimida (embedding) de los datos para reconstruirlos.",
    "Un Autoencoder es una red neuronal no supervisada que aprende a comprimir los datos en una representación de menor dimensionalidad (encoder) y luego reconstruirlos (decoder). El objetivo es que la representación comprimida capture las características más importantes de los datos. Variantes como los Variational Autoencoders (VAE) permiten generar nuevos datos similares a los de entrenamiento.",
    "Los autoencoders son fundamentales para compresión de datos, eliminación de ruido, detección de anomalías y generación de datos sintéticos.",
    "El encoder comprime los datos a través de capas progresivamente más pequeñas hasta un bottleneck que representa la codificación latente. El decoder reconstruye los datos originales a partir de esta representación. La función de pérdida mide la diferencia entre la entrada y la salida reconstruida.",
    "Un autoencoder que elimina ruido de imágenes médicas, reconstruyendo versiones limpias de radiografías con artefactos.",
    "Compresión eficiente de datos, aprende representaciones útiles automáticamente, útil para detección de anomalías.",
    "Puede memorizar los datos en lugar de aprender patrones, reconstrucción imperfecta en datos complejos, interpretabilidad limitada de la representación latente.",
    ["Usar regularización para evitar la memorización", "Ajustar la dimensionalidad del bottleneck al problema", "Combinar con técnicas de visualización para entender la representación"],
    ["Hacer el bottleneck demasiado pequeño y perder información", "No regularizar y permitir la memorización", "Usar autoencoder para tareas que requieren supervisión"],
    ["TensorFlow", "PyTorch", "Keras"], [], [], [],
    ["¿Qué es un VAE?", "¿Cómo se usa para detección de anomalías?"],
    ["autoencoder", "codificacion", "representacion-latente", "vae"]
)

add(
    "ResNet", "resnet",
    "Deep Learning", "Intermedio",
    "Arquitectura de CNN con conexiones residuales que permite entrenar redes muy profundas efectivamente.",
    "ResNet (Residual Network) es una arquitectura de red neuronal convolucional que introdujo conexiones residuales (skip connections) para resolver el problema de degradación en redes muy profundas. Estas conexiones permiten que el gradiente fluya directamente a través de la red, facilitando el entrenamiento de redes con cientos o miles de capas. ResNet ganó el ImageNet Challenge en 2015 y sigue siendo una de las arquitecturas más utilizadas.",
    "ResNet es la base de muchas aplicaciones de visión por computadora y se usa como backbone en transfer learning para innumerables tareas.",
    "Las conexiones residuales añaden la entrada de una capa directamente a su salida, creando un atajo. Esto permite que la red aprenda la función residual (la diferencia entre entrada y salida) en lugar de la función completa. Facilita el flujo de gradientes y permite entrenar redes de hasta 152 capas.",
    "Usar ResNet-50 preentrenado para clasificar imágenes de productos en un catálogo de e-commerce.",
    "Permite entrenar redes muy profundas, mejora el flujo de gradientes, ampliamente preentrenada y disponible.",
    "Más compleja que redes simples, requiere más memoria y cómputo, puede ser overkill para problemas simples.",
    ["Usar modelos preentrenados para transfer learning", "Ajustar solo las capas superiores para datasets pequeños", "Combinar con data augmentation"],
    ["Entrenar ResNet desde cero con datasets pequeños", "No ajustar la última capa para la tarea específica", "Ignorar el tamaño de entrada esperado por el modelo"],
    ["PyTorch", "TensorFlow", "timm"], [], [], [],
    ["¿Qué son las skip connections?", "¿Cuándo usar ResNet en lugar de CNN simple?"],
    ["resnet", "residual", "cnn", "transfer-learning"]
)

add(
    "Dropout", "dropout",
    "Deep Learning", "Intermedio",
    "Técnica de regularización que desactiva aleatoriamente neuronas durante el entrenamiento para evitar sobreajuste.",
    "Dropout es una técnica de regularización que previene el sobreajuste en redes neuronales desactivando aleatoriamente un porcentaje de neuronas durante cada paso del entrenamiento. Esto obliga a la red a aprender representaciones más robustas y redundantes, ya que no puede depender de neuronas específicas. Durante la inferencia, todas las neuronas están activas pero sus salidas se escalan proporcionalmente.",
    "Dropout es una de las técnicas de regularización más efectivas y ampliamente utilizadas en Deep Learning. Es esencial para entrenar redes grandes con datos limitados.",
    "Durante cada batch de entrenamiento, cada neurona tiene una probabilidad p de ser desactivada (puesta en cero). Esto crea una subred diferente en cada iteración. El efecto es similar a entrenar un ensamble de muchas redes diferentes. En inferencia, se usa la red completa con pesos escalados por (1-p).",
    "Aplicar Dropout con p=0.5 en las capas densas de una red neuronal para clasificar sentimientos en reseñas de películas.",
    "Previene el sobreajuste efectivamente, simple de implementar, mejora la generalización del modelo.",
    "Aumenta el tiempo de entrenamiento, puede ser contraproducente en datos muy escasos, requiere ajustar la tasa de dropout adecuadamente.",
    ["Usar Dropout más alto en capas grandes y menos en capas pequeñas", "Combinar con otras técnicas de regularización", "Ajustar la tasa de dropout como hiperparámetro"],
    ["Usar Dropout durante la inferencia", "Aplicar la misma tasa a todas las capas sin considerar su tamaño", "No usar Dropout cuando se tiene suficientes datos"],
    ["TensorFlow", "PyTorch", "Keras"], [], [], [],
    ["¿Qué tasa de dropout usar?", "¿Cómo funciona dropout en inferencia?"],
    ["dropout", "regularizacion", "overfitting", "neuronas"]
)

add(
    "Batch Normalization", "batch-normalization",
    "Deep Learning", "Intermedio",
    "Técnica que normaliza las activaciones de cada capa para estabilizar y acelerar el entrenamiento.",
    "Batch Normalization es una técnica que normaliza las salidas de cada capa de una red neuronal para que tengan media cero y varianza unitaria. Esto estabiliza el proceso de entrenamiento, permite usar tasas de aprendizaje más altas, reduce la sensibilidad a la inicialización de pesos y actúa como una forma ligera de regularización. Es casi estándar en arquitecturas modernas.",
    "La Batch Normalization ha mejorado significativamente la estabilidad y velocidad del entrenamiento de redes profundas, haciendo posible entrenar redes más profundas de manera efectiva.",
    "Para cada mini-batch, se calcula la media y varianza de las activaciones, se normalizan, y luego se aplican parámetros aprendibles (gamma y beta) para que la red pueda recuperar la representación original si es necesario. En inferencia, se usan estimadores de media y varianza acumulados durante el entrenamiento.",
    "Aplicar Batch Normalization después de cada capa convolucional en una CNN para estabilizar el entrenamiento y acelerar la convergencia.",
    "Acelera el entrenamiento significativamente, permite tasas de aprendizaje más altas, reduce la sensibilidad a la inicialización.",
    "Introduce dependencia entre muestras del batch, puede causar problemas con batches pequeños, aumenta ligeramente la complejidad computacional.",
    ["Usar batch sizes adecuados (no muy pequeños)", "Colocar BN antes o después de la activación según el caso", "Monitorear el comportamiento en inferencia"],
    ["Usar batch size de 1 con Batch Normalization", "Ignorar la diferencia entre comportamiento en entrenamiento e inferencia", "No usar BN con dropout excesivo"],
    ["TensorFlow", "PyTorch", "Keras"], [], [], [],
    ["¿Dónde colocar Batch Normalization?", "¿Qué problemas causa con batches pequeños?"],
    ["batch-normalization", "normalizacion", "regularizacion", "entrenamiento"]
)

add(
    "Función de Activación", "funcion-de-activacion",
    "Deep Learning", "Básico",
    "Función matemática que introduce no linealidad en una red neuronal, permitiendo aprender patrones complejos.",
    "Una función de activación es una función matemática aplicada a la salida de cada neurona en una red neuronal. Introduce no linealidad, permitiendo que la red aprenda relaciones complejas y no lineales entre entradas y salidas. Sin funciones de activación, una red neuronal sería simplemente una transformación lineal. Las más comunes son ReLU, sigmoid, tanh y softmax.",
    "Las funciones de activación son fundamentales: sin ellas, la red no podría aprender patrones complejos. Elegir la función adecuada afecta directamente el rendimiento del modelo.",
    "Cada neurona suma sus entradas ponderadas por los pesos, añade un sesgo, y aplica la función de activación. ReLU es la más usada en capas ocultas (max(0, x)). Sigmoid comprime valores a [0,1]. Softmax convierte salidas en probabilidades. Tanh comprime a [-1,1].",
    "Usar ReLU en las capas ocultas de una red y softmax en la capa de salida para clasificación multiclase.",
    "Introducen no linealidad esencial, variadas para diferentes tareas, eficientes computacionalmente (ReLU).",
    "ReLU puede causar neuronas muertas, sigmoid puede causar vanishing gradient, requiere entender cuál usar en cada caso.",
    ["Usar ReLU como predeterminada en capas ocultas", "Usar softmax para clasificación multiclase", "Evitar sigmoid en capas profundas por vanishing gradient"],
    ["Usar sigmoid en capas ocultas profundas", "No considerar el rango de salida de la activación", "Usar activación lineal en la capa de salida de clasificación"],
    ["TensorFlow", "PyTorch", "Keras"], [], [], [],
    ["¿Qué función de activación elegir?", "¿Por qué ReLU es mejor que sigmoid?"],
    ["activacion", "relu", "sigmoid", "softmax", "no-linealidad"]
)

add(
    "Función de Pérdida (Loss Function)", "funcion-de-perdida",
    "Deep Learning", "Intermedio",
    "Función que mide qué tan lejos están las predicciones del modelo de los valores reales.",
    "Una función de pérdida (loss function o cost function) mide la diferencia entre las predicciones del modelo y los valores reales. Es la métrica que el modelo busca minimizar durante el entrenamiento. La elección de la función de pérdida depende del tipo de problema: MSE para regresión, cross-entropy para clasificación, etc. Es el signal que guía el aprendizaje del modelo.",
    "La función de pérdida es el componente más crítico del entrenamiento: define qué significa aprender para el modelo.",
    "La función de pérdida toma las predicciones del modelo y los valores reales, y calcula un escalar que representa el error. El optimizador usa este valor para ajustar los pesos mediante retropropagación. La función de pérdida debe ser diferenciable para poder calcular gradientes.",
    "Usar Mean Squared Error (MSE) para predecir precios de viviendas y Cross-Entropy para clasificar correos spam vs. no spam.",
    "Guía el entrenamiento del modelo, diferenciable para retropropagación, específica para cada tipo de problema.",
    "Elección incorrecta puede impedir la convergencia, puede ser sensible a outliers, requiere entender el problema para elegir bien.",
    ["Elegir la función según el tipo de problema (regresión/clasificación)", "Monitorear la loss curve durante el entrenamiento", "Combinar con métricas de evaluación interpretables"],
    ["Usar MSE para clasificación", "No monitorear si la loss está convergiendo", "Ignorar el impacto de outliers en la función de pérdida"],
    ["TensorFlow", "PyTorch", "Keras"], [], [], [],
    ["¿Cómo elegir la función de pérdida adecuada?", "¿Qué es la loss curve?"],
    ["loss-function", "funcion-de-perdida", "optimizacion", "entrenamiento"]
)

add(
    "Optimizador (SGD/Adam)", "optimizador",
    "Deep Learning", "Intermedio",
    "Algoritmo que ajusta los pesos del modelo minimizando la función de pérdida durante el entrenamiento.",
    "Un optimizador es el algoritmo que ajusta los pesos de una red neuronal para minimizar la función de pérdida. SGD (Stochastic Gradient Descent) es el más básico: actualiza pesos en la dirección del gradiente con una tasa de aprendizaje. Adam combina las ventajas de SGD con momentum y adaptación de tasas de aprendizaje por parámetro. Adam es el optimizador más utilizado actualmente por su robustez.",
    "El optimizador determina la velocidad y estabilidad del entrenamiento. Un buen optimizador puede reducir significativamente el tiempo de entrenamiento y mejorar la convergencia.",
    "El optimizador calcula los gradientes de la función de pérdida respecto a cada peso (usando retropropagación) y actualiza los pesos para reducir la pérdida. SGD usa una tasa de aprendizaje fija; Adam adapta la tasa por parámetro usando estimaciones de primer y segundo momento del gradiente.",
    "Usar Adam con learning rate de 0.001 como punto de partida para entrenar una red neuronal de clasificación de imágenes.",
    "Adam converge rápido en la mayoría de problemas, requiere menos ajuste de hiperparámetros, SGD puede generalizar mejor con ajuste fino.",
    "Adam puede generalizar peor que SGD bien ajustado, tasa de aprendizaje inadecuada causa convergencia lenta o inestable, requiere ajuste cuidadoso para mejores resultados.",
    ["Comenzar con Adam como optimizador por defecto", "Experimentar con SGD + momentum para mejores resultados finales", "Usar learning rate schedules para ajustar la tasa durante el entrenamiento"],
    ["Usar una tasa de aprendizaje demasiado alta", "No ajustar la tasa de aprendizaje durante el entrenamiento", "Usar SGD sin momentum en problemas complejos"],
    ["TensorFlow", "PyTorch", "Optuna"], [], [], [],
    ["¿Cuándo usar SGD en lugar de Adam?", "¿Qué es el learning rate?"],
    ["optimizador", "sgd", "adam", "learning-rate", "gradiente"]
)


# ─── 3. NLP (12) ─────────────────────────────────────────────────────────────

add(
    "Tokenización", "tokenizacion",
    "NLP", "Básico",
    "Proceso de dividir texto en unidades más pequeñas (tokens) para su procesamiento por modelos de NLP.",
    "La tokenización es el primer paso en el procesamiento de lenguaje natural: dividir un texto en unidades más pequeñas llamadas tokens. Estos pueden ser palabras, subpalabras o caracteres, dependiendo de la estrategia. La tokenización adecuada es crucial porque determina cómo el modelo interpreta y procesa el texto. Métodos comunes incluyen tokenización por palabras, BPE (Byte Pair Encoding) y WordPiece.",
    "La tokenización es el fundamento de todo sistema de NLP. Una tokenización inadecuada puede degradar significativamente el rendimiento del modelo.",
    "El tokenizador analiza el texto y lo divide según reglas predefinidas: separación por espacios, puntuación, o algoritmos aprendidos como BPE. Cada token se convierte en un ID numérico que el modelo puede procesar. Los tokens especiales como [CLS], [SEP] y [PAD] manejan estructura y secuencias de longitud variable.",
    "Un tokenizador BPE que divide 'inteligencia artificial' en subpalabras como ['inteli', 'gencia', 'arti', 'ficial'] para procesamiento por un modelo de lenguaje.",
    "Convierte texto en formato procesable, permite manejar vocabulario dinámico, base para todos los modelos de NLP modernos.",
    "Puede fragmentar palabras de maneras poco intuitivas, la calidad depende del corpus de entrenamiento del tokenizador, diferentes tokenizadores son incompatibles entre sí.",
    ["Usar el tokenizador del modelo preentrenado correspondiente", "Manejar texto en múltiples idiomas adecuadamente", "Conservar la relación token-texto para interpretabilidad"],
    ["Usar un tokenizador diferente al del modelo preentrenado", "No manejar caracteres especiales y acentos", "Ignorar tokens especiales requeridos por el modelo"],
    ["Hugging Face Tokenizers", "spaCy", "NLTK"], [], [], [],
    ["¿Qué es BPE?", "¿Cómo manejar múltiples idiomas?"],
    ["tokenizacion", "tokenization", "nlp", "texto"]
)

add(
    "Embedding (NLP)", "embedding-nlp",
    "NLP", "Intermedio",
    "Representación vectorial densa de palabras o tokens que captura significado semántico.",
    "Un embedding es una representación vectorial densa (vector de números reales) de una palabra, token o concepto que captura su significado semántico. Palabras con significados similares tienen embeddings cercanos en el espacio vectorial. Los embeddings transforman el texto de representaciones dispersas (one-hot) a representaciones densas que capturan relaciones semánticas y sintácticas.",
    "Los embeddings son el puente entre el lenguaje humano y las matemáticas del modelo. Permiten que los modelos de NLP comprendan el significado del texto.",
    "Cada palabra se mapea a un vector denso de dimensiones fijas (ej. 300 o 768). Estos vectores se aprenden durante el entrenamiento y capturan relaciones: rey - hombre + mujer ≈ reina. Los embeddings pueden ser estáticos (Word2Vec) o contextuales (BERT).",
    "El embedding de 'gato' y 'felino' estarán cercanos en el espacio vectorial, mientras que 'gato' y 'economía' estarán lejanos.",
    "Capturan relaciones semánticas, reducen dimensionalidad vs. one-hot, transferibles entre tareas.",
    "Embeddings estáticos no manejan polisemia, requieren grandes corpus para entrenar, calidad depende del corpus de entrenamiento.",
    ["Usar embeddings preentrenados para transfer learning", "Fine-tuning de embeddings para tareas específicas", "Visualizar embeddings para entender el espacio semántico"],
    ["Usar embeddings genéricos para dominios especializados sin fine-tuning", "Ignorar la dimensionalidad adecuada del embedding", "No considerar la representación de palabras fuera de vocabulario"],
    ["Gensim", "Hugging Face", "FastText"], [], [], [],
    ["¿Cómo se entrenan los embeddings?", "¿Qué es un embedding contextual?"],
    ["embedding", "word2vec", "representacion-vectorial", "nlp"]
)

add(
    "Word2Vec", "word2vec",
    "NLP", "Intermedio",
    "Algoritmo que genera embeddings de palabras aprendiendo co-ocurrencias en corpus de texto.",
    "Word2Vec es un algoritmo desarrollado por Google en 2013 que genera representaciones vectoriales (embeddings) de palabras a partir de grandes corpus de texto. Utiliza dos arquitecturas: CBOW (predice una palabra dado su contexto) y Skip-gram (predice el contexto dado una palabra). Aprendió que relaciones semánticas pueden representarse como operaciones vectoriales.",
    "Word2Vec demostró por primera vez que las máquinas pueden capturar el significado de las palabras, revolucionando el NLP y sentando las bases de modelos posteriores.",
    "El algoritmo entrena una red neuronal simple que predice palabras vecinas. Las capas ocultas aprenden representaciones vectoriales donde palabras en contextos similares están cercanas. La famosa analogía rey-reina-hombre+mujer mostró que las relaciones semánticas se capturan geométricamente.",
    "Entrenar Word2Vec en un corpus de noticias para obtener embeddings donde 'Madrid' y 'Barcelona' están cercanos (ciudades) pero lejos de 'democracia' (concepto político).",
    "Eficiente y rápido de entrenar, captura relaciones semánticas impresionantes, embeddings transferibles entre tareas.",
    "Embeddings estáticos (una palabra, un vector), no maneja polisemia ni contexto, calidad depende del corpus de entrenamiento.",
    ["Entrenar en un corpus relevante para el dominio", "Explorar analogías para validar calidad", "Combinar con otros métodos para mejores resultados"],
    ["Usar Word2Vec para tareas que requieren contexto dinámico", "Entrenar en corpus pequeños", "Ignorar el preprocesamiento del texto de entrada"],
    ["Gensim", "FastText", "spaCy"], [], [], [],
    ["¿Qué es CBOW vs. Skip-gram?", "¿Por qué Word2Vec fue tan influyente?"],
    ["word2vec", "embeddings", "nlp", "representacion-vectorial"]
)

add(
    "BERT", "bert",
    "NLP", "Avanzado",
    "Modelo preentrenado de Google que entiende el contexto bidireccional del lenguaje.",
    "BERT (Bidirectional Encoder Representations from Transformers) es un modelo de lenguaje preentrenado desarrollado por Google en 2018. Utiliza la arquitectura Transformer (solo codificador) y se entrena de manera bidireccional, lo que le permite comprender el contexto completo de cada palabra. Revolucionó el NLP al establecer nuevos récords en múltiples tareas y sentó las bases de los modelos de lenguaje modernos.",
    "BERT demostró que el preentrenamiento en grandes corpus y el fine-tuning para tareas específicas es el paradigma dominante en NLP moderno.",
    "BERT se preentrena con dos tareas: Masked Language Model (predice palabras ocultas) y Next Sentence Prediction (predice si dos oraciones son consecutivas). Luego se fine-tune para tareas específicas como clasificación, NER o respuesta a preguntas, añadiendo capas de salida específicas.",
    "Usar BERT preentrenado para clasificar sentimientos en reseñas de productos, fine-tuneando con un dataset de 10,000 reseñas etiquetadas.",
    "Comprensión bidireccional del contexto, múltiples variantes para diferentes tareas, estado del arte en muchas tareas de NLP.",
    "Requiere GPUs para entrenamiento e inferencia, modelo grande y lento en inferencia, puede ser overkill para tareas simples.",
    ["Usar modelos BERT ligeros como DistilBERT para producción", "Fine-tuning con datos específicos del dominio", "Combinar con embeddings de dominio específico"],
    ["Entrenar BERT desde cero sin necesidad", "No ajustar la tasa de aprendizaje para fine-tuning", "Ignorar el límite de longitud de secuencia (512 tokens)"],
    ["Hugging Face Transformers", "TensorFlow Hub", "BERT-as-Service"], [], [], [],
    ["¿Cómo funciona el preentrenamiento de BERT?", "¿Qué es DistilBERT?"],
    ["bert", "transformers", "nlp", "preentrenado"]
)

add(
    "GPT", "gpt",
    "NLP", "Avanzado",
    "Modelo generativo de OpenAI basado en Transformers que genera texto coherente y contextual.",
    "GPT (Generative Pre-trained Transformer) es una familia de modelos de lenguaje desarrollada por OpenAI. Utiliza la arquitectura Transformer (solo decodificador) y se entrena de manera autoregresiva para predecir el siguiente token. GPT-3, GPT-4 y versiones posteriores han demostrado capacidades emergentes impresionantes: razonamiento, código, traducción y generación de texto coherente a escala sin precedentes.",
    "GPT representó un punto de inflexión en IA: demostró que los modelos escalados pueden realizar tareas para las que no fueron explícitamente entrenados (aprendizaje in-context).",
    "GPT se preentrena prediciendo el siguiente token en secuencias de texto masivas. En inferencia, genera texto secuencialmente: genera un token, lo agrega a la entrada, y repite. Las capacidades emergentes aparecen con el escalado: GPT-4 puede razonar, programar y pasar exámenes profesionales.",
    "ChatGPT, basado en GPT-4, que responde preguntas complejas, genera código Python y explica conceptos científicos.",
    "Genera texto coherente y versátil, capacidades emergentes con el escalado, ampliamente accesible vía API.",
    "Costoso de entrenar y ejecutar, puede generar información incorrecta (alucinaciones), requiere grandes recursos computacionales.",
    ["Usar la API de OpenAI para prototipado rápido", "Implementar guardrails para prevenir usos no deseados", "Evaluar rigurosamente las salidas del modelo"],
    ["Confiar ciegamente en la información generada", "No validar las respuestas con fuentes externas", "Ignorar los costos de inferencia a gran escala"],
    ["OpenAI API", "Hugging Face", "LangChain"], [], [], [],
    ["¿Cómo funciona la generación autoregresiva?", "¿Qué son las capacidades emergentes?"],
    ["gpt", "openai", "generacion-texto", "nlp"]
)

add(
    "Seq2Seq", "seq2seq",
    "NLP", "Intermedio",
    "Arquitectura de encoder-decoder que transforma secuencias de entrada en secuencias de salida.",
    "Seq2Seq (Sequence-to-Sequence) es una arquitectura de red neuronal que transforma una secuencia de entrada en una secuencia de salida de longitud diferente. Consta de un encoder que comprime la entrada en una representación fija y un decoder que genera la salida secuencialmente. Es fundamental para traducción automática, resumen de texto, chatbots y otras tareas de transformación de secuencias.",
    "Seq2Seq es la base de sistemas de traducción automática como Google Translate y de muchos sistemas de diálogo.",
    "El encoder procesa la secuencia de entrada y produce un vector de contexto (hidden state). El decoder toma este vector y genera la secuencia de salida token por token. Sin mecanismos de atención, el vector de contexto debe capturar toda la información de la entrada, lo que limita la efectividad en secuencias largas.",
    "Un sistema de traducción automática que convierte una oración en español a inglés usando un encoder para español y un decoder para inglés.",
    "Transforma secuencias de longitudes diferentes, versátil para múltiples tareas, base para modelos más avanzados con atención.",
    "El vector de contexto es un cuello de botella, difícil para secuencias muy largas, sensible a la calidad de la tokenización.",
    ["Agregar mecanismos de atención para secuencias largas", "Usar teacher forcing durante el entrenamiento", "Bidireccionalizar el encoder para mejor comprensión"],
    ["No usar mecanismos de atención con secuencias largas", "No aplicar teacher forcing adecuadamente", "Usar la misma red para encoder y decoder sin justificación"],
    ["TensorFlow", "PyTorch", "OpenNMT"], [], [], [],
    ["¿Qué es teacher forcing?", "¿Cómo funciona la atención en Seq2Seq?"],
    ["seq2seq", "encoder-decoder", "traduccion", "nlp"]
)

add(
    "Mecanismo de Atención", "mecanismo-de-atencion",
    "NLP", "Avanzado",
    "Técnica que permite a los modelos enfocarse en partes relevantes de la entrada al generar cada token de salida.",
    "El mecanismo de atención es una técnica que permite a un modelo de NLP ponderar la importancia de diferentes partes de la entrada al generar cada token de salida. En lugar de comprimir toda la información en un solo vector, la atención calcula pesos para cada token de entrada, permitiendo al modelo mirar las partes más relevantes. Es el componente clave de los Transformers y ha revolucionado el NLP.",
    "La atención es el componente más influyente en la arquitectura moderna de NLP. Sin ella, los modelos no podrían manejar secuencias largas efectivamente.",
    "Para cada token de salida, la atención calcula un score de compatibilidad con cada token de entrada. Estos scores se normalizan con softmax para obtener pesos de atención. La salida es una suma ponderada de los valores de entrada, donde los tokens más relevantes tienen mayor peso. Los Transformers usan atención multi-cabeza para capturar diferentes tipos de relaciones.",
    "En traducción automática, al traducir 'banco', el modelo presta atención a 'bank' (institución) o 'riverbank' (orilla) según el contexto de la oración original.",
    "Captura dependencias de largo alcance, mejora la interpretabilidad del modelo, base de la arquitectura Transformer.",
    "Costo cuadrático con la longitud de secuencia, requiere mucha memoria para secuencias largas, complejidad en la implementación.",
    ["Usar attention masking para secuencias de longitud variable", "Visualizar los pesos de atención para interpretabilidad", "Combinar con positional encoding para mantener el orden"],
    ["Ignorar la complejidad computacional en secuencias largas", "No usar masks en secuencias padding", "Usar atención sin positional encoding"],
    ["Hugging Face Transformers", "TensorFlow", "PyTorch"], [], [], [],
    ["¿Qué es la atención multi-cabeza?", "¿Cómo se visualizan los pesos de atención?"],
    ["atencion", "attention", "transformers", "nlp"]
)

add(
    "Análisis de Sentimientos", "analisis-de-sentimientos",
    "NLP", "Intermedio",
    "Técnica de NLP que determina la opinión o actitud expresada en un texto (positivo, negativo, neutro).",
    "El análisis de sentimientos es una técnica de procesamiento de lenguaje natural que identifica y extrae opiniones, emociones y actitudes de un texto. Clasifica el texto como positivo, negativo o neutro (o una escala de sentimiento). Es ampliamente utilizado en redes sociales, atención al cliente, reputación de marca y investigación de mercado.",
    "El análisis de sentimientos permite a las empresas entender la opinión pública sobre sus productos, servicios y marca a escala masiva.",
    "El modelo procesa el texto (tokenización, embeddings), lo analiza con un clasificador (CNN, LSTM, Transformer), y produce una etiqueta de sentimiento junto con una puntuación de confianza. Los modelos modernos pueden detectar sentimientos matizados como sarcasmo, ira o satisfacción parcial.",
    "Analizar miles de reseñas de Twitter sobre un producto nuevo para identificar tendencias de satisfacción y áreas de mejora.",
    "Automatiza el análisis de opiniones a gran escala, permite monitoreo en tiempo real, útil para investigación de mercado y atención al cliente.",
    "Difícil con sarcasmo y matices, sensible al idioma y contexto cultural, requiere datos etiquetados del dominio.",
    ["Entrenar con datos del dominio específico", "Usar modelos preentrenados como BERT para mejor precisión", "Combinar con análisis de aspectos para mayor granularidad"],
    ["Asumir que un modelo funciona igual para todos los dominios", "No manejar el sarcasmo en las evaluaciones", "Ignorar la dimensión multilingüe del análisis"],
    ["VADER", "TextBlob", "Hugging Face"], [], [], [],
    ["¿Cómo manejar sarcasmo?", "¿Qué es el análisis de aspectos?"],
    ["sentimientos", "sentiment-analysis", "nlp", "opiniones"]
)

add(
    "Reconocimiento de Entidades Nombradas (NER)", "ner",
    "NLP", "Intermedio",
    "Técnica que identifica y clasifica entidades como personas, organizaciones, lugares en texto.",
    "El Reconocimiento de Entidades Nombradas (NER) es una tarea de NLP que identifica y clasifica entidades en texto en categorías predefinidas como personas (PER), organizaciones (ORG), ubicaciones (LOC), fechas (DATE) y más. Es fundamental para extracción de información, búsqueda semántica, sistemas de respuesta a preguntas y muchos más.",
    "NER es esencial para entender el contenido del texto: quién, qué, dónde y cuándo. Es un componente clave en sistemas de información y conocimiento.",
    "El modelo asigna una etiqueta a cada token del texto indicando si pertenece a una entidad y de qué tipo. Los modelos modernos usan Transformers preentrenados y pueden alcanzar precisión superior al 95% en dominios bien definidos. El formato BIO (Beginning, Inside, Outside) es el estándar para la anotación.",
    "Extraer automáticamente de un artículo de periódico: [Barack Obama]PER viajó a [Washington]LOC el [lunes]DATE para reunirse con [Facebook]ORG.",
    "Automatiza la extracción de información clave, escalable a grandes volúmenes de texto, base para sistemas de conocimiento.",
    "Difícil para entidades ambiguas, requiere entrenamiento con datos anotados del dominio, puede fallar con entidades nuevas o raras.",
    ["Usar modelos preentrenados y fine-tuning para dominios específicos", "Definir las categorías de entidades según el caso de uso", "Evaluar con métricas de precisión, recall y F1"],
    ["No considerar entidades compuestas", "Usar un modelo genérico para dominios muy especializados", "Ignorar la evaluación de entidades fuera de entrenamiento"],
    ["spaCy", "NLTK", "Hugging Face"], [], [], [],
    ["¿Qué es el formato BIO?", "¿Cómo mejorar NER para dominios especializados?"],
    ["ner", "entidades", "extraccion-informacion", "nlp"]
)

add(
    "Clasificación de Texto", "clasificacion-de-texto",
    "NLP", "Intermedio",
    "Tarea de NLP que asigna categorías o etiquetas predefinidas a documentos de texto.",
    "La clasificación de texto es una de las tareas más fundamentales del NLP: asignar una o más etiquetas predefinidas a un documento o fragmento de texto. Incluye categorización de noticias, filtrado de spam, clasificación de emails por prioridad, detección de contenido tóxico, y muchas más. Los modelos modernos usan Transformers preentrenados para alcanzar altas precisiones.",
    "La clasificación de texto es una de las aplicaciones más comunes y rentables del NLP en la industria.",
    "El modelo procesa el texto, extrae representaciones (embeddings), y las pasa por un clasificador que produce probabilidades para cada categoría. Los modelos modernos usan BERT o variantes con una capa de clasificación añadida. Se puede entrenar desde cero o usando transfer learning.",
    "Un sistema que clasifica automáticamente los emails de soporte técnico en categorías: hardware, software, facturación o red.",
    "Amplia variedad de aplicaciones, alta precisión con modelos modernos, escalable a millones de documentos.",
    "Requiere datos etiquetados del dominio, puede ser sensible a la calidad del texto de entrada, desequilibrio de clases puede afectar el rendimiento.",
    ["Usar transfer learning con modelos preentrenados", "Manejar el desbalance de clases con sobremuestreo o pesos", "Evaluar con F1-score en problemas con clases desbalanceadas"],
    ["No manejar el desbalance de clases", "Usar solo accuracy como métrica en problemas desbalanceados", "No preprocesar adecuadamente el texto de entrada"],
    ["Hugging Face", "Scikit-learn", "TensorFlow"], [], [], [],
    ["¿Cómo manejar múltiples etiquetas?", "¿Qué métricas usar con clases desbalanceadas?"],
    ["clasificacion", "texto", "categorizacion", "nlp"]
)

add(
    "Modelo de Lenguaje", "modelo-de-lenguaje",
    "NLP", "Intermedio",
    "Modelo estadístico que predice la probabilidad de secuencias de tokens en un lenguaje.",
    "Un modelo de lenguaje es un modelo estadístico o de deep learning que asigna probabilidades a secuencias de tokens (palabras o subpalabras). Predice qué token es más probable dado el contexto anterior. Los modelos de lenguaje modernos (como GPT, BERT) se basan en Transformers y pueden realizar tareas como generación de texto, completado, traducción y respuesta a preguntas.",
    "Los modelos de lenguaje son la tecnología detrás de los asistentes virtuales, la traducción automática y la generación de contenido por IA.",
    "Un modelo de lenguaje aprende P(token | contexto) a partir de enormes corpus de texto. Los modelos autoregresivos (GPT) predicen el siguiente token. Los modelos de enmascaramiento (BERT) predicen tokens ocultos. Pueden ser generales (GPT) o especializados (BioBERT para biomedical).",
    "GPT-4 completando automáticamente código Python basándose en un comentario que describe la función deseada.",
    "Base para múltiples tareas de NLP, capacidades emergentes con el escalado, preentrenados y transferibles.",
    "Requieren enormes recursos para entrenar, pueden generar texto incorrecto (alucinaciones), difíciles de controlar y alinear.",
    ["Usar modelos preentrenados y fine-tuning", "Implementar filtros de contenido y validación", "Evaluar rigurosamente en el dominio de aplicación"],
    ["Generar contenido sin verificación humana", "Ignorar los sesgos en los datos de entrenamiento", "No considerar las implicaciones éticas de la generación"],
    ["Hugging Face Transformers", "OpenAI", "Google PaLM"], [], [], [],
    ["¿Cuál es la diferencia entre GPT y BERT?", "¿Qué son las capacidades emergentes?"],
    ["modelo-lenguaje", "language-model", "generacion", "nlp"]
)

add(
    "Prompt Engineering", "prompt-engineering",
    "NLP", "Intermedio",
    "Diseño estratégico de entradas (prompts) para guiar a modelos de lenguaje hacia resultados deseados.",
    "El Prompt Engineering es la disciplina de diseñar, optimizar y estructurar las entradas de texto (prompts) que se envían a modelos de lenguaje para obtener resultados precisos y útiles. Incluye técnicas como few-shot learning, chain-of-thought, self-consistency y más. Es una habilidad crítica en la era de los LLMs, ya que la calidad del prompt determina directamente la calidad de la respuesta.",
    "El Prompt Engineering es la habilidad más accesible para interactuar con LLMs. No requiere programación pero sí comprensión profunda del comportamiento del modelo.",
    "Un prompt efectivo incluye: instrucción clara, contexto relevante, formato de salida deseado y ejemplos. Técnicas avanzadas incluyen: few-shot (dar ejemplos), chain-of-thought (pensar paso a paso), role-playing (asignar un rol al modelo) y constraints (definir límites).",
    "En lugar de preguntar 'Resume este texto', escribir: 'Eres un editor experto. Resume el siguiente texto en 3 puntos clave, manteniendo los datos numéricos exactos: [texto]'.",
    "Accesible sin conocimientos técnicos profundos, permite aprovechar LLMs sin fine-tuning, iterativo y mejora con experiencia.",
    "Dependiente del modelo y su versión, puede requerir muchas iteraciones, no siempre produce resultados consistentes.",
    ["Documentar prompts exitosos para reutilización", "Experimentar con variaciones sistemáticamente", "Combinar múltiples técnicas para problemas complejos"],
    ["Asumir que un prompt funciona igual en todos los modelos", "No iterar y conformarse con la primera respuesta", "Ignorar el contexto y las limitaciones del modelo"],
    ["OpenAI Playground", "LangChain", "PromptFlow"], [], [], [],
    ["¿Qué es el few-shot learning?", "¿Cómo mejorar la consistencia de las respuestas?"],
    ["prompt-engineering", "llm", "chatgpt", "nlp"]
)


# ─── 4. Computer Vision (10) ────────────────────────────────────────────────

add(
    "Detección de Objetos", "deteccion-de-objetos",
    "Computer Vision", "Intermedio",
    "Tarea de visión por computadora que localiza y clasifica múltiples objetos en una imagen.",
    "La detección de objetos es una tarea de visión por computadora que localiza (bounding box) y clasifica múltiples objetos dentro de una imagen. A diferencia de la clasificación de imagen, la detección dice dónde están y qué son. Algoritmos como YOLO, SSD y Faster R-CNN son los estándares. Es fundamental en coches autónomos, vigilancia, robótica y más.",
    "La detección de objetos es esencial para sistemas que necesitan entender el mundo visual: coches autónomos, sistemas de seguridad, control de calidad industrial.",
    "Los modelos de detección combinan extracción de características (CNN backbone) con mecanismos de localización (RPN, anchor boxes). Procesan la imagen y producen bounding boxes con clases y confianzas. YOLO lo hace en un solo paso (real-time), mientras que R-CNN usa dos pasos (más preciso).",
    "Un sistema de seguridad que detecta personas no autorizadas en una zona restringida en tiempo real.",
    "Identifica y localiza múltiples objetos, funciona en tiempo real con YOLO, escalable a miles de categorías.",
    "Requiere grandes datasets anotados, difícil con objetos pequeños o superpuestos, costoso computacionalmente para modelos precisos.",
    ["Usar YOLOv8 para aplicaciones en tiempo real", "Fine-tuning con datos del dominio específico", "Data augmentation para mejorar la generalización"],
    ["No manejar la superposición de objetos", "Ignorar la escala de los objetos en la imagen", "No optimizar para el hardware de producción"],
    ["YOLO", "OpenCV", "Detectron2"], [], [], [],
    ["¿Cómo funciona YOLO?", "¿Qué son los anchor boxes?"],
    ["deteccion-objetos", "yolo", "vision-por-computadora", "bounding-box"]
)

add(
    "Clasificación de Imágenes", "clasificacion-de-imagenes",
    "Computer Vision", "Básico",
    "Tarea de asignar una etiqueta o categoría a una imagen completa.",
    "La clasificación de imágenes es una de las tareas fundamentales de la visión por computadora: asignar una etiqueta o categoría a una imagen completa. El modelo analiza la imagen y produce una distribución de probabilidades sobre las clases posibles. Ha avanzado enormemente con el Deep Learning, desde AlexNet (2012) hasta modelos que superan el rendimiento humano.",
    "La clasificación de imágenes es la base de muchas aplicaciones: diagnóstico médico, clasificación de productos, control de calidad y más.",
    "Una CNN procesa la imagen a través de capas de convolución y pooling, extrayendo características jerárquicas. Las capas finales producen probabilidades para cada clase. Se puede entrenar desde cero o usar transfer learning con modelos preentrenados como ResNet, EfficientNet.",
    "Un sistema que clasifica imágenes de satélite en categorías: bosque, agua, urbano, agrícola para monitoreo ambiental.",
    "Fundamental en visión por computadora, modelos preentrenados alcanzan alta precisión, amplia gama de aplicaciones.",
    "Requiere grandes datasets etiquetados, sensible a variaciones de iluminación y ángulo, puede fallar ante distribuciones diferentes a las de entrenamiento.",
    ["Usar transfer learning con modelos preentrenados", "Aplicar data augmentation para más diversidad", "Evaluar con matrices de confusión y métricas por clase"],
    ["No aplicar data augmentation", "Entrenar desde cero cuando hay modelos preentrenados disponibles", "No considerar el balance de clases"],
    ["TensorFlow", "PyTorch", "timm"], [], [], [],
    ["¿Qué es transfer learning en clasificación?", "¿Cómo manejar clases desbalanceadas?"],
    ["clasificacion-imagenes", "cnn", "vision-por-computadora"]
)

add(
    "Segmentación Semántica", "segmentacion-semantica",
    "Computer Vision", "Avanzado",
    "Tarea que asigna una etiqueta de clase a cada píxel de una imagen para entender su contenido.",
    "La segmentación semántica es una tarea de visión por computadora que asigna una etiqueta de clase a cada píxel de una imagen, creando un mapa de segmentación. A diferencia de la detección de objetos, la segmentación produce contornos precisos de cada región. Es fundamental en conducción autónoma, medicina y agricultura de precisión.",
    "La segmentación semántica es esencial cuando se necesita comprensión pixel-level de una imagen: conducción autónoma, medicina, agricultura de precisión.",
    "Los modelos de segmentación como U-Net, DeepLab y SegNet combinan encoder-decoder con skip connections. El encoder extrae características y el decoder upsamples para producir un mapa de segmentación del mismo tamaño que la imagen original.",
    "Un sistema médico que segmenta tumores en imágenes de resonancia magnética, delimitando exactamente los bordes del tumor.",
    "Comprensión pixel-level de la imagen, resultados más precisos que bounding boxes, esencial en aplicaciones médicas y de conducción.",
    "Requiere anotación pixel-level muy costosa, computacionalmente intensiva, puede ser imprecisa en bordes difusos.",
    ["Usar arquitecturas U-Net para datos médicos", "Aplicar data augmentation espacial", "Combinar con CRF para refinar bordes"],
    ["No manejar correctamente las clases de fondo", "Ignorar la resolución de la imagen de entrada", "No usar skip connections en arquitecturas tipo U-Net"],
    ["DeepLab", "Segment Anything (SAM)", "OpenCV"], [], [], [],
    ["¿Qué es U-Net?", "¿Cuál es la diferencia entre segmentación semántica e instance segmentation?"],
    ["segmentacion", "pixel-level", "vision-por-computadora"]
)

add(
    "YOLO (You Only Look Once)", "yolo-algoritmo",
    "Computer Vision", "Intermedio",
    "Algoritmo de detección de objetos en tiempo real que procesa la imagen en un solo paso.",
    "YOLO (You Only Look Once) es un algoritmo de detección de objetos que procesa la imagen completa en un solo paso (single-shot), lo que lo hace extremadamente rápido y adecuado para aplicaciones en tiempo real. Desde su creación en 2016, ha evolucionado a través de versiones (YOLOv1-v8) mejorando precisión y velocidad.",
    "YOLO es el algoritmo más utilizado para detección de objetos en tiempo real: drones, seguridad, robótica, conducción autónoma.",
    "YOLO divide la imagen en una cuadrícula y predice bounding boxes y probabilidades de clase para cada celda simultáneamente. Procesa la imagen una sola vez, haciéndolo más rápido que R-CNN. Versiones recientes como YOLOv8 incorporan mejoras como attention mechanisms y mejor manejo de objetos pequeños.",
    "Un drone con YOLOv8 que detecta y cuenta vehículos en estacionamiento en tiempo real para gestión de parking inteligente.",
    "Extremadamente rápido (real-time), buen balance entre velocidad y precisión, fácil de implementar y desplegar.",
    "Menor precisión que modelos de dos pasos en objetos pequeños, puede fallar con objetos muy superpuestos, requiere ajuste de non-max suppression.",
    ["Usar la versión más reciente de YOLO", "Ajustar el umbral de confianza según el caso", "Usar data augmentation para mejorar la generalización"],
    ["No ajustar el non-max suppression adecuadamente", "Usar YOLO para objetos muy pequeños sin ajuste", "Ignorar el balance velocidad-precisión para el caso de uso"],
    ["Ultralytics", "OpenCV", "Darknet"], [], [], [],
    ["¿Cómo funciona el non-max suppression?", "¿Cuál es la última versión de YOLO?"],
    ["yolo", "deteccion-objetos", "real-time", "vision-por-computadora"]
)

add(
    "OpenCV", "opencv",
    "Computer Vision", "Básico",
    "Biblioteca open-source de visión por computadora con herramientas para procesamiento de imágenes y video.",
    "OpenCV (Open Source Computer Vision Library) es la biblioteca más popular y completa para visión por computadora. Ofrece más de 2500 algoritmos optimizados para procesamiento de imágenes, detección de objetos, reconocimiento facial, seguimiento de movimiento y más. Disponible en Python, C++, Java y otros lenguajes.",
    "OpenCV es una herramienta indispensable para cualquier proyecto de visión por computadora. Es la base de miles de aplicaciones industriales y académicas.",
    "OpenCV proporciona funciones para: lectura y escritura de imágenes, transformaciones geométricas, filtrado, detección de bordes, histogramas, segmentación, detección de caras (Haar cascades), y mucho más. Con el soporte de DNN, también puede cargar modelos de deep learning preentrenados.",
    "Usar OpenCV para detectar rostros en una cámara web en tiempo real, dibujando bounding boxes alrededor de cada rostro detectado.",
    "Amplia variedad de algoritmos optimizados, multiplataforma y multi-lenguaje, documentación extensa y comunidad activa.",
    "API antigua y a veces confusa, no tiene soporte nativo para deep learning avanzado, requiere conocimiento de procesamiento de imágenes.",
    ["Combinar OpenCV con deep learning para tareas avanzadas", "Usar OpenCV contrib para funciones experimentales", "Optimizar con CUDA para procesamiento en GPU"],
    ["Usar OpenCV para todo sin considerar alternativas", "Ignorar la conversión de espacios de color", "No manejar correctamente los canales de color (BGR vs RGB)"],
    ["Dlib", "Pillow", "Scikit-image"], [], [], [],
    ["¿OpenCV usa RGB o BGR?", "¿Cómo cargar modelos de deep learning en OpenCV?"],
    ["opencv", "vision-por-computadora", "procesamiento-imagenes"]
)

add(
    "Reconocimiento Facial", "reconocimiento-facial",
    "Computer Vision", "Intermedio",
    "Tecnología que identifica o verifica personas a partir de sus características faciales.",
    "El reconocimiento facial es una tecnología de visión por computadora que identifica o verifica la identidad de personas a partir de sus características faciales. Incluye detección de rostros, alineación e identificación. Se utiliza en seguridad, desbloqueo de dispositivos, control de acceso y más.",
    "El reconocimiento facial tiene aplicaciones masivas en seguridad y autenticación, pero también plantea serias preocupaciones éticas sobre privacidad y vigilancia.",
    "El proceso tiene tres pasos: 1) Detección del rostro en la imagen, 2) Extracción de características faciales (embeddings usando redes siamesas), 3) Comparación del embedding con una base de datos usando distancia euclidiana o coseno. Modelos como FaceNet, ArcFace y DeepFace son los estándares.",
    "Un sistema de control de acceso que verifica la identidad de empleados escaneando sus rostros al entrar al edificio.",
    "Autenticación sin contacto, rápida y precisa en condiciones controladas, escalable a grandes volúmenes.",
    "Problemas con iluminación, ángulo y expresiones, preocupaciones éticas y de privacidad, puede ser engañada con fotos o máscaras.",
    ["Implementar liveness detection (detección de vida)", "Cumplir regulaciones de protección de datos", "Usar modelos robustos a variaciones de iluminación"],
    ["No considerar el sesgo demográfico en los datos de entrenamiento", "No implementar mecanismos anti-spoofing", "Ignorar las implicaciones éticas del uso"],
    ["FaceNet", "DeepFace", "dlib"], [], [], [],
    ["¿Cómo funciona FaceNet?", "¿Qué es el liveness detection?"],
    ["reconocimiento-facial", "face-recognition", "vision-por-computadora"]
)

add(
    "OCR (Reconocimiento Óptico de Caracteres)", "ocr",
    "Computer Vision", "Intermedio",
    "Tecnología que extrae texto de imágenes, documentos escaneados o fotos.",
    "OCR (Optical Character Recognition) es una tecnología que convierte texto de imágenes, documentos escaneados o fotos en texto digital editable y buscable. Los sistemas OCR modernos combinan procesamiento de imagen clásico con deep learning para lograr altas precisiones incluso con fuentes variadas y condiciones de imagen imperfectas.",
    "El OCR digitaliza millones de documentos diariamente: facturas, libros, matrículas, pasaportes, formularios médicos y más. Es fundamental para la automatización de procesos documentales.",
    "El proceso OCR tiene etapas: preprocesamiento (binarización, corrección de perspectiva), segmentación (encontrar líneas y palabras), reconocimiento (clasificar cada carácter o palabra) y postprocesamiento (corrección ortográfica). Modelos modernos como Tesseract 5 y EasyOCR usan LSTM y Transformers.",
    "Un sistema que extrae automáticamente datos de facturas escaneadas para su procesamiento contable.",
    "Digitaliza documentos de forma automática, reduce el trabajo manual de entrada de datos, buscable y indexable el texto extraído.",
    "Sensible a la calidad de la imagen, puede fallar con fuentes decorativas o manuscritas, requiere preprocesamiento adecuado.",
    ["Aplicar preprocesamiento de imagen antes del OCR", "Usar modelos modernos con LSTM/Transformers", "Implementar diccionario de corrección post-procesamiento"],
    ["No preprocesar la imagen antes del OCR", "Usar OCR genérico para documentos especializados", "No evaluar la precisión del OCR"],
    ["Tesseract", "EasyOCR", "PaddleOCR"], [], [], [],
    ["¿Cómo mejorar la precisión del OCR?", "¿Qué es Tesseract?"],
    ["ocr", "texto", "documentos", "vision-por-computadora"]
)

add(
    "Extracción de Características", "extraccion-de-caracteristicas",
    "Computer Vision", "Intermedio",
    "Proceso de identificar y representar propiedades visuales relevantes de una imagen.",
    "La extracción de características es el proceso de identificar y representar propiedades visuales relevantes de una imagen. Antes del Deep Learning, se usaban métodos manuales (SIFT, SURF, HOG). Ahora, las CNN extraen automáticamente las características más relevantes en cada capa.",
    "La extracción de características es el puente entre la imagen cruda y la toma de decisiones. Las CNN han automatizado este proceso, pero entender los fundamentos sigue siendo importante.",
    "Los métodos clásicos detectan puntos de interés, bordes o texturas manualmente. Las CNN aprenden automáticamente: primeras capas detectan bordes, capas intermedias texturas y patrones, capas profundas conceptos abstractos. El backbone de una CNN es esencialmente un extractor de características.",
    "Usar las capas intermedias de ResNet como extractor de características para comparar similitud entre imágenes de productos.",
    "Representa información visual de forma compacta, las CNN aprenden automáticamente las mejores características, transferible entre tareas similares.",
    "Los métodos manuales requieren conocimiento del dominio, las características aprendidas pueden ser difíciles de interpretar, requiere ajuste para diferentes dominios visuales.",
    ["Usar transfer learning con backbones preentrenados", "Visualizar las características de capas intermedias para interpretabilidad", "Combinar características de diferentes capas para robustez"],
    ["Usar solo la última capa de una CNN para extracción", "No ajustar el extractor para el dominio específico", "Ignorar la dimensionalidad de las características extraídas"],
    ["OpenCV", "PyTorch", "TensorFlow"], [], [], [],
    ["¿Qué es SIFT?", "¿Cómo extraen características las CNN?"],
    ["extraccion-caracteristicas", "feature-extraction", "cnn"]
)

add(
    "Data Augmentation", "data-augmentation-cv",
    "Computer Vision", "Básico",
    "Técnicas para aumentar artificialmente el tamaño de un dataset transformando las imágenes existentes.",
    "La Data Augmentation es un conjunto de técnicas que aumentan artificialmente el tamaño y diversidad de un dataset de entrenamiento aplicando transformaciones aleatorias a las imágenes existentes. Incluye rotaciones, flip, recorte, cambio de brillo/contraste, ruido, etc. Es una de las estrategias más efectivas para mejorar la generalización.",
    "La data augmentation es esencial cuando se tienen pocos datos de entrenamiento. Puede mejorar significativamente la precisión sin recopilar más datos reales.",
    "Las transformaciones se aplican aleatoriamente durante cada época de entrenamiento: rotar la imagen, voltear horizontalmente, cambiar brillo y contraste, añadir ruido gaussiano, recortar aleatoriamente. Esto crea variantes de cada imagen que el modelo nunca ha visto exactamente.",
    "Para entrenar un clasificador de hojas de plantas con solo 500 imágenes, aplicar rotaciones, flips y cambios de color para crear 5000 variantes de entrenamiento.",
    "Aumenta el dataset sin recopilar datos reales, mejora la generalización y reduce sobreajuste, simple de implementar.",
    "Transformaciones pueden crear imágenes no realistas, no aumenta la información fundamental de los datos, requiere selección cuidadosa de transformaciones.",
    ["Usar transformaciones realistas para el dominio", "Combinar múltiples transformaciones", "Aplicar augmentation solo al conjunto de entrenamiento"],
    ["Aplicar augmentation al conjunto de validación", "Usar transformaciones que creen imágenes no realistas", "No considerar las transformaciones adecuadas para el problema"],
    ["Albumentations", "imgaug", "TensorFlow Data"], [], [], [],
    ["¿Qué transformaciones son más efectivas?", "¿Cuándo NO usar data augmentation?"],
    ["data-augmentation", "aumentacion-datos", "vision-por-computadora"]
)

add(
    "Transfer Learning (CV)", "transfer-learning-cv",
    "Computer Vision", "Intermedio",
    "Técnica que reutiliza un modelo preentrenado en una tarea como punto de partida para otra diferente.",
    "El Transfer Learning es una técnica donde se reutiliza un modelo que fue entrenado en una tarea grande (ej. clasificación de ImageNet) como punto de partida para una tarea diferente pero relacionada. En lugar de entrenar desde cero, se ajustan las capas finales del modelo preentrenado. Es una de las técnicas más importantes en Deep Learning moderno.",
    "El Transfer Learning ha democratizado el Deep Learning: permite lograr resultados de estado del arte con datasets pequeños y tiempo de entrenamiento reducido.",
    "Se toma un modelo preentrenado (ej. ResNet-50 en ImageNet), se congelan las capas iniciales (que aprenden características genéricas), y se reentrenan las capas finales para la tarea específica. Cuanto más similar sea la tarea original, mejor funcionará.",
    "Usar ResNet-50 preentrenado en ImageNet para clasificar especies de aves con un dataset de solo 200 imágenes por clase.",
    "Reduce drásticamente el tiempo de entrenamiento, funciona bien con pocos datos, resultados de estado del arte accesibles.",
    "Puede no funcionar si las tareas son muy diferentes, las primeras capas pueden no ser relevantes, requiere comprensión de qué capas congelar/ajustar.",
    ["Congelar las primeras capas y fine-tuning de las últimas", "Experimentar con diferentes tasas de aprendizaje por capa", "Evaluar si el dominio fuente y objetivo son similares"],
    ["Fine-tuning todas las capas desde el inicio", "No ajustar la tasa de aprendizaje para fine-tuning", "Usar transfer learning entre dominios muy diferentes sin adaptación"],
    ["Hugging Face", "timm", "TensorFlow Hub"], [], [], [],
    ["¿Cuándo usar transfer learning?", "¿Qué es el fine-tuning?"],
    ["transfer-learning", "fine-tuning", "preentrenado", "image-net"]
)

# ─── 5. MLOps y Herramientas (12) ───────────────────────────────────────────

add(
    "TensorFlow", "tensorflow",
    "MLOps y Herramientas", "Intermedio",
    "Framework de Deep Learning de Google para construcción y despliegue de modelos de ML.",
    "TensorFlow es un framework de código abierto desarrollado por Google para construir, entrenar y desplegar modelos de ML y deep learning. Ofrece APIs de múltiples niveles (tf.keras, TF Lite, TF.js) y soporta entrenamiento en CPU, GPU y TPU. Es ampliamente utilizado en producción por su escalabilidad y herramientas de despliegue.",
    "TensorFlow es uno de los dos frameworks dominantes en Deep Learning. Es la elección preferida para muchas aplicaciones en producción gracias a su madurez y herramientas de despliegue.",
    "TensorFlow utiliza grafos de computación (eager execution en TF2) y tiene un ecosistema completo: TF Data para pipelines, TF Lite para dispositivos móviles, TF.js para navegadores, TF Serving para producción.",
    "Usar tf.keras para construir y entrenar una CNN que clasifique imágenes de radiografías, y desplegarla con TF Serving para inferencia en producción.",
    "Ecosistema completo de herramientas, soporte TPU nativo, TF Lite para dispositivos móviles y embebidos.",
    "Curva de aprendizaje pronunciada vs PyTorch, la API de bajo nivel puede ser confusa, debugging más difícil.",
    ["Usar tf.keras para prototipado rápido", "Aprovechar TF Lite para despliegue en dispositivos", "Usar TensorBoard para monitoreo visual"],
    ["Usar la API de bajo nivel sin necesidad", "No aprovechar TF Lite para producción", "Ignorar TensorBoard para monitoreo"],
    ["PyTorch", "Keras", "TensorBoard"], [], [], [],
    ["¿TensorFlow vs. PyTorch?", "¿Qué es TF Lite?"],
    ["tensorflow", "deep-learning", "google", "framework"]
)

add(
    "PyTorch", "pytorch",
    "MLOps y Herramientas", "Intermedio",
    "Framework de Deep Learning de Meta conocido por su flexibilidad y facilidad de uso.",
    "PyTorch es un framework de Deep Learning desarrollado por Meta que utiliza grafos de computación dinámicos (define-by-run). Es conocido por su intuitividad, flexibilidad y facilidad de debugging. Ha ganado popularidad masiva en investigación y está ganando terreno en producción.",
    "PyTorch es el framework preferido en investigación y está creciendo rápidamente en producción. Dominante en NLP y generación de modelos.",
    "PyTorch usa eager execution por defecto, lo que permite ejecutar operaciones de manera intuitiva y hacer debugging con herramientas estándar de Python. El ecosistema incluye TorchVision, TorchText, TorchServe para producción, y Hugging Face se construyó sobre PyTorch.",
    "Usar PyTorch para investigar una nueva arquitectura de red neuronal, aprovechando la flexibilidad de los grafos dinámicos para experimentar rápidamente.",
    "Intuitivo y fácil de debuggear, grafos dinámicos permiten flexibilidad, dominante en investigación y NLP.",
    "Ecosistema de producción menos maduro que TensorFlow, menos soporte para dispositivos móviles, requiere más código para ciertas operaciones.",
    ["Usar torch.nn para construir modelos", "Aprovechar TorchServe para despliegue", "Usar torch.compile() para optimización en PyTorch 2.0"],
    ["No usar torch.no_grad() en inferencia", "No aprovechar las GPUs adecuadamente", "No usar mixed precision training para ahorrar memoria"],
    ["TensorFlow", "Hugging Face", "Lightning"], [], [], [],
    ["¿PyTorch vs. TensorFlow?", "¿Qué es torch.compile()?"],
    ["pytorch", "deep-learning", "meta", "framework"]
)

add(
    "Scikit-learn", "scikit-learn",
    "MLOps y Herramientas", "Básico",
    "Biblioteca de Python para ML clásico con herramientas para clasificación, regresión, clustering y más.",
    "Scikit-learn es la biblioteca más popular de Python para Machine Learning clásico. Proporciona implementaciones consistentes y eficientes de algoritmos de clasificación, regresión, clustering, reducción de dimensionalidad, preprocesamiento y selección de modelos. Es la puerta de entrada al ML para la mayoría de profesionales.",
    "Scikit-learn es imprescindible en cualquier toolkit de ML. Su API consistente y documentación excelente lo hacen ideal para prototipado y producción.",
    "Scikit-learn ofrece una API consistente con métodos fit(), predict(), transform(). Incluye: SVM, Random Forest, Gradient Boosting, K-Means, PCA, pipelines, validación cruzada, y métricas de evaluación.",
    "Usar RandomForestClassifier de Scikit-learn para predecir si un cliente cancelará su suscripción, con pipeline que incluye preprocesamiento.",
    "API consistente e intuitiva, amplia variedad de algoritmos, excelente documentación y comunidad.",
    "No soporta deep learning nativamente, puede ser lento con datasets muy grandes, menos personalizable que frameworks de DL.",
    ["Usar pipelines para encadenar preprocesamiento y modelo", "Aprovechar la validación cruzada sistemática", "Usar GridSearchCV para búsqueda de hiperparámetros"],
    ["No usar pipelines y hacer preprocesamiento manual", "No aplicar validación cruzada", "Ignorar el escalado de características en algoritmos sensibles"],
    ["XGBoost", "LightGBM", "Pandas"], [], [], [],
    ["¿Cuándo usar Scikit-learn en lugar de deep learning?", "¿Qué es un pipeline de Scikit-learn?"],
    ["scikit-learn", "machine-learning", "algoritmos"]
)

add(
    "Jupyter Notebook", "jupyter-notebook",
    "MLOps y Herramientas", "Básico",
    "Entorno interactivo de código que permite combinar código, texto, visualizaciones y resultados en un solo documento.",
    "Jupyter Notebook es una aplicación web de código abierto que permite crear y compartir documentos que contienen código en vivo, ecuaciones, visualizaciones y texto explicativo. Es el estándar en ciencia de datos y ML para exploración de datos, prototipado, análisis y enseñanza.",
    "Jupyter Notebook es el entorno de trabajo estándar para ciencia de datos. Permite experimentar iterativamente, documentar el proceso y compartir resultados de manera reproducible.",
    "Jupyter ejecuta código en celdas que pueden ejecutarse independientemente, mostrando resultados inline. Soporta kernels para múltiples lenguajes (Python, R, Julia). Permite markdown para documentación y exportación a múltiples formatos.",
    "Crear un notebook que documente todo el proceso de un proyecto de ML: carga de datos, exploración, limpieza, modelado, evaluación y conclusiones.",
    "Interactivo y fácil de usar, ideal para exploración y prototipado, comparte resultados de manera visual.",
    "No es ideal para producción de código, puede ser difícil de versionar, rendimiento limitado con datos muy grandes.",
    ["Usar JupyterLab para mejor experiencia de desarrollo", "Organizar notebooks con estructura clara", "Usar nbconvert para convertir a scripts de producción"],
    ["Usar notebooks para código de producción", "No limpiar el notebook antes de compartir", "Ejecutar celdas en orden incorrecto"],
    ["JupyterLab", "Google Colab", "Kaggle Notebooks"], [], [], [],
    ["¿Jupyter vs. JupyterLab?", "¿Cómo versionar notebooks?"],
    ["jupyter", "notebook", "ciencia-datos"]
)

add(
    "MLflow", "mlflow",
    "MLOps y Herramientas", "Intermedio",
    "Plataforma open-source para gestionar el ciclo de vida completo de proyectos de ML.",
    "MLflow es una plataforma de código abierto para gestionar el ciclo de vida completo del ML: experiment tracking, registro de modelos, despliegue y monitoreo. Permite registrar parámetros, métricas, artefactos y modelos de cada experimento, facilitando la reproducibilidad y colaboración.",
    "MLflow es esencial para MLOps: permite rastrear qué modelo funciona mejor, reproducir experimentos y gestionar modelos en producción de manera sistemática.",
    "MLflow tiene cuatro componentes: MLflow Tracking (registra experimentos), MLflow Models (empaqueta modelos), MLflow Model Registry (gestiona versiones) y MLflow Projects (empaqueta código reproducible).",
    "Registrar en MLflow cada experimento de un proyecto de clasificación, comparando parámetros, métricas y elegir el mejor modelo para producción.",
    "Reproducibilidad de experimentos, gestión centralizada de modelos, compatible con cualquier framework.",
    "Requiere infraestructura adicional (tracking server), curva de aprendizaje para configuración, puede ser overkill para proyectos pequeños.",
    ["Configurar un MLflow Tracking Server compartido", "Registrar todos los parámetros y métricas relevantes", "Usar el Model Registry para gestión de versiones"],
    ["No registrar experimentos regularmente", "No versionar los modelos", "Ignorar la comparación sistemática de experimentos"],
    ["Databricks", "Weights & Biases", "Neptune"], [], [], [],
    ["¿MLflow vs. Weights & Biases?", "¿Cómo configurar un tracking server?"],
    ["mlflow", "experiment-tracking", "mlops"]
)

add(
    "Kubeflow", "kubeflow",
    "MLOps y Herramientas", "Avanzado",
    "Plataforma de ML sobre Kubernetes para construir, entrenar y desplegar pipelines de ML en producción.",
    "Kubeflow es una plataforma de código abierto para ejecutar flujos de trabajo de ML en Kubernetes. Permite construir pipelines de ML reproducibles, gestionar experimentos, entrenar modelos distribuidos y desplegarlos en producción. Es ideal para equipos con infraestructura Kubernetes existente.",
    "Kubeflow es la solución para empresas que necesitan escalar sus operaciones de ML en infraestructura Kubernetes existente.",
    "Kubeflow orquesta todo el pipeline de ML: preparación de datos, entrenamiento, evaluación y despliegue como DAGs. Incluye Kubeflow Pipelines, Katib (optimización de hiperparámetros), KFServing (despliegue) y Notebooks integrados.",
    "Crear un pipeline en Kubeflow que automatice: limpieza de datos, entrenamiento, evaluación y despliegue automático si la métrica supera el umbral.",
    "Orquestación robusta de ML en producción, reproducibilidad y escalabilidad, integración nativa con Kubernetes.",
    "Complejo de configurar y mantener, requiere conocimiento de Kubernetes, overkill para proyectos pequeños.",
    ["Comenzar con pipelines simples antes de complejizar", "Usar Kubeflow para equipos con infraestructura Kubernetes existente", "Aprovechar Katib para optimización de hiperparámetros"],
    ["Implementar Kubeflow sin experiencia en Kubernetes", "No monitorear los pipelines en producción", "Ignorar la gestión de recursos de Kubernetes"],
    ["Kubernetes", "Docker", "Argo Workflows"], [], [], [],
    ["¿Cuándo usar Kubeflow?", "¿Qué es un pipeline de ML?"],
    ["kubeflow", "kubernetes", "pipelines", "mlops"]
)

add(
    "Model Registry", "model-registry",
    "MLOps y Herramientas", "Intermedio",
    "Sistema centralizado para versionar, gestionar y organizar modelos de ML a lo largo de su ciclo de vida.",
    "Un Model Registry es un repositorio centralizado que almacena, versiona y gestiona modelos de ML desde desarrollo hasta producción. Permite rastrear la proveniencia de cada modelo, comparar versiones, gestionar transiciones de estados y facilitar la colaboración entre equipos.",
    "El Model Registry es crítico para MLOps: sin él, es imposible rastrear qué modelo está en producción, quién lo entrenó o cómo reproducirlo.",
    "El registry almacena cada versión del modelo junto con sus metadatos: parámetros de entrenamiento, métricas, datos utilizados, artefactos y estado. Permite promocionar modelos de staging a producción de manera controlada.",
    "Almacenar en MLflow Model Registry cada versión de un modelo de predicción de churn, con su F1-score, dataset utilizado y aprobación del equipo.",
    "Trazabilidad completa de modelos, gestión de transiciones a producción, colaboración y auditoría en equipos.",
    "Requiere integración con el flujo de trabajo existente, puede ser complejo de configurar, necesita disciplina para mantener actualizado.",
    ["Registrar todos los modelos desde el inicio del proyecto", "Definir estados claros (staging, production, archived)", "Asociar cada modelo con su experimento de MLflow"],
    ["No registrar modelos regularmente", "No versionar los modelos en producción", "Ignorar la auditoría y trazabilidad"],
    ["MLflow Model Registry", "Neptune", "Comet ML"], [], [], [],
    ["¿Qué es un Model Registry?", "¿Cómo gestionar transiciones de modelos?"],
    ["model-registry", "versionado-modelos", "mlops"]
)

add(
    "Feature Store", "feature-store",
    "MLOps y Herramientas", "Avanzado",
    "Sistema centralizado para almacenar, gestionar y servir features de ML de manera consistente.",
    "Un Feature Store es una infraestructura centralizada para almacenar, gestionar y servir features de ML de manera consistente. Resuelve el problema de inconsistencia entre entrenamiento e inferencia, permite reutilización de features entre equipos, y garantiza que las mismas transformaciones se apliquen en ambos escenarios.",
    "El Feature Store elimina el training-serving skew (inconsistencia entre entrenamiento e inferencia) y acelera el desarrollo al permitir reutilizar features ya computadas.",
    "El Feature Store almacena features calculadas con sus transformaciones y metadatos. Puede operar en modo offline (batch) para entrenamiento y online (baja latencia) para inferencia.",
    "Un equipo de ML reutiliza features de comportamiento de usuario ya calculadas por otro equipo, evitando recomputar transformaciones idénticas.",
    "Consistencia entre entrenamiento e inferencia, reutilización de features entre equipos, acelera el desarrollo de modelos.",
    "Complejo de implementar y mantener, requiere definición governance de features, overhead adicional para pipelines simples.",
    ["Implementar feature store cuando hay múltiples equipos de ML", "Documentar claramente cada feature y su transformación", "Usar tanto el modo offline como online según la necesidad"],
    ["Implementar feature store para proyectos individuales pequeños", "No documentar las transformaciones de features", "Ignorar la consistencia online/offline"],
    ["Feast", "Tecton", "Hopsworks"], [], [], [],
    ["¿Cuándo implementar un Feature Store?", "¿Qué es el training-serving skew?"],
    ["feature-store", "features", "consistencia", "mlops"]
)

add(
    "A/B Testing para ML", "ab-testing-ml",
    "MLOps y Herramientas", "Intermedio",
    "Metodología para comparar el rendimiento de modelos de ML en producción mediante experimentos controlados.",
    "El A/B Testing para ML evalúa modelos en producción dirigiendo una porción del tráfico a un modelo nuevo y comparándolo con el actual. Permite medir el impacto real en métricas de negocio y tomar decisiones basadas en datos sobre si el nuevo modelo debe reemplazar al actual.",
    "El A/B Testing es el estándar de oro para validar modelos en producción. Evita desplegar modelos que mejoran métricas técnicas pero empeoran métricas de negocio.",
    "Se divide el tráfico: el grupo A ve el modelo actual, el grupo B ve el nuevo modelo. Se recogen métricas durante un período suficiente y se aplican tests estadísticos para determinar si la diferencia es significativa.",
    "Probar un nuevo modelo de recomendación con 10% del tráfico durante 2 semanas, comparando tasa de click-through y conversión contra el modelo actual.",
    "Decisiones basadas en datos reales, detecta impacto en métricas de negocio, reduce el riesgo de despliegue.",
    "Requiere tráfico suficiente para significancia estadística, puede ser costoso en términos de latencia, complejo de implementar correctamente.",
    ["Definir métricas de negocio claras antes del experimento", "Ejecutar el experimento el tiempo suficiente", "Usar herramientas de A/B testing especializadas"],
    ["Terminar el experimento antes de alcanzar significancia estadística", "No controlar factores externos", "Ignorar el impacto en la experiencia del usuario"],
    ["Optimizely", "LaunchDarkly", "MLflow"], [], [], [],
    ["¿Cuánto durar un A/B test?", "¿Cómo calcular el tamaño de muestra?"],
    ["ab-testing", "experimentacion", "produccion"]
)

add(
    "Model Monitoring", "model-monitoring",
    "MLOps y Herramientas", "Intermedio",
    "Proceso de supervisar el rendimiento de modelos en producción para detectar degradación y cambios.",
    "El Model Monitoring es el proceso continuo de supervisar el rendimiento de modelos en producción. Detecta data drift (cambio en la distribución de datos), concept drift, degradación de métricas y errores inesperados. Es esencial para mantener la calidad de los modelos desplegados.",
    "Sin monitoreo, un modelo puede degradarse silenciosamente en producción durante meses antes de que se detecte el problema.",
    "El monitoreo supervisa: distribución de datos de entrada (detectar data drift), métricas de predicción, métricas de negocio, y errores del sistema. Herramientas como Evidently, Whylabs o Nannyml automatizan esta detección.",
    "Un sistema que envía alertas cuando la distribución de edades en las predicciones de un modelo de crédito cambia significativamente respecto al conjunto de entrenamiento.",
    "Detecta degradación antes de que afecte al negocio, permite reentrenamiento proactivo, proporciona visibilidad sobre el comportamiento del modelo.",
    "Requiere definir umbrales de alerta adecuados, puede generar muchas falsas alarmas, necesita infraestructura de procesamiento continuo.",
    ["Establecer umbrales de alerta basados en el dominio", "Monitorear tanto datos de entrada como predicciones", "Implementar alertas automáticas y dashboards"],
    ["No monitorear el modelo después del despliegue", "Ignorar el data drift", "No tener un plan de acción para cuando se detecta degradación"],
    ["Evidently AI", "Whylabs", "Fiddler"], [], [], [],
    ["¿Qué es data drift?", "¿Cómo establecer umbrales de monitoreo?"],
    ["monitoring", "data-drift", "produccion"]
)

add(
    "Data Pipeline", "data-pipeline",
    "MLOps y Herramientas", "Intermedio",
    "Secuencia automatizada de procesos que ingesta, transforma y prepara datos para modelos de ML.",
    "Un Data Pipeline en ML es una secuencia automatizada de pasos que ingesta, valida, transforma, limpia y prepara datos para entrenamiento o inferencia. Incluye desde la recolección de datos crudos hasta la entrega de features listas para el modelo. Es la columna vertebral de cualquier sistema de ML en producción.",
    "Los data pipelines son críticos porque la calidad de los datos determina la calidad del modelo. Un pipeline robusto garantiza datos limpios, consistentes y oportunos.",
    "Un data pipeline típico incluye: ingesta (conectar a fuentes), validación (verificar calidad y esquema), transformación (limpieza, normalización, feature engineering), almacenamiento (data lake/warehouse) y serving (entregar al modelo).",
    "Un pipeline automatizado que cada noche procesa transacciones de e-commerce, calcula features de usuario y alimenta un modelo de detección de fraude.",
    "Automatización del flujo de datos, reproducibilidad y trazabilidad, escalable a grandes volúmenes.",
    "Complejo de diseñar y mantener, puede ser frágil ante cambios en fuentes de datos, requiere monitoreo continuo.",
    ["Implementar validación de datos en cada etapa", "Usar herramientas de orquestación como Airflow", "Versionar el pipeline junto con el código del modelo"],
    ["No validar la calidad de los datos en el pipeline", "No manejar errores y reintentos", "Ignorar la latencia del pipeline para inferencia en tiempo real"],
    ["Apache Airflow", "Prefect", "Great Expectations"], [], [], [],
    ["¿Cómo orquestar un data pipeline?", "¿Qué es Apache Airflow?"],
    ["data-pipeline", "airflow", "datos"]
)

add(
    "Experiment Tracking", "experiment-tracking",
    "MLOps y Herramientas", "Intermedio",
    "Práctica de registrar y organizar sistemáticamente todos los parámetros, métricas y resultados de experimentos de ML.",
    "El Experiment Tracking es la práctica de registrar de manera sistemática todos los aspectos de un experimento de ML: hiperparámetros, métricas, código, datos, artefactos y resultados. Es fundamental para la reproducibilidad, comparación de experimentos y colaboración en equipos de ML.",
    "Sin experiment tracking, es imposible saber por qué un modelo funciona mejor que otro, cómo reproducir un resultado o qué combinación de parámetros dio los mejores resultados.",
    "Cada experimento se registra con: ID único, timestamp, hiperparámetros, métricas, código fuente (commit hash), datos utilizados y artefactos. Esto permite comparar sistemáticamente y encontrar la mejor configuración.",
    "Registrar en Weights & Biases cada uno de los 50 experimentos realizados para encontrar la mejor arquitectura de red neuronal para clasificación de imágenes.",
    "Reproducibilidad de resultados, comparación sistemática entre experimentos, colaboración y conocimiento acumulativo.",
    "Requiere disciplina para registrar cada experimento, puede generar overhead si no se automatiza, requiere integración con el flujo de trabajo.",
    ["Automatizar el registro con la API de la herramienta", "Registrar todo lo relevante: código, datos, parámetros", "Usar tags y descripciones para organizar experimentos"],
    ["No registrar experimentos que no funcionaron", "No guardar el código utilizado en cada experimento", "Ignorar la comparación sistemática después de múltiples experimentos"],
    ["MLflow", "Weights & Biases", "Neptune"], [], [], [],
    ["¿MLflow vs. Weights & Biases?", "¿Cómo automatizar experiment tracking?"],
    ["experiment-tracking", "reproducibilidad", "mlflow"]
)


# ─── 6. IA Generativa (12) ──────────────────────────────────────────────────

add(
    "Modelo de Lenguaje Grande (LLM)", "llm",
    "IA Generativa", "Intermedio",
    "Modelo de lenguaje basado en Transformer entrenado con cantidades masivas de datos y parámetros.",
    "Un LLM (Large Language Model) es un modelo de lenguaje basado en Transformer entrenado con cantidades masivas de datos de texto (billones de tokens) y que contiene miles de millones de parámetros. Los LLMs modernos como GPT-4, Claude, LLaMA y Gemini demostraron capacidades emergentes impresionantes: razonamiento, código, traducción y resolución de problemas complejos.",
    "Los LLMs están transformando la interacción humano-computadora y tienen el potencial de automatizar tareas cognitivas en prácticamente todas las industrias.",
    "Un LLM se entrena con next-token prediction en corpus masivos de texto. Con el escalado emergen capacidades no explícitamente entrenadas. Se pueden adaptar a tareas específicas mediante fine-tuning, prompt engineering o RAG.",
    "GPT-4 resolviendo problemas de programación competitiva, explicando conceptos de física y generando ensayos literarios con un solo prompt.",
    "Capacidades emergentes con escalado, versatilidad para múltiples tareas, accesibles vía API sin necesidad de entrenar.",
    "Costos de entrenamiento e inferencia enormes, alucinaciones y generación de información incorrecta, requieren alineamiento cuidadoso con valores humanos.",
    ["Usar API de LLMs para prototipado antes de entrenar propios", "Implementar validación humana para salidas críticas", "Combinar con RAG para información actualizada"],
    ["Confiar ciegamente en las salidas del LLM", "Ignorar las alucinaciones en aplicaciones críticas", "No considerar los costos de inferencia a escala"],
    ["OpenAI", "Anthropic", "Hugging Face"], [], [], [],
    ["¿Qué son las capacidades emergentes?", "¿Cómo alinear un LLM con valores humanos?"],
    ["llm", "lenguaje-grande", "gpt", "transformer"]
)

add(
    "Modelos de Difusión (Diffusion Models)", "diffusion-models",
    "IA Generativa", "Avanzado",
    "Modelos generativos que crean datos añadiendo y luego eliminando ruido de manera iterativa.",
    "Los Modelos de Difusión son una clase de modelos generativos que funcionan mediante un proceso de difusión: primero añaden ruido gradualmente a los datos, luego aprenden a reversar este proceso para generar nuevos datos eliminando el ruido. Han logrado resultados impresionantes en generación de imágenes de alta calidad.",
    "Los modelos de difusión son la tecnología detrás de la generación de imágenes de alta calidad por IA, revolucionando el arte, diseño y la creatividad digital.",
    "El proceso tiene dos etapas: forward diffusion (añadir ruido gaussiano progresivamente) y reverse diffusion (entrenar una red neuronal para eliminar el ruido paso a paso). Durante la generación, se parte de ruido puro y se desdifumina gradualmente hasta obtener una imagen coherente.",
    "Stable Diffusion generando una imagen fotorrealista de un gato astronauta cabalgando en la luna a partir de una descripción de texto.",
    "Genera imágenes de altísima calidad, gran diversidad en las salidas, control granular mediante textos guía.",
    "Lento en inferencia (múltiples pasos), requiere GPUs potentes, puede generar contenido problemático sin filtros.",
    ["Usar guidance scale para controlar la adherencia al prompt", "Aplicar filtros de contenido apropiados", "Optimizar el número de pasos de inferencia"],
    ["Usar guidance scale demasiado alto causando sobre-saturación", "No considerar los sesgos en los datos de entrenamiento", "Ignorar los riesgos éticos de la generación"],
    ["Stable Diffusion", "DALL-E", "ComfyUI"], [], [], [],
    ["¿Cómo funciona el proceso de difusión?", "¿Qué es el guidance scale?"],
    ["diffusion", "generacion-imagenes", "stable-diffusion"]
)

add(
    "Stable Diffusion", "stable-diffusion",
    "IA Generativa", "Intermedio",
    "Modelo de difusión open-source de Stability AI que genera imágenes de alta calidad a partir de texto.",
    "Stable Diffusion es un modelo de generación de imágenes por difusión de código abierto desarrollado por Stability AI. Es open-source y puede ejecutarse localmente en GPUs de consumo. Ha democratizado la generación de imágenes por IA, permitiendo infinitas personalizaciones.",
    "Stable Diffusion ha democratizado la generación de imágenes por IA al ser open-source, permitiendo infinitas personalizaciones y usos en investigación, arte y industria.",
    "Opera en un espacio latente (usando un VAE) en lugar del espacio de píxeles. Utiliza un U-Net para la denoising y un CLIP text encoder para entender el texto. SDXL mejoró la calidad y SD3 introdujo la arquitectura Transformer.",
    "Un artista generando ilustraciones para un libro infantil usando Stable Diffusion con prompts específicos para cada capítulo.",
    "Open-source y gratuito, ejecutable localmente en GPUs de consumo, infinitas posibilidades de personalización y fine-tuning.",
    "Requiere GPU con al menos 4GB de VRAM, calidad inferior a DALL-E 3 y Midjourney en algunos casos, requiere conocimiento de técnicas de prompting avanzadas.",
    ["Usar LoRA para fine-tuning con estilos específicos", "Experimentar con diferentes samplers y configuraciones", "Usar ControlNet para control preciso de la composición"],
    ["No ajustar los parámetros de inferencia para cada tipo de imagen", "Ignorar la importancia del prompt weighting", "No considerar el impacto de los modelos base en las salidas"],
    ["Automatic1111", "ComfyUI", "CivitAI"], [], [], [],
    ["¿Qué es LoRA?", "¿Cómo funciona ControlNet?"],
    ["stable-diffusion", "open-source", "generacion-imagenes"]
)

add(
    "Midjourney", "midjourney",
    "IA Generativa", "Básico",
    "Herramienta de generación de imágenes por IA conocida por su alta calidad artística y facilidad de uso.",
    "Midjourney es una herramienta de generación de imágenes por IA que se especializa en crear imágenes artísticas de alta calidad a partir de descripciones de texto. Es conocida por su estética distintiva, facilidad de uso y consistencia en generar resultados visualmente impresionantes.",
    "Midjourney es la herramienta de IA generativa más popular para artistas y diseñadores que buscan calidad artística sin necesidad de conocimientos técnicos.",
    "Utiliza modelos propietarios de difusión optimizados para estética artística. El usuario interactúa a través de Discord con comandos como /imagine. Versiones recientes permiten más control sobre estilo y composición.",
    "Un diseñador utilizando Midjourney para generar 20 conceptos diferentes de logotipos para un nuevo restaurante, iterando rápidamente sobre los prompts.",
    "Calidad artística superior, interfaz simple (Discord), comunidad activa y ejemplos inspiradores.",
    "Servicio de pago, no es open-source, control limitado sobre parámetros técnicos.",
    ["Aprender la sintaxis de parámetros (--ar, --v, --style)", "Iterar rápidamente sobre prompts", "Usar la función de variación para refinar resultados"],
    ["No explorar diferentes versiones del modelo", "Conformarse con el primer resultado sin iterar", "No entender los parámetros disponibles"],
    ["Discord", "Stable Diffusion", "DALL-E"], [], [], [],
    ["¿Cómo escribir buenos prompts en Midjourney?", "¿Qué parámetros están disponibles?"],
    ["midjourney", "generacion-imagenes", "discord"]
)

add(
    "DALL-E", "dalle",
    "IA Generativa", "Intermedio",
    "Modelo de generación de imágenes de OpenAI que crea imágenes a partir de descripciones de texto.",
    "DALL-E es una familia de modelos de generación de imágenes desarrollados por OpenAI. DALL-E 3 se integra directamente con GPT-4 para una comprensión mejorada de prompts. Genera imágenes originales a partir de descripciones textuales detalladas.",
    "DALL-E 3 es uno de los modelos de generación de imágenes más avanzados, destacando en comprensión de prompts complejos y generación coherente.",
    "DALL-E 3 combina la comprensión de lenguaje de GPT-4 con capacidades de generación visual avanzadas. Utiliza un tokenizer de imágenes (dVAE) y un modelo de diffusion en el espacio latente.",
    "Un editor de revista usando DALL-E 3 en ChatGPT para crear ilustraciones personalizadas para cada artículo de la revista mensual.",
    "Excelente comprensión de prompts complejos, integración directa con ChatGPT, genera texto legible en las imágenes.",
    "Servicio de pago con costos por imagen, no es open-source, limitaciones de uso y content policy estricta.",
    ["Usar DALL-E 3 a través de ChatGPT para prompts conversacionales", "Aprovechar la integración con GPT para prompts más precisos", "Usar la API para automatización de generación"],
    ["No aprovechar la comprensión de contexto de GPT-4", "Generar contenido que viole las políticas de uso", "No iterar sobre los prompts para mejorar los resultados"],
    ["OpenAI API", "ChatGPT", "Midjourney"], [], [], [],
    ["¿Cómo funciona DALL-E 3?", "¿Cuáles son las limitaciones de uso?"],
    ["dalle", "openai", "generacion-imagenes"]
)

add(
    "RAG (Retrieval Augmented Generation)", "rag",
    "IA Generativa", "Intermedio",
    "Técnica que combina recuperación de información con generación para respuestas más precisas y actualizadas.",
    "RAG (Retrieval Augmented Generation) es una técnica que mejora los LLMs recuperando información relevante de fuentes externas antes de generar una respuesta. Combina un sistema de recuperación con un LLM para reducir alucinaciones, permitir acceso a información actualizada y mejorar la precisión factual.",
    "RAG es la técnica más utilizada en producción para construir sistemas de QA que respondan con información actualizada y verificable.",
    "RAG funciona en tres pasos: 1) Indexación: documentos se vectorizan en una base de datos vectorial. 2) Recuperación: se busca información relevante por similitud semántica. 3) Generación: el LLM genera respuesta usando la información recuperada como contexto.",
    "Un asistente de soporte técnico que responde preguntas de clientes recuperando información de la base de conocimiento de la empresa.",
    "Reduce alucinaciones, acceso a información actualizada, transparente (se puede citar la fuente), más económico que fine-tuning.",
    "Depende de la calidad de la base de conocimiento, la recuperación puede fallar con consultas ambiguas, latencia adicional por la búsqueda.",
    ["Indexar documentos de calidad y actualizados", "Ajustar el tamaño de los chunks para óptima recuperación", "Evaluar tanto la recuperación como la generación"],
    ["No mantener actualizada la base de conocimiento", "Usar chunks demasiado grandes o pequeños", "Ignorar la evaluación del componente de recuperación"],
    ["LangChain", "LlamaIndex", "Pinecone"], [], [], [],
    ["¿Cómo evaluar un sistema RAG?", "¿Qué son los chunks en RAG?"],
    ["rag", "retrieval", "generacion-augmentada", "llm"]
)

add(
    "Fine-tuning", "fine-tuning",
    "IA Generativa", "Intermedio",
    "Proceso de ajustar un modelo preentrenado con datos específicos de un dominio o tarea particular.",
    "Fine-tuning es el proceso de tomar un modelo preentrenado (como BERT, GPT o Stable Diffusion) y继续 entrenarlo con un conjunto de datos específico de la tarea o dominio de interés. Permite adaptar modelos genéricos a necesidades específicas sin entrenar desde cero, ahorrando tiempo y recursos significativos.",
    "El fine-tuning es la forma más eficiente de adaptar modelos grandes a necesidades específicas, logrando resultados personalizados sin los costos de entrenar desde cero.",
    "Se toma un modelo preentrenado, se prepara un dataset etiquetado del dominio específico, y se continua el entrenamiento con una tasa de aprendizaje baja. Esto ajusta los pesos del modelo para la nueva tarea mientras preserva el conocimiento general aprendido previamente.",
    "Fine-tunear GPT-3.5 con 1000 ejemplos de pares de preguntas y respuestas del dominio médico para crear un asistente de consultas médicas.",
    "Ahorra tiempo y recursos vs. entrenar desde cero, resultados personalizados para el dominio, preserva el conocimiento general del modelo.",
    "Requiere datos etiquetados de calidad, riesgo de catastrophic forgetting, puede ser costoso para modelos muy grandes.",
    ["Usar tasas de aprendizaje muy bajas (1e-5 a 5e-5)", "Preparar datos de alta calidad y representativos", "Evaluar en un conjunto de validación separado"],
    ["Usar tasas de aprendizaje altas que destruyan el conocimiento previo", "Entrenar con pocos ejemplos no representativos", "No evaluar antes de desplegar en producción"],
    ["Hugging Face", "OpenAI Fine-tuning API", "LoRA"], [], [], [],
    ["¿Cuándo usar fine-tuning vs. prompt engineering?", "¿Qué es LoRA?"],
    ["fine-tuning", "ajuste-fino", "transfer-learning", "personalizacion"]
)

add(
    "RLHF (Reinforcement Learning from Human Feedback)", "rlhf",
    "IA Generativa", "Avanzado",
    "Técnica que alinea modelos de lenguaje con preferencias humanas usando aprendizaje por refuerzo.",
    "RLHF (Reinforcement Learning from Human Feedback) es una técnica que utiliza aprendizaje por refuerzo para alinear modelos de lenguaje con las preferencias humanas. Los humanos evalúan las respuestas del modelo, y这些 evaluaciones se usan para entrenar un modelo de recompensa que guía la optimización del LLM para generar respuestas más seguras, útiles y apropiadas.",
    "RLHF es la técnica clave que hizo posible la alineación de modelos como ChatGPT,使其 más seguros y útiles para los usuarios.",
    "RLHF tiene tres fases: 1) Entrenamiento supervisado inicial con datos de ejemplos. 2) Entrenamiento de un modelo de recompensa con comparaciones humanas de pares de respuestas. 3) Optimización del LLM usando PPO (Proximal Policy Optimization) para maximizar la recompensa del modelo de recompensa.",
    "ChatGPT usa RLHF para generar respuestas que los usuarios encuentran más helpful, inofensivas y honestas que las del modelo base.",
    "Alinea los modelos con valores humanos, mejora la seguridad y utilidad percibida, permite personalizar el comportamiento del modelo.",
    "Requiere evaluaciones humanas costosas, puede introducir sesgos de los evaluadores, riesgo de optimización excesiva para la métrica de recompensa.",
    ["Diversificar el grupo de evaluadores humanos", "Combinar RLHF con técnicas de seguridad adicionales", "Monitorear comportamientos no deseados después del alineamiento"],
    ["Ignorar la diversidad en las preferencias humanas", "Sobre-optimizar para la métrica de recompensa (reward hacking)", "No tener un proceso de revisión continua"],
    ["OpenAI", "Anthropic", "DeepSpeed"], [], [], [],
    ["¿Cómo funciona PPO en RLHF?", "¿Qué es reward hacking?"],
    ["rlhf", "alineamiento", "preferencias-humanas", "seguridad"]
)

add(
    "Base de Datos Vectorial", "vector-database",
    "IA Generativa", "Intermedio",
    "Sistema de almacenamiento optimizado para buscar y recuperar vectores de alta dimensión por similitud.",
    "Una base de datos vectorial es un sistema de almacenamiento diseñado para indexar, almacenar y recuperar vectores de alta dimensión (embeddings) de manera eficiente. Es fundamental para sistemas RAG y búsqueda semántica, ya que permite encontrar los vectores más similares a un vector de consulta en milisegundos.",
    "Las bases de datos vectoriales son la infraestructura clave detrás de los sistemas de IA generativa modernos, permitiendo búsqueda semántica eficiente a escala.",
    "Utilizan algoritmos de indexación como HNSW (Hierarchical Navigable Small World), IVF o LSH para acelerar la búsqueda por similitud (coseno, euclidiana o producto escalar). Pueden manejar millones de vectores con latencias de milisegundos.",
    "Una base de datos Pinecone que almacena embeddings de documentos de una empresa y permite buscar los más relevantes cuando un usuario hace una pregunta.",
    "Búsqueda semántica ultrarrápida, escalable a millones de vectores, soporte para múltiples métricas de similitud.",
    "Requiere gestión de los embeddings generados, puede ser costosa a gran escala, la calidad depende de la calidad de los embeddings.",
    ["Elegir la métrica de similitud adecuada para el caso de uso", "Indexar periódicamente si los datos cambian", "Combinar con filtros de metadata para precisión"],
    ["No indexar periódicamente los nuevos documentos", "Usar métrica de similitud inadecuada para el dominio", "Ignorar los costos de almacenamiento a escala"],
    ["Pinecone", "Weaviate", "ChromaDB"], [], [], [],
    ["¿Cómo elegir una base de datos vectorial?", "¿Qué métricas de similitud existen?"],
    ["vector-database", "embeddings", "busqueda-semanticа", "rag"]
)

add(
    "Embeddings (IA Generativa)", "embeddings-generativa",
    "IA Generativa", "Intermedio",
    "Representaciones vectoriales densas de texto, imágenes u otros datos que capturan su significado semántico.",
    "Los embeddings son representaciones vectoriales densas que capturan el significado semántico de datos (texto, imágenes, audio). En IA generativa, son la base para RAG, búsqueda semántica y comprensión de contexto. Modelos como CLIP, Sentence-BERT y OpenAI embeddings generan vectores que permiten comparar y buscar contenido por significado.",
    "Los embeddings son el lenguaje común entre los datos y los modelos de IA generativa. Son esenciales para cualquier sistema que necesite comprender o buscar información por significado.",
    "Un modelo de embeddings procesa texto o imágenes y produce un vector denso (ej. 1536 dimensiones para OpenAI). Estos vectores capturan relaciones semánticas: textos con significado similar están cercanos en el espacio vectorial. Se almacenan en bases de datos vectoriales para búsqueda eficiente.",
    "Convertir 10,000 documentos de soporte técnico en embeddings para permitir búsqueda semántica: un usuario pregunta y se recuperan los documentos más relevantes por significado, no por palabras clave.",
    "Capturan significado más allá de palabras clave, permiten búsqueda semántica, base para RAG y comprensión de contexto.",
    "Dimensionalidad alta requiere almacenamiento significativo, calidad depende del modelo elegido, puede ser costoso generar embeddings para grandes volúmenes.",
    ["Usar modelos de embeddings preentrenados y probados", "Almacenar embeddings junto con el texto original para contexto", "Evaluar la calidad de los embeddings con tareas específicas del dominio"],
    ["Usar embeddings de baja calidad para aplicaciones críticas", "No actualizar los embeddings cuando cambian los documentos", "Ignorar la dimensionalidad y costos de almacenamiento"],
    ["OpenAI Embeddings", "Sentence-BERT", "Cohere"], [], [], [],
    ["¿Cómo evaluar la calidad de embeddings?", "¿Qué modelo de embeddings elegir?"],
    ["embeddings", "representacion-vectorial", "busqueda-semanticа", "rag"]
)

add(
    "Búsqueda Semántica", "busqueda-semanticа",
    "IA Generativa", "Intermedio",
    "Técnica de búsqueda que entiende el significado y contexto de las consultas, no solo palabras clave.",
    "La búsqueda semántica va más allá de la búsqueda por palabras clave, entendiendo el significado y contexto de las consultas. Utiliza embeddings para representar tanto las consultas como los documentos, y recupera los resultados más semanticamente relevantes. Es fundamental para sistemas de IA generativa y RAG.",
    "La búsqueda semántica mejora drásticamente la experiencia de búsqueda al entender la intención del usuario, no solo las palabras que escribe.",
    "La consulta se convierte en un embedding, y se busca en una base de datos vectorial los documentos con embeddings más similares (por similitud coseno, por ejemplo). Esto permite encontrar resultados relevantes aunque no contengan las mismas palabras exactas que la consulta.",
    "Un usuario pregunta '¿cómo arreglar mi computadora lenta?' y el sistema semántico recupera artículos sobre optimización de rendimiento, limpieza de disco y actualización de hardware, aunque ninguno contenga exactamente esas palabras.",
    "Entiende la intención del usuario, encuentra resultados relevantes sin coincidencia exacta de palabras clave, base para RAG y asistentes inteligentes.",
    "Requiere generar embeddings para todo el contenido, puede ser más lento que la búsqueda por palabras clave en algunos casos, calidad depende del modelo de embeddings.",
    ["Combinar búsqueda semántica con filtros de metadata", "Usar un modelo de embeddings apropiado para el idioma y dominio", "Indexar periódicamente el contenido nuevo"],
    ["No mantener los embeddings actualizados", "Usar búsqueda semántica cuando la búsqueda por palabras clave es suficiente", "Ignorar la latencia de generación de embeddings para consultas en tiempo real"],
    ["Pinecone", "Elasticsearch", "Weaviate"], [], [], [],
    ["¿Cuándo usar búsqueda semántica vs. por palabras clave?", "¿Cómo mejorar la calidad de la búsqueda semántica?"],
    ["busqueda-semanticа", "embeddings", "rag", "informacion"]
)

add(
    "AI Agents (Agentes de IA)", "ai-agents",
    "IA Generativa", "Avanzado",
    "Sistemas autónomos que pueden planificar, razonar y ejecutar acciones para lograr objetivos complejos.",
    "Los AI Agents son sistemas autónomos que combinan LLMs con herramientas externas, memoria y capacidad de planificación para lograr objetivos complejos. Pueden descomponer tareas, usar herramientas (búsqueda, código, APIs), reflexionar sobre resultados y adaptar su estrategia. Representan la evolución de los LLMs de generadores de texto a agentes de acción.",
    "Los AI Agents representan el futuro de la IA: sistemas que no solo responden preguntas sino que ejecutan acciones complejas de manera autónoma y confiable.",
    "Un agente de IA típico tiene: 1) Un LLM como cerebro para razonamiento. 2) Un planificador que descompone objetivos en subtareas. 3) Herramientas que puede invocar (código, APIs, búsqueda). 4) Memoria de corto y largo plazo. 5) Un loop de reflexión para evaluar y ajustar su progreso.",
    "Un agente de IA que investiga competidores, analiza tendencias de mercado, genera un informe y envía un resumen por email, todo de forma autónoma.",
    "Capacidad de ejecutar tareas complejas de extremo a extremo, autonomía en la toma de decisiones, adaptable a diferentes dominios.",
    "Puede ejecutar acciones no deseadas si no tiene guardrails adecuados, difícil de predecir todos los escenarios, requiere supervisión humana en casos críticos.",
    ["Implementar guardrails y límites de acción claros", "Usar memoria de largo plazo para mantener contexto", "Evaluar y monitorear cada paso del agente"],
    ["Permitir acciones sin verificación humana en casos críticos", "No implementar mecanismos de rollback para acciones del agente", "Ignorar la posibilidad de comportamientos no deseados"],
    ["LangChain", "AutoGPT", "CrewAI"], [], [], [],
    ["¿Cómo construir un agente de IA?", "¿Qué son los multi-agent systems?"],
    ["ai-agents", "agentes", "autonomia", "llm"]
)

# ─── 7. Ética y Consideraciones (10) ────────────────────────────────────────

add(
    "Sesgo (Bias)", "bias",
    "Ética y Consideraciones", "Intermedio",
    "Prejuicios sistemáticos en los datos o algoritmos que resultan en trato desigual o injusto.",
    "El sesgo (bias) en IA se refiere a prejuicios sistemáticos presentes en los datos de entrenamiento, los algoritmos o la interpretación de resultados que pueden producir resultados injustos, discriminatorios o desequilibrados. Puede ser social, histórico, de representación o de medición. Detectar y mitigar el sesgo es fundamental para sistemas de IA justos.",
    "El sesgo en IA puede perpetuar y amplificar desigualdades sociales existentes. Es uno de los problemas éticos más críticos en el desarrollo y despliegue de sistemas de IA.",
    "El sesgo puede originarse en: datos de entrenamiento desbalanceados (representación insuficiente de grupos), etiquetas humanas con prejuicios, métricas que favorecen ciertos grupos, o algoritmos que amplifican correlaciones espurias. La mitigación requiere auditorías regulares y técnicas específicas.",
    "Un sistema de contratación por IA que discrimina sistemáticamente candidatos de cierto género porque los datos históricos reflejan prácticas de contratación sesgadas.",
    "Identificación de problemas de equidad, oportunidad de crear sistemas más justos, base para regulaciones y estándares de IA responsable.",
    "Difícil de detectar completamente, puede ser sutil y no intencional, requiere conocimiento del dominio social para evaluar correctamente.",
    ["Realizar auditorías de sesgo antes del despliegue", "Usar datos balanceados y representativos", "Implementar métricas de equidad y monitoreo continuo"],
    ["Asumir que los datos son neutrales", "Ignorar el impacto diferencial en distintos grupos", "No tener un proceso para reportar y corregir sesgos"],
    ["AI Fairness 360", "What-If Tool", "Fairlearn"], [], [], [],
    ["¿Cómo detectar sesgo en un dataset?", "¿Qué métricas de equidad existen?"],
    ["bias", "sesgo", "equidad", "justicia-algoritmica"]
)

add(
    "Equidad (Fairness)", "fairness",
    "Ética y Consideraciones", "Intermedio",
    "Principio y práctica de garantizar que los sistemas de IA traten a todas las personas de manera justa y no discriminatoria.",
    "La equidad (fairness) en IA se refiere al diseño, implementación y evaluación de sistemas que traten a todas las personas de manera justa, sin discriminación por género, raza, edad, discapacidad u otras características protegidas. Incluye definir métricas de equidad, realizar evaluaciones y establecer procesos para corregir desigualdades.",
    "La equidad es un principio fundamental de la IA responsable. Los sistemas que discriminan pueden causar daños significativos a personas y grupos, además de consecuencias legales.",
    "Existen múltiples definiciones de equidad (demographic parity, equalized odds, calibration) que a veces son incompatibles entre sí. La elección depende del contexto y valores éticos. La equidad se evalúa midiendo el rendimiento del modelo en diferentes subgrupos de la población.",
    "Un sistema de préstamo que tiene tasas de aprobación similares para todos los grupos demográficos con perfiles crediticios equivalentes.",
    "Protege contra discriminación, cumple con regulaciones, mejora la confianza del usuario en el sistema.",
    "Diferentes métricas de equidad pueden ser incompatibles, requiere datos demográficos sensibles para evaluar, el contexto determina qué métrica es apropiada.",
    ["Definir qué tipo de equidad es relevante para el caso de uso", "Evaluar equidad en múltiples dimensiones (género, raza, edad)", "Monitorear la equidad continuamente en producción"],
    ["Usar una única métrica de equidad sin considerar el contexto", "Ignorar la interseccionalidad (múltiples atributos simultáneos)", "No re-evaluar la equidad cuando cambian los datos o el contexto"],
    ["AI Fairness 360", "Fairlearn", "Aequitas"], [], [], [],
    ["¿Qué métrica de equidad usar?", "¿Qué es la interseccionalidad en equidad?"],
    ["fairness", "equidad", "no-discriminacion", "justicia-algoritmica"]
)

add(
    "Explicabilidad (XAI)", "explicabilidad",
    "Ética y Consideraciones", "Intermedio",
    "Capacidad de entender y explicar cómo un modelo de IA toma sus decisiones.",
    "La explicabilidad (XAI - Explainable AI) se refiere a la capacidad de entender, interpretar y explicar las decisiones de un modelo de IA. Es especialmente importante en dominios de alto impacto como medicina, finanzas y justicia, donde las personas afectadas tienen derecho a entender por qué se tomó una decisión que les afecta.",
    "La explicabilidad es esencial para la confianza, la auditoría, el cumplimiento regulatorio y la detección de sesgos en los sistemas de IA.",
    "Existen técnicas de explicabilidad en dos niveles: 1) Global: qué factores son más importantes para el modelo en general (feature importance, SHAP values). 2) Local: por qué se tomó una decisión específica para una instancia particular (LIME, attention maps, counterfactuals).",
    "Un sistema de crédito que explica: 'Su solicitud fue rechazada principalmente por: ratio deuda-ingreso alto (40%), historial de crédito corto (2 años), número reciente de consultas (8)'.",
    "Permite auditorías independientes, mejora la confianza del usuario, ayuda a detectar errores y sesgos, cumple regulaciones (GDPR).",
    "Las explicaciones pueden ser simplificaciones de la realidad, pueden ser manipuladas para parecer justas, no todas las técnicas funcionan igual para cada tipo de modelo.",
    ["Elegir técnicas de explicabilidad apropiadas para el tipo de modelo", "Presentar explicaciones de manera comprensible para no técnicos", "Combinar múltiples técnicas para una visión completa"],
    ["Confiar ciegamente en las explicaciones sin validar", "Usar explicaciones superficiales que no reflejen el verdadero proceso de decisión", "No tener un proceso para actuar sobre las explicaciones obtenidas"],
    ["SHAP", "LIME", "Captum"], [], [], [],
    ["¿Qué es SHAP?", "¿Cómo explicar decisiones de un LLM?"],
    ["explicabilidad", "xai", "interpretabilidad", "transparencia"]
)

add(
    "Transparencia", "transparencia-ia",
    "Ética y Consideraciones", "Básico",
    "Principio de que los sistemas de IA deben ser comprensibles y abiertos sobre su funcionamiento.",
    "La transparencia en IA es el principio de que los sistemas, procesos y decisiones de IA deben ser comprensibles, documentados y accesibles para las partes interesadas. Incluye documentar la procedencia de los datos, el diseño del modelo, las limitaciones conocidas y el proceso de toma de decisiones. Es un requisito regulatorio en muchas jurisdicciones.",
    "La transparencia es fundamental para la rendición de cuentas, la confianza pública y el cumplimiento regulatorio de los sistemas de IA.",
    "La transparencia opera en múltiples niveles: 1) Transparencia del algoritmo (cómo funciona el modelo). 2) Transparencia de datos (de dónde vienen los datos de entrenamiento). 3) Transparencia de gobierno (quién toma decisiones y cómo se supervisan). 4) Transparencia de impacto (qué efectos tiene el sistema).",
    "Un sistema de IA que documenta públicamente: qué datos usó para entrenar, cómo se validó el modelo, cuáles son sus limitaciones conocidas, y cómo se puede apelar una decisión automatizada.",
    "Genera confianza pública, facilita auditorías, cumple regulaciones (GDPR, EU AI Act), habilita la mejora continua.",
    "Puede revelar información competitiva sensible, no todas las partes interesadas tienen la capacidad técnica para entender la documentación, equilibrio entre transparencia y propiedad intelectual.",
    ["Documentar el modelo y sus limitaciones claramente", "Hacer accesible la información en lenguaje comprensible", "Establecer canales de retroalimentación y apelación"],
    ["Publicar solo documentación técnica sin explicaciones accesibles", "Ignorar las limitaciones conocidas del modelo", "No tener un proceso para actualizar la documentación"],
    ["Model Cards", "Datasheets for Datasets", "AI Transparency Impact Assessments"], [], [], [],
    ["¿Qué debe incluir un model card?", "¿Cómo equilibrar transparencia y propiedad intelectual?"],
    ["transparencia", "documentacion", "rendicion-de-cuentas", "regulacion"]
)

add(
    "Privacidad (Differential Privacy)", "privacidad-diferencial",
    "Ética y Consideraciones", "Avanzado",
    "Marco matemático que garantiza la privacidad de datos individuales en análisis y modelos de ML.",
    "La privacidad diferencial es un marco matemático que garantiza que la inclusión o exclusión de un dato individual en un dataset no afecte significativamente los resultados del análisis. Proporciona una garantía cuantificable de privacidad: cada individuo puede negar razonablemente que sus datos fueron utilizados. Es el estándar de oro para privacidad en análisis de datos y ML.",
    "La privacidad diferencial es esencial para cumplir regulaciones de protección de datos (GDPR) y mantener la confianza de los usuarios al utilizar sus datos para entrenar modelos de IA.",
    "Se añade ruido calibrado matemáticamente a los resultados de una consulta o al proceso de entrenamiento. El parámetro epsilon (ε) controla el nivel de privacidad: menor epsilon = más privacidad pero menos utilidad. Mecanismos como DP-SGD permiten entrenar modelos de deep learning con privacidad diferencial.",
    "Apple usa privacidad diferencial para recopilar datos de uso de emojis sin poder identificar qué usuarios específicos usaron qué emojis.",
    "Garantía matemática de privacidad, cumple regulaciones, mantiene la utilidad de los datos para análisis agregado.",
    "Reduce la utilidad de los datos (trade-off privacidad-útilidad), requiere conocimiento especializado para implementar correctamente, puede ser costoso computacionalmente.",
    ["Comenzar con un epsilon razonable y ajustar según necesidades", "Combinar con otras técnicas de privacidad (anonimización, cifrado)", "Evaluar el impacto en la utilidad de los datos"],
    ["Usar privacidad diferencial sin entender el trade-off privacidad-útilidad", "No ajustar epsilon adecuadamente para el caso de uso", "Ignorar la composición secuencial en múltiples consultas"],
    ["TensorFlow Privacy", "Opacus", "OpenDP"], [], [], [],
    ["¿Qué es epsilon en privacidad diferencial?", "¿Cómo funciona DP-SGD?"],
    ["privacidad", "differential-privacy", "proteccion-datos", "gdpr"]
)

add(
    "AI Safety (Seguridad de IA)", "ai-safety",
    "Ética y Consideraciones", "Avanzado",
    "Campo dedicado a garantizar que los sistemas de IA funcionen de manera segura y alineada con los valores humanos.",
    "AI Safety es el campo de estudio y práctica dedicado a garantizar que los sistemas de IA funcionen de manera segura, predecible y alineada con los valores e intenciones humanas. Cubre riesgos desde fallos técnicos hasta impactos sociales adversos a corto y largo plazo. Incluye alineación, controlabilidad, robustez y gobernanza de sistemas de IA.",
    "AI Safety es crucial a medida que los sistemas de IA se vuelven más capaces. Los riesgos incluyen comportamientos inesperados, uso indebido, y en el futuro, sistemas que podrían pursuit intereses diferentes a los humanos.",
    "AI Safety aborda: 1) Alineación: que el sistema haga lo que los usuarios quieren. 2) Robustez: que funcione correctamente en condiciones no esperadas. 3) Controlabilidad: que los humanos puedan intervenir y corregir. 4) Seguridad: que no pueda ser explotado para causar daño.",
    "Un sistema de IA para conducción autónoma que tiene múltiples capas de redundancia y mecanismos de fallback seguro cuando detecta situaciones que no puede manejar.",
    "Previene daños potenciales de sistemas de IA cada vez más capaces, establece estándares para despliegue seguro, habilita la confianza pública en la IA.",
    "Campo en desarrollo rápido con incertidumbres, requiere consideración de escenarios futuros, puede conflictuar con objetivos de negocio a corto plazo.",
    ["Implementar princípios de AI Safety desde el diseño", "Establecer procesos de evaluación y monitoreo continuo", "Participar en estándares de la industria y regulaciones"],
    ["Ignorar riesgos por considerarlos teóricos", "No tener procesos de respuesta ante incidentes", "Optimizar solo para métricas de rendimiento sin considerar seguridad"],
    ["Anthropic", "Center for AI Safety", "Partnership on AI"], [], [], [],
    ["¿Qué es el alignment problem?", "¿Cómo evaluar la seguridad de un sistema de IA?"],
    ["ai-safety", "seguridad", "alineamiento", "riesgos"]
)

add(
    "Alucinación (Hallucination)", "alucinacion-ia",
    "Ética y Consideraciones", "Intermedio",
    "Fenómeno donde un modelo de IA genera información falsa o no verificable con alta confianza.",
    "Una alucinación en IA es cuando un modelo de lenguaje genera información que es falsa, inventada o no verificable, pero la presenta con alta confianza como si fuera un hecho. Es uno de los problemas más críticos de los LLMs, ya que puede conducir a decisiones basadas en información errónea con apariencia de credibilidad.",
    "Las alucinaciones son uno de los principales obstáculos para el uso confiable de LLMs en aplicaciones críticas como medicina, legal y finanzas.",
    "Las alucinaciones ocurren porque los LLMs predicen texto estadísticamente probable, no verifican hechos. Pueden mezclar información de diferentes fuentes, inventar referencias, o generar plausibles pero incorrectas. Se mitigan con RAG, verificación de fuentes y técnicas de grounding.",
    "Un LLM que inventa referencias bibliográficas que parecen reales pero no existen, o genera datos financieros falsos presentados como hechos.",
    "Conciencia del problema, impulsa el desarrollo de técnicas de mitigación (RAG, grounding), establece expectativas realistas sobre las capacidades de los LLMs.",
    "Difícil de detectar automáticamente, puede ser convincente incluso para expertos, los usuarios pueden confiar excesivamente en las respuestas del modelo.",
    ["Implementar RAG para anclar las respuestas a fuentes verificables", "Incluir advertencias claras sobre las limitaciones del modelo", "Establecer procesos de verificación humana para información crítica"],
    ["Confiar ciegamente en las respuestas de LLMs sin verificación", "No informar a los usuarios sobre las limitaciones del modelo", "Ignorar las alucinaciones en aplicaciones de alto impacto"],
    ["LangChain", "Guardrails AI", "FactCheck"], [], [], [],
    ["¿Cómo reducir alucinaciones?", "¿Qué es el grounding en LLMs?"],
    ["alucinacion", "hallucination", "veracidad", "llm"]
)

add(
    "Alineamiento (Alignment)", "alineamiento-ia",
    "Ética y Consideraciones", "Avanzado",
    "Campo dedicado a asegurar que los sistemas de IA actúen de acuerdo con los valores e intenciones humanas.",
    "El alineamiento (alignment) en IA se refiere al esfuerzo por asegurar que los sistemas de IA actúen de acuerdo con los valores, intenciones y expectativas humanas. Es especialmente relevante para sistemas avanzados y futuros sistemas potencialmente más inteligentes. Incluye alineamiento con valores humanos, intenciones del usuario, y objetivos de seguridad.",
    "El alignment problem es considerado uno de los desafíos más importantes de la IA: cómo garantizar que sistemas cada vez más capaces hagan lo que realmente queremos.",
    "El alineamiento aborda: 1) Alineamiento de valor (que el sistema actúe de acuerdo con valores éticos). 2) Alineamiento de intención (que haga lo que el usuario realmente quiere). 3) Alineamiento de especificación (que los objetivos formales capturen los objetivos reales). RLHF y Constitutional AI son técnicas clave.",
    "ChatGPT usando Constitutional AI para generar respuestas que sigan principios éticos predefinidos como ser helpful, harmless and honest.",
    "Fundamental para sistemas de IA seguros y confiables, previene comportamientos no deseados, habilita la confianza en sistemas autónomos.",
    "Los valores humanos son complejos y contextuales, puede ser difícil especificar formalmente lo que queremos, los sistemas pueden encontrar atajos no intencionados.",
    ["Definir principios claros y específicos para el alineamiento", "Usar RLHF y otras técnicas de aprendizaje desde retroalimentación", "Evaluar continuamente el alineamiento en diferentes contextos"],
    ["Asumir que la optimización de métricas garantiza el alineamiento", "Ignorar la posibilidad de reward hacking", "No tener procesos de revisión y ajuste continuo"],
    ["Anthropic", "OpenAI", "Alignment Research Center"], [], [], [],
    ["¿Qué es Constitutional AI?", "¿Cómo se mide el alineamiento?"],
    ["alineamiento", "alignment", "valores-humanos", "seguridad-ia"]
)

add(
    "Regulación (EU AI Act)", "regulacion-eu-ai-act",
    "Ética y Consideraciones", "Intermedio",
    "Marco regulatorio de la Unión Europea que clasifica y regula los sistemas de IA según su nivel de riesgo.",
    "El EU AI Act es el primer marco regulatorio integral a nivel mundial para la inteligencia artificial. Clasifica los sistemas de IA en cuatro niveles de riesgo (inaceptable, alto, limitado, mínimo) y establece requisitos específicos para cada nivel. Prohíbe ciertos usos de IA, requiere evaluaciones de conformidad para sistemas de alto riesgo, y establece obligaciones de transparencia para todos los sistemas.",
    "El EU AI Act establece el estándar global para la regulación de IA y afectará a todas las empresas que desarrollen o desplieguen sistemas de IA en la UE o para usuarios de la UE.",
    "El Act clasifica los sistemas en: 1) Riesgo inaceptable (prohibidos: social scoring, manipulación subliminal). 2) Riesgo alto (requieren evaluación de conformidad: empleo, educación, seguridad). 3) Riesgo limitado (requieren transparencia: chatbots, deepfakes). 4) Riesgo mínimo (sin requisitos específicos: spam filters).",
    "Una empresa que desarrolla un sistema de IA para evaluación de riesgos crediticios debe realizar una evaluación de conformidad, documentar el sistema, y monitorearlo continuamente bajo el EU AI Act.",
    "Establece estándares claros para el desarrollo responsable de IA, protege los derechos fundamentales, crea un mercado competitivo justo para empresas responsables.",
    "Requisitos complejos de cumplimiento, puede ser restrictivo para innovación, requiere adaptación de procesos y documentación existentes.",
    ["Realizar un assessment de riesgo para cada sistema de IA", "Documentar todo el ciclo de vida del modelo", "Establecer procesos de monitoreo post-despliegue"],
    ["Ignorar la clasificación de riesgo del sistema", "No mantener la documentación actualizada", "No establecer procesos de monitoreo continuo"],
    ["EU AI Act Official Text", "GDPR", "NIST AI Risk Management Framework"], [], [], [],
    ["¿Cómo clasificar mi sistema según el EU AI Act?", "¿Qué requisitos hay para sistemas de alto riesgo?"],
    ["regulacion", "eu-ai-act", "compliance", "legislacion"]
)

add(
    "IA Responsable (Responsible AI)", "ia-responsable",
    "Ética y Consideraciones", "Básico",
    "Marco de principios y prácticas para desarrollar y desplegar sistemas de IA de manera ética y confiable.",
    "IA Responsable (Responsible AI) es un marco integral de principios, procesos y herramientas para asegurar que los sistemas de IA se desarrollen y desplieguen de manera ética, confiable y alineada con los valores humanos. Incluye equidad, explicabilidad, privacidad, seguridad, robustez y responsabilidad. Es una iniciativa organizacional que involucra a todo el equipo.",
    "IA Responsable no es solo una lista de verificación: es una cultura organizacional que integra consideraciones éticas en cada fase del ciclo de vida de los sistemas de IA.",
    "IA Responsable incluye: 1) Evaluación de impacto ético antes del proyecto. 2) Diseño con equidad y accesibilidad. 3) Desarrollo con documentación y auditorías. 4) Despliegue con monitoreo y mecanismos de retroalimentación. 5) Operación con transparencia y responsabilidad. Google, Microsoft y IBM tienen marcos públicos de referencia.",
    "Google AI Principles establece: ser socialmente beneficial, evitar crear o reforzar sesgos injustos, ser construido y probado para la seguridad, incorporar principios de privacidad por diseño, mantener altos estándares de excelencia científica, estar disponible para usos que cumplen estos principios.",
    "Cultura ética en el desarrollo de IA, reduce riesgos legales y reputacionales, mejora la calidad de los sistemas, construye confianza con usuarios y reguladores.",
    "Puede percibirse como lenta o burocrática, requiere compromiso de toda la organización, puede ser difícil de implementar en equipos pequeños.",
    ["Establecer principios de IA Responsable al inicio del proyecto", "Incluir diversidad de perspectivas en el proceso de diseño", "Realizar evaluaciones de impacto ético regularmente"],
    ["Tratar IA Responsable como un checkpoint único en vez de un proceso continuo", "Dejar la responsabilidad ética solo al equipo técnico", "Ignorar las voces de las comunidades afectadas por el sistema"],
    ["Google AI Principles", "Microsoft Responsible AI", "IBM AI Ethics"], [], [], [],
    ["¿Cómo implementar un programa de IA Responsable?", "¿Qué es una AI Ethics Board?"],
    ["ia-responsable", "etica-ia", "principios", "gobernanza"]
)



# ─── Output ──────────────────────────────────────────────────────────────────

if __name__ == "__main__":
    with open(path, "w", encoding="utf-8") as f:
        json.dump(terms, f, ensure_ascii=False, indent=2)

    print(f"Total de términos generados: {len(terms)}")
    print()

    subcats = {}
    for t in terms:
        sc = t["subcategory"]
        subcats[sc] = subcats.get(sc, 0) + 1

    print("Desglose por subcategoría:")
    for sc, count in subcats.items():
        print(f"  - {sc}: {count}")

    print(f"\nArchivo generado: {path}")
