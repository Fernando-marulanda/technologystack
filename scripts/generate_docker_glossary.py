#!/usr/bin/env python3
import json

path = r"C:\Users\Admon\Desktop\technology_stack\data\glossary\docker.json"
terms = []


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
            "category": "Docker",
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


# ============================================================
# 1. CONCEPTOS BASICOS (12)
# ============================================================

add(
    "Container",
    "container",
    "Conceptos Basicos",
    "Principiante",
    "Unidad ligera y aislada que ejecuta una aplicacion con sus dependencias.",
    "Un contenedor Docker es una instancia ejecutable de una imagen Docker. Aisla el proceso de la aplicacion del sistema operativo host utilizando namespaces y cgroups de Linux. Cada contenedor tiene su propio sistema de archivos, espacio de red y proceso, lo que permite ejecutar multiples aplicaciones en el mismo host sin interferencia mutua. Los contenedores son efimeros: pueden crearse, detenerse y eliminarse facilmente.",
    "Los contenedores son la base de la virtualizacion moderna, permitiendo despliegues rapidos y consistentes. Eliminan el problema de funciona en mi maquina al empaquetar la aplicacion con todo lo que necesita.",
    "Docker utiliza Linux namespaces (PID, NET, MNT, UTS, IPC, USER) para aislar procesos, cgroups para limitar recursos, y Union File Systems para gestionar el sistema de archivos. Al ejecutar un contenedor, Docker crea un proceso aislado que comparte el kernel del host pero tiene su propio espacio de archivos.",
    "docker run -d --name mi-app -p 8080:80 nginx",
    "Portabilidad entre entornos, aislamiento de procesos, inicio rapido (segundos vs minutos de VMs), uso eficiente de recursos, consistencia entre desarrollo y produccion.",
    "No persisten datos por defecto, requieren gestion cuidadosa de estado, pueden introducir complejidad en la red, el debug puede ser mas dificil.",
    [
        "Usa imagenes oficiales como base cuando sea posible",
        "Mantiene un solo proceso por contenedor",
        "Usa volumenes para persistir datos importantes",
    ],
    [
        "No almacenar datos sensibles dentro del contenedor",
        "No ejecutar contenedores con privilegios innecesarios",
        "Ignorar las metricas de recursos",
    ],
    ["Docker", "Kubernetes", "Podman"],
    [],
    [],
    ["docker", "contenedor", "aislamiento", "virtualizacion", "linux"],
)

add(
    "Image",
    "image",
    "Conceptos Basicos",
    "Principiante",
    "Plantilla de solo lectura que contiene todo lo necesario para ejecutar un contenedor.",
    "Una imagen Docker es una plantilla inmutable compuesta por capas de sistema de archivos apiladas. Cada capa representa un cambio incremental. Las imagenes se construyen a partir de Dockerfiles y se almacenan en registries. Contienen el codigo fuente, runtime, librerias, variables de entorno y archivos de configuracion necesarios.",
    "Las imagenes son el archivo ejecutable de Docker. Permiten reproducibilidad: la misma imagen siempre produce el mismo contenedor. Son la base para la distribucion de software en containers.",
    "Las imagenes se construyen en capas usando OverlayFS. Cada instruccion en un Dockerfile crea una nueva capa. Docker reutiliza capas cacheadas para optimizar builds. Las capas son de solo lectura; al ejecutar un contenedor se anade una capa de escritura.",
    "docker pull ubuntu:22.04\nFROM python:3.11-slim",
    "Reproducibilidad, eficiencia de almacenamiento mediante capas, distribucion facil, versionado, base para despliegues consistentes.",
    "Las imagenes grandes pueden ralentizar transfers, pueden contener vulnerabilidades si no se actualizan, las dependencias ocultas pueden causar problemas.",
    [
        "Usa imagenes slim o alpine para reducir tamano",
        "Mantiene las imagenes actualizadas con parches de seguridad",
        "Evita instalar herramientas de desarrollo en imagenes de produccion",
    ],
    [
        "No hacer tag a imagenes con :latest para produccion",
        "No acumular capas innecesarias en el Dockerfile",
        "No usar imagenes de fuentes no verificadas",
    ],
    ["Docker Hub", "Dockerfile", "Podman"],
    [],
    [],
    ["imagen", "capas", "layer", "plantilla", "dockerfile"],
)

add(
    "Dockerfile",
    "dockerfile",
    "Conceptos Basicos",
    "Principiante",
    "Archivo de texto con instrucciones para construir una imagen Docker paso a paso.",
    "Un Dockerfile es un documento de configuracion que contiene instrucciones secuenciales para ensamblar automaticamente una imagen Docker. Cada instruccion crea una capa en la imagen final. Los Dockerfiles siguen una sintaxis especifica con instrucciones como FROM, RUN, COPY, CMD, entre otras.",
    "Los Dockerfiles son la infraestructura como codigo para contenedores. Permiten versionar, revisar y automatizar la creacion de entornos reproducibles. Son esenciales para CI/CD.",
    "Docker lee el Dockerfile linea por linea, ejecutando cada instruccion secuencialmente. Cada instruccion que modifica el sistema de archivos crea una nueva capa. Docker utiliza cache para saltar instrucciones no modificadas en builds posteriores.",
    'FROM node:18-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --only=production\nCOPY . .\nCMD ["node", "server.js"]',
    "Automatizacion de builds, reproducibilidad, versionado con codigo fuente, facilita CI/CD, documentacion del entorno.",
    "Puede ser complejo para principiantes, el cache puede causar resultados inesperados si no se maneja correctamente.",
    [
        "Coloca instrucciones que cambian menos frecuente al inicio",
        "Usa .dockerignore para excluir archivos innecesarios",
        "Combina comandos RUN relacionados",
    ],
    [
        "No usar FROM:latest en produccion",
        "No copiar archivos innecesarios al contexto de build",
        "No olvidar limpiar cache de apt/apk en la misma capa RUN",
    ],
    ["Docker Engine", "Image", "Docker Hub"],
    [],
    [],
    ["dockerfile", "build", "instrucciones", "imagen"],
)

add(
    "Docker Hub",
    "docker-hub",
    "Conceptos Basicos",
    "Principiante",
    "Registro publico de imagenes Docker oficial y de la comunidad.",
    "Docker Hub es el servicio de registro de contenedores mas grande, operado por Docker Inc. Funciona como repositorio centralizado donde los usuarios pueden buscar, compartir y distribuir imagenes. Ofrece imagenes oficiales de Ubuntu, Nginx, PostgreSQL y Node.js.",
    "Docker Hub es el punto de encuentro de la comunidad Docker. Facilita el acceso a imagenes verificadas y optimizadas, permitiendo a los desarrolladores comenzar rapidamente con software preconfigurado.",
    "Docker Hub almacena imagenes en capas distribuidas. Al ejecutar docker pull, transmite las capas que no existen localmente. Los repositorios pueden ser publicos o privados.",
    "docker pull nginx\n# En Docker Hub: hub.docker.com/_/nginx",
    "Acceso a miles de imagenes oficiales, repositorios privados, integracion con CI/CD, documentacion automatica.",
    "El plan gratuito tiene limitaciones de pulls, puede haber imagenes de baja calidad de la comunidad, dependencia de un servicio externo.",
    [
        "Usa solo imagenes oficiales o de organizaciones verificadas",
        "Configura autenticacion con docker login antes de push",
        "Implementa webhooks para CI/CD automatico",
    ],
    [
        "No usar imagenes de repositorios desconocidos sin verificar",
        "No hacer push de imagenes con secretos",
        "No ignorar los advisories de seguridad",
    ],
    ["Container Registry", "Docker Engine", "Image"],
    [],
    [],
    ["hub", "registry", "repositorio", "imagenes oficiales"],
)

add(
    "Docker Engine",
    "docker-engine",
    "Conceptos Basicos",
    "Principiante",
    "El runtime core que construye, ejecuta y administra contenedores Docker.",
    "Docker Engine es el componente principal del ecosistema Docker, un cliente-servidor que gestiona todo el ciclo de vida de los contenedores. Consta de tres componentes: el daemon Docker (dockerd), una API REST, y el cliente CLI.",
    "Docker Engine es el corazon del sistema Docker. Sin el, no es posible construir, ejecutar o administrar contenedores. Es el componente que se instala en cada host.",
    "El Engine funciona en una arquitectura cliente-servidor. El cliente CLI envia comandos al daemon Docker via API REST (Unix socket o TCP). El daemon maneja las operaciones de construccion, ejecucion y orquestacion.",
    "docker info\nDocker version 24.0.7, build afdd53b",
    "API unificada para contenedores, extensible con plugins, soporte multiplataforma, integracion con CI/CD.",
    "Requiere privilegios root o grupo docker, puede consumir recursos significativos.",
    [
        "Mantén Docker Engine actualizado",
        "Configura el daemon con limites de recursos",
        "Usa la version LTS para produccion",
    ],
    [
        "No ignorar actualizaciones de seguridad del Engine",
        "No exponer el daemon sin autenticacion",
        "No ejecutar el daemon en modo root sin necesidad",
    ],
    ["Docker CLI", "Docker Daemon", "Container"],
    [],
    [],
    ["engine", "runtime", "daemon", "CLI"],
)

add(
    "Docker Daemon",
    "docker-daemon",
    "Conceptos Basicos",
    "Principiante",
    "Proceso de fondo (dockerd) que escucha peticiones y gestiona objetos Docker.",
    "El Docker Daemon (dockerd) es el proceso del lado del servidor que se ejecuta en segundo plano y gestiona imagenes, contenedores, volumenes, redes y mas. Escucha peticiones a traves de la API REST de Docker y se comunica con el kernel del host.",
    "El daemon es el cerebro de la operacion Docker. Comprender su funcionamiento es clave para resolver problemas de rendimiento, debug y configuracion avanzada.",
    "El daemon se inicia automaticamente y escucha en un socket Unix (/var/run/docker.sock) o TCP. Procesa las peticiones del CLI de forma asincrona, gestiona el almacenamiento local de imagenes, y se comunica con containerd y runc.",
    "sudo systemctl status docker\nsudo dockerd --debug",
    "Gestion centralizada de contenedores, persistencia de estado, manejo de eventos y logs, interfaz de plugin extensible.",
    "Un fallo en el daemon detiene todos los contenedores, consume recursos del host, puede ser un punto unico de fallo.",
    [
        "Configura log rotation para evitar llenado de disco",
        "Monitorea el consumo de recursos del daemon",
        "Configura un timeout para las operaciones",
    ],
    [
        "No ignorar logs de errores del daemon",
        "No configurar el daemon sin limites de recursos",
        "No omitir la monitorizacion del daemon",
    ],
    ["Docker CLI", "Docker Engine", "Container"],
    [],
    [],
    ["daemon", "dockerd", "background", "servidor"],
)

add(
    "Docker CLI",
    "docker-cli",
    "Conceptos Basicos",
    "Principiante",
    "Interfaz de linea de comandos para interactuar con Docker Daemon.",
    "La Docker CLI es la herramienta de linea de comandos que proporciona una interfaz para interactuar con el Docker Daemon. Permite ejecutar comandos para construir, ejecutar, depurar y administrar imagenes, contenedores, redes y volumenes.",
    "La CLI es la herramienta principal de los desarrolladores y operadores Docker. Dominarla es esencial para el trabajo diario con contenedores.",
    "La CLI traduce los comandos del usuario en llamadas HTTP a la API REST del daemon. Puede conectarse localmente via Unix socket o remotamente via TCP.",
    "docker run --rm -it ubuntu bash\nDocker version 24.0.7",
    "Interfaz completa, output formateado, filtrado avanzado, auto-completado, scripting facil.",
    "Curva de aprendizaje para principiantes, demasiados flags puede ser abrumador.",
    [
        "Aprende los comandos mas usados primero",
        "Usa aliases para comandos frecuentes",
        "Consulta docker --help regularmente",
    ],
    [
        "No ignorar la documentacion de cada comando",
        "No ejecutar comandos de destruccion sin verificar",
        "No usar docker pull sin especificar version/tag",
    ],
    ["Docker Engine", "Docker Daemon", "Docker Hub"],
    [],
    [],
    ["cli", "command line", "terminal", "comandos"],
)

