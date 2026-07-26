const fs = require('fs');
const data = {};

const defaultSvg = '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>';

function svg(icon) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${icon || defaultSvg}</svg>`;
}

function add(id, title, desc, intro, syntax, opts, basic, adv, errors, practices, related, faq) {
  data[id] = {
    id, title, description: desc, category: 'Docker',
    icon: svg(),
    introduction: intro, syntax, options: opts,
    basicExamples: basic, advancedExamples: adv,
    commonErrors: errors, bestPractices: practices,
    relatedCommands: related,
    resources: [{title:'Documentación oficial de Docker', href:'https://docs.docker.com/engine/reference/commandline/' + title.split(' ')[0].replace(/docker-/, '').replace('docker ', '').replace(' ', '_') + '/'}],
    faq
  };
}

// 1. docker run
add('docker-run', 'docker run', 'Crea y ejecuta un contenedor a partir de una imagen.',
  'El comando <code>docker run</code> crea un nuevo contenedor a partir de una imagen, lo inicia y ejecuta un comando dentro de él. Es el comando más fundamental y utilizado en Docker, ya que combina las funciones de docker create y docker start en un solo paso.',
  'docker run [opciones] IMAGEN [comando] [argumentos...]',
  [
    {flag:'-d',description:'Ejecuta el contenedor en modo detached (segundo plano)'},
    {flag:'-it',description:'Modo interactivo con terminal (stdin abierto)'},
    {flag:'--name NOMBRE',description:'Asigna un nombre al contenedor'},
    {flag:'-p HOST:CONTAINER',description:'Expone puertos del contenedor al host'},
    {flag:'-v HOST:CONTAINER',description:'Monta un volumen'},
    {flag:'-e VAR=VAL',description:'Establece variables de entorno'},
    {flag:'--rm',description:'Elimina el contenedor al detenerse'},
    {flag:'--network RED',description:'Conecta el contenedor a una red específica'},
    {flag:'-w DIR',description:'Establece el directorio de trabajo'},
    {flag:'--restart POLICY',description:'Política de reinicio: no, always, unless-stopped, on-failure'},
    {flag:'--memory LIMITE',description:'Limita la memoria del contenedor'},
    {flag:'--cpus N',description:'Limita las CPUs del contenedor'},
    {flag:'--env-file ARCHIVO',description:'Carga variables de entorno desde un archivo'}
  ],
  [
    {desc:'Ejecutar un contenedor Ubuntu interactivo',cmd:'docker run -it ubuntu bash'},
    {desc:'Ejecutar Nginx en segundo plano',cmd:'docker run -d --name mi-nginx -p 8080:80 nginx'},
    {desc:'Ejecutar y eliminar al salir',cmd:'docker run --rm alpine echo "Hola Docker"'},
    {desc:'Ejecutar con variables de entorno',cmd:'docker run -d -e MYSQL_ROOT_PASSWORD=secret mysql:8'}
  ],
  [
    {desc:'Exponer múltiples puertos y montar volumen',cmd:'docker run -d -p 3306:3306 -v mysql-data:/var/lib/mysql -e MYSQL_ROOT_PASSWORD=secret mysql:8'},
    {desc:'Ejecutar con límite de recursos',cmd:'docker run -d --memory=512m --cpus=1.5 --name app mi-app:latest'},
    {desc:'Conectar a múltiples redes',cmd:'docker run -d --network red-frontend --network red-backend mi-app'},
    {desc:'Ejecutar con archivo de entorno',cmd:'docker run -d --env-file .env mi-app:latest'},
    {desc:'Ejecutar con volumen en modo solo lectura',cmd:'docker run -v /config:/etc/app:ro mi-app'}
  ],
  [
    {error:'No such image: xxx',solution:'La imagen no está disponible localmente. Ejecuta docker pull IMAGEN primero.'},
    {error:'port is already allocated',solution:'El puerto del host ya está en uso. Usa otro puerto o detén el contenedor que lo ocupa.'},
    {error:'container name is already in use',solution:'Ya existe un contenedor con ese nombre. Usa --rm, elimínalo con docker rm, o elige otro nombre.'}
  ],
  ['Usa --rm para contenedores temporales para evitar acumulación de basura','Define un nombre con --name para facilitar la gestión','Usa -d para servicios en producción, -it para depuración'],
  ['docker-create','docker-start','docker-stop','docker-ps'],
  [
    {q:'¿Qué diferencia hay entre docker run y docker start?',a:'docker run crea e inicia un contenedor nuevo. docker start reinicia un contenedor ya creado con docker create.'},
    {q:'¿Cómo evitar que el contenedor se detenga?',a:'Ejecuta un proceso persistente (como nginx -g "daemon off;") o usa --restart always para reinicio automático.'}
  ]
);

// 2. docker build
add('docker-build', 'docker build', 'Construye una imagen de Docker a partir de un Dockerfile.',
  'El comando <code>docker build</code> construye una imagen de Docker utilizando un Dockerfile y un contexto de construcción (Build Context). El contexto es el conjunto de archivos en el directorio especificado, enviados al daemon de Docker para construir la imagen.',
  'docker build [opciones] RUTA | URL | -',
  [
    {flag:'-t NOMBRE:TAG',description:'Nombra y etiqueta la imagen construida'},
    {flag:'-f DOCKERFILE',description:'Especifica la ruta del Dockerfile (por defecto ./Dockerfile)'},
    {flag:'--no-cache',description:'Construye sin usar caché de capas'},
    {flag:'--build-arg VAR=VAL',description:'Pasa argumentos al Dockerfile'},
    {flag:'-m LIMITE',description:'Límite de memoria para la construcción'},
    {flag:'--target ETAPA',description:'Construye hasta una etapa específica (multi-stage)'},
    {flag:'--pull',description:'Siempre intenta descargar la imagen base más reciente'},
    {flag:'--rm',description:'Elimina contenedores intermedios tras la construcción'},
    {flag:'-q, --quiet',description:'Solo muestra el ID de la imagen al final'}
  ],
  [
    {desc:'Construir imagen con nombre y tag',cmd:'docker build -t mi-app:1.0 .'},
    {desc:'Usar Dockerfile específico',cmd:'docker build -f Dockerfile.prod -t mi-app:prod .'},
    {desc:'Construir sin caché',cmd:'docker build --no-cache -t mi-app:latest .'},
    {desc:'Construir con argumento personalizado',cmd:'docker build --build-arg NODE_ENV=production -t mi-app .'}
  ],
  [
    {desc:'Construir imagen multi-stage solo para producción',cmd:'docker build --target builder -t mi-app:builder .'},
    {desc:'Construir desde una URL de GitHub',cmd:'docker build -t mi-app https://github.com/usuario/repo.git#main'},
    {desc:'Construir desde stdin (sin contexto)',cmd:'docker build -t mi-app - < Dockerfile'},
    {desc:'Construir con límite de memoria',cmd:'docker build -m 2g -t mi-app .'}
  ],
  [
    {error:'Cannot connect to the Docker daemon',solution:'El daemon de Docker no está corriendo. Inicia Docker Desktop o ejecuta sudo systemctl start docker.'},
    {error:'no such file: No such file or directory',solution:'El Dockerfile no se encuentra en la ruta especificada. Verifica la ruta y el nombre.'},
    {error:'COPY failed: file not found in build context',solution:'El archivo a copiar no está en el contexto de construcción. Verifica el .dockerignore.'}
  ],
  ['Siempre usa .dockerignore para excluir archivos innecesarios','Usa --no-cache cuando cambien dependencias base','Aprovecha multi-stage builds para reducir el tamaño de imagen final'],
  ['dockerfile','docker-pull','docker-push','docker-images'],
  [
    {q:'¿Qué es el Build Context?',a:'Es el conjunto de archivos enviados al daemon Docker desde el directorio que indicas al construir. Por defecto es el directorio actual.'},
    {q:'¿Cómo reducir el tamaño de la imagen?',a:'Usa multi-stage builds, imágenes base mínimas (alpine), y un .dockerignore eficiente.'}
  ]
);

// 3. docker pull
add('docker-pull', 'docker pull', 'Descarga una imagen de un registro de imágenes.',
  'El comando <code>docker pull</code> descarga una imagen o un repositorio de un registro (registry) como Docker Hub, registrios privados o ghcr.io. Si no se especifica tag, descarga la etiqueta latest.',
  'docker pull [opciones] IMAGEN[:TAG]',
  [
    {flag:'-a, --all-tags',description:'Descarga todas las etiquetas de la imagen'},
    {flag:'--quiet',description:'Suprime la salida de progreso'}
  ],
  [
    {desc:'Descargar imagen con tag específico',cmd:'docker pull nginx:1.25-alpine'},
    {desc:'Descargar la última versión',cmd:'docker pull ubuntu'},
    {desc:'Descargar desde Docker Hub',cmd:'docker pull mysql:8.0'},
    {desc:'Descargar todas las versiones',cmd:'docker pull --all-tags node'}
  ],
  [
    {desc:'Descargar desde un registro privado',cmd:'docker pull registry.miempresa.com/proyecto/app:latest'},
    {desc:'Descargar imagen específica de arquitectura',cmd:'docker pull --platform linux/arm64 node:20-alpine'}
  ],
  [
    {error:'manifest for IMAGEN:TAG not found',solution:'La imagen o tag no existe. Verifica el nombre y la etiqueta en Docker Hub.'},
    {error:'unauthorized: authentication required',solution:'Necesitas autenticarte con docker login antes de acceder a registrios privados.'},
    {error:'toomanyrequests: You have reached your pull rate limit',solution:'Docker Hub limita descargas anónimas. Autentícate o usa un mirror.'}
  ],
  ['Siempre especifica un tag explícito en lugar de latest','Usa alpine para imágenes más ligeras','Autentícate en registrios privados antes de hacer pull'],
  ['docker-push','docker-images','docker-login'],
  [
    {q:'¿Qué es latest?',a:'Es la etiqueta por defecto que suele apuntar a la última versión estable. No siempre es la más reciente o segura.'},
    {q:'¿Cómo evitar problemas de rate limit?',a:'Inicia sesión con docker pull para tener mayor límite, o usa un registry mirror privado.'}
  ]
);

// 4. docker push
add('docker-push', 'docker push', 'Sube una imagen local a un registro de imágenes.',
  'El comando <code>docker push</code> envía una imagen local a un registro de imágenes como Docker Hub, registrios privados o ghcr.io. La imagen debe estar etiquetada con el nombre del registro de destino.',
  'docker push [opciones] IMAGEN[:TAG]',
  [
    {flag:'--quiet',description:'Suprime la salida de progreso'}
  ],
  [
    {desc:'Subir imagen a Docker Hub',cmd:'docker push usuario/mi-app:1.0'},
    {desc:'Subir la última versión',cmd:'docker push usuario/mi-app:latest'},
    {desc:'Subir a un registro privado',cmd:'docker push registry.miempresa.com/proyecto/app:latest'},
    {desc:'Etiquetar y subir',cmd:'docker tag mi-app:local usuario/mi-app:1.0 && docker push usuario/mi-app:1.0'}
  ],
  [
    {desc:'Subir todas las etiquetas de una imagen',cmd:'docker push --all-tags usuario/mi-app'}
  ],
  [
    {error:'denied: requested access to the resource is denied',solution:'No tienes permisos. Ejecuta docker login con las credenciales correctas.'},
    {error:'unauthorized: authentication required',solution:'Necesitas autenticarte. Ejecuta docker login antes de push.'},
    {error:'manifest unknown',solution:'La imagen no existe localmente. Verifica con docker images.'}
  ],
  ['Etiqueta siempre la imagen antes de subirla con docker tag','Usa docker login para autenticarte antes de push','Verifica que la imagen exista localmente con docker images'],
  ['docker-pull','docker-tag','docker-login','docker-images'],
  [
    {q:'¿Cómo subir a Docker Hub?',a:'1. docker login, 2. docker tag mi-app:local usuario/mi-app:tag, 3. docker push usuario/mi-app:tag'},
    {q:'¿Cómo subir a un registry privado?',a:'Etiqueta la imagen con el nombre del registry: docker tag app registry.ejemplo.com/app:v1 y luego push.'}
  ]
);

// 5. docker images
add('docker-images', 'docker images', 'Lista todas las imágenes disponibles localmente.',
  'El comando <code>docker images</code> muestra las imágenes de Docker almacenadas en el sistema local, incluyendo su tag, ID, tamaño y fecha de creación. Es esencial para gestionar el almacenamiento de imágenes.',
  'docker images [opciones] [REPOSITORIO]',
  [
    {flag:'-a, --all',description:'Muestra todas las imágenes (incluyendo intermedias)'},
    {flag:'-q, --quiet',description:'Muestra solo los IDs de las imágenes'},
    {flag:'--digests',description:'Muestra los digest de las imágenes'},
    {flag:'--filter FILTRO',description:'Filtra la salida'},
    {flag:'--no-trunc',description:'No trunca la salida'},
    {flag:'-f, --format FORMATO',description:'Formato de salida personalizado'}
  ],
  [
    {desc:'Listar todas las imágenes',cmd:'docker images'},
    {desc:'Listar solo IDs',cmd:'docker images -q'},
    {desc:'Filtrar por repositorio',cmd:'docker images nginx'},
    {desc:'Mostrar imágenes colgantes',cmd:'docker images -f dangling=true'}
  ],
  [
    {desc:'Mostrar imágenes con su tamaño ordenado',cmd:'docker images --format "{{.Repository}}:{{.Tag}} {{.Size}}" | sort -k2 -h'},
    {desc:'Eliminar todas las imágenes colgantes',cmd:'docker rmi $(docker images -f dangling=true -q)'},
    {desc:'Listar imágenes de un registry específico',cmd:'docker images registry.miempresa.com'}
  ],
  [
    {error:'Cannot connect to the Docker daemon',solution:'El daemon de Docker no está corriendo. Inicia Docker.'}
  ],
  ['Usa docker image prune para limpiar imágenes sin uso','Las imágenes dangling (colgantes) ocupan espacio sin ser útiles','Usa -q con docker rmi para eliminar múltiples imágenes'],
  ['docker-rmi','docker-pull','docker-system-df'],
  [
    {q:'¿Qué son las imágenes dangling?',a:'Son imágenes etiquetadas como <none> que resultan de construcciones posteriores de la misma etiqueta.'},
    {q:'¿Cómo liberar espacio con imágenes?',a:'docker image prune elimina colgantes, docker system prune elimina todo lo no utilizado.'}
  ]
);

// 6. docker ps
add('docker-ps', 'docker ps', 'Lista los contenedores en ejecución.',
  'El comando <code>docker ps</code> muestra la lista de contenedores actualmente en ejecución. Con la opción -a muestra todos los contenedores incluyendo los detenidos. Es la herramienta principal para monitorear contenedores activos.',
  'docker ps [opciones]',
  [
    {flag:'-a, --all',description:'Muestra todos los contenedores (incluyendo detenidos)'},
    {flag:'-q, --quiet',description:'Muestra solo los IDs'},
    {flag:'-s, --size',description:'Muestra el tamaño'},
    {flag:'--filter FILTRO',description:'Filtra la salida por condición'},
    {flag:'--format FORMATO',description:'Formato de salida personalizado'},
    {flag:'-l, --latest',description:'Muestra solo el último contenedor creado'},
    {flag:'-n N',description:'Muestra los últimos N contenedores'}
  ],
  [
    {desc:'Ver contenedores en ejecución',cmd:'docker ps'},
    {desc:'Ver todos los contenedores',cmd:'docker ps -a'},
    {desc:'Ver solo los IDs',cmd:'docker ps -q'},
    {desc:'Ver el último contenedor',cmd:'docker ps -l'}
  ],
  [
    {desc:'Filtrar por estado',cmd:'docker ps --filter "status=running"'},
    {desc:'Filtrar por nombre',cmd:'docker ps --filter "name=nginx"'},
    {desc:'Formato personalizado',cmd:'docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}'},
    {desc:'Ver contenedores detenidos',cmd:'docker ps -a --filter "status=exited"'}
  ],
  [
    {error:'Cannot connect to the Docker daemon',solution:'El daemon de Docker no está corriendo.'}
  ],
  ['Combina docker ps con docker logs para depurar contenedores','Usa --format para personalizar la salida','docker ps -q es útil para operaciones en lote con xargs'],
  ['docker-stop','docker-start','docker-rm','docker-logs'],
  [
    {q:'¿Cómo ver contenedores que fallaron?',a:'docker ps -a --filter "status=exited" --filter "label=exitedwith=1" o revisa el estado con docker inspect.'},
    {q:'¿Cómo ver el puerto asignado a un contenedor?',a:'docker ps muestra la columna PORTS, o usa docker port CONTENEDOR para ver mapeos específicos.'}
  ]
);

// 7. docker stop
add('docker-stop', 'docker stop', 'Detiene uno o más contenedores en ejecución.',
  'El comando <code>docker stop</code> detiene uno o más contenedores en ejecución enviando la señal SIGTERM y, tras un período de gracia, SIGKILL. Es la forma segura de apagar un contenedor.',
  'docker stop [opciones] CONTENEDOR...',
  [
    {flag:'-t, --time SEGUNDOS',description:'Tiempo de espera antes de SIGKILL (por defecto 10s)'}
  ],
  [
    {desc:'Detener un contenedor',cmd:'docker stop mi-contenedor'},
    {desc:'Detener varios contenedores',cmd:'docker stop cont1 cont2 cont3'},
    {desc:'Detener todos los contenedores en ejecución',cmd:'docker stop $(docker ps -q)'},
    {desc:'Detener con timeout personalizado',cmd:'docker stop -t 30 mi-contenedor'}
  ],
  [
    {desc:'Detener y limpiar después',cmd:'docker stop mi-contenedor && docker rm mi-contenedor'}
  ],
  [
    {error:'No such container',solution:'El contenedor no existe. Verifica con docker ps -a.'},
    {error:'Container already stopped',solution:'El contenedor ya está detenido.'}
  ],
  ['docker stop envía SIGTERM primero para un apagado limpio','Usa -t para dar más tiempo a procesos que tardan en cerrarse','Usa docker kill para forzar la detención inmediata'],
  ['docker-start','docker-kill','docker-rm'],
  [
    {q:'¿docker stop o docker kill?',a:'docker stop es gradual (SIGTERM + SIGKILL). docker kill fuerza inmediatamente con SIGKILL.'},
    {q:'¿Qué pasa con los datos al detener un contenedor?',a:'Los datos en volúmenes persistentes se mantienen. Los datos en el contenedor se pierden si no hay volumen.'}
  ]
);

// 8. docker start
add('docker-start', 'docker start', 'Inicia uno o más contenedores detenidos.',
  'El comando <code>docker start</code> reinicia contenedores que fueron detenidos o creados previamente con docker create. A diferencia de docker run, no crea un contenedor nuevo sino que reutiliza uno existente.',
  'docker start [opciones] CONTENEDOR...',
  [
    {flag:'-a, --attach',description:'Adjunta la salida/errores del contenedor'},
    {flag:'-i, --interactive',description:'Adjunta la entrada (stdin)'}
  ],
  [
    {desc:'Iniciar un contenedor detenido',cmd:'docker start mi-contenedor'},
    {desc:'Iniciar y ver la salida',cmd:'docker start -a mi-contenedor'},
    {desc:'Iniciar varios contenedores',cmd:'docker start cont1 cont2 cont3'},
    {desc:'Iniciar interactivamente',cmd:'docker start -ai mi-contenedor'}
  ],
  [
    {desc:'Iniciar todos los contenedores detenidos',cmd:'docker start $(docker ps -a -q -f "status=exited")'}
  ],
  [
    {error:'No such container',solution:'El contenedor no existe. Verifica con docker ps -a.'},
    {error:'Container is not stopped',solution:'El contenedor ya está en ejecución.'}
  ],
  ['docker start -a es útil para ver la salida de contenedores en background','Se puede iniciar un contenedor creado con docker create','Usa docker start -ai para contenedores interactivos'],
  ['docker-stop','docker-create','docker-run'],
  [
    {q:'¿docker start o docker run?',a:'docker start reinicia un contenedor existente. docker run crea uno nuevo cada vez.'}
  ]
);

// 9. docker restart
add('docker-restart', 'docker restart', 'Reinicia uno o más contenedores.',
  'El comando <code>docker restart</code> detiene y vuelve a iniciar uno o más contenedores. Es útil para aplicar cambios de configuración o resolver problemas temporales.',
  'docker restart [opciones] CONTENEDOR...',
  [
    {flag:'-t, --time SEGUNDOS',description:'Tiempo de espera antes de forzar la detención (por defecto 10s)'}
  ],
  [
    {desc:'Reiniciar un contenedor',cmd:'docker restart mi-contenedor'},
    {desc:'Reiniciar varios contenedores',cmd:'docker restart cont1 cont2 cont3'},
    {desc:'Reiniciar todos los contenedores',cmd:'docker restart $(docker ps -q)'},
    {desc:'Reiniciar con timeout',cmd:'docker restart -t 20 mi-contenedor'}
  ],
  [
    {desc:'Reiniciar todos los contenedores de docker-compose',cmd:'docker restart $(docker-compose ps -q)'}
  ],
  [
    {error:'No such container',solution:'El contenedor no existe. Verifica con docker ps -a.'}
  ],
  ['docker restart es más rápido que stop + start','Usa --restart en docker run para reinicio automático','Útil para aplicar cambios de configuración'],
  ['docker-stop','docker-start','docker-run'],
  [
    {q:'¿Cuándo usar docker restart vs stop/start?',a:'docker restart es más rápido para reciclar un contenedor. stop + start es más controlado y permite inspect entre pasos.'}
  ]
);

// 10. docker rm
add('docker-rm', 'docker rm', 'Elimina uno o más contenedores.',
  'El comando <code>docker rm</code> elimina uno o más contenedores del sistema. Solo se pueden eliminar contenedores que no estén en ejecución. Usa docker stop antes o la opción -f para forzar.',
  'docker rm [opciones] CONTENEDOR...',
  [
    {flag:'-f, --force',description:'Fuerza la eliminación incluso si está en ejecución (envía SIGKILL)'},
    {flag:'-v, --volumes',description:'Elimina también los volúmenes anónimos asociados'}
  ],
  [
    {desc:'Eliminar un contenedor detenido',cmd:'docker rm mi-contenedor'},
    {desc:'Forzar eliminación de contenedor en ejecución',cmd:'docker rm -f mi-contenedor'},
    {desc:'Eliminar varios contenedores',cmd:'docker rm cont1 cont2 cont3'},
    {desc:'Eliminar y sus volúmenes',cmd:'docker rm -v mi-contenedor'}
  ],
  [
    {desc:'Eliminar todos los contenedores detenidos',cmd:'docker rm $(docker ps -a -q -f "status=exited")'},
    {desc:'Eliminar todos los contenedores',cmd:'docker rm -f $(docker ps -aq)'}
  ],
  [
    {error:'You cannot remove a running container',solution:'Detenlo primero con docker stop o usa -f para forzar.'},
    {error:'No such container',solution:'El contenedor no existe.'}
  ],
  ['Siempre usa docker stop antes de docker rm para apagado limpio','docker rm -v evita acumulación de volúmenes huérfanos','Usa docker container prune para eliminar todos los detenidos'],
  ['docker-rmi','docker-stop','docker-ps'],
  [
    {q:'¿Cómo eliminar todos los contenedores?',a:'docker rm -f $(docker ps -aq) fuerza la eliminación de todos, o docker container prune para solo los detenidos.'},
    {q:'¿Qué pasa con los volúmenes?',a:'Usa -v para eliminar también los volúmenes anónimos. Los volúmenes con nombre sobreviven por defecto.'}
  ]
);

// 11. docker rmi
add('docker-rmi', 'docker rmi', 'Elimina una o más imágenes.',
  'El comando <code>docker rmi</code> elimina una o más imágenes de Docker del sistema local. Las imágenes no pueden eliminarse si tienen contenedores asociados a menos que se fuerce.',
  'docker rmi [opciones] IMAGEN...',
  [
    {flag:'-f, --force',description:'Fuerza la eliminación incluso si tiene contenedores referenciados'},
    {flag:'--no-prune',description:'No elimina imágenes parentales no etiquetadas'}
  ],
  [
    {desc:'Eliminar una imagen',cmd:'docker rmi mi-app:1.0'},
    {desc:'Forzar eliminación',cmd:'docker rmi -f mi-app:1.0'},
    {desc:'Eliminar varias imágenes',cmd:'docker rmi img1:v1 img2:v1 img3:v1'},
    {desc:'Eliminar por ID',cmd:'docker rmi abc123def456'}
  ],
  [
    {desc:'Eliminar todas las imágenes',cmd:'docker rmi $(docker images -q)'},
    {desc:'Eliminar todas las imágenes dangling',cmd:'docker rmi $(docker images -f dangling=true -q)'}
  ],
  [
    {error:'image is referenced in multiple repositories',solution:'Usa el digest o ID específico: docker rmi REPO@sha256:...'},
    {error:'conflict: unable to delete',solution:'Hay contenedores usando esta imagen. Elimina los contenedores primero.'}
  ],
  ['Elimina imágenes no utilizadas regularmente para liberar espacio','docker image prune es más seguro que docker rmi manual','Verifica qué usa cada imagen con docker inspect'],
  ['docker-images','docker-system-prune','docker-pull'],
  [
    {q:'¿Cómo saber qué imágenes están en uso?',a:'docker ps -a muestra qué imágenes usan los contenedores. Las que no aparecen están sin uso.'}
  ]
);

// 12. docker exec
add('docker-exec', 'docker exec', 'Ejecuta un comando dentro de un contenedor en ejecución.',
  'El comando <code>docker exec</code> ejecuta un nuevo comando dentro de un contenedor que ya está en ejecución. Es fundamental para depurar, inspeccionar y administrar contenedores sin necesidad de detenerlos.',
  'docker exec [opciones] CONTENEDOR COMANDO [argumentos...]',
  [
    {flag:'-it',description:'Modo interactivo con terminal'},
    {flag:'-d, --detach',description:'Ejecuta en modo detached'},
    {flag:'-u, --user USUARIO',description:'Ejecuta con un usuario específico'},
    {flag:'-e VAR=VAL',description:'Establece variables de entorno'},
    {flag:'-w DIR',description:'Establece el directorio de trabajo'},
    {flag:'-c LIMITE',description:'Limita memoria para el comando'}
  ],
  [
    {desc:'Abrir shell bash en el contenedor',cmd:'docker exec -it mi-contenedor bash'},
    {desc:'Ejecutar comando único',cmd:'docker exec mi-contenedor ls -la /var/www'},
    {desc:'Ejecutar como root',cmd:'docker exec -u root -it mi-contenedor bash'},
    {desc:'Ejecutar con variable de entorno',cmd:'docker exec -e MY_VAR=value mi-contenedor env'}
  ],
  [
    {desc:'Ejecutar comando en directorio específico',cmd:'docker exec -w /var/log mi-contenedor ls'},
    {desc:'Ejecutar varios comandos encadenados',cmd:'docker exec -it mi-contenedor bash -c "cd /app && npm run test"'},
    {desc:'Ejecutar como usuario no root',cmd:'docker exec -u www-data mi-contenedor whoami'}
  ],
  [
    {error:'No such container',solution:'El contenedor no existe o no está en ejecución. Verifica con docker ps.'},
    {error:'OCI runtime exec failed',solution:'El contenedor está detenido o el comando no existe en el contenedor.'}
  ],
  ['docker exec -it es esencial para depurar contenedores en producción','No abuses de docker exec en producción, refleja fallas en la imagen','Para ejecutar procesos de larga duración, preferiblemente ejecútalo al crear el contenedor'],
  ['docker-run','docker-logs','docker-inspect'],
  [
    {q:'¿Cómo entrar al shell de un contenedor?',a:'docker exec -it CONTENEDOR bash (si bash está disponible) o sh para sh.'},
    {q:'¿docker exec vs CMD del Dockerfile?',a:'docker exec ejecuta un proceso adicional en un contenedor existente. CMD se ejecuta al crear el contenedor.'}
  ]
);

// 13. docker logs
add('docker-logs', 'docker logs', 'Muestra los logs de un contenedor.',
  'El comando <code>docker logs</code> recupera los registros de salida (stdout y stderr) de un contenedor. Es esencial para depurar problemas y monitorear el comportamiento de contenedores.',
  'docker logs [opciones] CONTENEDOR',
  [
    {flag:'-f, --follow',description:'Sigue los logs en tiempo real (como tail -f)'},
    {flag:'-t, --timestamps',description:'Muestra timestamps'},
    {flag:'--tail N',description:'Muestra las últimas N líneas'},
    {flag:'--since FECHA',description:'Muestra logs desde una fecha/tiempo'},
    {flag:'--until FECHA',description:'Muestra logs hasta una fecha/tiempo'},
    {flag:'--details',description:'Muestra detalles adicionales de los logs'}
  ],
  [
    {desc:'Ver todos los logs',cmd:'docker logs mi-contenedor'},
    {desc:'Seguir logs en tiempo real',cmd:'docker logs -f mi-contenedor'},
    {desc:'Últimas 50 líneas',cmd:'docker logs --tail 50 mi-contenedor'},
    {desc:'Logs con timestamps',cmd:'docker logs -t mi-contenedor'}
  ],
  [
    {desc:'Logs desde hace 1 hora',cmd:'docker logs --since 1h mi-contenedor'},
    {desc:'Logs entre dos fechas',cmd:'docker logs --since "2025-01-01T00:00:00" --until "2025-01-02T00:00:00" mi-contenedor'},
    {desc:'Seguir logs de un contenedor con nombre específico',cmd:'docker logs -f --tail 100 mi-nginx'}
  ],
  [
    {error:'No such container',solution:'El contenedor no existe. Verifica con docker ps -a.'},
    {error:'No logs found',solution:'El contenedor no ha producido salida aún o no escribe a stdout/stderr.'}
  ],
  ['docker logs -f es como tail -f pero para contenedores','Usa --since para filtrar logs recientes y reducir ruido','Asegúrate de que tu aplicación escriba a stdout/stderr en contenedores'],
  ['docker-ps','docker-inspect','docker-exec'],
  [
    {q:'¿Cómo ver logs de un contenedor detenido?',a:'docker logs CONTENEDOR funciona incluso con contenedores detenidos, ya que los logs persisten.'},
    {q:'¿Dónde se almacenan los logs?',a:'Depende del driver de logging. Por defecto en archivos JSON en /var/lib/docker/containers/.'}
  ]
);

// 14. docker inspect
add('docker-inspect', 'docker inspect', 'Muestra información detallada de un contenedor o imagen.',
  'El comando <code>docker inspect</code> retorna información detallada en formato JSON sobre contenedores, imágenes, volúmenes o redes. Permite extraer campos específicos con --format usando la sintaxis Go.',
  'docker inspect [opciones] CONTENEDOR | IMAGEN | VOL | RED',
  [
    {flag:'-f, --format FORMATO',description:'Formatea la salida usando sintaxis Go'},
    {flag:'-s, --size',description:'Muestra el tamaño del contenedor'}
  ],
  [
    {desc:'Información completa de un contenedor',cmd:'docker inspect mi-contenedor'},
    {desc:'Obtener la IP del contenedor',cmd:'docker inspect -f "{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}" mi-contenedor'},
    {desc:'Ver las variables de entorno',cmd:'docker inspect -f "{{.Config.Env}}" mi-contenedor'},
    {desc:'Ver el estado del contenedor',cmd:'docker inspect -f "{{.State.Status}}" mi-contenedor'}
  ],
  [
    {desc:'Ver la ruta del volumen',cmd:'docker inspect -f "{{.Mounts}}" mi-contenedor'},
    {desc:'Ver los puertos mapeados',cmd:'docker inspect -f "{{.NetworkSettings.Ports}}" mi-contenedor'},
    {desc:'Información de una imagen',cmd:'docker inspect nginx:latest'}
  ],
  [
    {error:'No such object',solution:'El objeto no existe. Verifica el nombre o ID.'}
  ],
  ['La salida JSON de docker inspect es ideal para scripts','Combina con --format para extraer datos específicos','Útil para debug de redes, volúmenes y configuraciones'],
  ['docker-ps','docker-logs','docker-port'],
  [
    {q:'¿Cómo obtener la IP de un contenedor?',a:'docker inspect -f "{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}" CONTENEDOR'},
    {q:'¿Cómo ver qué volúmenes tiene un contenedor?',a:'docker inspect -f "{{json .Mounts}}" CONTENEDOR | python -m json.tool'}
  ]
);

// 15. docker network
add('docker-network', 'docker network', 'Gestiona las redes de Docker.',
  'El comando <code>docker network</code> permite crear, inspectar, eliminar y gestionar las redes de Docker. Las redes permiten la comunicación entre contenedores y con el mundo exterior.',
  'docker network [comando] [opciones]',
  [
    {flag:'ls',description:'Lista todas las redes'},
    {flag:'create',description:'Crea una nueva red'},
    {flag:'rm',description:'Elimina una red'},
    {flag:'inspect',description:'Muestra información detallada de una red'},
    {flag:'connect',description:'Conecta un contenedor a una red'},
    {flag:'disconnect',description:'Desconecta un contenedor de una red'},
    {flag:'--driver DRIVER',description:'Tipo de red: bridge, overlay, host, macvlan'},
    {flag:'--subnet SUBRED',description:'Rango de direcciones IP para la red'}
  ],
  [
    {desc:'Listar redes',cmd:'docker network ls'},
    {desc:'Crear una red bridge',cmd:'docker network create mi-red'},
    {desc:'Crear red con subnet específico',cmd:'docker network create --subnet=172.20.0.0/16 mi-red'},
    {desc:'Inspeccionar una red',cmd:'docker network inspect mi-red'}
  ],
  [
    {desc:'Conectar un contenedor a una red',cmd:'docker network connect mi-red mi-contenedor'},
    {desc:'Desconectar un contenedor',cmd:'docker network disconnect mi-red mi-contenedor'},
    {desc:'Ejecutar en una red específica',cmd:'docker run -d --network mi-red --name app nginx'},
    {desc:'Crear red con driver overlay',cmd:'docker network create --driver overlay mi-overlay'}
  ],
  [
    {error:'network mi-red not found',solution:'La red no existe. Créala con docker network create.'},
    {error:'network is in use',solution:'Hay contenedores conectados a la red. Desconéctalos primero.'}
  ],
  ['bridge es la red por defecto para contenedores individuales','overlay es para swarm y multi-host networking','Crea redes dedicadas para grupos de contenedores relacionados'],
  ['docker-run','docker-volume','docker-compose'],
  [
    {q:'¿Qué tipo de red debo usar?',a:'bridge para single-host, overlay para multi-host/swarm, host para rendimiento máximo, macvlan para IPs dedicadas.'},
    {q:'¿Cómo comunicar dos contenedores?',a:'Conéctalos a la misma red y usa el nombre del contenedor como hostname.'}
  ]
);

// 16. docker volume
add('docker-volume', 'docker volume', 'Gestiona los volúmenes de Docker.',
  'El comando <code>docker volume</code> permite crear, inspeccionar, eliminar y gestionar volúmenes persistentes. Los volúmenes son la forma recomendada de persistir datos generados por contenedores.',
  'docker volume [comando] [opciones]',
  [
    {flag:'create',description:'Crea un nuevo volumen'},
    {flag:'rm',description:'Elimina un volumen'},
    {flag:'ls',description:'Lista todos los volúmenes'},
    {flag:'inspect',description:'Muestra información detallada del volumen'},
    {flag:'prune',description:'Elimina todos los volúmenes no utilizados'},
    {flag:'--driver DRIVER',description:'Driver del volumen (por defecto local)'},
    {flag:'--label LABEL',description:'Etiqueta para el volumen'}
  ],
  [
    {desc:'Crear un volumen',cmd:'docker volume create mi-volumen'},
    {desc:'Listar volúmenes',cmd:'docker volume ls'},
    {desc:'Inspeccionar un volumen',cmd:'docker volume inspect mi-volumen'},
    {desc:'Eliminar un volumen',cmd:'docker volume rm mi-volumen'}
  ],
  [
    {desc:'Usar un volumen en un contenedor',cmd:'docker run -d -v mi-volumen:/data nginx'},
    {desc:'Crear con bind mount',cmd:'docker run -v /ruta/host:/ruta/contenedor nginx'},
    {desc:'Montar como solo lectura',cmd:'docker run -v mi-volumen:/data:ro nginx'},
    {desc:'Limpiar volúmenes sin uso',cmd:'docker volume prune'}
  ],
  [
    {error:'volume not found',solution:'El volumen no existe. Créalo o verifica el nombre.'},
    {error:'volume is in use',solution:'Hay contenedores usando el volumen. Detenlos y elimínalos primero.'}
  ],
  ['Usa volúmenes con nombre en lugar de bind mounts para portabilidad','docker volume prune es seguro y libera espacio significativo','Los volúmenes anónimos se acumulan si no se eliminan con -v al docker rm'],
  ['docker-run','docker-compose','docker-system-prune'],
  [
    {q:'¿Volumen o bind mount?',a:'Volúmenes son gestionados por Docker (más portables). Bind mounts exponen una ruta del host (útil para desarrollo).'},
    {q:'¿Cómo respaldar un volumen?',a:'Usa un contenedor auxiliar: docker run --rm -v mi-volumen:/data -v $(pwd):/backup alpine tar czf /backup/bk.tar.gz /data'}
  ]
);

// 17. docker compose
add('docker-compose', 'docker compose', 'Ejecuta aplicaciones multi-contenedor definidas en compose.',
  'El comando <code>docker compose</code> (v2, integrado en Docker CLI) gestiona aplicaciones multi-contenedor usando un archivo YAML. Permite definir servicios, redes y volúmenes de forma declarativa.',
  'docker compose [comando] [opciones]',
  [
    {flag:'up',description:'Crea e inicia todos los servicios'},
    {flag:'down',description:'Detiene y elimina contenedores, redes'},
    {flag:'ps',description:'Lista los contenedores del compose'},
    {flag:'logs',description:'Muestra logs de los servicios'},
    {flag:'build',description:'Construye o reconstruye servicios'},
    {flag:'pull',description:'Descarga imágenes de los servicios'},
    {flag:'exec',description:'Ejecuta un comando en un servicio'},
    {flag:'-f ARCHIVO',description:'Archivo compose personalizado (por defecto docker-compose.yml)'},
    {flag:'--project-name NOMBRE',description:'Nombre del proyecto'},
    {flag:'-d, --detach',description:'Ejecuta en modo detached'}
  ],
  [
    {desc:'Iniciar servicios',cmd:'docker compose up'},
    {desc:'Iniciar en background',cmd:'docker compose up -d'},
    {desc:'Detener servicios',cmd:'docker compose down'},
    {desc:'Ver contenedores',cmd:'docker compose ps'}
  ],
  [
    {desc:'Reconstruir e iniciar',cmd:'docker compose up -d --build'},
    {desc:'Ver logs de un servicio',cmd:'docker compose logs -f web'},
    {desc:'Ejecutar comando en un servicio',cmd:'docker compose exec web bash'},
    {desc:'Eliminar volúmenes con down',cmd:'docker compose down -v'}
  ],
  [
    {error:'No such service',solution:'El servicio no está definido en docker-compose.yml. Verifica la ortografía.'},
    {error:'Compose file not found',solution:'No se encontró docker-compose.yml en el directorio actual.'}
  ],
  ['docker compose v2 reemplazó a docker-compose (sin guion) como plugin de Docker CLI','Usa -f para especificar un archivo compose alternativo','docker compose down -v elimina también los volúmenes'],
  ['dockerfile','docker-network','docker-volume'],
  [
    {q:'¿docker compose up -d o start?',a:'up crea e inicia, start solo inicia lo creado. Para uso diario, up -d es lo más práctico.'},
    {q:'¿Cómo escalar un servicio?',a:'docker compose up -d --scale web=3 crea 3 réplicas del servicio web.'}
  ]
);

// 18. Dockerfile
add('dockerfile', 'Dockerfile', 'Archivo de instrucciones para construir imágenes de Docker.',
  'Un <code>Dockerfile</code> es un archivo de texto que contiene todas las instrucciones necesarias para construir una imagen de Docker. Cada instrucción crea una capa en la imagen. Docker evalúa el caché de cada capa para acelerar construcciones posteriores.',
  'INSTRUCCIÓN argumentos',
  [
    {flag:'FROM',description:'Imagen base para la construcción (obligatorio, debe ser la primera instrucción)'},
    {flag:'RUN',description:'Ejecuta un comando durante la construcción'},
    {flag:'COPY',description:'Copia archivos del host al contenedor'},
    {flag:'ADD',description:'Similar a COPY pero soporta URLs y archivos comprimidos'},
    {flag:'CMD',description:'Comando por defecto al ejecutar el contenedor (puede ser sobreescrito)'},
    {flag:'ENTRYPOINT',description:'Punto de entrada que no se puede sobreescribir fácilmente'},
    {flag:'ENV',description:'Establece variables de entorno'},
    {flag:'ARG',description:'Argumentos de construcción disponibles solo durante el build'},
    {flag:'EXPOSE',description:'Documenta puertos que el contenedor expone'},
    {flag:'WORKDIR',description:'Establece el directorio de trabajo'},
    {flag:'USER',description:'Establece el usuario para instrucciones siguientes y el contenedor'},
    {flag:'HEALTHCHECK',description:'Define un healthcheck para el contenedor'}
  ],
  [
    {desc:'Dockerfile básico para Node.js',cmd:'FROM node:20-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --only=production\nCOPY . .\nCMD ["node", "server.js"]'},
    {desc:'Multi-stage para Go',cmd:'FROM golang:1.21 AS builder\nWORKDIR /app\nCOPY . .\nRUN go build -o app\nFROM alpine:3.19\nCOPY --from=builder /app/app /app\nCMD ["/app"]'},
    {desc:'Dockerfile con healthcheck',cmd:'FROM nginx:alpine\nHEALTHCHECK --interval=30s CMD wget -qO- http://localhost/ || exit 1'}
  ],
  [
    {desc:'Dockerfile seguro con usuario no root',cmd:'FROM node:20-alpine\nRUN addgroup -S appgroup && adduser -S appuser -G appgroup\nUSER appuser\nWORKDIR /app\nCOPY --chown=appuser:appgroup . .\nCMD ["node", "server.js"]'}
  ],
  [
    {error:'COPY failed: no source files were specified',solution:'Verifica que los archivos existan en el contexto de construcción y en la ruta indicada.'},
    {error:'executable file not found',solution:'El comando o shell no se encuentra. Verifica la imagen base y las instrucciones RUN.'}
  ],
  ['Combina RUN instructions para reducir capas y tamaño de imagen','Usa multi-stage builds para separar build-time de runtime','Siempre usa un usuario no root en producción'],
  ['docker-build','docker-images','docker-run'],
  [
    {q:'¿CMD o ENTRYPOINT?',a:'CMD establece el comando por defecto que puede ser sobrescrito. ENTRYPOINT define el ejecutable principal que siempre se ejecuta.'},
    {q:'¿COPY o ADD?',a:'COPY es más explícito y seguro. ADD tiene funciones extra (URLs, extracción automática) que pueden causar sorpresas.'}
  ]
);

// 19. docker port
add('docker-port', 'docker port', 'Muestra los puertos expuestos de un contenedor.',
  'El comando <code>docker port</code> muestra los mapeos de puertos de un contenedor, indicando qué puertos del contenedor están expuestos hacia qué puertos del host.',
  'docker port CONTENEDOR [PUERTO[/PROTOCOLO]]',
  [
    {flag:'No tiene opciones adicionales',description:'Muestra los puertos expuestos del contenedor especificado'}
  ],
  [
    {desc:'Ver todos los puertos del contenedor',cmd:'docker port mi-contenedor'},
    {desc:'Ver mapeo de un puerto específico',cmd:'docker port mi-contenedor 80'},
    {desc:'Ver mapeo TCP',cmd:'docker port mi-contenedor 80/tcp'}
  ],
  [
    {desc:'Ver puertos de todos los contenedores',cmd:'for c in $(docker ps -q); do echo "=== $(docker inspect -f "{{.Name}}" $c) ==="; docker port $c; done'}
  ],
  [
    {error:'No such container',solution:'El contenedor no existe.'},
    {error:'No port information available',solution:'El contenedor no tiene puertos expuestos. Usa -p al crearlo.'}
  ],
  ['docker port es más rápido que docker inspect para ver mapeos','Útil para scripts que necesitan saber puertos dinámicos','Los puertos 0.0.0.0 significan escucha en todas las interfaces'],
  ['docker-inspect','docker-run','docker-ps'],
  [
    {q:'¿Cómo ver el puerto de un contenedor?',a:'docker port CONTENEDOR o docker inspect -f "{{json .NetworkSettings.Ports}}" CONTENEDOR'},
    {q:'¿Puerto 0.0.0.0:XXXX',a:'Significa que el contenedor escucha en todas las interfaces del host en el puerto mapeado.'}
  ]
);

// 20. docker cp
add('docker-cp', 'docker cp', 'Copia archivos entre el host y un contenedor.',
  'El comando <code>docker cp</code> permite copiar archivos y directorios entre el sistema de archivos del host y un contenedor. Funciona tanto con contenedores en ejecución como detenidos.',
  'docker cp CONTENEDOR:RUTA RUTA_HOST | RUTA_HOST CONTENEDOR:RUTA',
  [
    {flag:'-a, --archive',description:'Modo archivo (preserva UID/GID)'},
    {flag:'-L, --follow-link',description:'Sigue enlaces simbólicos en el host'}
  ],
  [
    {desc:'Copiar archivo del contenedor al host',cmd:'docker cp mi-contenedor:/var/log/app.log ./logs/'},
    {desc:'Copiar archivo del host al contenedor',cmd:'docker cp config.json mi-contenedor:/etc/app/'},
    {desc:'Copiar directorio del contenedor',cmd:'docker cp mi-contenedor:/var/www/html ./backup/'},
    {desc:'Copiar directorio al contenedor',cmd:'docker cp ./public mi-contenedor:/var/www/'}
  ],
  [
    {desc:'Copiar con preservación de permisos',cmd:'docker cp -a mi-contenedor:/data ./backup/'},
    {desc:'Copiar archivo de configuración al contenedor',cmd:'docker cp nginx.conf mi-contenedor:/etc/nginx/nginx.conf'}
  ],
  [
    {error:'No such container',solution:'El contenedor no existe.'},
    {error:'does not exist',solution:'La ruta de origen no existe en el contenedor o en el host.'}
  ],
  ['docker cp funciona con contenedores detenidos','No es ideal para datos en tiempo real, usa volúmenes','docker cp -a preserva permisos y propietario'],
  ['docker-volume','docker-run','docker-exec'],
  [
    {q:'¿docker cp o volumen?',a:'docker cp es para copias puntuales. Para datos persistentes usa volúmenes o bind mounts.'},
    {q:'¿Funciona con contenedores detenidos?',a:'Sí, docker cp funciona tanto con contenedores en ejecución como detenidos.'}
  ]
);

// 21. docker top
add('docker-top', 'docker top', 'Muestra los procesos dentro de un contenedor.',
  'El comando <code>docker top</code> muestra los procesos que se ejecutan dentro de un contenedor específico. Equivale a ejecutar ps dentro del contenedor con los procesos del host visibles.',
  'docker top CONTENEDOR [OPCIONES_PS]',
  [
    {flag:'No tiene opciones propias',description:'Acepta las opciones del comando ps del sistema'}
  ],
  [
    {desc:'Ver procesos del contenedor',cmd:'docker top mi-contenedor'},
    {desc:'Ver procesos con formato completo',cmd:'docker top mi-contenedor aux'},
    {desc:'Ver procesos en formato tree',cmd:'docker top mi-contenedor auxf'}
  ],
  [
    {desc:'Ver procesos con uso de CPU y memoria',cmd:'docker top mi-contenedor aux --sort=-pcpu'}
  ],
  [
    {error:'No such container',solution:'El contenedor no existe o no está en ejecución.'},
    {error:'not running',solution:'El contenedor no está ejecutándose. Inícialo con docker start.'}
  ],
  ['docker top es útil para verificar qué procesos corren dentro de un contenedor','Acepta las mismas opciones que ps del sistema huésped','Útil para diagnosticar uso de CPU y memoria de procesos internos'],
  ['docker-stats','docker-inspect','docker-exec'],
  [
    {q:'¿docker top o docker stats?',a:'docker top muestra los procesos (como ps). docker stats muestra uso de CPU, memoria y red en tiempo real.'}
  ]
);

// 22. docker stats
add('docker-stats', 'docker stats', 'Muestra estadísticas de uso de recursos de contenedores.',
  'El comando <code>docker stats</code> muestra un feed en tiempo real del consumo de recursos de todos o de contenedores específicos: CPU, memoria, red y disco.',
  'docker stats [CONTENEDOR...] [opciones]',
  [
    {flag:'-a, --all',description:'Muestra todos los contenedores (incluyendo detenidos)'},
    {flag:'--format FORMATO',description:'Formato de salida personalizado'},
    {flag:'--no-stream',description:'Captura una sola muestra sin streaming'},
    {flag:'--no-trunc',description:'No trunca los nombres de contenedor'}
  ],
  [
    {desc:'Estadísticas de todos los contenedores',cmd:'docker stats'},
    {desc:'Estadísticas de un contenedor específico',cmd:'docker stats mi-contenedor'},
    {desc:'Captura única sin streaming',cmd:'docker stats --no-stream'},
    {desc:'Múltiples contenedores',cmd:'docker stats cont1 cont2 cont3'}
  ],
  [
    {desc:'Formato personalizado para monitoreo',cmd:'docker stats --no-stream --format "table {{.Name}}\t{{.CPUPerc}}\t{{.MemUsage}}\t{{.NetIO}}"'},
    {desc:'Verificar si un contenedor usa demasiada memoria',cmd:'docker stats --no-stream --format "{{.Name}}: {{.MemPerc}}" | sort -k2 -rn'}
  ],
  [
    {error:'No running containers found',solution:'No hay contenedores en ejecución. Inicia algunos con docker run -d.'}
  ],
  ['docker stats --no-stream es útil para scripting y monitoreo','Útil para identificar contenedores con consumo excesivo de recursos','Los datos se actualizan cada segundo por defecto'],
  ['docker-top','docker-inspect','docker-ps'],
  [
    {q:'¿Cómo monitorear contenedores en producción?',a:'docker stats --no-stream o integra herramientas como Prometheus + cAdvisor para dashboards.'}
  ]
);

// 23. docker wait
add('docker-wait', 'docker wait', 'Bloquea hasta que un contenedor se detenga y retorna su código de salida.',
  'El comando <code>docker wait</code> bloquea la ejecución hasta que uno o más contenedores se detengan y retorna el código de salida del último. Es útil en scripts para sincronizar operaciones.',
  'docker wait CONTENEDOR...',
  [
    {flag:'No tiene opciones adicionales',description:'Espera a que todos los contenedores especificados se detengan'}
  ],
  [
    {desc:'Esperar a que un contenedor termine',cmd:'docker wait mi-contenedor'},
    {desc:'Esperar varios contenedores',cmd:'docker wait cont1 cont2 cont3'},
    {desc:'Usar el código de salida en script',cmd:'docker wait mi-contenedor && echo "Éxito" || echo "Falló"'}
  ],
  [
    {desc:'Ejecutar secuencialmente con wait',cmd:'docker run -d --name paso1 alpine sleep 5 && docker wait paso1 && docker run --rm --name paso2 alpine echo "Paso 2 completado"'}
  ],
  [
    {error:'No such container',solution:'El contenedor no existe. Verifica con docker ps -a.'}
  ],
  ['docker wait retorna el código de salida del contenedor','Útil para sincronizar contenedores en pipelines CI/CD','No consuma recursos del CPU mientras espera'],
  ['docker-start','docker-stop','docker-run'],
  [
    {q:'¿Qué retorna docker wait?',a:'Retorna el código de salida (exit code) del contenedor. 0 = éxito, otro valor = error.'}
  ]
);

// 24. docker commit
add('docker-commit', 'docker commit', 'Crea una imagen a partir de un contenedor modificado.',
  'El comando <code>docker commit</code> crea una nueva imagen a partir de los cambios realizados en un contenedor existente. Captura el estado actual del sistema de archivos y las configuraciones del contenedor.',
  'docker commit [opciones] CONTENEDOR IMAGEN[:TAG]',
  [
    {flag:'-m, --message MENSAJE',description:'Mensaje de commit descriptivo'},
    {flag:'-a, --author AUTOR',description:'Autor del cambio'},
    {flag:'-p, --pause',description:'Pausa el contenedor durante el commit (por defecto true)'}
  ],
  [
    {desc:'Crear imagen desde un contenedor',cmd:'docker commit mi-contenedor nueva-imagen:1.0'},
    {desc:'Crear con mensaje descriptivo',cmd:'docker commit -m "Configuración inicial" mi-contenedor app:v1'},
    {desc:'Crear con autor',cmd:'docker commit -a "Juan" -m "Fix DB config" mi-contenedor app:v2'}
  ],
  [
    {desc:'Crear imagen y subirla',cmd:'docker commit mi-contenedor usuario/app:v1 && docker push usuario/app:v1'}
  ],
  [
    {error:'No such container',solution:'El contenedor no existe.'},
    {error:'can not commit to a stopped container',solution:'El contenedor está detenido. docker commit funciona con contenedores detenidos, pero verifica el estado.'}
  ],
  ['docker commit es útil para snapshots rápidos, no para builds en producción','Prefiere Dockerfiles para builds reproducibles','docker commit es como un "git commit" pero para contenedores'],
  ['docker-build','docker-images','docker-push'],
  [
    {q:'¿docker commit o docker build?',a:'docker build con Dockerfile es reproducible y versionable. docker commit es rápido pero manual y no es trazable.'}
  ]
);

// 25. docker tag
add('docker-tag', 'docker tag', 'Crea una nueva etiqueta (tag) para una imagen.',
  'El comando <code>docker tag</code> crea un alias o nueva referencia para una imagen existente. Es necesario antes de push para indicar el destino del registro.',
  'docker tag IMAGEN_ORIGEN IMAGEN_DESTINO',
  [
    {flag:'No tiene opciones adicionales',description:'Crea una referencia adicional a la imagen'}
  ],
  [
    {desc:'Etiquetar imagen para Docker Hub',cmd:'docker tag mi-app:local usuario/mi-app:latest'},
    {desc:'Etiquetar para registry privado',cmd:'docker tag mi-app registry.ejemplo.com/proyecto/app:1.0'},
    {desc:'Crear tag de versión',cmd:'docker tag mi-app:latest mi-app:1.0.0'},
    {desc:'Etiquetar con SHA',cmd:'docker tag mi-app:latest mi-app:abc123'}
  ],
  [
    {desc:'Tag y push',cmd:'docker tag mi-app:local usuario/mi-app:v1 && docker push usuario/mi-app:v1'}
  ],
  [
    {error:'No such image',solution:'La imagen origen no existe. Verifica con docker images.'}
  ],
  ['docker tag no crea una imagen nueva, solo una referencia','Necesitas tag antes de push para registrios externos','Puedes tener múltiples tags apuntando a la misma imagen'],
  ['docker-push','docker-pull','docker-images'],
  [
    {q:'¿Qué es un tag?',a:'Es una etiqueta que apunta a una imagen específica. Por ejemplo nginx:1.25-alpine es la imagen nginx con tag 1.25-alpine.'}
  ]
);

// 26. docker info
add('docker-info', 'docker info', 'Muestra información del sistema de Docker.',
  'El comando <code>docker info</code> muestra información amplia sobre la configuración del daemon de Docker, incluyendo versión, kernel, drivers de almacenamiento y red, número de contenedores e imágenes.',
  'docker info',
  [
    {flag:'-f, --format FORMATO',description:'Formato de salida personalizado'}
  ],
  [
    {desc:'Ver información del sistema Docker',cmd:'docker info'},
    {desc:'Ver número de contenedores',cmd:'docker info --format "{{.Containers}} contenedores, {{.ContainersRunning}} ejecutándose"'},
    {desc:'Ver driver de almacenamiento',cmd:'docker info --format "Driver: {{.Driver}}"'}
  ],
  [
    {desc:'Verificar si Docker está corriendo',cmd:'docker info >/dev/null 2>&1 && echo "Docker OK" || echo "Docker no disponible"'}
  ],
  [
    {error:'Cannot connect to the Docker daemon',solution:'El daemon de Docker no está corriendo. Inicia Docker Desktop o systemctl start docker.'}
  ],
  ['docker info es útil para diagnosticar problemas de Docker','Muestra el driver de almacenamiento y la ubicación de datos','Útil para verificar la versión y configuración del sistema'],
  ['docker-system-df','docker-version','docker-inspect'],
  [
    {q:'¿Qué información muestra docker info?',a:'Versión, kernel, arquitectura, número de contenedores/imágenes, drivers de storage y logging, memoria y CPU del host.'}
  ]
);

// 27. docker system df
add('docker-system-df', 'docker system df', 'Muestra el uso de espacio en disco por Docker.',
  'El comando <code>docker system df</code> muestra cuánto espacio están usando las imágenes, contenedores y volúmenes de Docker en el sistema. Es la primera herramienta para diagnosticar problemas de espacio.',
  'docker system df [opciones]',
  [
    {flag:'-v, --verbose',description:'Muestra información detallada de cada elemento'}
  ],
  [
    {desc:'Ver resumen de uso de espacio',cmd:'docker system df'},
    {desc:'Ver uso detallado',cmd:'docker system df -v'},
    {desc:'Ver uso de imágenes',cmd:'docker system df -v --filter type=image'}
  ],
  [
    {desc:'Limpiar espacio después de revisar',cmd:'docker system prune -f && docker volume prune -f'}
  ],
  [
    {error:'Cannot connect to the Docker daemon',solution:'El daemon de Docker no está corriendo.'}
  ],
  ['Revisa docker system df antes de ejecutar docker system prune','El espacio reclaimable es lo que se liberaría al hacer prune','Útil para diagnóstico en servidores con disco limitado'],
  ['docker-system-prune','docker-info','docker-images'],
  [
    {q:'¿Qué significa "reclaimable"?',a:'Es el espacio que se puede liberar ejecutando docker system prune o docker volume prune.'}
  ]
);

// 28. docker system prune
add('docker-system-prune', 'docker system prune', 'Elimina todos los datos no utilizados de Docker.',
  'El comando <code>docker system prune</code> elimina contenedores detenidos, redes sin uso, imágenes dangling y caché de construcción. Con --all elimina también las imágenes sin uso. Es la herramienta principal para liberar espacio.',
  'docker system prune [opciones]',
  [
    {flag:'-a, --all',description:'Elimina también imágenes sin uso (no solo dangling)'},
    {flag:'--volumes',description:'Elimina también volúmenes huérfanos'},
    {flag:'-f, --force',description:'No pide confirmación'},
    {flag:'--filter FILTRO',description:'Filtra por condiciones'}
  ],
  [
    {desc:'Limpieza básica',cmd:'docker system prune'},
    {desc:'Limpieza completa',cmd:'docker system prune -a'},
    {desc:'Limpieza completa con volúmenes',cmd:'docker system prune -a --volumes'},
    {desc:'Sin confirmación',cmd:'docker system prune -f'}
  ],
  [
    {desc:'Limpieza con filtro de tiempo',cmd:'docker system prune --filter "until=24h"'},
    {desc:'Limpieza periódica en cron',cmd:'0 3 * * * docker system prune -f --filter "until=48h"'  }
  ],
  [
    {error:'Cannot connect to the Docker daemon',solution:'El daemon de Docker no está corriendo.'}
  ],
  ['Siempre ejecuta docker system df antes para ver qué se va a eliminar','docker system prune -a es agresivo, elimina todas las imágenes no en uso','Configura un cron para limpieza automática periódica'],
  ['docker-system-df','docker-images','docker-volume'],
  [
    {q:'¿Es seguro ejecutar docker system prune?',a:'Sí, pero asegúrate de no tener contenedores o imágenes importantes sin uso. Revisa con docker system df primero.'},
    {q:'¿Cuánto espacio se libera?',a:'Depende de tu uso. docker system df -v te muestra exactamente cuánto reclaimable hay.'}
  ]
);

// 29. docker login
add('docker-login', 'docker login', 'Autentica en un registro de imágenes de Docker.',
  'El comando <code>docker login</code> autentica al usuario en un registro de imágenes (registry). La autenticación se almacena localmente para futuras operaciones de pull y push.',
  'docker login [REGISTRO] [opciones]',
  [
    {flag:'-u, --username USUARIO',description:'Nombre de usuario'},
    {flag:'-p, --password PASS',description:'Contraseña (no recomendado, usa stdin)'},
    {flag:'--password-stdin',description:'Lee la contraseña desde stdin'}
  ],
  [
    {desc:'Iniciar sesión en Docker Hub',cmd:'docker login'},
    {desc:'Iniciar sesión con usuario específico',cmd:'docker login -u mi-usuario'},
    {desc:'Login en registry privado',cmd:'docker login registry.miempresa.com'},
    {desc:'Login con contraseña por stdin',cmd:'echo "$TOKEN" | docker login -u usuario --password-stdin registry.ejemplo.com'}
  ],
  [
    {desc:'Login con token de acceso (GitHub)',cmd:'echo $GITHUB_TOKEN | docker login ghcr.io -u GITHUB_USER --password-stdin'},
    {desc:'Cerrar sesión',cmd:'docker logout'}
  ],
  [
    {error:'unauthorized: incorrect username or password',solution:'Credenciales incorrectas. Verifica usuario y contraseña.'},
    {error:'Error response from daemon: unauthorized',solution:'El token puede haber expirado. Genera uno nuevo en el registry.'}
  ],
  ['Nunca uses -p para contraseñas en scripts, usa --password-stdin','Docker Hub tiene límites de descarga para usuarios anónimos','docker logout elimina las credenciales almacenadas'],
  ['docker-push','docker-pull','docker-tag'],
  [
    {q:'¿Dónde se guardan las credenciales?',a:'En ~/.docker/config.json. Nunca compartas este archivo.'},
    {q:'¿Cómo autenticarse con tokens?',a:'echo TOKEN | docker login -u USUARIO --password-stdin REGISTRO. Más seguro que usar -p.'}
  ]
);

// 30. docker export
add('docker-export', 'docker export', 'Exporta el sistema de archivos de un contenedor como tarball.',
  'El comando <code>docker export</code> exporta el contenido del sistema de archivos de un contenedor como un archivo tar. A diferencia de docker save, exporta el contenido del contenedor, no la imagen.',
  'docker export CONTENEDOR > archivo.tar',
  [
    {flag:'-o, --output ARCHIVO',description:'Especifica el archivo de salida'}
  ],
  [
    {desc:'Exportar contenedor a archivo',cmd:'docker export mi-contenedor > contenedor.tar'},
    {desc:'Exportar con -o',cmd:'docker export -o contenedor.tar mi-contenedor'},
    {desc:'Exportar y comprimir',cmd:'docker export mi-contenedor | gzip > contenedor.tar.gz'},
    {desc:'Exportar y crear imagen',cmd:'docker export mi-contenedor | docker import - nueva-imagen:v1'}
  ],
  [
    {desc:'Exportar y reconstruir como imagen',cmd:'docker export mi-contenedor | docker import -mi-app:backup && docker tag mi-app:backup usuario/mi-app:backup'},
    {desc:'Exportar solo archivos específicos',cmd:'docker export mi-contenedor | tar -xf - -C /destino ./ruta/archivo.txt'}
  ],
  [
    {error:'No such container',solution:'El contenedor no existe.'},
    {error:'Container not running',solution:'docker export funciona con contenedores detenidos o en ejecución.'}
  ],
  ['docker export crea un tar sin capas ni metadata de Docker','docker export contenedor | docker import crea una imagen nueva','docker save es mejor para preservar la estructura de capas de la imagen'],
  ['docker-commit','docker-save','docker-load'],
  [
    {q:'¿docker export o docker save?',a:'docker save preserva la imagen completa con capas (para imágenes). docker export exporta el filesystem del contenedor (sin capas ni metadata Docker).'},
    {q:'¿Cómo importar un export?',a:'docker export CONT | docker import - nueva-imagen:tag. Crea una imagen con una sola capa.'}
  ]
);

// Write the complete file
fs.writeFileSync('C:/Users/Admon/Desktop/technology_stack/data/cheatsheets/docker.json', JSON.stringify(data, null, 2));
console.log('Written ' + Object.keys(data).length + ' Docker cheatsheet entries');