add(
    "Container Registry",
    "container-registry",
    "Conceptos Basicos",
    "Principiante",
    "Sistema de almacenamiento y distribucion de imagenes de contenedores.",
    "Un Container Registry es un repositorio centralizado para almacenar, gestionar y distribuir imagenes Docker y OCI. Puede ser publico (Docker Hub) o privado (AWS ECR, Google GCR, Azure ACR, Harbor). Implementa estandares de la OCI.",
    "Los registries son fundamentales en el ecosistema de contenedores. Son el mecanismo de distribucion para compartir y desplegar imagenes de forma estandarizada.",
    "El registry almacena imagenes en formato OCI. Los clientes usan el protocolo Docker Registry HTTP API V2. Soporta autenticacion, autorizacion y transporte TLS para seguridad.",
    "docker push mi-registry.com/mi-app:v1.2\ndocker pull registry.example.com/nginx:stable",
    "Almacenamiento centralizado, control de acceso, versionado de imagenes, replica geografica, integracion con CI/CD.",
    "Configuracion inicial compleja, costos de almacenamiento, requiere mantenimiento de seguridad y actualizaciones.",
    [
        "Configura autenticacion y autorizacion robusta",
        "Implementa politicas de retencion de imagenes",
        "Usa imagenes con digest para reproducibilidad absoluta",
    ],
    [
        "No exponer el registry sin TLS",
        "No permitir pushes anonimos al registry de produccion",
        "No ignorar el escaneo de vulnerabilidades",
    ],
    ["Docker Hub", "Harbor", "Image"],
    [],
    [],
    ["registry", "repositorio", "almacenamiento", "imagenes", "OCI"],
)

add(
    "Layer",
    "layer",
    "Conceptos Basicos",
    "Principiante",
    "Capa individual de un sistema de archivos en una imagen Docker.",
    "Una capa en Docker es una unidad de almacenamiento que representa cambios en el sistema de archivos. Cada instruccion en un Dockerfile crea una nueva capa de solo lectura. Las capas se apilan usando Union FS (OverlayFS), creando una vista unificada.",
    "Las capas son el concepto fundamental de eficiencia en Docker. Permiten que multiples imagenes compartan almacenamiento y que las transfers de red sean minimas.",
    "Al crear una imagen, cada instruccion genera una capa. Docker almacena cada capa con un hash SHA256. Al hacer pull, solo se descargan las capas que no existen localmente. Al ejecutar un contenedor, se anade una capa de escritura.",
    "FROM ubuntu:22.04\nRUN apt-get update && apt-get install -y curl\nRUN rm -rf /var/lib/apt/lists/*",
    "Almacenamiento eficiente (deduplicacion), transfers rapidas, cache de builds, reutilizacion entre imagenes.",
    "Demasiadas capas dificultan la imagen, cada capa anade overhead, las capas de solo lectura no permiten modificacion directa.",
    [
        "Combina comandos RUN relacionados en una sola capa",
        "Coloca instrucciones que cambian raramente al inicio",
        "Limpia cache en la misma capa RUN",
    ],
    [
        "No crear capas innecesarias con COPY/ADD separados",
        "No olvidar que las capas no se pueden modificar",
        "No ignorar el tamano acumulado",
    ],
    ["Dockerfile", "Image", "Docker Engine"],
    [],
    [],
    ["capas", "layers", "overlay", "UnionFS", "almacenamiento"],
)

add(
    "Tag",
    "tag",
    "Conceptos Basicos",
    "Principiante",
    "Etiqueta legible para identificar versiones de imagenes Docker.",
    "Un tag en Docker es un alias legible que apunta a un digest SHA256 especifico. Los tags permiten identificar y versionar imagenes de forma intuitiva. Sin tag, Docker asume latest por defecto. Los tags son mutables.",
    "Los tags son esenciales para el versionado en Docker. Permiten identificar rapidamente que version de una imagen se utiliza, facilitan rollback a versiones anteriores.",
    "Cuando ejecutas docker pull nginx:1.25, Docker resuelve el tag al digest SHA256 correspondiente en el registry. Los tags son almacenados como metadatos y pueden ser sobreescritos.",
    "docker pull python:3.11-slim\n# Docker Hub tags: hub.docker.com/_/python/tags",
    "Identificacion intuitiva de versiones, versionado semantico, facilita rollbacks, compatible con CI/CD.",
    "Los tags son mutables y pueden cambiar, latest puede causar confusiones, demasiados tags dificultan la gestion.",
    [
        "Usa versionado semantico (v1.2.3) para tus imagenes",
        "Evita usar latest en produccion",
        "Documenta la politica de retencion de tags",
    ],
    [
        "No asumir que latest siempre es la ultima version",
        "No reutilizar tags para diferentes versiones",
        "No ignorar los digests para despliegues criticos",
    ],
    ["Digest", "Image", "Docker Hub"],
    [],
    [],
    ["tag", "etiqueta", "version", "latest"],
)

add(
    "Digest",
    "digest",
    "Conceptos Basicos",
    "Intermedio",
    "Identificador SHA256 unico e inmutable que referencia el contenido exacto de una imagen.",
    "Un digest es un identificador criptografico SHA256 que representa el contenido exacto de una imagen. A diferencia de los tags, los digests son inmutables siempre apuntan al mismo contenido. Se utilizan para reproducibilidad absoluta en despliegues.",
    "Los digests son la herramienta definitiva para la reproducibilidad. Si necesitas garantizar la misma imagen cada vez, usa digests. Son fundamentales en produccion y pipelines CI/CD.",
    "Al crear una imagen, Docker calcula un hash SHA256 de cada capa y del manifesto completo. El digest es unico para ese contenido exacto. Los registries almacenan imagenes indexadas por digest.",
    "docker pull myapp@sha256:abc123def456...\ndocker inspect --format='{{index .RepoDigests 0}}' myapp:latest",
    "Reproducibilidad absoluta, verificacion de integridad, inmutabilidad, seguridad en supply chain.",
    "No son legibles para humanos, dificultan la identificacion de la version, puede ser dificil recuperarlos.",
    [
        "Usa digests en pipelines CI/CD para despliegues criticos",
        "Almacena los digests en documentacion",
        "Configura el registry para retener imagenes por digest",
    ],
    [
        "No confiar ciegamente en tags mutables",
        "No eliminar imagenes por digest sin verificar dependencias",
        "No ignorar la verificacion de integridad",
    ],
    ["Tag", "Image", "Container Registry"],
    [],
    [],
    ["digest", "SHA256", "hash", "inmutabilidad"],
)

add(
    "Namespace",
    "namespace",
    "Conceptos Basicos",
    "Intermedio",
    "Mecanismo del kernel de Linux que aisliza y virtualiza recursos para contenedores.",
    "Un namespace en Linux es un mecanismo del kernel que aisliza recursos del sistema para que cada proceso vea su propia instancia. Docker utiliza seis tipos: PID (procesos), NET (red), MNT (archivos), UTS (hostname), IPC (comunicacion) y USER (usuarios).",
    "Los namespaces son la tecnologia fundamental del aislamiento de contenedores. Sin ellos, los contenedores no podrian ejecutarse como procesos aislados en el kernel del host.",
    "Al crear un contenedor, Docker configura nuevos namespaces. PID hace que solo vea sus procesos, NET le asigna interfaz de red propia, MNT le da su propio sistema de archivos. Todo sin duplicar el kernel.",
    "docker run --pid=host ubuntu ps aux\ndocker run ubuntu ps aux",
    "Aislamiento eficiente, bajo overhead (comparten kernel), seguridad mejorada, consistencia en diferentes hosts.",
    "El aislamiento no es tan fuerte como VMs, un kernel comprometido afecta todos los contenedores, requiere kernel Linux.",
    [
        "Entiende los tipos de namespaces para debug",
        "Usa --pid=host solo cuando sea estrictamente necesario",
        "Combina namespaces con cgroups",
    ],
    [
        "No asumir que namespaces dan seguridad completa",
        "No compartir namespaces sin necesidad",
        "No ignorar la configuracion en alta seguridad",
    ],
    ["Container", "Docker Engine", "cgroups"],
    [],
    [],
    ["namespace", "aislamiento", "kernel", "linux", "procesos"],
)

# ============================================================
# 2. COMANDOS DOCKER (15)
# ============================================================

add(
    "docker run",
    "docker-run",
    "Comandos Docker",
    "Principiante",
    "Crea y ejecuta un nuevo contenedor a partir de una imagen.",
    "El comando docker run combina docker create y docker start. Crea un contenedor a partir de una imagen, lo configura con las opciones proporcionadas y lo inicia. Soporta flags para redes, volumenes, variables de entorno, recursos y mas.",
    "Es el comando fundamental de Docker. Cada desarrollador debe dominarlo, ya que es la forma principal de ejecutar aplicaciones en contenedores.",
    "Al ejecutar docker run: 1) busca la imagen localmente, 2) si no la encuentra la descarga del registry, 3) crea un contenedor con las capas de la imagen, 4) anyade capa de escritura, 5) configura redes y volumenes, 6) ejecuta el proceso.",
    "docker run -d --name web -p 8080:80 -e TZ=America/Mexico nginx:1.25\ndocker run -it --rm python:3.11 bash",
    "Flexibilidad total, ejecucion inmediata, soporte para interactividad, amplio rango de opciones.",
    "La sintaxis con muchas opciones puede ser abrumadora, contenedores sin persistencia pierden datos.",
    [
        "Siempre especifica una version de tag explícita",
        "Usa --name para identificar el contenedor",
        "Configura --restart policy para servicios",
    ],
    [
        "No ejecutar con --privileged sin necesidad",
        "No olvidar mapear puertos con -p",
        "No usar docker run sin version de imagen",
    ],
    ["Docker CLI", "Container", "Image"],
    [],
    [],
    ["run", "ejecutar", "contenedor", "inicio"],
)

add(
    "docker build",
    "docker-build",
    "Comandos Docker",
    "Principiante",
    "Construye una imagen Docker a partir de un Dockerfile y contexto de build.",
    "Docker build construye una imagen desde un Dockerfile y contexto. El contexto se envia al daemon que ejecuta las instrucciones secuencialmente. Soporta --build-args, --target, --no-cache y --tag.",
    "Es el comando que transforma codigo y configuracion en una imagen desplegable. Dominar sus opciones permite crear imagenes optimizadas y rapidas de construir.",
    "Docker lee el Dockerfile y ejecuta cada instruccion. Cada instruccion que modifica archivos crea una capa cacheada. En builds posteriores reutiliza capas no modificadas. El contexto se envia al daemon completo.",
    "docker build -t mi-app:1.0 .\ndocker build --target=builder -t mi-app:build .\ndocker build --build-arg NODE_ENV=production -t mi-app:prod .",
    "Automatizacion de builds, cache de capas para builds rapidos, reproducibilidad, soporte para multi-stage.",
    "Builds grandes pueden ser lentos sin cache, el contexto puede incluir archivos innecesarios.",
    [
        "Usa .dockerignore para excluir archivos innecesarios",
        "Aprovecha la cache ordenando instrucciones",
        "Usa --target para multi-stage builds",
    ],
    [
        "No enviar directorios grandes como contexto",
        "No ignorar el .dockerignore",
        "No olvidar multi-stage builds para reducir tamano",
    ],
    ["Dockerfile", "Image", "Docker Hub"],
    [],
    [],
    ["build", "construir", "dockerfile", "imagen"],
)

add(
    "docker pull",
    "docker-pull",
    "Comandos Docker",
    "Principiante",
    "Descarga una imagen de un registry al host local.",
    "Docker pull descarga una imagen de un registro de contenedores al host local. Si no se especifica registry, busca en Docker Hub por defecto. Descarga solo las capas que no existan localmente.",
    "Es el comando para obtener imagenes de contenedores. Permite acceder a miles de imagenes oficiales y comunitarias. Esencial para workflows CI/CD.",
    "Docker envia peticion al registry para obtener el manifesto. Compara capas con las existentes. Solo descarga las que faltan. Verifica integridad via SHA256. Almacena localmente para reutilizacion.",
    "docker pull nginx:1.25\ndocker pull postgres:16-alpine\ndocker pull myregistry.com/myapp:v2",
    "Acceso a imagenes actualizadas, descarga selectiva de capas, verificacion de integridad, multiples registries.",
    "Requiere conexion a internet, puede fallar por restricciones de red, imagenes grandes tardan.",
    [
        "Siempre especifica version/tag en lugar de latest",
        "Usa digest para produccion",
        "Verifica la imagen despues de pull",
    ],
    [
        "No hacer pull de imagenes desconocidas sin verificar",
        "No ignorar advisories de seguridad post-pull",
        "No pull de imagenes completas innecesariamente",
    ],
    ["Image", "Docker Hub", "Container Registry"],
    [],
    [],
    ["pull", "descargar", "imagen", "registry"],
)

add(
    "docker push",
    "docker-push",
    "Comandos Docker",
    "Principiante",
    "Sube una imagen local a un registry para distribucion.",
    "Docker push envia una imagen local a un registry remoto. La imagen debe estar taggeada con el nombre del registry destino. Solo sube capas que no existan en el registry.",
    "Es el comando que permite distribuir y compartir imagenes Docker. Fundamental en pipelines CI/CD donde las imagenes se publican para produccion.",
    "Docker verifica el tag correcto (registry/repo:tag). Envia el manifesto y capas que faltan. El registry almacena y actualiza el tag. Requiere autenticacion con docker login.",
    "docker tag mi-app:1.0 registry.example.com/mi-app:1.0\ndocker push registry.example.com/mi-app:1.0",
    "Distribucion de imagenes, integracion CI/CD, almacenamiento centralizado, control de versiones.",
    "Requiere autenticacion previa, puede fallar por red, imagenes grandes tardan en subir.",
    [
        "Autenticarse con docker login antes de push",
        "Usa tags semanticos",
        "Configura compresion de capas en el registry",
    ],
    [
        "No push de imagenes con secretos incorporados",
        "No etiquetar testing con tags de produccion",
        "No ignorar errores de autenticacion",
    ],
    ["Docker Hub", "Container Registry", "Image"],
    [],
    [],
    ["push", "subir", "registry", "distribucion"],
)

add(
    "docker ps",
    "docker-ps",
    "Comandos Docker",
    "Principiante",
    "Lista los contenedores en ejecucion (o todos con -a).",
    "Docker ps muestra contenedores Docker. Por defecto solo muestra los en ejecucion. Con -a muestra todos. Ofrece filtrado (-f), formato (--format) y ordenamiento (--sort).",
    "Es el comando de inspeccion rapida. Permite verificar estado, puertos asignados y tiempo de actividad. Esencial para debugging y monitoreo.",
    "Docker consulta al daemon la lista de contenedores. Retorna ID, imagen, comandos, estado, puertos y nombre. El CLI formatea en tabla legible. Los filtros permiten buscar por estado, nombre, imagen.",
    'docker ps\ndocker ps -a --filter "status=exited" --format "{{.Names}} {{.Status}}"\ndocker ps -s --sort created',
    "Verificacion rapida de estado, filtrado avanzado, formato personalizable.",
    "Informacion limitada para debug profundo, no muestra metricas de rendimiento.",
    [
        "Usa docker ps -a para ver todos los contenedores",
        "Combina con --format para output personalizado",
        "Usa --filter para reducir resultados",
    ],
    [
        "No confiar solo en docker ps para debugging",
        "No olvidar que solo muestra en ejecucion por defecto",
        "No ignorar contenedores en estado Restarting",
    ],
    ["Docker CLI", "docker inspect", "docker logs"],
    [],
    [],
    ["ps", "listar", "contenedores", "estado"],
)

add(
    "docker stop",
    "docker-stop",
    "Comandos Docker",
    "Principiante",
    "Detiene uno o mas contenedores en ejecucion de forma gradual.",
    "Docker stop envia SIGTERM y luego SIGKILL tras timeout (default 10s). Permite que la aplicacion realice limpieza antes de detenerse. El contenedor no se elimina, solo pasa a estado Exited.",
    "Es el comando recomendado para detener contenedores de forma segura. Permite que la aplicacion maneje su proceso de apagado. Esencial para mantener integridad de datos.",
    "Docker envia SIGTERM al PID 1. La aplicacion tiene periodo de gracia (configurable con -t) para limpiar. Si no se detiene, envia SIGKILL. El contenedor pasa a Exited.",
    "docker stop web-server\ndocker stop -t 30 postgres-db\ndocker stop $(docker ps -q)",
    "Apagado gradual y seguro, preservacion de datos, contenedor preservado para reinicio.",
    "Puede tardar hasta el timeout, aplicaciones que ignoran SIGTERM fuerzan SIGKILL, no elimina el contenedor.",
    [
        "Configura tiempo de espera (-t) adecuado",
        "Implementa manejo de SIGTERM en tu aplicacion",
        "Usa docker stop para servicios, kill solo como ultimo recurso",
    ],
    [
        "No usar stop en servicios criticos sin graceful shutdown",
        "No ignorar el timeout por defecto (10s)",
        "No confundir stop con rm",
    ],
    ["Docker CLI", "docker rm", "Container"],
    [],
    [],
    ["stop", "detener", "SIGTERM", "graceful shutdown"],
)

add(
    "docker rm",
    "docker-rm",
    "Comandos Docker",
    "Principiante",
    "Elimina uno o mas contenedores detenidos del sistema.",
    "Docker rm elimina contenedores del sistema. Solo puede eliminar contenedores detenidos; con -f fuerza la eliminacion. Con -v elimina los volumenes anónimos asociados.",
    "Es el comando de limpieza de contenedores. Permite liberar espacio y mantener el sistema ordenado. Parte del ciclo de vida normal.",
    "Docker verifica que el contenedor este detenido (o fuerza con -f). Elimina la capa de escritura, desasocia redes y volumenes. Con -v elimina volumenes anonimos. La eliminacion es permanente.",
    "docker rm web-server\ndocker rm -f container-que-no-responde\ndocker rm -v old-container",
    "Liberacion de espacio, limpieza de contenedores obsoletos, gestion del ciclo de vida.",
    "Los datos se pierden (a menos que esten en volumenes), la eliminacion es irreversible.",
    [
        "Limpia contenedores detenidos regularmente con docker container prune",
        "Usa docker rm -v para eliminar volumenes anonimos",
        "Verifica antes de eliminar",
    ],
    [
        "No eliminar contenedores en ejecucion sin stop previo",
        "No usar rm -f sin verificar",
        "No olvidar que es permanente",
    ],
    ["docker stop", "docker container prune", "Container"],
    [],
    [],
    ["rm", "eliminar", "remover", "contenedor"],
)

add(
    "docker rmi",
    "docker-rmi",
    "Comandos Docker",
    "Principiante",
    "Elimina una o mas imagenes Docker del almacenamiento local.",
    "Docker rmi elimina imagenes del host local. Las imagenes deben no tener contenedores asociados. Con -f fuerza la eliminacion. Esencial para liberar espacio en disco.",
    "Permite mantener el sistema limpio de imagenes obsoletas. Las imagenes ocupan espacio y mantener versiones innecesarias agota el almacenamiento.",
    "Docker elimina las capas no reutilizadas por otras imagenes. Elimina las referencias del tag. Las capas eliminadas se marcan como dangling y se limpian con docker image prune.",
    'docker rmi myapp:1.0\ndocker rmi -f image-dificil\ndocker rmi $(docker images -f "dangling=true" -q)',
    "Liberacion de espacio, eliminacion de versiones obsoletas, mantenimiento del sistema.",
    "No puede eliminar imagenes con contenedores asociados (sin -f), la eliminacion es permanente.",
    [
        "Usa docker image prune para limpiar imagenes huérfanas",
        "Elimina imagenes antiguas despues de construir nuevas",
        "Verifica que no haya contenedores dependiendo",
    ],
    [
        "No eliminar imagenes oficiales de otros proyectos",
        "No usar -f sin entender las consecuencias",
        "No ignorar el espacio acumulado",
    ],
    ["Image", "docker image prune", "Docker Hub"],
    [],
    [],
    ["rmi", "eliminar imagen", "limpieza", "almacenamiento"],
)

add(
    "docker exec",
    "docker-exec",
    "Comandos Docker",
    "Principiante",
    "Ejecuta un comando o shell interactivo dentro de un contenedor en ejecucion.",
    "Docker exec ejecuta comandos adicionales en un contenedor activo. Permite abrir shell interactivo (-it), ejecutar scripts, verificar configuraciones o realizar tareas de administracion sin detener el contenedor.",
    "Es la herramienta principal para debugging de contenedores. Permite inspeccionar el estado interno, ejecutar diagnosticos y realizar tareas de mantenimiento.",
    "Docker ejecuta el proceso dentro de los namespaces del contenedor objetivo. Hereda sistema de archivos, red y recursos. Con -it se asigna terminal interactiva.",
    "docker exec -it web-server bash\ndocker exec postgres psql -U postgres -l\ndocker exec -e MY_VAR=value my-container env",
    "Debugging sin detener el contenedor, ejecucion de comandos administrativos, acceso interactivo.",
    "Modificaciones no persisten al recrear, puede representar riesgo de seguridad, comparte recursos con el contenedor.",
    [
        "Usa docker exec solo para debugging",
        "Implementa herramientas de monitoreo en lugar de depender de exec",
        "Limita acceso con usuarios especificos",
    ],
    [
        "No dejar shells abiertos con exec en produccion",
        "No ejecutar comandos de modificacion en produccion",
        "No usar exec para persistir datos",
    ],
    ["Docker CLI", "docker logs", "Container"],
    [],
    [],
    ["exec", "ejecutar", "debugging", "shell", "interactivo"],
)

add(
    "docker logs",
    "docker-logs",
    "Comandos Docker",
    "Principiante",
    "Muestra los logs (salida estandar y error) de un contenedor.",
    "Docker logs obtiene registros de stdout y stderr de un contenedor. Soporta seguimiento en tiempo real (-f), ultimas N lineas (--tail), filtrado por tiempo (--since) y formato personalizado.",
    "Los logs son la herramienta fundamental de observabilidad y debugging. Permite monitorear comportamiento, detectar errores y auditar actividades.",
    "El driver de logging del daemon captura stdout/stderr del PID 1 del contenedor. Almacena en el filesystem del host. docker logs lee estos archivos. Los logs persisten mientras el contenedor exista.",
    "docker logs web-server\ndocker logs -f --tail 100 postgres\ndocker logs --since 1h my-app",
    "Monitoreo en tiempo real, filtrado por tiempo y lineas, output formateado, persistencia.",
    "Logs de contenedores eliminados se pierden, el driver por defecto no envia a sistemas centralizados.",
    [
        "Configura driver de logging con rotacion",
        "Envia logs a sistema centralizado (ELK, Loki, Fluentd)",
        "Usa --tail y --since para no sobrecargar",
    ],
    [
        "No confiar solo en docker logs para auditoria",
        "No ignorar la configuracion de log rotation",
        "No almacenar logs sensibles sin enmascarar",
    ],
    ["Docker CLI", "Container", "docker inspect"],
    [],
    [],
    ["logs", "registro", "monitoreo", "debugging"],
)

add(
    "docker inspect",
    "docker-inspect",
    "Comandos Docker",
    "Intermedio",
    "Devuelve informacion detallada de baja nivel sobre objetos Docker en formato JSON.",
    "Docker inspect retorna informacion completa de cualquier objeto Docker (contenedor, imagen, volumen, red) en formato JSON. Con --format usa templates Go para extraer campos especificos.",
    "Cuando necesitas entender exactamente como esta configurado un objeto Docker, inspect es la respuesta. Proporciona acceso a toda la informacion del objeto.",
    "Docker consulta al daemon los metadatos completos. Retorna configuracion, redes, volumenes, variables de entorno, estado, timestamps. El resultado es JSON filtrable con templates Go.",
    "docker inspect web-server\ndocker inspect --format '{{.NetworkSettings.IPAddress}}' web-server\ndocker inspect --format '{{range .Mounts}}{{.Source}} -> {{.Destination}}{{end}}' web-server",
    "Informacion completa de bajo nivel, acceso a metadatos, JSON programable, filtrado con templates.",
    "Output JSON extenso, puede ser abrumador sin filtrado, requiere conocimiento de la estructura.",
    [
        "Usa --format para extraer solo lo que necesitas",
        "Combina con jq para filtrado avanzado",
        "Guarda resultados para auditorias",
    ],
    [
        "No sobrecargar scripts sin filtrar",
        "No ignorar informacion de red para debugging",
        "No confiar en valores que pueden cambiar",
    ],
    ["Docker CLI", "docker ps", "docker logs"],
    [],
    [],
    ["inspect", "inspeccion", "informacion", "debugging", "JSON"],
)

add(
    "docker cp",
    "docker-cp",
    "Comandos Docker",
    "Principiante",
    "Copia archivos o directorios entre un contenedor y el host.",
    "Docker cp permite copiar archivos y directorios entre un contenedor y el host. Funciona en ambas direcciones. A diferencia de volumenes montados, la copia es puntual y no persiste.",
    "Es una herramienta de transferencia flexible que complementa los volumenes. Util para debugging, recuperacion de datos y tareas administrativas puntuales.",
    "Docker establece conexion con el contenedor y transfiere archivos. Funciona con contenedores en ejecucion y detenidos. Copia preservando permisos y timestamps.",
    "docker cp container:/var/log/app.log ./logs/\ndocker cp ./config.json container:/app/config.json",
    "Transferencia bidireccional, funciona con contenedores detenidos, preserva permisos.",
    "No es una solucion persistente (copia puntual), puede haber problemas de permisos.",
    [
        "Usa docker cp solo para transferencias puntuales",
        "Verifica permisos despues de copiar",
        "Usa volumenes para sincronizacion continua",
    ],
    [
        "No copiar archivos sensibles sin encriptar",
        "No usar cp como sustituto de volumenes",
        "No olvidar que no funciona con contenedores eliminados",
    ],
    ["Docker CLI", "Named volumes", "Bind mounts"],
    [],
    [],
    ["cp", "copiar", "archivos", "transferencia"],
)

add(
    "docker volume",
    "docker-volume",
    "Comandos Docker",
    "Principiante",
    "Crea, gestiona y lista volumenes Docker para persistencia de datos.",
    "Docker volume es un subcomando para crear, inspeccionar, listar y eliminar volumenes Docker. Los volumenes son la forma recomendada de persistir datos. Son gestionados por Docker en /var/lib/docker/volumes/.",
    "Los volumenes son esenciales para persistir datos: bases de datos, configuracion, logs persistentes. Son la solucion recomendada por Docker para persistencia.",
    "Docker crea y administra volumenes en un directorio especial del host. Pueden ser nombrados o anonimos. Se montan con -v o --mount. Los datos persisten independientemente del contenedor.",
    "docker volume create mi-datos\ndocker run -v mi-datos:/var/lib/postgresql/data postgres\ndocker volume ls\ndocker volume inspect mi-datos",
    "Persistencia de datos, portabilidad, gestion centralizada, mejor rendimiento que bind mounts, facil backup.",
    "No son faciles de manipular fuera de Docker, el almacenamiento depende del host, limpieza manual puede ser confusa.",
    [
        "Usa volumenes nombrados en lugar de anonimos",
        "Implementa estrategia de backup para produccion",
        "Usa docker volume prune para limpiar huérfanos",
    ],
    [
        "No ignorar la limpieza de volumenes huérfanos",
        "No asumir que estan respaldados automaticamente",
        "No usar bind mounts para datos sensibles sin permisos",
    ],
    ["Bind mounts", "tmpfs", "Docker CLI"],
    [],
    [],
    ["volume", "volumenes", "persistencia", "datos"],
)

add(
    "docker network",
    "docker-network",
    "Comandos Docker",
    "Intermedio",
    "Gestiona las redes Docker creando y administrando la conectividad entre contenedores.",
    "Docker network permite crear, inspeccionar, listar, conectar y desconectar redes Docker. Proporciona aislamiento y conectividad. Ofrece drivers: bridge (default), host, overlay, macvlan y none.",
    "Las redes son fundamentales para la comunicacion entre contenedores. Dominarlas permite arquitecturas de microservicios y exposicion controlada de servicios.",
    "Docker crea redes virtuales usando bridge virtual, VETH pairs y namespaces de red. El driver bridge crea un bridge en el host. Los contenedores en la misma red se comunican por nombre DNS.",
    "docker network create --driver bridge mi-red\ndocker run --network mi-red --name app nginx\ndocker network connect mi-red existing-container\ndocker network ls",
    "Aislamiento de red, DNS automatico por nombre, multiples drivers, conectividad dinamica.",
    "La configuracion puede ser compleja, bridge no es accesible externamente sin port mapping.",
    [
        "Usa redes nombradas en lugar de bridge por defecto",
        "Configura subredes personalizadas",
        "Especifica --network al crear contenedores",
    ],
    [
        "No asumir que contenedores en diferentes redes se comunican",
        "No ignorar la configuracion DNS",
        "No usar host network sin necesidad",
    ],
    ["Docker CLI", "Bridge network", "Service discovery"],
    [],
    [],
    ["network", "red", "conectividad", "bridges", "DNS"],
)

add(
    "docker system prune",
    "docker-system-prune",
    "Comandos Docker",
    "Principiante",
    "Elimina datos Docker no utilizados: contenedores, imagenes, volumenes y cache.",
    "Docker system prune realiza limpieza exhaustiva de recursos no utilizados. Elimina contenedores detenidos, redes no usadas, imagenes huérfanas y cache de build. Con --all incluye todas las imagenes. Con --volumes incluye volumenes.",
    "Es el comando de mantenimiento mas poderoso de Docker. Permite liberar grandes cantidades de espacio acumulado.",
    "Docker recorre y elimina recursos no utilizados: contenedores Exited, imagenes dangling, redes no conectadas, y opcionalmente volumenes. Muestra espacio liberado antes de confirmar.",
    'docker system prune\ndocker system prune -a --volumes\ndocker system prune --filter "until=24h"',
    "Liberacion masiva de espacio, mantenimiento automatizado, eliminacion de obsoletos, filtrado por tiempo.",
    "Puede eliminar recursos que se necesitan, --all puede eliminar imagenes utiles, la eliminacion es irreversible.",
    [
        "Ejecuta prune regularmente en desarrollo",
        "Usa --filter para limitar a recursos antiguos",
        "Revisa antes de confirmar con -a",
    ],
    [
        "No ejecutar -a en produccion sin verificar",
        "No ignorar la limpieza regular",
        "No usar --volumes sin confirmar huérfanos",
    ],
    ["Docker CLI", "docker image prune", "docker container prune"],
    [],
    [],
    ["prune", "limpieza", "limpiar", "espacio"],
)

# ============================================================
# 3. DOCKERFILE (10)
# ============================================================

add(
    "FROM",
    "dockerfile-from",
    "Dockerfile",
    "Principiante",
    "Instruccion que establece la imagen base sobre la cual se construye la imagen Docker.",
    "FROM establece la imagen base a partir de la cual se construira la imagen resultante. Es obligatoria y debe ser la primera instruccion. Puede apuntar a imagenes oficiales, de la comunidad o personalizadas.",
    "FROM es el cimiento de cada imagen Docker. La eleccion de la base impacta el tamano, seguridad y compatibilidad de la imagen resultante.",
    "Docker localiza la imagen base (descargandola del registry si no existe) y la usa como punto de partida. Todas las instrucciones siguientes se ejecutan sobre esta base.",
    "FROM ubuntu:22.04\nFROM node:18-alpine AS builder\nFROM gcr.io/distroless/java17",
    "Acceso a imagenes optimizadas por proveedor, arquitectura de capas con multiples FROM.",
    "La eleccion incorrecta puede aumentar tamano, versiones obsoletas tienen vulnerabilidades.",
    [
        "Usa imagenes slim o distroless para reducir tamano",
        "Especifica versiones exactas en lugar de latest",
        "Usa multi-stage builds con multiples FROM",
    ],
    [
        "No usar FROM:latest para produccion",
        "No ignorar vulnerabilidades de la base",
        "No elegir imagenes innecesariamente grandes",
    ],
    ["Dockerfile", "Image", "Multi-stage build"],
    [],
    [],
    ["FROM", "imagen base", "base image"],
)

add(
    "RUN",
    "dockerfile-run",
    "Dockerfile",
    "Principiante",
    "Instruccion que ejecuta comandos durante la construccion de la imagen.",
    "RUN ejecuta comandos en una nueva capa sobre la imagen actual durante el build. Cada RUN crea una capa de solo lectura. Se usa para instalar paquetes, compilar codigo y configurar el sistema.",
    "RUN es la instruccion que transforma la imagen base en el entorno de ejecucion personalizado. Donde se instalan dependencias y se configura el sistema.",
    "Docker ejecuta el comando en un contenedor temporal sobre la imagen actual. Si modifica archivos, crea una nueva capa. Si falla (codigo != 0), el build falla. Las capas se cachean.",
    "RUN apt-get update && apt-get install -y --no-install-recommends curl \\\n    && rm -rf /var/lib/apt/lists/*\nRUN npm install --production",
    "Instalacion de dependencias, configuracion del sistema, compilacion de codigo.",
    "Cada RUN crea una capa, comandos lentos ralentizan el build, errores pueden ser dificiles de debuggear.",
    [
        "Combina comandos relacionados en un solo RUN",
        "Limpia cache en la misma capa para reducir tamano",
        "Usa --no-install-recommends para apt-get",
    ],
    [
        "No crear un RUN por cada comando",
        "No olvidar limpiar cache de gestores de paquetes",
        "No ejecutar tareas de runtime en RUN",
    ],
    ["Dockerfile", "CMD", "Layer"],
    [],
    [],
    ["RUN", "ejecutar", "build", "instalacion"],
)

add(
    "CMD vs ENTRYPOINT",
    "cmd-vs-entrypoint",
    "Dockerfile",
    "Intermedio",
    "CMD define el comando por defecto; ENTRYPOINT define el ejecutable principal del contenedor.",
    "CMD establece argumentos por defecto para ENTRYPOINT, o el comando completo si no hay ENTRYPOINT. ENTRYPOINT define el ejecutable principal. Pueden trabajar juntos para imagenes flexibles.",
    "La confusion entre CMD y ENTRYPOINT es muy comun. Entenderlas correctamente permite crear imagenes que se ejecuten de diferentes maneras sin modificar el Dockerfile.",
    "Al iniciar un contenedor, Docker ejecuta ENTRYPOINT con CMD como argumentos. Sin ENTRYPOINT, ejecuta CMD directamente. El usuario puede sobreescribir CMD pero no ENTRYPOINT (sin --entrypoint).",
    'ENTRYPOINT ["python"]\nCMD ["app.py"]\n# docker run mi-app -> python app.py\ndocker run mi-app other.py -> python other.py',
    "Flexibilidad en ejecucion, composable ENTRYPOINT+CMD, override del usuario, patrones para CLI tools.",
    "La confusion causa bugs sutiles, el override puede causar comportamientos inesperados.",
    [
        "Usa ENTRYPOINT para el ejecutable y CMD para argumentos por defecto",
        "Documenta el uso esperado de CMD",
        "Considera scripts de entrada para logica compleja",
    ],
    [
        "No usar ambos sin entender la interaccion",
        "No olvidar que docker run args reemplaza CMD",
        "No asumir que el usuario siempre pasara argumentos",
    ],
    ["Dockerfile", "FROM", "Container"],
    [],
    [],
    ["CMD", "ENTRYPOINT", "proceso principal", "argumentos"],
)

add(
    "COPY vs ADD",
    "copy-vs-add",
    "Dockerfile",
    "Intermedio",
    "COPY copia archivos del contexto; ADD ademas soporta URLs y auto-extraccion.",
    "COPY y ADD copian archivos del contexto al contenedor. COPY es simple y predecible. ADD tiene funcionalidad extra: descarga URLs y extrae .tar.gz automaticamente. Docker recomienda COPY por defecto.",
    "La eleccion impacta legibilidad y mantenibilidad. COPY es el estandar recomendado. ADD introduce comportamiento implicito que puede causar sorpresas.",
    "COPY transfiere archivos del contexto a la imagen. ADD hace lo mismo pero extrae .tar.gz y descarga URLs. Ambos crean una nueva capa.",
    "COPY package.json /app/\nCOPY . /app/\nADD https://example.com/config.tar.gz /app/\nADD config.tar.gz /app/",
    "COPY es explicito y predecible, ADD puede ahorrar pasos con descarga/extraccion.",
    "ADD puede causar comportamiento inesperado, la extraccion puede incluir archivos no deseados.",
    [
        "Usa COPY por defecto, ADD solo para extraccion automatica",
        "No uses ADD para descargar dependencias si puedes con curl",
        "Prefiere COPY para archivos sin extraccion",
    ],
    [
        "No asumir que ADD siempre extrae archivos",
        "No usar ADD para dependencias de la aplicacion",
        "No olvidar que COPY necesita archivos en el contexto",
    ],
    ["Dockerfile", "RUN", "WORKDIR"],
    [],
    [],
    ["COPY", "ADD", "copiar archivos", "contexto"],
)

add(
    "WORKDIR",
    "dockerfile-workdir",
    "Dockerfile",
    "Principiante",
    "Establece el directorio de trabajo dentro de la imagen para las instrucciones siguientes.",
    "WORKDIR establece el directorio de trabajo (como cd) para todas las instrucciones Dockerfile posteriores. Si no existe lo crea. Se puede usar multiples veces. Los valores relativos son relativos al WORKDIR anterior.",
    "WORKDIR es esencial para la organizacion del Dockerfile. Establece el contexto para COPY, RUN, CMD y otras instrucciones.",
    "Docker establece el directorio de trabajo. Todas las instrucciones posteriores se ejecutan en ese directorio. Si WORKDIR se usa multiples veces, cada uno es relativo al anterior.",
    'WORKDIR /app\nCOPY package*.json ./\nRUN npm install\nCOPY . .\nCMD ["node", "server.js"]',
    "Organizacion limpia del Dockerfile, eliminacion de rutas absolutas repetidas, creacion automatica de directorios.",
    "Los directorios se crean como root por defecto, puede causar confusion con rutas relativas.",
    [
        "Usa WORKDIR antes de COPY/RUN para establecer contexto",
        "Nombra directorios descriptivamente",
        "Usa un solo WORKDIR principal si es posible",
    ],
    [
        "No olvidar que WORKDIR crea directorios como root",
        "No usar rutas absolutas en COPY cuando WORKDIR ya establece el directorio",
        "No cambiar WORKDIR sin necesidad",
    ],
    ["Dockerfile", "COPY", "RUN"],
    [],
    [],
    ["WORKDIR", "directorio de trabajo", "organizacion"],
)

add(
    "ENV",
    "dockerfile-env",
    "Dockerfile",
    "Principiante",
    "Define variables de entorno disponibles durante build y runtime.",
    "ENV define variables de entorno que persisten tanto durante el build como en el contenedor ejecutado. Se pueden definir una por linea o en bloque. Se pueden sobreescribir en runtime con docker run -e.",
    "ENV es la forma estandar de configurar el comportamiento de la imagen de forma flexible. Permite parametrizar builds y configurar el runtime sin modificar el Dockerfile.",
    "Docker almacena las variables ENV como metadatos de la imagen. Durante build estan disponibles para RUN. En runtime el proceso principal las hereda. Se pueden sobreescribir con -e.",
    'ENV NODE_ENV=production\nENV APP_HOME=/app\nENV PATH="/app/bin:${PATH}"',
    "Configuracion flexible de builds y runtime, herencia por procesos hijos, facil override.",
    "Los valores son visibles en docker inspect (no son secretos), persisten en la imagen.",
    [
        "Usa ARG para variables solo de build, ENV para runtime",
        "No almacenes secretos en ENV",
        "Define valores por defecto sensatos",
    ],
    [
        "No poner contrasenas en ENV",
        "No confundir ARG (build) con ENV (build+runtime)",
        "No usar ENV para datos sensibles",
    ],
    ["Dockerfile", "ARG", "docker run -e"],
    [],
    [],
    ["ENV", "variables de entorno", "configuracion"],
)

add(
    "EXPOSE",
    "dockerfile-expose",
    "Dockerfile",
    "Principiante",
    "Documenta los puertos que el contenedor escuchara (no publica puertos realmente).",
    "EXPOSE indica los puertos en los que el contenedor escuchara conexiones. Es puramente documental y metadatos: no publica puertos. Para publicar se usa -p al ejecutar. Es util para orquestadores.",
    "EXPOSE es fundamental para documentacion y el ecosistema de herramientas. Aunque no tiene efecto tecnico directo, comunica la arquitectura de red a usuarios y herramientas.",
    "Docker registra los puertos en EXPOSE como metadatos de la imagen. Se consultan con docker inspect. Son utilizados por Docker Compose y Kubernetes para configurar redes automaticamente.",
    "EXPOSE 80\nEXPOSE 443\nEXPOSE 8080/tcp\nEXPOSE 5432/udp",
    "Documentacion de arquitectura, integracion con orquestadores, claridad sobre puertos.",
    "No expone puertos realmente (puede causar confusion), no puede restringir trafico.",
    [
        "Siempre documenta puertos con EXPOSE",
        "Complementa con -p en docker run",
        "Mantén EXPOSE actualizado con puertos reales",
    ],
    [
        "No asumir que EXPOSE publica puertos",
        "No olvidar usar -p/-P al ejecutar",
        "No exponer puertos innecesarios",
    ],
    ["docker run -p", "docker inspect", "Docker Compose"],
    [],
    [],
    ["EXPOSE", "puertos", "documentacion", "red"],
)

add(
    "ARG",
    "dockerfile-arg",
    "Dockerfile",
    "Principiante",
    "Define variables de construccion que solo estan disponibles durante el build.",
    "ARG define variables de construccion que solo existen durante el build. Se pasan con --build-arg. A diferencia de ENV no persisten en el contenedor resultante. Utiles para parametrizar builds.",
    "ARG permite crear Dockerfiles parametrizables que se adaptan a diferentes contextos de build sin modificaciones. Fundamental para CI/CD.",
    "Docker lee las variables ARG durante build y las reemplaza en el Dockerfile. Las ARG antes de FROM estan disponibles solo en FROM. Las despues de FROM en todas las instrucciones siguientes.",
    'ARG NODE_VERSION=18\nFROM node:${NODE_VERSION}-alpine\nARG BUILD_ENV=production\nRUN echo "Building for $BUILD_ENV"',
    "Parametrizacion de builds, sin efecto en imagen final, valores por defecto, integracion CI/CD.",
    "No persisten en la imagen, se pueden ver en docker inspect del build, puede haber invalidacion de cache.",
    [
        "Define valores por defecto sensatos",
        "Usa ARG en lugar de ENV para configuraciones de build",
        "Combina con --target para multi-stage",
    ],
    [
        "No usar ARG para secretos (son visibles en historico)",
        "No confundir ARG (build) con ENV (runtime)",
        "No olvidar que ARG no persiste",
    ],
    ["Dockerfile", "ENV", "docker build --build-arg"],
    [],
    [],
    ["ARG", "argumentos", "build", "parametrizacion"],
)

add(
    "HEALTHCHECK",
    "dockerfile-healthcheck",
    "Dockerfile",
    "Intermedio",
    "Instruccion que define como verificar si el contenedor sigue funcionando correctamente.",
    "HEALTHCHECK define un comando que Docker ejecuta periodicamente para determinar si el contenedor funciona correctamente. Retorna 0 (healthy) o 1 (unhealthy). Es fundamental para resiliencia en produccion.",
    "HEALTHCHECK es esencial para sistemas de produccion donde la disponibilidad es critica. Permite deteccion automatica de servicios caidos y facilita la orquestacion.",
    "Docker ejecuta el comando en intervalos regulares (default 30s). --timeout define tiempo maximo (default 30s). --start-period define tiempo de gracia (default 0s). --retries define fracasos antes de unhealthy (default 3).",
    "HEALTHCHECK CMD curl -f http://localhost:8080/health || exit 1\nHEALTHCHECK --interval=15s --timeout=5s --start-period=10s --retries=3 \\\n  CMD curl -f http://localhost/ || exit 1",
    "Deteccion automatica de fallos, resiliencia de servicios, integracion con orquestadores.",
    "Aniade overhead, el health check puede consumir recursos, puede causar restarts innecesarios si es estricto.",
    [
        "Implementa endpoint de health dedicado en tu aplicacion",
        "Configura intervalos y timeouts adecuados",
        "Incluye --start-period para aplicaciones con tiempo de inicio largo",
    ],
    [
        "No usar health checks demasiado estrictos",
        "No ignorar estado unhealthy",
        "No olvidar que es opcional pero recomendado",
    ],
    ["Docker Compose", "Container", "Docker Engine"],
    [],
    [],
    ["HEALTHCHECK", "salud", "monitoreo", "resiliencia"],
)

add(
    "Multi-stage build",
    "multi-stage-build",
    "Dockerfile",
    "Intermedio",
    "Tecnica que usa multiples FROM para reducir el tamano de la imagen final.",
    "Multi-stage build utiliza multiples instrucciones FROM para crear imagenes mas pequenas y seguras. Permite usar una imagen completa para compilar y otra minima para la imagen final. Los artefactos se copian con COPY --from.",
    "Es una de las tecnicas mas importantes para imagenes optimizadas. Reduce dramaticamente el tamano, mejora seguridad y tiempos de descarga.",
    "Cada FROM inicia una nueva etapa. Por defecto la imagen final es la ultima etapa. Se copian artefactos con COPY --from=etapa. Las etapas intermedias se descartan en la imagen final.",
    'FROM node:18 AS builder\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build\n\nFROM node:18-alpine\nWORKDIR /app\nCOPY --from=builder /app/dist ./dist\nCMD ["node", "dist/server.js"]',
    "Imagenes finales pequenas, mejor seguridad, builds mas rapidos, separacion de concerns.",
    "Complejidad adicional, debugging entre etapas dificil, requiere entender bien la copia entre etapas.",
    [
        "Usa multi-stage para todas las imagenes de produccion",
        "Nombra las etapas con AS",
        "Copia solo artefactos necesarios entre etapas",
    ],
    [
        "No copiar archivos innecesarios entre etapas",
        "No olvidar que la imagen final es la ultima etapa",
        "No usar multi-stage sin razon clara",
    ],
    ["Dockerfile", "COPY", "FROM"],
    [],
    [],
    ["multi-stage", "optimizacion", "tamano"],
)

# ============================================================
# 4. NETWORKING Y VOLUMES (10)
# ============================================================

add(
    "Bridge network",
    "bridge-network",
    "Networking y Volumes",
    "Principiante",
    "Red por defecto que conecta contenedores en el mismo host mediante un bridge virtual.",
    "La red bridge es el driver por defecto. Crea un bridge virtual (docker0) en el host que conecta contenedores. Pueden comunicarse entre si usando IPs o nombres DNS. Los puertos se exponen al host con -p.",
    "La red bridge es el tipo mas utilizado. Ideal para multiples contenedores en el mismo host. Entender su funcionamiento es esencial.",
    "Docker crea un bridge virtual (docker0) con subnet 172.17.0.0/16. Cada contenedor obtiene interfaz VETH. El trafico entre contenedores pasa por el bridge. El trafico externo se enruta via NAT.",
    "docker network create --driver bridge mi-bridge\ndocker run --network mi-bridge --name app nginx\ndocker run --network mi-bridge --name db postgres",
    "Aislamiento por red, DNS interno por nombre, port mapping al host, configuracion sencilla.",
    "No es tan eficiente como host network, requiere NAT para acceso externo, docker0 puede ser punto de cuello.",
    [
        "Crea redes bridge nombradas en lugar de la default",
        "Configura subredes personalizadas",
        "Usa DNS interno para comunicacion",
    ],
    [
        "No confiar en la IP asignada (puede cambiar)",
        "No usar bridge por defecto en produccion",
        "No ignorar reglas de firewall del host",
    ],
    ["Docker network", "Host network", "Service discovery"],
    [],
    [],
    ["bridge", "bridge network", "red bridge", "docker0"],
)

add(
    "Host network",
    "host-network",
    "Networking y Volumes",
    "Intermedio",
    "Modo de red que comparte la interfaz de red del host directamente con el contenedor.",
    "El modo host elimina el aislamiento de red. El contenedor usa directamente la interfaz del host. No requiere port mapping (-p). Es el modo mas rapido en rendimiento. Solo disponible en Linux.",
    "Host network es ideal para aplicaciones que requieren rendimiento maximo o acceso directo a servicios del host.",
    "Docker no crea interfaces VETH ni bridge. El contenedor comparte el namespace de red del host. Todos los interfaces son visibles. Los puertos se abren directamente.",
    "docker run --network host nginx\n# nginx escucha en :80 del host directamente",
    "Maximo rendimiento de red, sin overhead de NAT, configuracion simple, acceso directo al host.",
    "Sin aislamiento de red, conflicto de puertos posible, solo Linux, no es portable.",
    [
        "Usa host network solo cuando el rendimiento lo justifica",
        "Configura el firewall del host adecuadamente",
        "Evita en entornos multi-tenant",
    ],
    [
        "No usar host en produccion sin comprender riesgos",
        "No usar en Docker Desktop esperando mismo comportamiento",
        "No ignorar conflicto de puertos",
    ],
    ["Bridge network", "Overlay network", "Port mapping"],
    [],
    [],
    ["host", "host network", "rendimiento"],
)

add(
    "Overlay network",
    "overlay-network",
    "Networking y Volumes",
    "Intermedio",
    "Red que permite comunicacion entre contenedores en diferentes hosts dentro de un cluster.",
    "La red overlay crea una red distribuida que abarca multiples hosts. Fundamental para Docker Swarm y Kubernetes. Usa VXLAN para encapsular trafico entre hosts, creando una red virtual unificada.",
    "Los overlays son la base del networking en clusters Docker. Permiten arquitecturas distribuidas donde servicios se comunican independientemente del host fisico.",
    "Docker crea un tunel VXLAN entre hosts. Cada host ejecuta un agente que gestiona trafico overlay. Los paquetes se encapsulan en UDP y envian a traves de la red fisica. Soporta cifrado IPSec.",
    "docker network create --driver overlay mi-overlay\ndocker service create --network mi-overlay --name web nginx",
    "Comunicacion multi-host, transparencia para aplicaciones, soporte para servicios y secretos, integracion Swarm/Kubernetes.",
    "Requiere cluster configurado, mayor overhead que bridge local, configuracion mas compleja.",
    [
        "Configura puertos necesarios entre hosts (2377, 7946, 4789)",
        "Usa cifrado IPSec para trafico sensible",
        "Monitoriza trafico overlay",
    ],
    [
        "No asumir que funciona sin cluster configurado",
        "No ignorar latencia adicional entre hosts",
        "No usar overlay para comunicaciones en el mismo host",
    ],
    ["Docker Swarm", "Bridge network", "Service discovery"],
    [],
    [],
    ["overlay", "multi-host", "cluster", "VXLAN"],
)

add(
    "None network",
    "none-network",
    "Networking y Volumes",
    "Principiante",
    "Red que desactiva completamente el acceso a red del contenedor.",
    "El driver none desactiva toda conectividad de red. No hay interfaz, no hay comunicacion con otros contenedores, host ni internet. Solo loopback. Util para tareas computacionales aisladas.",
    "El modo none es la opcion de maxima seguridad de red. Garantiza que un contenedor no pueda comunicarse con ningun sistema.",
    "Docker no asigna interfaz de red. Solo existe loopback (127.0.0.1). El contenedor no puede acceder a internet ni servicios externos.",
    "docker run --network none --name tarea-computacional python:3.11 python proceso_pesado.py",
    "Aislamiento total de red, maxima seguridad, ideal para computo aislado, sin overhead de red.",
    "Sin acceso a internet, no puede comunicarse con servicios externos, limita funcionalidad.",
    [
        "Usa none para tareas que no necesitan red",
        "Combina con volumenes para transferir datos",
        "Documenta por que se usa none",
    ],
    [
        "No usar none si la aplicacion necesita servicios externos",
        "No olvidar que none impide DNS resolution",
        "No confundir none con firewall restrictivo",
    ],
    ["Bridge network", "Container", "Docker network"],
    [],
    [],
    ["none", "sin red", "aislamiento", "seguridad"],
)

add(
    "Named volumes",
    "named-volumes",
    "Networking y Volumes",
    "Principiante",
    "Volumenes con nombres gestionados por Docker para persistencia de datos.",
    "Los volumenes nombrados tienen un nombre asignado por el usuario. Son gestionados por Docker en /var/lib/docker/volumes/. Faciles de identificar, reutilizar y gestionar. Son la forma recomendada para persistencia.",
    "Los volumenes nombrados son la solucion estandar para persistir datos en Docker. Permiten que datos sobrevivan al ciclo de vida de contenedores.",
    "Docker crea un directorio en /var/lib/docker/volumes/nombre/_data que se monta en el contenedor. Los datos persisten. Pueden montarse en multiples contenedores simultaneamente.",
    "docker volume create mi-db-data\ndocker run -v mi-db-data:/var/lib/postgresql/data postgres\ndocker volume ls\ndocker volume inspect mi-db-data",
    "Persistencia de datos, portabilidad, gestion facil, mejor rendimiento que bind mounts.",
    "No son faciles de inspeccionar fuera de Docker, requieren estrategia de backup, pueden acumularse huérfanos.",
    [
        "Usa volumenes nombrados para datos persistentes",
        "Implementa estrategia de backup",
        "Limpia volumenes huérfanos regularmente",
    ],
    [
        "No almacenar datos sensibles sin cifrado",
        "No ignorar limpieza de huérfanos",
        "No usar bind mounts cuando named volumes es mejor",
    ],
    ["Bind mounts", "docker volume", "Container"],
    [],
    [],
    ["named volumes", "volumenes nombrados", "persistencia", "datos"],
)

add(
    "Bind mounts",
    "bind-mounts",
    "Networking y Volumes",
    "Principiante",
    "Monta un archivo o directorio del host directamente en el contenedor.",
    "Los bind mounts mapean un path del host a un path dentro del contenedor. Dependientes de la estructura del host, no gestionados por Docker. Ideales para desarrollo con sincronizacion en tiempo real.",
    "Los bind mounts son esenciales para desarrollo con Docker. Permiten editar codigo en el host y ver cambios reflejados inmediatamente en el contenedor.",
    "Docker monta el path del host directamente en el contenedor via bind mount. Los cambios se reflejan inmediatamente en ambas direcciones. Los permisos se heredan del host.",
    "docker run -v $(pwd)/src:/app/src node:18 npm start\ndocker run --mount type=bind,source=$(pwd)/src,target=/app/src node:18",
    "Sincronizacion en tiempo real, ideal para desarrollo, sin rebuild, acceso a configuracion del host.",
    "Depende de la estructura del host (no portable), puede sobreescribir archivos, problemas de permisos.",
    [
        "Usa .dockerignore para evitar montar archivos innecesarios",
        "Prefiere sintaxis --mount sobre -v",
        "Cuidado con permisos en Linux (UID/GID)",
    ],
    [
        "No usar bind mounts en produccion para datos sensibles",
        "No olvidar que permisos del host afectan al contenedor",
        "No montar directorios del sistema host",
    ],
    ["Named volumes", "COPY", "Dockerfile"],
    [],
    [],
    ["bind mounts", "montajes", "desarrollo", "sincronizacion"],
)

add(
    "tmpfs",
    "tmpfs-mounts",
    "Networking y Volumes",
    "Intermedio",
    "Sistema de archivos temporal en memoria que no persiste datos en disco.",
    "Los tmpfs mounts crean un filesystem temporal en la memoria RAM del host. Los datos se pierden al detener el contenedor. Ideales para datos sensibles o caches de alto rendimiento.",
    "Los tmpfs son la solucion para datos temporales de alta sensibilidad o rendimiento. Almacenamiento mas rapido posible (RAM) sin persistencia.",
    "Docker crea un filesystem tmpfs montado en el contenedor. Datos en RAM del host, nunca tocan disco. Se desmonta al detener. Se puede configurar tamano y permisos.",
    "docker run --tmpfs /tmp:rw,size=100m,mode=1777 my-app\ndocker run --mount type=tmpfs,target=/tmp,tmpfs-size=100m my-app",
    "Maximo rendimiento (RAM), datos no persisten, ideal para secretos temporales, sin overhead de E/S.",
    "Datos se pierden al detener, limitado por RAM, no soportado en todas las plataformas.",
    [
        "Usa tmpfs para datos temporales sensibles",
        "Configura tamano maximo para evitar consumo de RAM",
        "Considera tmpfs para caches de alto rendimiento",
    ],
    [
        "No usar tmpfs para datos que necesiten persistir",
        "No olvidar que no esta soportado en todas las plataformas",
        "No asignar demasiada memoria sin control",
    ],
    ["Named volumes", "Bind mounts", "Container"],
    [],
    [],
    ["tmpfs", "memoria", "temporal", "seguridad", "RAM"],
)

add(
    "Port mapping",
    "port-mapping",
    "Networking y Volumes",
    "Principiante",
    "Mapeo de puertos del host al contenedor para exponer servicios externamente.",
    "Port mapping permite exponer puertos del contenedor al host. Se configura con -p host:container. Sin mapeo, los contenedores en bridge no son accesibles externamente. Soporta TCP y UDP.",
    "El port mapping es la forma en que Docker conecta el mundo exterior con los contenedores. Es esencial para servicios web, APIs y cualquier aplicacion que reciba conexiones externas.",
    "Docker configura reglas de iptables para forwarding del trafico del host al contenedor. Puede especificar interfaz del host (0.0.0.0:8080:80) y protocolo (8080:80/tcp).",
    "docker run -p 8080:80 nginx\ndocker run -p 127.0.0.1:3306:3306 mysql\ndocker run -P nginx  # Mapeo automatico",
    "Exposicion controlada, mapeo flexible, soporte TCP/UDP, restriccion por interfaz.",
    "Puede causar conflictos de puerto, expone servicios innecesariamente, -P puede ser impredecible.",
    [
        "Mapea solo puertos necesarios",
        "Restringe interfaz del host (127.0.0.1) cuando sea posible",
        "Usa puertos altos para evitar conflictos",
    ],
    [
        "No exponer puertos innecesarios",
        "No usar -P en produccion sin verificacion",
        "No olvidar documentar puertos mapeados",
    ],
    ["Docker network", "Bridge network", "EXPOSE"],
    [],
    [],
    ["port mapping", "mapeo de puertos", "publicacion", "iptables"],
)

add(
    "DNS resolution",
    "dns-resolution",
    "Networking y Volumes",
    "Intermedio",
    "Resolucion de nombres DNS interna que permite a los contenedores comunicarse por nombre.",
    "Docker proporciona DNS interno para resolver nombres de contenedores y servicios. Contenedores en la misma red pueden comunicarse por nombre. Es fundamental para microservicios.",
    "El DNS interno hace que las arquitecturas de microservicios funcionen en Docker. Permite que servicios se refieran por nombre en lugar de IPs dinamicas.",
    "Docker ejecuta un servidor DNS en 127.0.0.11 dentro de cada contenedor en redes user-defined. Resuelve nombres de contenedores en la misma red a sus IPs. Tambien resuelve nombres externos.",
    "# En la misma red\ndocker run --name app --network mi-red nginx\ndocker run --name web --network mi-red curl curl http://app",
    "Service discovery automatico, comunicacion por nombre, transparente para la aplicacion.",
    "Solo funciona en redes user-defined, nombres pueden cambiar al recrear contenedores, no hay balanceo por DNS.",
    [
        "Usa redes user-defined para habilitar DNS interno",
        "Nombra contenedores descriptivamente",
        "Configura DNS personalizado cuando sea necesario",
    ],
    [
        "No asumir que DNS funciona en bridge por defecto",
        "No usar IPs directas en lugar de nombres",
        "No ignorar cache DNS de las aplicaciones",
    ],
    ["Service discovery", "Docker network", "Bridge network"],
    [],
    [],
    ["DNS", "resolucion de nombres", "service discovery", "nombres"],
)

add(
    "Service discovery",
    "service-discovery",
    "Networking y Volumes",
    "Intermedio",
    "Mecanismo que permite a los contenedores encontrar y comunicarse entre si por nombre.",
    "Service discovery permite que contenedores y servicios se encuentren dinamicamente sin hardcodear IPs. En Docker se implementa via DNS interno. En Swarm/Kubernetes incluye balanceo de carga y failover.",
    "Service discovery es fundamental en microservicios. Permite comunicacion desacoplada, escalado horizontal y tolerancia a fallos.",
    "Docker mantiene un registro de contenedores por red. Al resolver un nombre DNS, Docker retorna la IP del destino. En Swarm retorna IPs de replicas con round-robin automatico. Registros se actualizan dinamicamente.",
    "# En Docker Swarm\ndocker service create --name api --replicas 3 nginx\ndocker service create --name web --replicas 2 nginx\n# web accede a api:80 (DNS resuelve a 3 replicas)",
    "Desacoplamiento de servicios, escalado dinamico, failover automatico, sin configuracion manual de IPs.",
    "Complejidad adicional, puede haber latencia DNS, requiere diseno cuidadoso de dependencias.",
    [
        "Disena servicios stateless cuando sea posible",
        "Usa health checks para que DNS solo devuelva servicios saludables",
        "Implementa circuit breakers",
    ],
    [
        "No hardcodear IPs de contenedores",
        "No asumir que funciona entre redes diferentes",
        "No ignorar latencia DNS en comunicaciones de alta frecuencia",
    ],
    ["Docker DNS resolution", "Docker Swarm", "Docker network"],
    [],
    [],
    ["service discovery", "descubrimiento de servicios", "DNS", "microservicios"],
)

# ============================================================
# 5. DOCKER COMPOSE (8)
# ============================================================

add(
    "docker-compose.yml",
    "docker-compose-yml",
    "Docker Compose",
    "Principiante",
    "Archivo de configuracion YAML que define aplicaciones multi-contenedor.",
    "El archivo docker-compose.yml define servicios, redes y volumenes que conforman una aplicacion Docker completa. Permite definir la arquitectura en un solo archivo declarativo. Es la herramienta principal para desarrollo local.",
    "Es el archivo de configuracion central para multi-contenedor. Documenta la arquitectura como codigo, facilita onboarding y garantiza consistencia.",
    "Compose parsea el YAML y traduce cada bloque a comandos Docker. Servicios se convierten en contenedores, networks en redes Docker, volumes en volumenes Docker. Gestiona dependencias y orden de inicio.",
    "version: '3.8'\nservices:\n  web:\n    build: .\n    ports:\n      - \"8080:80\"\n    depends_on:\n      - db\n  db:\n    image: postgres:16\n    volumes:\n      - db-data:/var/lib/postgresql/data\nvolumes:\n  db-data:",
    "Configuracion declarativa, reproducibilidad, gestion simplificada de multi-contenedor, versionado con codigo fuente.",
    "Puede ser complejo para aplicaciones grandes, rendimiento varia segun plataforma, sintaxis confusa para principiantes.",
    [
        "Mantén el compose.yml limpio y estructurado",
        "Usa versiones especificas de imagenes",
        "Implementa profiles para diferentes entornos",
    ],
    [
        "No usar compose en produccion sin ajustes de seguridad",
        "No ignorar dependencias entre servicios",
        "No hardcodear valores sensibles",
    ],
    ["Docker Compose", "Services", "docker-compose up"],
    [],
    [],
    ["docker-compose", "compose", "YAML", "multi-contenedor"],
)

add(
    "Services",
    "compose-services",
    "Docker Compose",
    "Principiante",
    "Cada contenedor definido en docker-compose.yml bajo la clave services.",
    "Los services representan contenedores individuales en compose.yml. Cada servicio define imagen, red, volumenes, variables de entorno, dependencias y opciones de ejecucion. El bloque services es obligatorio.",
    "Los services son los bloques de construccion de una aplicacion Compose. Entenderlos es fundamental para arquitecturas completas.",
    "Cada servicio genera uno o mas contenedores al ejecutar up. Las opciones se traducen a flags Docker: image/build, ports, volumes, environment, networks. Los servicios se comunican por nombre DNS.",
    'services:\n  api:\n    build:\n      context: ./api\n    ports:\n      - "3000:3000"\n    environment:\n      - DATABASE_URL=postgres://db:5432/mydb\n    networks:\n      - backend\n  worker:\n    image: my-worker\n    deploy:\n      replicas: 3',
    "Definicion clara de cada componente, configuracion granular, soporte build y runtime, escalado con replicas.",
    "Puede volverse complejo con muchos servicios, la configuracion entre servicios requiere cuidado.",
    [
        "Nombra los servicios descriptivamente",
        "Define health checks para servicios criticos",
        "Usa profiles para servicios opcionales",
    ],
    [
        "No asumir que inician en el orden del YAML (usa depends_on)",
        "No olvidar que comparten archivo de red",
        "No hardcodear IPs entre servicios",
    ],
    ["docker-compose.yml", "Depends_on", "docker-compose up"],
    [],
    [],
    ["services", "servicios", "contenedores", "compose"],
)

add(
    "Compose Networks",
    "compose-networks",
    "Docker Compose",
    "Intermedio",
    "Bloque de configuracion en Compose para definir redes entre servicios.",
    "El bloque networks permite definir y configurar redes Docker que conectan los servicios. Especifica redes con driver, subnet, IPAM y opciones. Los servicios se conectan a las redes especificadas.",
    "Las redes en Compose permiten crear arquitecturas segmentadas donde solo servicios que necesitan comunicarse comparten una red.",
    "Compose crea las redes al ejecutar up. Cada servicio se conecta a las redes en su bloque networks. Los servicios en la misma red comunican por nombre DNS. Overlay permite multi-host.",
    "services:\n  frontend:\n    networks:\n      - frontend-net\n  api:\n    networks:\n      - frontend-net\n      - backend-net\n  db:\n    networks:\n      - backend-net\n\nnetworks:\n  frontend-net:\n    driver: bridge\n  backend-net:\n    driver: bridge",
    "Segmentacion de red, control de conectividad, DNS interno por red, aislamiento de seguridad.",
    "Configuracion incorrecta puede aislar servicios que necesitan comunicarse.",
    [
        "Disena las redes pensando en seguridad y funcionalidad",
        "Usa redes frontend/backend para separar capas",
        "Evita conectar todos a todas las redes",
    ],
    [
        "No conectar servicios innecesariamente a la misma red",
        "No ignorar configuracion de redes en Compose",
        "No asumir que todas son bridge por defecto",
    ],
    ["Docker network", "Service discovery", "Services"],
    [],
    [],
    ["networks", "redes", "compose", "segmentacion"],
)

add(
    "Compose Volumes",
    "compose-volumes",
    "Docker Compose",
    "Intermedio",
    "Bloque de configuracion en Compose para definir volumenes compartidos entre servicios.",
    "El bloque volumes define volumenes nombrados que los servicios pueden montar. Permite crear volumenes Docker gestionados. Soporta mount de volumenes externos y bind mounts.",
    "Los volumenes en Compose son esenciales para persistir datos. Permiten que datos sobrevivan reinicios y sean compartidos entre servicios.",
    "Compose crea volumenes Docker en el bloque top-level volumes. Los servicios los referencian en su bloque volumes con sintaxis nombre:ruta. Los datos persisten en /var/lib/docker/volumes/.",
    "services:\n  db:\n    image: postgres\n    volumes:\n      - db-data:/var/lib/postgresql/data\n  redis:\n    image: redis\n    volumes:\n      - redis-data:/data\n\nvolumes:\n  db-data:\n  redis-data:\n  external-vol:\n    external: true",
    "Persistencia de datos, comparticion entre servicios, gestion declarativa, soporte para externos.",
    "Los volumenes pueden acumularse, inspeccion fuera de Docker es limitada, externos deben existir previamente.",
    [
        "Usa volumenes nombrados para datos criticos",
        "Implementa estrategia de backup",
        "Limpia volumenes huérfanos",
    ],
    [
        "No ignorar limpieza de volumenes no utilizados",
        "No asumir que estan respaldados automaticamente",
        "No usar bind mounts para datos de produccion sin verificacion",
    ],
    ["Named volumes", "Bind mounts", "docker volume"],
    [],
    [],
    ["volumes", "volumenes", "persistencia", "compose"],
)

add(
    "docker-compose up/down",
    "docker-compose-up-down",
    "Docker Compose",
    "Principiante",
    "up crea e inicia servicios; down detiene y elimina contenedores, redes y volumenes.",
    "docker-compose up crea e inicia todos los servicios. Construye imagenes, crea volumenes y redes, ejecuta contenedores. Con -d en segundo plano. docker-compose down detiene y elimina contenedores y redes.",
    "Son los comandos fundamentales del ciclo de vida de una aplicacion Compose.",
    "up resuelve dependencias, construye imagenes, crea redes y volumenes, ejecuta contenedores en orden. down envia SIGTERM, espera, luego SIGKILL, y elimina recursos de red.",
    "docker-compose up -d\ndocker-compose up --build\n\ndocker-compose down\ndocker-compose down -v\ndocker-compose down --rmi all",
    "Gestion simplificada del ciclo de vida, inicio/parada ordenado, output en tiempo real, modo detached.",
    "La reconstruccion puede ser lenta, no diferencia entornos sin profiles, -v puede eliminar datos.",
    [
        "Usa -d para operaciones en background",
        "Usa --build cuando cambien Dockerfiles",
        "Revisa que eliminara down antes de usar -v",
    ],
    [
        "No ejecutar down -v en produccion sin verificar volumenes",
        "No olvidar que up reconstruye con cambios",
        "No ignorar output de up para detectar errores",
    ],
    ["docker-compose.yml", "Services", "Docker Compose"],
    [],
    [],
    ["up", "down", "start", "stop", "ciclo de vida"],
)

add(
    "Environment Variables en Compose",
    "compose-environment-variables",
    "Docker Compose",
    "Principiante",
    "Variables de entorno configurables en docker-compose.yml para parametrizar servicios.",
    "Las variables de entorno en Compose permiten parametrizar servicios sin modificar el archivo compose. Se definen en environment, archivos .env, o con sintaxis ${VAR}. Son la forma estandar de gestionar configuracion.",
    "Las variables son el mecanismo principal de configuracion flexible. Permiten archivos compose portables que se adaptan a diferentes entornos.",
    "Compose lee variables de: shell, archivo .env, bloque environment, env_file, y variables del host. La sintaxis ${VAR:-default} permite valores por defecto.",
    "services:\n  api:\n    environment:\n      - NODE_ENV=${NODE_ENV:-development}\n      - DB_HOST=${DB_HOST:-localhost}\n    env_file:\n      - .env.production\n\n# Archivo .env\nNODE_ENV=production\nDB_HOST=db",
    "Configuracion flexible por entorno, valores por defecto, separacion de configuracion de codigo.",
    "La precedencia puede causar confusion, archivos .env pueden contener secretos, diferentes fuentes pueden conflictuar.",
    [
        "Usa archivos .env para configuracion por entorno",
        "Proporciona valores por defecto sensatos",
        "Nunca versiones .env con secretos",
    ],
    [
        "No hardcodear valores sensibles en compose.yml",
        "No asumir el orden de precedencia",
        "No olvidar documentar variables requeridas",
    ],
    ["docker-compose.yml", "Docker Compose", "ENV"],
    [],
    [],
    ["environment", "variables", ".env", "configuracion"],
)

add(
    "Profiles",
    "compose-profiles",
    "Docker Compose",
    "Intermedio",
    "Mecanismo para agrupar servicios y ejecutar solo subconjuntos especificos.",
    "Los profiles agrupan servicios que se ejecutan solo cuando se activan explicitamente. Sin profile se ejecutan siempre. Con profile solo al activar con --profile o COMPOSE_PROFILES.",
    "Permiten un solo compose.yml para multiples propositos: desarrollo, testing, produccion, debugging.",
    "Compose analiza profiles de cada servicio. Solo ejecuta sin profile o con profiles activados. Se activan con --profile, COMPOSE_PROFILES o array de profiles.",
    "services:\n  api:\n    build: .\n  db:\n    image: postgres\n  test-runner:\n    build: .\n    profiles: [testing]\n  debug-tools:\n    image: busybox\n    profiles: [debug]\n\n# docker-compose --profile testing up",
    "Flexibilidad en ejecucion, un solo archivo para multiples entornos, reduccion de complejidad.",
    "Aniade complejidad al compose.yml, puede causar confusion con muchos profiles, requiere documentacion.",
    [
        "Usa profiles para servicios de testing y debugging",
        "Mantén numero limitado de profiles",
        "Documenta claramente que hace cada profile",
    ],
    [
        "No usar demasiados profiles",
        "No asumir que servicios de testing siempre estan activos",
        "No olvidar que sin profile siempre se ejecutan",
    ],
    ["docker-compose.yml", "Services", "docker-compose up/down"],
    [],
    [],
    ["profiles", "perfiles", "servicios opcionales", "testing"],
)

add(
    "Depends_on",
    "compose-depends-on",
    "Docker Compose",
    "Principiante",
    "Directiva que define el orden de inicio de dependencias entre servicios.",
    "depends_on controla el orden de inicio. Un servicio espera a que las dependencias se inicien. Con condition: service_healthy espera a que este realmente listo. Es esencial para servicios que dependen de bases de datos.",
    "Depends_on es fundamental para gestionar dependencias de inicio en multi-servicio. Sin el, servicios podrian fallar al intentar conectarse a dependencias no listas.",
    "Compose crea un grafo de inicio. Los servicios ejecutan en orden topologico. Con condition: service_healthy espera health check. Sin condition solo espera inicio del contenedor.",
    'services:\n  api:\n    build: .\n    depends_on:\n      db:\n        condition: service_healthy\n      redis:\n        condition: service_started\n  db:\n    image: postgres\n    healthcheck:\n      test: ["CMD-SHELL", "pg_isready"]\n      interval: 5s\n  redis:\n    image: redis',
    "Control de orden de inicio, soporte health checks, gestion declarativa, evita errores de conexion.",
    "Solo gestiona orden de inicio (sin health check no espera listo), puede causar ciclos de dependencias.",
    [
        "Usa condition: service_healthy para servicios con health check",
        "Implementa health checks en dependencias",
        "Evita dependencias circulares",
    ],
    [
        "No asumir que depends_on garantiza que esta listo",
        "No crear dependencias circulares",
        "No olvidar que no funciona con servicios externos",
    ],
    ["docker-compose.yml", "Services", "HEALTHCHECK"],
    [],
    [],
    ["depends_on", "dependencias", "orden de inicio", "health check"],
)

# ============================================================
# 6. PRODUCCION Y SEGURIDAD (5)
# ============================================================

add(
    "Container Security",
    "container-security",
    "Produccion y Seguridad",
    "Intermedio",
    "Practicas y herramientas para proteger contenedores y su ecosistema de amenazas.",
    "La seguridad de contenedores abarca practicas, herramientas y configuraciones para proteger contenedores, imagenes, daemon e infraestructura. Incluye menor privilegio, escaneo, hardening, gestion de secretos y auditoria. Docker implementa namespaces, cgroups, capabilities, AppArmor/SELinux y seccomp.",
    "La seguridad es critica porque los contenedores comparten el kernel del host. Un contenedor comprometido puede atacar el sistema completo.",
    "Docker implementa aislamiento en multiples capas: namespaces para procesos/red, cgroups para recursos, capabilities para privilegios, seccomp para syscalls, AppArmor/SELinux para MAC. Cada capa reduce la superficie de ataque.",
    "# Ejecutar como usuario no-root\ndocker run --user 1000:1000 --read-only --cap-drop ALL my-app",
    "Multiples capas de proteccion, integracion con ecosistema, soporte para estandares, hardening configurable.",
    "Complejidad de configuracion, puede impactar rendimiento, requiere conocimiento de seguridad Linux.",
    [
        "Aplica el principio de menor privilegio",
        "Escanea imagenes regularmente",
        "Mantén Docker y el host actualizados",
    ],
    [
        "No ejecutar con --privileged",
        "No ignorar actualizaciones de seguridad",
        "No almacenar secretos en imagenes",
    ],
    ["Image scanning", "Non-root user", "Docker Engine"],
    [],
    [],
    ["security", "seguridad", "hardening", "privilegios"],
)

add(
    "Image scanning",
    "image-scanning",
    "Produccion y Seguridad",
    "Intermedio",
    "Analisis automatico de vulnerabilidades en capas de imagenes Docker.",
    "El escaneo de imagenes analiza automaticamente capas en busca de vulnerabilidades, software desactualizado y licencias problematicas. Herramientas como Trivy, Snyk, Clair y Docker Scout escanean contra bases de datos CVE.",
    "El escaneo es la primera linea de defensa en seguridad de contenedores. Detectar vulnerabilidades antes del despliegue previene ataques de supply chain.",
    "La herramienta descompone la imagen en capas, identifica software instalado (via SBOM), y cruza con bases de datos CVE. Clasifica por severidad (critica, alta, media, baja) y recomienda acciones.",
    "trivy image nginx:1.25\ntrivy image --severity HIGH,CRITICAL my-app:latest\ndocker scout cves my-app:latest",
    "Deteccion temprana de vulnerabilidades, integracion con CI/CD, clasificacion por severidad.",
    "Puede generar falsos positivos, requiere actualizacion de CVE, puede ser lento con imagenes grandes.",
    [
        "Integra escaneo en pipeline CI/CD",
        "Establece politicas de bloqueo por severidad",
        "Mantén bases de CVE actualizadas",
    ],
    [
        "No ignorar vulnerabilidades criticas",
        "No asumir que imagenes oficiales estan libres",
        "No deploy sin escaneo previo",
    ],
    ["Container Security", "Docker Hub", "Dockerfile"],
    [],
    [],
    ["scanning", "escaneo", "vulnerabilidades", "CVE"],
)

add(
    "Non-root user",
    "non-root-user",
    "Produccion y Seguridad",
    "Intermedio",
    "Ejecutar contenedores con un usuario que no sea root para reducir riesgos.",
    "Ejecutar contenedores con usuario no-root es una de las practicas mas importantes. Por defecto los procesos corren como root (UID 0). Configurar un usuario no-root limita permisos y reduce impacto de compromiso.",
    "El principio de menor privilegio exige ejecutar con permisos minimos. Un contenedor root puede escalar privilegios si explota una vulnerabilidad del kernel.",
    "Docker permite especificar usuario con USER en Dockerfile o --user en docker run. El usuario debe existir en la imagen. Muchas imagenes oficiales incluyen usuarios no-root.",
    'FROM node:18-alpine\nRUN addgroup -S appgroup && adduser -S appuser -G appgroup\nUSER appuser\nCMD ["node", "server.js"]',
    "Reduccion significativa de riesgo de escalada de privilegios, cumplimiento de estandares, compatible con imagenes oficiales.",
    "Puede causar problemas de permisos, algunas aplicaciones asumen root, requiere manejo adecuado de permisos.",
    [
        "Define usuario no-root en todos los Dockerfiles de produccion",
        "Verifica que la aplicacion funcione sin root",
        "Gestiona permisos de archivos montados",
    ],
    [
        "No ejecutar como root en produccion sin justificacion",
        "No ignorar errores de permisos al cambiar usuario",
        "No usar --user sin verificar que existe",
    ],
    ["Container Security", "Dockerfile", "USER"],
    [],
    [],
    ["non-root", "no-root", "usuario", "seguridad"],
)

add(
    "Resource Limits",
    "resource-limits",
    "Produccion y Seguridad",
    "Intermedio",
    "Limites de CPU, memoria y otros recursos aplicados a contenedores.",
    "Los limites de recursos restringen CPU, memoria, disco I/O que un contenedor puede utilizar. Se configuran con --memory, --cpus, --cpu-shares y --pids-limit. Previenen que un contenedor consuma todos los recursos del host.",
    "Sin limites, un contenedor con fuga de memoria puede consumir todos los recursos del host, afectando a todos los demas servicios.",
    "Docker utiliza cgroups del kernel Linux. --memory establece tope de RAM. --cpus limita nucleos. --cpu-shares proporciona ponderacion. --pids-limit restringe procesos. Se aplican en tiempo real.",
    "docker run -d --name app \\\n  --memory=512m --memory-swap=512m \\\n  --cpus=1.5 \\\n  --pids-limit=100 \\\n  my-app",
    "Prevencion de consumo excesivo, estabilidad del host, previsibilidad de rendimiento, proteccion contra fugas de memoria.",
    "Configuracion incorrecta puede causar OOM kills, limites bajos degradan rendimiento, requiere monitoreo.",
    [
        "Establece limites de memoria para todos los contenedores",
        "Usa --memory-swap para controlar swap",
        "Monitorea consumo para ajustar limites",
    ],
    [
        "No ejecutar en produccion sin limites de memoria",
        "No asignar mas CPU del disponible",
        "No ignorar logs de OOM killer",
    ],
    ["Container Security", "docker run", "cgroups"],
    [],
    [],
    ["resource limits", "limites de recursos", "memoria", "CPU", "cgroups"],
)

add(
    "DockerSlim y BuildKit",
    "dockerslim-buildkit",
    "Produccion y Seguridad",
    "Intermedio",
    "Herramientas avanzadas para optimizar builds y reducir tamano de imagenes Docker.",
    "DockerSlim (SlimAI) y BuildKit son herramientas avanzadas para construccion de imagenes. BuildKit ofrece builds paralelos, cache avanzado, secrets mounting. SlimAI optimiza imagenes eliminando archivos innecesarios, reduciendo tamano hasta 30x.",
    "Representan el estado del arte en optimizacion de imagenes. BuildKit acelera builds y SlimAI crea imagenes minimas que reducen superficie de ataque.",
    "BuildKit usa daemon separado (buildkitd) con construcciones paralelas, cache inteligente y mount de secretos sin exponerlos. DockerSlim ejecuta la imagen, analiza comportamiento runtime, y genera version minima.",
    "# BuildKit (default desde Docker 23.0)\nDOCKER_BUILDKIT=1 docker build -t my-app .\nRUN --mount=type=secret,id=npmrc cat /run/secrets/npmrc\n\n# SlimAI\nslim build my-app:latest\nslim build --http-probe my-app:latest",
    "Builds mas rapidos, imagenes minimas, mejor seguridad, cache avanzado, soporte para secrets.",
    "Curva de aprendizaje, SlimAI puede eliminar archivos necesarios si el analisis falla, BuildKit requiere configuracion.",
    [
        "Habilita BuildKit por defecto",
        "Usa SlimAI para imagenes de produccion",
        "Combina con multi-stage builds",
    ],
    [
        "No asumir que SlimAI siempre es correcto",
        "No ignorar analisis de SlimAI",
        "No usar secret mount sin verificar BuildKit",
    ],
    ["Multi-stage build", "Container Security", "Image scanning"],
    [],
    [],
    ["BuildKit", "SlimAI", "DockerSlim", "optimizacion"],
)

# ============================================================
# SAVE AND STATISTICS
# ============================================================

with open(path, "w", encoding="utf-8") as f:
    json.dump(terms, f, ensure_ascii=False, indent=2)

print(f"Total de terminos generados: {len(terms)}")

subcategories = {}
for t in terms:
    sub = t["subcategory"]
    subcategories[sub] = subcategories.get(sub, 0) + 1

print("\nDesglose por subcategoria:")
for sub, count in subcategories.items():
    print(f"  - {sub}: {count}")

if len(terms) == 60:
    print("\nValidacion: EXACTAMENTE 60 terminos - OK")
else:
    print(f"\nValidacion: ESPERADOS 60, OBTENIDOS {len(terms)} - ERROR")
