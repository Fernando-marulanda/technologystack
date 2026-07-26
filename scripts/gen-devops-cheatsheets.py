import json

ICON = '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>'
SVG = f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">{ICON}</svg>'

data = {}


def add(
    id, title, desc, intro, syntax, opts, basic, adv, errors, practices, related, faq
):
    data[id] = {
        "id": id,
        "title": title,
        "description": desc,
        "category": "DevOps",
        "icon": SVG,
        "introduction": intro,
        "syntax": syntax,
        "options": opts,
        "basicExamples": basic,
        "advancedExamples": adv,
        "commonErrors": errors,
        "bestPractices": practices,
        "relatedCommands": related,
        "resources": [
            {"title": "Documentación", "href": "https://kubernetes.io/docs/home/"}
        ],
        "faq": faq,
    }


entries = [
    (
        "devops-kubectl",
        "kubectl",
        "CLI principal para interactuar con clusters de Kubernetes.",
        "kubectl es la herramienta de línea de comandos para ejecutar comandos en clusters de Kubernetes. Permite desplegar, inspeccionar y gestionar recursos del clúster.",
        "kubectl [comando] [tipo] [nombre] [opciones]",
        [
            {"flag": "-n NAMESPACE", "description": "Especificar namespace"},
            {"flag": "-o yaml|json|wide", "description": "Formato de salida"},
            {"flag": "-f FILE", "description": "Recurso desde archivo"},
            {"flag": "--all-namespaces", "description": "Todos los namespaces"},
            {"flag": "-l KEY=VAL", "description": "Filtrar por labels"},
            {"flag": "--context CTX", "description": "Usar contexto específico"},
        ],
        [
            {
                "cmd": "kubectl get pods",
                "description": "Lista pods en el namespace actual",
            },
            {
                "cmd": "kubectl get nodes -o wide",
                "description": "Lista nodos con información extendida",
            },
        ],
        [
            {
                "cmd": "kubectl get pods --all-namespaces -o wide | grep Running",
                "description": "Muestra todos los pods en ejecución en todos los namespaces",
            },
        ],
        [
            {
                "error": "Connection refused",
                "solution": "Verifica que el clúster está accesible y kubeconfig configurado.",
            },
            {
                "error": "Unauthorized",
                "solution": "Renueva tokens o verifica permisos RBAC.",
            },
        ],
        [
            "Usa alias: alias k=kubectl",
            "Configura completado de shell con kubectl completion",
            "Revisa kubectl config view para ver la configuración actual",
        ],
        ["devops-kubectl-get", "devops-helm"],
        [
            {
                "q": "¿Cómo configurar kubectl?",
                "a": "Usa 'cp config' para copiar kubeconfig, o 'kubectl config set-cluster' para configurar manualmente.",
            },
        ],
    ),
    (
        "devops-kubectl-get",
        "kubectl get",
        "Lista recursos de Kubernetes.",
        "El subcomando get muestra uno o múltiples recursos. Es el comando más usado para inspeccionar el estado del clúster.",
        "kubectl get [tipo] [nombre] [opciones]",
        [
            {"flag": "-o wide", "description": "Información extendida"},
            {"flag": "-o yaml", "description": "Salida en formato YAML"},
            {"flag": "-o json", "description": "Salida en formato JSON"},
            {"flag": "--watch", "description": "Monitorea cambios en tiempo real"},
            {"flag": "--sort-by", "description": "Ordenar por campo específico"},
            {"flag": "-l selector", "description": "Filtrar por label selector"},
        ],
        [
            {"cmd": "kubectl get pods", "description": "Lista todos los pods"},
            {
                "cmd": "kubectl get svc --all-namespaces",
                "description": "Lista servicios de todos los namespaces",
            },
            {
                "cmd": "kubectl get events --sort-by=.metadata.creationTimestamp",
                "description": "Muestra eventos ordenados por fecha",
            },
        ],
        [
            {
                "cmd": "kubectl get pods -o jsonpath='{.items[*].metadata.name}'",
                "description": "Extrae solo nombres de pods usando jsonpath",
            },
        ],
        [
            {
                "error": "No resources found",
                "solution": "Verifica el namespace con -n o --all-namespaces.",
            },
        ],
        [
            "Aprende los tipos de recursos: pods, svc, deploy, cm, secrets",
            "Usa -o wide para ver IPs y nodos rápidamente",
            "Combina con --watch para monitoreo en tiempo real",
        ],
        ["devops-kubectl", "devops-kubectl-logs"],
        [],
    ),
    (
        "devops-kubectl-apply",
        "kubectl apply",
        "Aplica cambios a un recurso desde un archivo YAML/JSON.",
        "Apply es idempotente: puede ejecutarse múltiples veces sin efectos secundarios. Crea recursos si no existen, actualiza si existen con diferencias.",
        "kubectl apply -f FILE [opciones]",
        [
            {"flag": "-f FILE", "description": "Archivo YAML/JSON con el recurso"},
            {"flag": "-k DIR", "description": "Directorio con kustomization"},
            {"flag": "--dry-run=client", "description": "Simula sin aplicar"},
            {"flag": "-R", "description": "Busca recursivamente en directorios"},
            {
                "flag": "--force-conflicts",
                "description": "Resuelve conflictos de campo",
            },
        ],
        [
            {
                "cmd": "kubectl apply -f deployment.yaml",
                "description": "Aplica un manifiesto de deployment",
            },
            {
                "cmd": "kubectl apply -f ./k8s/",
                "description": "Aplica todos los YAMLs de un directorio",
            },
        ],
        [
            {
                "cmd": "kubectl diff -f deployment.yaml && kubectl apply -f deployment.yaml",
                "description": "Muestra diferencias antes de aplicar",
            },
        ],
        [
            {
                "error": "Conflict",
                "solution": "Usa --force-conflicts o --server-side para resolver.",
            },
            {
                "error": "NotFound",
                "solution": "Verifica la API version y kind del recurso.",
            },
        ],
        [
            "Siempre usa --dry-run=client primero para verificar",
            "Combina con kubectl diff para ver cambios",
            "Usa kubectl apply -k para kustomize",
        ],
        ["devops-kubectl", "devops-yaml-k8s"],
        [],
    ),
    (
        "devops-kubectl-delete",
        "kubectl delete",
        "Elimina recursos de Kubernetes.",
        "Delete remueve recursos del clúster. Puede eliminar por nombre, archivo YAML o selectores de labels.",
        "kubectl delete [tipo] [nombre|f FILE] [opciones]",
        [
            {
                "flag": "-f FILE",
                "description": "Eliminar recursos definidos en archivo",
            },
            {"flag": "--all", "description": "Eliminar todos los recursos del tipo"},
            {"flag": "--grace-period=0", "description": "Forzar eliminación inmediata"},
            {"flag": "--force", "description": "Forzar eliminación del servidor"},
            {"flag": "-l selector", "description": "Eliminar por label selector"},
        ],
        [
            {
                "cmd": "kubectl delete pod mypod",
                "description": "Elimina un pod específico",
            },
            {
                "cmd": "kubectl delete -f deployment.yaml",
                "description": "Elimina recursos del manifiesto",
            },
        ],
        [
            {
                "cmd": "kubectl delete pods --all -n test-ns",
                "description": "Elimina todos los pods de un namespace",
            },
        ],
        [
            {
                "error": "Terminating forever",
                "solution": "Usa --grace-period=0 --force para forzar.",
            },
        ],
        [
            "Verifica antes con kubectl get",
            "Usa --dry-run=client para probar",
            "Los pods en Terminating pueden necesitar force delete",
        ],
        ["devops-kubectl", "devops-kubectl-apply"],
        [],
    ),
    (
        "devops-kubectl-exec",
        "kubectl exec",
        "Ejecuta un comando en un contenedor dentro de un pod.",
        "Permite ejecutar comandos interactivos o puntuales dentro de contenedores en pods, útil para debugging y mantenimiento.",
        "kubectl exec [pod] -- [comando] [opciones]",
        [
            {"flag": "-it", "description": "Modo interactivo con TTY"},
            {
                "flag": "-c CONTAINER",
                "description": "Especificar contenedor en pod multi-container",
            },
            {"flag": "--namespace NS", "description": "Especificar namespace"},
        ],
        [
            {
                "cmd": "kubectl exec mypod -- ls /app",
                "description": "Ejecuta ls dentro del pod",
            },
            {
                "cmd": "kubectl exec -it mypod -- /bin/bash",
                "description": "Shell interactivo en el pod",
            },
        ],
        [
            {
                "cmd": "kubectl exec -it mypod -c sidecar -- sh",
                "description": "Shell en un contenedor específico de un pod multi-container",
            },
        ],
        [
            {
                "error": "Pod not found",
                "solution": "Verifica el nombre exacto con kubectl get pods.",
            },
            {
                "error": "Container not found",
                "solution": "Usa -c para especificar el contenedor correcto.",
            },
        ],
        [
            "Prefiere kubectl debug para pods sin shell",
            "Usa kubectl cp para transferir archivos",
            "Evita shells en pods de producción",
        ],
        ["devops-kubectl-logs", "devops-kubectl"],
        [],
    ),
    (
        "devops-kubectl-logs",
        "kubectl logs",
        "Muestra los logs de un contenedor en un pod.",
        "Permite ver la salida estándar y errores de contenedores. Esencial para debugging y monitoreo de aplicaciones en Kubernetes.",
        "kubectl logs [pod] [opciones]",
        [
            {"flag": "-f", "description": "Sigue los logs en tiempo real (tail -f)"},
            {"flag": "-c CONTAINER", "description": "Especificar contenedor"},
            {"flag": "--tail N", "description": "Últimas N líneas"},
            {
                "flag": "--since DURATION",
                "description": "Logs desde hace (1h, 5m, etc)",
            },
            {"flag": "-p", "description": "Logs del contenedor anterior (crashed)"},
            {"flag": "--timestamps", "description": "Muestra timestamps"},
        ],
        [
            {"cmd": "kubectl logs mypod", "description": "Muestra logs del pod"},
            {
                "cmd": "kubectl logs -f mypod --tail=100",
                "description": "Sigue los últimos 100 logs",
            },
        ],
        [
            {
                "cmd": "kubectl logs mydeploy-xxxxx -c istio-proxy --since=1h",
                "description": "Logs de un sidecar específico en las última hora",
            },
        ],
        [
            {
                "error": "Waiting for pod",
                "solution": "El pod puede estar en Init, espera o verifica init containers.",
            },
            {
                "error": "No logs",
                "solution": "Verifica que el contenedor genera salida en stdout/stderr.",
            },
        ],
        [
            "Usa --tail para logs recientes en pods antiguos",
            "Combina con kubectl describe para entender problemas",
            "Usa kubectl logs -p para ver logs de contenedores que fallaron",
        ],
        ["devops-kubectl", "devops-kubectl-exec"],
        [],
    ),
    (
        "devops-kubectl-port-forward",
        "kubectl port-forward",
        "Reenvía puertos desde un pod a tu máquina local.",
        "Establece un túnel TCP desde tu máquina local hacia un pod o servicio del clúster, permitiendo acceder a servicios internos durante desarrollo.",
        "kubectl port-forward [pod/svc] LOCAL:REMOTE [opciones]",
        [
            {
                "flag": "--address IP",
                "description": "IP de escucha (default: localhost)",
            },
            {"flag": "-n NAMESPACE", "description": "Namespace del pod/servicio"},
        ],
        [
            {
                "cmd": "kubectl port-forward mypod 8080:80",
                "description": "Puerto 8080 local → 80 del pod",
            },
            {
                "cmd": "kubectl port-forward svc/mysvc 8080:80",
                "description": "Puerto 8080 local → 80 del servicio",
            },
        ],
        [
            {
                "cmd": "kubectl port-forward --address 0.0.0.0 mypod 8080:80",
                "description": "Escucha en todas las interfaces para acceso externo",
            },
        ],
        [
            {
                "error": "Address already in use",
                "solution": "Cambia el puerto local o mata el proceso que lo usa.",
            },
        ],
        [
            "Útil para debugging local de servicios",
            "No funciona bien en producción, usa Ingress en su lugar",
            "Puertos <1024 requieren sudo en Linux/Mac",
        ],
        ["devops-kubectl", "devops-ingress"],
        [],
    ),
    (
        "devops-kubectl-config",
        "kubectl config",
        "Gestiona la configuración de acceso a clusters de Kubernetes.",
        "Permite ver, cambiar y gestionar el kubeconfig que define cómo kubectl se conecta a los clusters.",
        "kubectl config [subcomando] [opciones]",
        [
            {"flag": "current-context", "description": "Muestra el contexto activo"},
            {"flag": "get-contexts", "description": "Lista todos los contextos"},
            {"flag": "use-context CTX", "description": "Cambia de contexto"},
            {"flag": "set-context", "description": "Crea/modifica un contexto"},
            {"flag": "view", "description": "Muestra la configuración completa"},
            {"flag": "set-cluster", "description": "Configura un cluster"},
        ],
        [
            {
                "cmd": "kubectl config get-contexts",
                "description": "Lista todos los contextos disponibles",
            },
            {
                "cmd": "kubectl config use-context prod-cluster",
                "description": "Cambia al contexto de producción",
            },
        ],
        [
            {
                "cmd": "kubectl config view --minify --output jsonpath='{.clusters[*].name}'",
                "description": "Muestra solo los nombres de clusters configurados",
            },
        ],
        [
            {
                "error": "No context selected",
                "solution": "Configura un contexto con use-context o set-context.",
            },
        ],
        [
            "Usa contextos separados para dev/staging/prod",
            "Nombra los contextos descriptivamente",
            "Usa kubectx para cambiar contextos más fácilmente",
        ],
        ["devops-kubectl", "devops-helm"],
        [],
    ),
    (
        "devops-helm",
        "Helm",
        "Gestor de paquetes para Kubernetes (charts).",
        "Helm es el gestor de paquetes de Kubernetes, similar a apt/yum. Permite definir, instalar y gestionar aplicaciones complejas como charts reutilizables.",
        "helm [comando] [CHART] [opciones]",
        [
            {"flag": "install", "description": "Instala un chart"},
            {"flag": "upgrade", "description": "Actualiza una instalación"},
            {"flag": "uninstall", "description": "Desinstala una release"},
            {"flag": "list", "description": "Lista releases"},
            {"flag": "search", "description": "Busca charts en repos"},
            {"flag": "-n NS", "description": "Namespace"},
            {
                "flag": "-f values.yaml",
                "description": "Archivo de valores personalizado",
            },
            {"flag": "--dry-run", "description": "Simula sin instalar"},
        ],
        [
            {
                "cmd": "helm repo add bitnami https://charts.bitnami.com/bitnami",
                "description": "Agrega repositorio de charts",
            },
            {
                "cmd": "helm install my-release bitnami/nginx",
                "description": "Instala nginx desde Bitnami",
            },
        ],
        [
            {
                "cmd": "helm install my-release bitnami/nginx -f custom-values.yaml --set replicaCount=3",
                "description": "Instala con valores personalizados",
            },
        ],
        [
            {
                "error": "repo not found",
                "solution": "Ejecuta helm repo update o agrega el repo.",
            },
            {
                "error": "release already exists",
                "solution": "Usa upgrade en lugar de install.",
            },
        ],
        [
            "Siempre usa --dry-run antes de instalar en producción",
            "Mantén repos actualizados con helm repo update",
            "Usa values.yaml para configuración personalizada",
        ],
        ["devops-kubectl", "devops-helm-install"],
        [],
    ),
    (
        "devops-helm-install",
        "helm install",
        "Instala un chart de Helm en el clúster.",
        "Crea una release de Helm instalando un chart con los valores especificados. Cada instalación crea un recurso release en el clúster.",
        "helm install [RELEASE] [CHART] [opciones]",
        [
            {
                "flag": "-f values.yaml",
                "description": "Archivo de valores personalizados",
            },
            {
                "flag": "--set key=value",
                "description": "Sobrescribe valores individuales",
            },
            {"flag": "-n NS", "description": "Namespace destino"},
            {"flag": "--dry-run", "description": "Simula sin instalar"},
            {"flag": "--wait", "description": "Espera a que los recursos estén listos"},
            {"flag": "--timeout", "description": "Timeout de espera"},
        ],
        [
            {
                "cmd": "helm install my-nginx bitnami/nginx",
                "description": "Instala nginx con valores por defecto",
            },
            {
                "cmd": "helm install my-redis bitnami/redis --set auth.password=mypass",
                "description": "Instala Redis con contraseña personalizada",
            },
        ],
        [
            {
                "cmd": "helm install my-app ./local-chart -f values-prod.yaml --namespace production --create-namespace",
                "description": "Instala desde chart local con values de producción",
            },
        ],
        [
            {
                "error": "release already exists",
                "solution": "Usa helm upgrade o desinstala primero con helm uninstall.",
            },
        ],
        [
            "Siempre usa --dry-run primero",
            "Usa --create-namespace si el namespace no existe",
            "Documenta los valores personalizados",
        ],
        ["devops-helm", "devops-helm-template"],
        [],
    ),
    (
        "devops-helm-template",
        "helm template",
        "Renderiza plantillas de Helm localmente sin instalar.",
        "Genera los manifiestos YAML resultantes de las plantillas de un chart, permitiendo revisar los recursos que serían creados antes de instalar.",
        "helm template [RELEASE] [CHART] [opciones]",
        [
            {
                "flag": "-f values.yaml",
                "description": "Archivo de valores personalizados",
            },
            {"flag": "--set key=value", "description": "Sobrescribe valores"},
            {
                "flag": "--show-only",
                "description": "Muestra solo plantillas específicas",
            },
            {"flag": "--debug", "description": "Muestra valores resueltos"},
        ],
        [
            {
                "cmd": "helm template my-release bitnami/nginx",
                "description": "Renderiza el chart con valores por defecto",
            },
            {
                "cmd": "helm template my-release ./my-chart -f values.yaml | kubectl apply -f -",
                "description": "Renderiza y aplica directamente",
            },
        ],
        [
            {
                "cmd": "helm template my-release bitnami/nginx --debug | head -100",
                "description": "Muestra valores y plantillas renderizadas para debugging",
            },
        ],
        [
            {
                "error": "template error",
                "solution": "Verifica la sintaxis de plantillas Go y los valores.",
            },
        ],
        [
            "Útil para CI/CD y revisiones de seguridad",
            "Combina con kubectl apply para gestión GitOps",
            "Usa --debug para ver todos los valores resueltos",
        ],
        ["devops-helm", "devops-yaml-k8s"],
        [],
    ),
    (
        "devops-yaml-k8s",
        "YAML en Kubernetes",
        "Formato de manifiestos para definir recursos de Kubernetes.",
        "Kubernetes utiliza archivos YAML para definir todos los recursos: pods, deployments, services, etc. Cada manifiesto incluye apiVersion, kind, metadata y spec.",
        "Estructura básica de un manifiesto YAML de K8s",
        [
            {"flag": "apiVersion", "description": "Versión de la API de K8s"},
            {"flag": "kind", "description": "Tipo de recurso (Pod, Deployment, etc.)"},
            {"flag": "metadata", "description": "Nombre, labels, namespace"},
            {"flag": "spec", "description": "Especificación del recurso"},
            {
                "flag": "status",
                "description": "Estado (solo lectura, gestionado por K8s)",
            },
        ],
        [
            {
                "cmd": "apiVersion: v1\nkind: Pod\nmetadata:\n  name: mypod\nspec:\n  containers:\n  - name: nginx\n    image: nginx:1.21",
                "description": "Pod básico con nginx",
            },
            {
                "cmd": "kubectl apply -f resource.yaml",
                "description": "Aplica un manifiesto YAML",
            },
        ],
        [
            {
                "cmd": "cat <<EOF | kubectl apply -f -\napiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: myapp\nspec:\n  replicas: 3\n  selector:\n    matchLabels:\n      app: myapp\n  template:\n    metadata:\n      labels:\n        app: myapp\n    spec:\n      containers:\n      - name: app\n        image: myapp:latest\nEOF",
                "description": "Aplica un deployment directamente desde stdin",
            },
        ],
        [
            {
                "error": "YAML parse error",
                "solution": "Verifica indentación (2 espacios), no uses tabs.",
            },
            {
                "error": "required field missing",
                "solution": "Cada tipo de recurso campos obligatorios diferentes.",
            },
        ],
        [
            "Siempre usa 2 espacios para indentación",
            "Usa kubectl apply --dry-run=client para verificar",
            "Mantén manifiestos en control de versiones",
        ],
        ["devops-kubectl-apply", "devops-helm"],
        [],
    ),
    (
        "devops-pod",
        "Pod",
        "Unidad más pequeña desplegable en Kubernetes.",
        "Un Pod es la unidad atómica de despliegue en Kubernetes. Contiene uno o más contenedores que comparten red y almacenamiento. Los Pods raramente se crean directamente, se gestiona via Deployments.",
        "Recurso Pod en YAML",
        [
            {"flag": "containers[]", "description": "Lista de contenedores en el Pod"},
            {
                "flag": "restartPolicy",
                "description": "Política de reinicio: Always, OnFailure, Never",
            },
            {"flag": "volumes[]", "description": "Volúmenes adjuntos al Pod"},
            {"flag": "nodeSelector", "description": "Selecciona nodo específico"},
            {"flag": "affinity", "description": "Reglas de afinidad/anti-afinidad"},
            {"flag": "resources", "description": "Límites y requests de CPU/memoria"},
        ],
        [
            {
                "cmd": "kubectl run mypod --image=nginx --port=80",
                "description": "Crea un pod directamente con kubectl run",
            },
            {
                "cmd": "kubectl get pod mypod -o yaml",
                "description": "Muestra el YAML de un pod existente",
            },
        ],
        [
            {
                "cmd": "kubectl debug mypod -it --image=busybox",
                "description": "Crea un pod de debug temporal al lado del pod objetivo",
            },
        ],
        [
            {
                "error": "CrashLoopBackOff",
                "solution": "Revisa logs con kubectl logs, verifica imagen y comandos.",
            },
            {
                "error": "ImagePullBackOff",
                "solution": "Verifica nombre de imagen, permisos de registry.",
            },
        ],
        [
            "Prefiere Deployments sobre Pods directos",
            "Define requests y limits en todos los pods",
            "Usa labels para organizar y seleccionar pods",
        ],
        ["devops-deployment", "devops-kubectl-logs"],
        [],
    ),
    (
        "devops-deployment",
        "Deployment",
        "Gestiona despliegues replicados y actualizaciones de Pods.",
        "Deployment proporciona actualizaciones declarativas para Pods y Réplicas. Gestiona el ciclo de vida, escalado, y rollbacks de aplicaciones.",
        "Estructura de Deployment en YAML",
        [
            {"flag": "spec.replicas", "description": "Número de réplicas"},
            {"flag": "spec.selector", "description": "Labels para seleccionar Pods"},
            {
                "flag": "spec.strategy",
                "description": "Estrategia: RollingUpdate o Recreate",
            },
            {"flag": "spec.template", "description": "Plantilla del Pod"},
            {
                "flag": "--record",
                "description": "Graba comando en historial de revisiones",
            },
        ],
        [
            {
                "cmd": "kubectl create deployment myapp --image=nginx --replicas=3",
                "description": "Crea un deployment con 3 réplicas",
            },
            {
                "cmd": "kubectl scale deployment myapp --replicas=5",
                "description": "Escala el deployment a 5 réplicas",
            },
        ],
        [
            {
                "cmd": "kubectl rollout status deployment/myapp",
                "description": "Monitorea el estado del despliegue",
            },
            {
                "cmd": "kubectl rollout undo deployment/myapp --to-revision=2",
                "description": "Hace rollback a la revisión 2",
            },
        ],
        [
            {
                "error": "Unavailable replicas",
                "solution": "Verifica que los pods estén listos con kubectl get pods.",
            },
            {
                "error": "Rolling update stuck",
                "solution": "Revisa events con kubectl describe deployment.",
            },
        ],
        [
            "Usa rolling updates para disponibilidad continua",
            "Define readinessProbes para controlar el tráfico",
            "Graba revisiones con --record para rollback fácil",
        ],
        ["devops-pod", "devops-service"],
        [],
    ),
    (
        "devops-service",
        "Service",
        "Expone un conjunto de Pods como servicio de red.",
        "Service abstrae la red para un conjunto de Pods. Proporciona DNS, balanceo de carga y acceso estable sin importar los IPs de los Pods subyacentes.",
        "Tipos de Service: ClusterIP, NodePort, LoadBalancer, ExternalName",
        [
            {"flag": "ClusterIP", "description": "Acceso interno al clúster (default)"},
            {
                "flag": "NodePort",
                "description": "Expone en un puerto estático del nodo",
            },
            {
                "flag": "LoadBalancer",
                "description": "Carga equilibrada con cloud provider",
            },
            {"flag": "ExternalName", "description": "Alias DNS a un servicio externo"},
            {"flag": "spec.ports[]", "description": "Puertos a exponer"},
            {"flag": "spec.selector", "description": "Labels para seleccionar Pods"},
        ],
        [
            {
                "cmd": "kubectl expose deployment myapp --port=80 --type=LoadBalancer",
                "description": "Expone un deployment como LoadBalancer",
            },
            {
                "cmd": "kubectl get svc myapp -o yaml",
                "description": "Muestra la definición YAML del servicio",
            },
        ],
        [
            {
                "cmd": "kubectl port-forward svc/myapp 8080:80",
                "description": "Accede al servicio localmente mediante port-forward",
            },
        ],
        [
            {
                "error": "Endpoints empty",
                "solution": "Verifica que los pods tengan los labels correctos en spec.selector.",
            },
            {
                "error": "Pending LoadBalancer",
                "solution": "En clusters sin cloud provider, usa NodePort o MetalLB.",
            },
        ],
        [
            "Usa ClusterIP para servicios internos",
            "Prefiere Ingress sobre NodePort para acceso HTTP",
            "Documenta los puertos expuestos claramente",
        ],
        ["devops-deployment", "devops-ingress"],
        [],
    ),
    (
        "devops-ingress",
        "Ingress",
        "Gestiona acceso HTTP/HTTPS externo a servicios en el clúster.",
        "Ingress expone rutas HTTP y HTTPS desde fuera del clúster hacia servicios internos. Requiere un controlador Ingress (nginx, traefik, etc.).",
        "Recurso Ingress en YAML",
        [
            {
                "flag": "spec.ingressClassName",
                "description": "Controlador Ingress a usar",
            },
            {
                "flag": "spec.rules[]",
                "description": "Reglas de enrutamiento por host/path",
            },
            {"flag": "spec.tls[]", "description": "Configuración TLS/SSL"},
            {
                "flag": "annotations",
                "description": "Configuración específica del controlador",
            },
        ],
        [
            {
                "cmd": "apiVersion: networking.k8s.io/v1\nkind: Ingress\nmetadata:\n  name: myingress\nspec:\n  rules:\n  - host: myapp.com\n    http:\n      paths:\n      - path: /\n        pathType: Prefix\n        backend:\n          service:\n            name: mysvc\n            port:\n              number: 80",
                "description": "Ingress básico que enruta tráfico a un servicio",
            },
        ],
        [
            {
                "cmd": "spec:\n  tls:\n  - hosts:\n    - myapp.com\n    secretName: myapp-tls\n  rules:\n  - host: myapp.com",
                "description": "Ingress con TLS usando un secreto",
            },
        ],
        [
            {
                "error": "502 Bad Gateway",
                "solution": "Verifica que el servicio y pods estén funcionando.",
            },
            {
                "error": "Ingress not working",
                "solution": "Asegúrate de que un controlador Ingress esté instalado.",
            },
        ],
        [
            "Siempre configura TLS para producción",
            "Usa cert-manager para certificados automáticos",
            "Revisa las annotations del controlador para funcionalidad extra",
        ],
        ["devops-service", "devops-kubectl-port-forward"],
        [],
    ),
    (
        "devops-configmap",
        "ConfigMap",
        "Almacena configuración no sensible para Pods.",
        "ConfigMap permite desacoplar la configuración de los contenedores. Puede usarse como variables de archivo, comandos o variables de entorno.",
        "Recurso ConfigMap en YAML",
        [
            {"flag": "data", "description": "Pares clave-valor de configuración"},
            {"flag": "binaryData", "description": "Datos binarios en base64"},
            {"flag": "from-file", "description": "Crear desde archivo"},
            {"flag": "from-literal", "description": "Crear desde literal"},
        ],
        [
            {
                "cmd": "kubectl create configmap myconfig --from-literal=KEY1=value1 --from-literal=KEY2=value2",
                "description": "Crea ConfigMap desde literales",
            },
            {
                "cmd": "kubectl create configmap myconfig --from-file=config.properties",
                "description": "Crea ConfigMap desde un archivo",
            },
        ],
        [
            {
                "cmd": "envFrom:\n- configMapRef:\n    name: myconfig",
                "description": "Inyecta todas las variables del ConfigMap como env vars",
            },
        ],
        [
            {
                "error": "ConfigMap not updating",
                "solution": "Los Pods no recargan ConfigMaps automáticamente, reinicia o usa reload.",
            },
        ],
        [
            "No almacenes secretos en ConfigMaps",
            "Usa subPath para montar archivos específicos",
            "Versiona los ConfigMaps para rollback",
        ],
        ["devops-kubectl", "devops-pv-pvc"],
        [],
    ),
    (
        "devops-pv-pvc",
        "PersistentVolume y PersistentVolumeClaim",
        "Gestiona almacenamiento persistente en Kubernetes.",
        "PV representa un recurso de almacenamiento en el clúster. PVC es una solicitud de almacenamiento por parte de un usuario. El administrador crea PVs, los usuarios solicitan PVCs.",
        "Recursos PV y PVC en YAML",
        [
            {"flag": "spec.capacity", "description": "Tamaño del volumen"},
            {
                "flag": "spec.accessModes",
                "description": "ReadWriteOnce, ReadOnlyMany, ReadWriteMany",
            },
            {"flag": "spec.storageClassName", "description": "Clase de almacenamiento"},
            {
                "flag": "spec.persistentVolumeReclaimPolicy",
                "description": "Retener o eliminar al liberar",
            },
        ],
        [
            {
                "cmd": "kubectl get pv,pvc --all-namespaces",
                "description": "Lista todos los PVs y PVCs",
            },
            {
                "cmd": "kubectl describe pv mypv",
                "description": "Detalles de un PersistentVolume",
            },
        ],
        [
            {
                "cmd": "spec:\n  accessModes:\n    - ReadWriteMany\n  storageClassName: nfs\n  capacity:\n    storage: 10Gi",
                "description": "PV con NFS y acceso ReadWriteMany",
            },
        ],
        [
            {
                "error": "Pending PVC",
                "solution": "No hay PV disponible que cumpla los requisitos del PVC.",
            },
            {
                "error": "Volume still mounted",
                "solution": "Asegúrate de que ningún Pod esté usando el volumen antes de eliminar.",
            },
        ],
        [
            "Define storageClassName para provisionado dinámico",
            "Usa ReadWriteMany para múltiples pods",
            "Haz backups regulares de volúmenes en producción",
        ],
        ["devops-configmap", "devops-kubectl"],
        [],
    ),
    (
        "devops-namespace",
        "Namespace",
        "Aísla recursos dentro de un clúster de Kubernetes.",
        "Namespace divide el clúster en virtuales subdivisiones. Permite aislar equipos, entornos (dev/staging/prod) y controlar acceso con RBAC.",
        "Recurso Namespace y gestión",
        [
            {
                "flag": "kubectl create namespace NAME",
                "description": "Crea un namespace",
            },
            {"flag": "-n NAMESPACE", "description": "Especifica namespace en comandos"},
            {
                "flag": "--all-namespaces",
                "description": "Opera en todos los namespaces",
            },
            {"flag": "ResourceQuota", "description": "Limita recursos por namespace"},
            {"flag": "LimitRange", "description": "Define límites por contenedor"},
        ],
        [
            {
                "cmd": "kubectl create namespace development",
                "description": "Crea un namespace de desarrollo",
            },
            {
                "cmd": "kubectl get pods -n kube-system",
                "description": "Lista pods del namespace del sistema",
            },
        ],
        [
            {
                "cmd": "kubectl config set-context --current --namespace=development",
                "description": "Cambia el namespace por defecto del contexto actual",
            },
        ],
        [
            {
                "error": "Forbidden",
                "solution": "Verifica permisos RBAC para el namespace.",
            },
        ],
        [
            "Crea namespaces para cada equipo/proyecto",
            "Usa ResourceQuota para evitar uso excesivo",
            "Evita usar el namespace default en producción",
        ],
        ["devops-kubectl", "devops-kubectl-config"],
        [],
    ),
    (
        "devops-taint-toleration",
        "Taint y Toleration",
        "Controla qué Pods pueden ejecutarse en qué Nodos.",
        "Taint se aplica a Nodos para repeler Pods. Toleration se aplica a Pods para permitirles programarse en Nodos con taints. Útil para dedicar nodos a workloads específicos.",
        "kubectl taint nodes NODE KEY=VALUE: EFFECT",
        [
            {
                "flag": "NoSchedule",
                "description": "No programa nuevos Pods (ya existentes siguen)",
            },
            {
                "flag": "PreferNoSchedule",
                "description": "Evita programar si es posible",
            },
            {
                "flag": "NoExecute",
                "description": "Evita programar y expulsa Pods existentes",
            },
            {"flag": "--overwrite", "description": "Sobrescribe taint existente"},
            {
                "flag": "kubectl taint nodes --all-",
                "description": "Elimina todos los taints de todos los nodos",
            },
        ],
        [
            {
                "cmd": "kubectl taint nodes node1 dedicated=gpu:NoSchedule",
                "description": "Añade taint para nodos GPU",
            },
            {
                "cmd": "kubectl taint nodes node1 dedicated-:NoSchedule",
                "description": "Elimina el taint 'dedicated' del nodo",
            },
        ],
        [
            {
                "cmd": "tolerations:\n- key: dedicated\n  value: gpu\n  effect: NoSchedule",
                "description": "Pod con toleración para el taint GPU",
            },
        ],
        [
            {
                "error": "Pods not scheduling",
                "solution": "Verifica que el Pod tenga la toleración correcta para el taint del Nodo.",
            },
        ],
        [
            "Usa taints para nodos de producción/desarrollo",
            "Combina con nodeSelector para afinidad",
            "Los nodos master tienen taints por defecto",
        ],
        ["devops-pod", "devops-namespace"],
        [],
    ),
    (
        "devops-terraform",
        "Terraform",
        "Infraestructra como código multi-cloud.",
        "Terraform de HashiCorp permite definir, provisionar y gestionar infraestructra como código. Soporta múltiples proveedores cloud con un lenguaje declarativo (HCL).",
        "terraform [comando] [opciones]",
        [
            {"flag": "init", "description": "Inicializa el directorio de trabajo"},
            {"flag": "plan", "description": "Muestra los cambios a realizar"},
            {
                "flag": "apply",
                "description": "Aplica los cambios en la infraestructura",
            },
            {"flag": "destroy", "description": "Destruye todos los recursos"},
            {"flag": "fmt", "description": "Formatea archivos .tf"},
            {"flag": "validate", "description": "Valida la configuración"},
            {"flag": "state list", "description": "Lista recursos en el estado"},
        ],
        [
            {
                "cmd": "terraform init",
                "description": "Inicializa el proyecto y descarga providers",
            },
            {
                "cmd": "terraform plan -out=tfplan",
                "description": "Genera plan de ejecución",
            },
            {"cmd": "terraform apply tfplan", "description": "Aplica el plan guardado"},
        ],
        [
            {
                "cmd": "terraform import aws_instance.web i-1234567890abcdef0",
                "description": "Importa un recurso existente al estado",
            },
        ],
        [
            {
                "error": "Error: Provider not found",
                "solution": "Ejecuta terraform init para descargar providers.",
            },
            {
                "error": "State lock",
                "solution": "Usa terraform force-unlock LOCK_ID si el lock quedó stale.",
            },
        ],
        [
            "Nunca guardes estado en control de versiones",
            "Usa backends remotos (S3, GCS) para el estado",
            "Siempre ejecuta terraform plan antes de apply",
        ],
        ["devops-terraform-plan", "devops-terraform-state"],
        [],
    ),
    (
        "devops-terraform-plan",
        "Terraform Plan",
        "Vista previa de cambios antes de aplicar.",
        "Plan muestra qué recursos serán creados, modificados o destruidos sin ejecutar cambios reales. Es la herramienta clave para revisar cambios antes de apply.",
        "terraform plan [opciones]",
        [
            {"flag": "-out=FILE", "description": "Guarda el plan para apply posterior"},
            {
                "flag": "-target=RESOURCE",
                "description": "Planifica solo un recurso específico",
            },
            {"flag": "-destroy", "description": "Planifica la destrucción de recursos"},
            {
                "flag": "-var 'key=value'",
                "description": "Pasa variables de forma inline",
            },
            {"flag": "-var-file=FILE", "description": "Archivo de variables"},
        ],
        [
            {
                "cmd": "terraform plan -out=tfplan",
                "description": "Genera y guarda un plan",
            },
            {
                "cmd": "terraform plan -destroy -out=destroy.tfplan",
                "description": "Plan de destrucción",
            },
            {
                "cmd": "terraform plan -target=aws_instance.web",
                "description": "Plan solo para un recurso específico",
            },
        ],
        [
            {
                "cmd": "terraform plan -detailed-exitcode",
                "description": "Exit code 2 si hay cambios, 0 si no hay cambios",
            },
        ],
        [
            {
                "error": "No changes",
                "solution": "La configuración coincide con el estado actual.",
            },
            {
                "error": "Error: Invalid for_each",
                "solution": "Verifica que las variables iteradas existan.",
            },
        ],
        [
            "Siempre revisa el plan antes de apply",
            "Guarda el plan con -out para apply determinista",
            "Usa -target para cambios parciales en emergencias",
        ],
        ["devops-terraform", "devops-terraform-state"],
        [],
    ),
    (
        "devops-terraform-state",
        "Terraform State",
        "Gestión del estado de Terraform.",
        "El estado de Terraform mapea la configuración a recursos reales. Almacena metadatos y permite detectar drift entre configuración e infraestructra real.",
        "terraform state [subcomando] [opciones]",
        [
            {"flag": "list", "description": "Lista todos los recursos en el estado"},
            {"flag": "show RESOURCE", "description": "Muestra detalles de un recurso"},
            {"flag": "mv OLD NEW", "description": "Renombra un recurso en el estado"},
            {"flag": "rm RESOURCE", "description": "Elimina un recurso del estado"},
            {"flag": "pull", "description": "Descarga el estado remoto"},
            {"flag": "push", "description": "Sube el estado local al remoto"},
        ],
        [
            {
                "cmd": "terraform state list",
                "description": "Lista todos los recursos gestionados",
            },
            {
                "cmd": "terraform state show aws_instance.web",
                "description": "Muestra detalles de una instancia EC2",
            },
        ],
        [
            {
                "cmd": "terraform state mv aws_instance.old aws_instance.new",
                "description": "Renombra un recurso preservando su ID real",
            },
        ],
        [
            {
                "error": "State file corrupted",
                "solution": "Restaura desde backup o state remoto.",
            },
            {
                "error": "Resource already exists",
                "solution": "Usa terraform import o state mv según el caso.",
            },
        ],
        [
            "Nunca edites el estado manualmente",
            "Usa backends remotos con locking",
            "Haz backups del estado regularmente",
        ],
        ["devops-terraform", "devops-terraform-plan"],
        [],
    ),
    (
        "devops-ansible",
        "Ansible",
        "Automatización de configuración e infraestructra.",
        "Ansible es una herramienta de automatización sin agente que usa SSH para gestionar configuración, despliegues y orquestación en múltiples servidores simultáneamente.",
        "ansible [host-group] -m [module] -a [args]",
        [
            {"flag": "-m MODULE", "description": "Módulo a ejecutar"},
            {"flag": "-a ARGS", "description": "Argumentos del módulo"},
            {"flag": "-i INVENTORY", "description": "Archivo de inventario"},
            {"flag": "-k", "description": "Solicita contraseña SSH"},
            {"flag": "-K", "description": "Solicita contraseña become/sudo"},
            {"flag": "--become", "description": "Ejecuta con privilegios sudo"},
            {"flag": "-f FORKS", "description": "Número de hosts paralelos"},
        ],
        [
            {
                "cmd": "ansible all -m ping",
                "description": "Prueba conectividad con todos los hosts",
            },
            {
                "cmd": "ansible webservers -m shell -a 'uptime'",
                "description": "Ejecuta comando en grupo webservers",
            },
        ],
        [
            {
                "cmd": "ansible all -m apt -a 'name=nginx state=present' --become",
                "description": "Instala nginx en todos los hosts con sudo",
            },
        ],
        [
            {
                "error": "Unreachable",
                "solution": "Verifica SSH, firewall y credenciales.",
            },
            {
                "error": "Permission denied",
                "solution": "Usa --become y verifica -K para sudo.",
            },
        ],
        [
            "Usa roles para reutilizar configuraciones",
            "Vault encripta secrets sensibles",
            "Prueba primero con --check (dry-run)",
        ],
        ["devops-ansible-playbook", "devops-ansible-vault"],
        [],
    ),
    (
        "devops-ansible-playbook",
        "Ansible Playbook",
        "Ejecuta tareas automatizadas definidas en YAML.",
        "Playbooks son scripts de automatización YAML que definen series de tareas sobre hosts específicos. Son la unidad principal de trabajo en Ansible.",
        "ansible-playbook [playbook.yml] [opciones]",
        [
            {"flag": "-i INVENTORY", "description": "Archivo de inventario"},
            {
                "flag": "--tags TAGS",
                "description": "Ejecuta solo tareas con estos tags",
            },
            {"flag": "--skip-tags TAGS", "description": "Omite tareas con estos tags"},
            {"flag": "-e VARS", "description": "Pasa variables extra"},
            {"flag": "--check", "description": "Dry-run sin cambios reales"},
            {"flag": "--diff", "description": "Muestra cambios en archivos"},
            {"flag": "-v/-vv/-vvv", "description": "Verbose (más v = más detalle)"},
        ],
        [
            {
                "cmd": "ansible-playbook site.yml",
                "description": "Ejecuta el playbook principal",
            },
            {
                "cmd": "ansible-playbook site.yml --tags deploy",
                "description": "Ejecuta solo tareas marcadas con 'deploy'",
            },
        ],
        [
            {
                "cmd": "ansible-playbook site.yml --check --diff -vvv",
                "description": "Dry-run con diff y verbose máximo",
            },
        ],
        [
            {
                "error": "Undefined variable",
                "solution": "Verifica que las variables estén definidas en vars, group_vars o extra-vars.",
            },
            {
                "error": "Permission denied",
                "solution": "Añade become: yes o verify_hosts: false para saltar.",
            },
        ],
        [
            "Usa --check antes de ejecutar en producción",
            "Organiza playbooks con roles reutilizables",
            "Usa tags para ejecución selectiva",
        ],
        ["devops-ansible", "devops-ansible-vault"],
        [],
    ),
    (
        "devops-ansible-vault",
        "Ansible Vault",
        "Encripta y gestiona secrets en Ansible.",
        "Vault permite encriptar datos sensibles (contraseñas, API keys) directamente en los repositorios de Ansible, manteniendo la seguridad sin exponer secrets.",
        "ansible-vault [comando] [archivo]",
        [
            {"flag": "create FILE", "description": "Crea un archivo encriptado nuevo"},
            {"flag": "encrypt FILE", "description": "Encripta un archivo existente"},
            {"flag": "decrypt FILE", "description": "Desencripta un archivo"},
            {"flag": "edit FILE", "description": "Edita un archivo encriptado"},
            {"flag": "view FILE", "description": "Muestra contenido encriptado"},
            {
                "flag": "rekey FILE",
                "description": "Cambia la contraseña de encriptación",
            },
            {
                "flag": "--vault-password-file",
                "description": "Archivo con la contraseña",
            },
        ],
        [
            {
                "cmd": "ansible-vault create secrets.yml",
                "description": "Crea un archivo encriptado nuevo",
            },
            {
                "cmd": "ansible-vault encrypt vars/passwords.yml",
                "description": "Encripta un archivo existente",
            },
        ],
        [
            {
                "cmd": "ansible-vault edit group_vars/production/secrets.yml",
                "description": "Edita un archivo encriptado",
            },
        ],
        [
            {
                "error": "Decryption failed",
                "solution": "Contraseña incorrecta o archivo corrupto.",
            },
            {
                "error": "Vault password not set",
                "solution": "Usa --vault-password-file o ANSIBLE_VAULT_PASSWORD_FILE.",
            },
        ],
        [
            "Nunca versiones la contraseña de vault",
            "Usa vault-password-file en CI/CD",
            "Encripta solo lo necesario, no todo el playbook",
        ],
        ["devops-ansible", "devops-ansible-playbook"],
        [],
    ),
    (
        "devops-aws-cli",
        "AWS CLI",
        "Interfaz de línea de comandos para Amazon Web Services.",
        "AWS CLI permite interactuar con servicios de AWS desde la terminal. Es la herramienta fundamental para gestionar infraestructra, desplegar y administrar recursos en AWS.",
        "aws [servicio] [comando] [opciones]",
        [
            {"flag": "--region REGION", "description": "Región de AWS a usar"},
            {"flag": "--output json|yaml|table", "description": "Formato de salida"},
            {"flag": "--profile PERFIL", "description": "Perfil de credenciales"},
            {"flag": "--dry-run", "description": "Simula sin ejecutar"},
            {"flag": "--query", "description": "Filtra resultados con JMESPath"},
        ],
        [
            {"cmd": "aws s3 ls", "description": "Lista buckets de S3"},
            {
                "cmd": "aws ec2 describe-instances --output table",
                "description": "Muestra instancias EC2 en tabla",
            },
        ],
        [
            {
                "cmd": "aws ec2 describe-instances --filters 'Name=tag:Environment,Values=Production' --query 'Reservations[*].Instances[*].[InstanceId,State.Name,PublicIpAddress]'",
                "description": "Busca instancias de producción con formato personalizado",
            },
        ],
        [
            {
                "error": "Unable to locate credentials",
                "solution": "Ejecuta aws configure o configura variables de entorno AWS_ACCESS_KEY_ID.",
            },
            {
                "error": "Access Denied",
                "solution": "Verifica permisos IAM del usuario/rol.",
            },
        ],
        [
            "Usa IAM roles en lugar de credenciales estáticas",
            "Configura profiles para múltiples cuentas",
            "Usa --output json para scripting",
        ],
        ["devops-aws-s3", "devops-aws-ec2"],
        [],
    ),
    (
        "devops-aws-s3",
        "AWS S3",
        "Servicio de almacenamiento de objetos escalable.",
        "Amazon S3 (Simple Storage Service) es un servicio de almacenamiento de objetos que ofrece durabilidad, disponibilidad y escalabilidad para backups, assets estáticos y data lakes.",
        "aws s3 [comando] [opciones]",
        [
            {"flag": "ls", "description": "Lista buckets o contenido"},
            {"flag": "cp FILE s3://BUCKET", "description": "Copia archivos a S3"},
            {"flag": "sync LOCAL S3://BUCKET", "description": "Sincroniza directorios"},
            {"flag": "mb s3://BUCKET", "description": "Crea un bucket nuevo"},
            {"flag": "rb s3://BUCKET", "description": "Elimina un bucket"},
            {"flag": "--recursive", "description": "Operación recursiva"},
            {"flag": "--exclude/--include", "description": "Filtros de patrones"},
        ],
        [
            {
                "cmd": "aws s3 ls s3://my-bucket/",
                "description": "Lista contenido de un bucket",
            },
            {
                "cmd": "aws s3 cp ./dist/ s3://my-bucket/ --recursive",
                "description": "Sube directorio a S3 recursivamente",
            },
        ],
        [
            {
                "cmd": "aws s3 sync ./data s3://my-backup --exclude '*.log' --delete",
                "description": "Sincroniza datos eliminando archivos que ya no existen localmente",
            },
        ],
        [
            {
                "error": "Access Denied",
                "solution": "Verifica permisos IAM y bucket policy.",
            },
            {
                "error": "NoSuchBucket",
                "solution": "Verifica que el bucket existe en la región correcta.",
            },
        ],
        [
            "Habilita versionado para protección contra eliminación",
            "Usa lifecycle policies para optimizar costos",
            "Configura CORS para assets web estáticos",
        ],
        ["devops-aws-cli", "devops-aws-lambda"],
        [],
    ),
    (
        "devops-aws-ec2",
        "AWS EC2",
        "Instancias de computación virtual en la nube.",
        "Amazon EC2 (Elastic Compute Cloud) proporciona servidores virtuales escalables. Permite lanzar, configurar y gestionar máquinas virtuales con diferentes sistemas operativos y capacidades.",
        "aws ec2 [comando] [opciones]",
        [
            {"flag": "run-instances", "description": "Lanza nuevas instancias"},
            {
                "flag": "describe-instances",
                "description": "Lista instancias existentes",
            },
            {"flag": "start-instances", "description": "Inicia instancias detenidas"},
            {"flag": "stop-instances", "description": "Detiene instancias"},
            {"flag": "terminate-instances", "description": "Elimina instancias"},
            {"flag": "--instance-ids IDS", "description": "Filtrar por IDs"},
            {"flag": "--filters", "description": "Filtros avanzados"},
        ],
        [
            {
                "cmd": "aws ec2 describe-instances --output table",
                "description": "Lista todas las instancias en formato tabla",
            },
            {
                "cmd": "aws ec2 run-instances --image-id ami-xxx --instance-type t3.micro --key-name mykey",
                "description": "Lanza una instancia EC2",
            },
        ],
        [
            {
                "cmd": "aws ec2 start-instances --instance-ids i-1234567890abcdef0",
                "description": "Inicia una instancia específica",
            },
        ],
        [
            {
                "error": "InsufficientInstanceCapacity",
                "solution": "Intenta otra zona de disponibilidad o tipo de instancia.",
            },
            {
                "error": "UnauthorizedOperation",
                "solution": "Verifica permisos IAM para ec2:*",
            },
        ],
        [
            "Usa Security Groups como firewall",
            "Prefiere Roles IAM sobre credenciales en instancias",
            "Usa Instance Profiles para applications en EC2",
        ],
        ["devops-aws-cli", "devops-aws-iam"],
        [],
    ),
    (
        "devops-aws-iam",
        "AWS IAM",
        "Gestión de identidades y accesos en AWS.",
        "IAM (Identity and Access Management) controla quién puede acceder a qué recursos en AWS. Gestiona usuarios, grupos, roles y políticas de permisos.",
        "aws iam [subcomando] [opciones]",
        [
            {"flag": "create-user", "description": "Crea un usuario IAM"},
            {"flag": "create-role", "description": "Crea un rol IAM"},
            {"flag": "create-policy", "description": "Crea una política IAM"},
            {"flag": "attach-user-policy", "description": "Asocia política a usuario"},
            {"flag": "list-roles", "description": "Lista todos los roles"},
            {"flag": "list-policies", "description": "Lista todas las políticas"},
        ],
        [
            {
                "cmd": "aws iam list-users --output table",
                "description": "Lista todos los usuarios IAM",
            },
            {
                "cmd": "aws iam create-policy --policy-name MyPolicy --policy-document file://policy.json",
                "description": "Crea una política desde un archivo JSON",
            },
        ],
        [
            {
                "cmd": "aws iam create-access-key --user-name myuser",
                "description": "Genera credenciales de acceso para un usuario",
            },
        ],
        [
            {
                "error": "AccessDenied",
                "solution": "Verifica que la política del usuario permite la acción.",
            },
            {
                "error": "EntityAlreadyExists",
                "solution": "El usuario/rol ya existe, usa otro nombre.",
            },
        ],
        [
            "Aplica principle of least privilege",
            "Usa roles en lugar de credenciales estáticas",
            "Habilita MFA para usuarios con acceso console",
        ],
        ["devops-aws-cli", "devops-aws-ec2"],
        [],
    ),
    (
        "devops-aws-lambda",
        "AWS Lambda",
        "Computación serverless basada en eventos.",
        "Lambda ejecuta código sin provisioning de servidores. Paga solo por el tiempo de ejecución. Soporta Python, Node.js, Java, Go y más. Ideal para APIs, procesamiento de datos y automatización.",
        "aws lambda [comando] [opciones]",
        [
            {"flag": "create-function", "description": "Crea una función Lambda"},
            {"flag": "update-function-code", "description": "Actualiza el código"},
            {"flag": "invoke", "description": "Ejecuta la función"},
            {"flag": "list-functions", "description": "Lista funciones"},
            {"flag": "delete-function", "description": "Elimina la función"},
            {"flag": "--region", "description": "Región de AWS"},
        ],
        [
            {
                "cmd": "aws lambda list-functions --output table",
                "description": "Lista todas las funciones Lambda",
            },
            {
                "cmd": "aws lambda invoke --function-name myfunction output.json",
                "description": "Ejecuta una función y guarda la salida",
            },
        ],
        [
            {
                "cmd": "aws lambda update-function-code --function-name myfunction --zip-file fileb://function.zip",
                "description": "Actualiza el código de Lambda desde un ZIP",
            },
        ],
        [
            {
                "error": "ResourceNotFoundException",
                "solution": "Verifica el nombre de la función y la región.",
            },
            {
                "error": "InvalidParameterValueException",
                "solution": "Revisa los parámetros de entrada y configuración.",
            },
        ],
        [
            "Usa variables de entorno para configuración",
            "Configura timeout y memoria adecuadamente",
            "Usa Layers para dependencias compartidas",
        ],
        ["devops-aws-cli", "devops-aws-s3"],
        [],
    ),
    (
        "devops-aws-cloudformation",
        "AWS CloudFormation",
        "Infraestructra como código nativa de AWS.",
        "CloudFormation permite definir y provisionar infraestructra AWS mediante templates JSON/YAML. Gestiona el ciclo de vida completo de los recursos como stacks.",
        "aws cloudformation [subcomando] [opciones]",
        [
            {"flag": "create-stack", "description": "Crea un nuevo stack"},
            {"flag": "update-stack", "description": "Actualiza un stack existente"},
            {"flag": "delete-stack", "description": "Elimina un stack"},
            {"flag": "describe-stacks", "description": "Lista y describe stacks"},
            {"flag": "describe-stack-events", "description": "Historial de eventos"},
            {"flag": "validate-template", "description": "Valida el template"},
        ],
        [
            {
                "cmd": "aws cloudformation describe-stacks --output table",
                "description": "Lista todos los stacks",
            },
            {
                "cmd": "aws cloudformation create-stack --stack-name my-stack --template-body file://template.yaml",
                "description": "Crea un stack desde un template",
            },
        ],
        [
            {
                "cmd": "aws cloudformation deploy --template-file template.yaml --stack-name my-stack --capabilities CAPABILITY_IAM",
                "description": "Deploy simplificado con capacidades IAM",
            },
        ],
        [
            {
                "error": "ROLLBACK_COMPLETE",
                "solution": "Revisa eventos del stack para ver la causa del error.",
            },
            {
                "error": "AlreadyExists",
                "solution": "El stack ya existe, usa update-stack o create nuevo nombre.",
            },
        ],
        [
            "Usa change sets para revisar cambios antes de actualizar",
            "Habilita termination protection en stacks de producción",
            "Usa drift detection para cambios manuales",
        ],
        ["devops-terraform", "devops-aws-iam"],
        [],
    ),
    (
        "devops-aws-ecs",
        "AWS ECS",
        "Elastic Container Service para orquestar contenedores.",
        "ECS es el servicio de orquestación de contenedores de AWS. Soporta tareas Fargate (serverless) y EC2. Ideal para ejecutar contenedores Docker en AWS.",
        "aws ecs [subcomando] [opciones]",
        [
            {"flag": "list-clusters", "description": "Lista clusters"},
            {"flag": "list-services", "description": "Lista servicios en un cluster"},
            {"flag": "list-tasks", "description": "Lista tareas ejecutándose"},
            {"flag": "describe-services", "description": "Detalles de un servicio"},
            {
                "flag": "update-service",
                "description": "Actualiza configuración del servicio",
            },
        ],
        [
            {
                "cmd": "aws ecs list-clusters --output table",
                "description": "Lista todos los clusters ECS",
            },
            {
                "cmd": "aws ecs list-tasks --cluster my-cluster",
                "description": "Lista tareas en un cluster",
            },
        ],
        [
            {
                "cmd": "aws ecs describe-services --cluster my-cluster --services my-service",
                "description": "Detalles de un servicio ECS",
            },
        ],
        [
            {
                "error": "ServiceNotFoundException",
                "solution": "Verifica el nombre del servicio y cluster.",
            },
            {
                "error": "ClusterNotFoundException",
                "solution": "El cluster no existe en la región.",
            },
        ],
        [
            "Prefiere Fargate para workloads sin gestión de servidores",
            "Usa Service Discovery para descubrimiento de servicios",
            "Configura auto scaling para disponibilidad",
        ],
        ["devops-aws-eks", "devops-docker-buildx"],
        [],
    ),
    (
        "devops-aws-eks",
        "AWS EKS",
        "Elastic Kubernetes Service gestionado por AWS.",
        "EKS ejecuta Kubernetes en AWS sin gestionar la infraestructra del control plane. Ideal para workloads que necesitan compatibilidad completa con Kubernetes.",
        "aws eks [subcomando] [opciones]",
        [
            {"flag": "list-clusters", "description": "Lista clusters EKS"},
            {"flag": "describe-cluster", "description": "Detalles de un cluster"},
            {"flag": "update-cluster-config", "description": "Actualiza configuración"},
            {"flag": "update-kubeconfig", "description": "Configura kubectl"},
            {"flag": "delete-cluster", "description": "Elimina el cluster"},
        ],
        [
            {
                "cmd": "aws eks list-clusters --output table",
                "description": "Lista clusters EKS",
            },
            {
                "cmd": "aws eks update-kubeconfig --name my-cluster",
                "description": "Configura kubectl para el cluster EKS",
            },
        ],
        [
            {
                "cmd": "aws eks describe-cluster --name my-cluster --query 'cluster.endpoint'",
                "description": "Obtiene el endpoint del cluster",
            },
        ],
        [
            {
                "error": "AccessDeniedException",
                "solution": "Verifica permisos eks:* en IAM.",
            },
            {
                "error": "ResourceNotFoundException",
                "solution": "El cluster no existe o está en otra región.",
            },
        ],
        [
            "Usa managed node groups para simplificar gestión",
            "Configura IAM roles para service accounts (IRSA)",
            "Usa Fargate profiles para pods serverless",
        ],
        ["devops-aws-ecs", "devops-kubectl"],
        [],
    ),
    (
        "devops-aws-rds",
        "AWS RDS",
        "Servicio de bases de datos relacionales gestionado.",
        "RDS (Relational Database Service) gestiona bases de datos en la nube: backups automáticos, patching, replicación y escalado. Soporta MySQL, PostgreSQL, MariaDB, Oracle, SQL Server.",
        "aws rds [subcomando] [opciones]",
        [
            {
                "flag": "describe-db-instances",
                "description": "Lista instancias de base de datos",
            },
            {"flag": "create-db-instance", "description": "Crea una nueva DB"},
            {"flag": "modify-db-instance", "description": "Modifica configuración"},
            {"flag": "delete-db-instance", "description": "Elimina una DB"},
            {"flag": "create-db-snapshot", "description": "Crea snapshot manual"},
            {"flag": "restore-from-snapshot", "description": "Restaura desde snapshot"},
        ],
        [
            {
                "cmd": "aws rds describe-db-instances --output table",
                "description": "Lista todas las instancias RDS",
            },
            {
                "cmd": "aws rds create-db-instance --db-instance-identifier mydb --db-instance-class db.t3.micro --engine mysql --master-username admin --master-user-password PASS",
                "description": "Crea una instancia MySQL",
            },
        ],
        [
            {
                "cmd": "aws rds create-db-snapshot --db-instance-identifier mydb --db-snapshot-identifier mydb-snapshot-$(date +%Y%m%d)",
                "description": "Crea un snapshot con fecha",
            },
        ],
        [
            {
                "error": "DBInstanceAlreadyExists",
                "solution": "Ya existe una instancia con ese identificador.",
            },
            {
                "error": "InsufficientDBInstanceCapacity",
                "solution": "No hay capacidad en la zona, intenta otra AZ.",
            },
        ],
        [
            "Habilita Multi-AZ para alta disponibilidad",
            "Configura backups automáticos y retención",
            "Usa Read Replicas para escalado de lectura",
        ],
        ["devops-aws-ecs", "devops-aws-iam"],
        [],
    ),
    (
        "devops-gcloud",
        "gcloud CLI",
        "Interfaz de línea de comandos para Google Cloud Platform.",
        "gcloud es la herramienta CLI oficial de Google Cloud. Permite gestionar recursos GCP: compute, storage, networking, IAM y más.",
        "gcloud [servicio] [comando] [opciones]",
        [
            {"flag": "compute", "description": "Gestión de Compute Engine"},
            {"flag": "container", "description": "Gestión de GKE y contenedores"},
            {"flag": "storage", "description": "Gestión de Cloud Storage"},
            {"flag": "iam", "description": "Gestión de identidades"},
            {"flag": "config set project ID", "description": "Cambia proyecto activo"},
            {
                "flag": "config set compute/zone ZONE",
                "description": "Establece zona por defecto",
            },
        ],
        [
            {
                "cmd": "gcloud compute instances list",
                "description": "Lista instancias Compute Engine",
            },
            {
                "cmd": "gcloud container clusters list",
                "description": "Lista clusters GKE",
            },
        ],
        [
            {
                "cmd": "gcloud compute instances create myvm --zone=us-central1-a --machine-type=e2-medium",
                "description": "Crea una instancia VM en GCP",
            },
        ],
        [
            {
                "error": "Permission denied",
                "solution": "Verifica permisos IAM del usuario o servicio.",
            },
            {
                "error": "Not found",
                "solution": "Revisa el nombre del recurso y la región/ zona.",
            },
        ],
        [
            "Configura el proyecto por defecto con gcloud config",
            "Usa service accounts para automatización",
            "Habilita billing antes de crear recursos",
        ],
        ["devops-gke", "devops-aws-cli"],
        [],
    ),
    (
        "devops-gke",
        "Google Kubernetes Engine (GKE)",
        "Servicio gestionado de Kubernetes en Google Cloud.",
        "GKE ejecuta clústeres Kubernetes en la infraestructra de Google. Ofrece gestión automática del control plane, auto-scaling y integración con servicios GCP.",
        "gcloud container [subcomando] [opciones]",
        [
            {"flag": "clusters list", "description": "Lista clusters GKE"},
            {"flag": "clusters create", "description": "Crea un nuevo cluster"},
            {"flag": "clusters describe", "description": "Detalles de un cluster"},
            {"flag": "clusters get-credentials", "description": "Configura kubectl"},
            {"flag": "node-pools list", "description": "Lista node pools"},
        ],
        [
            {
                "cmd": "gcloud container clusters list --format table",
                "description": "Lista clusters GKE en tabla",
            },
            {
                "cmd": "gcloud container clusters get-credentials my-cluster --zone us-central1-a",
                "description": "Configura kubectl para el cluster",
            },
        ],
        [
            {
                "cmd": "gcloud container clusters create my-cluster --num-nodes=3 --machine-type=e2-standard-4 --zone us-central1-a",
                "description": "Crea un cluster GKE con 3 nodos",
            },
        ],
        [
            {
                "error": "RESOURCE_EXHAUSTED",
                "solution": "No hay cuota de CPU en la zona, intenta otra zona.",
            },
            {
                "error": "PERMISSION_DENIED",
                "solution": "Verifica permisos container.clusters.* en IAM.",
            },
        ],
        [
            "Usa Autopilot para gestión simplificada",
            "Configura Workload Identity para acceso a servicios GCP",
            "Habilita Shielded GKE Nodes para seguridad",
        ],
        ["devops-gcloud", "devops-kubectl"],
        [],
    ),
    (
        "devops-azure-cli",
        "Azure CLI",
        "Interfaz de línea de comandos para Microsoft Azure.",
        "Azure CLI permite gestionar recursos de Azure desde la terminal. Soporta servicios de computación, almacenamiento, redes, IA y más.",
        "az [grupo] [comando] [opciones]",
        [
            {"flag": "account", "description": "Gestión de suscripciones"},
            {"flag": "vm", "description": "Máquinas virtuales"},
            {"flag": "aks", "description": "Azure Kubernetes Service"},
            {"flag": "storage", "description": "Almacenamiento"},
            {"flag": "network", "description": "Redes virtuales"},
            {
                "flag": "configure --defaults group=NAME",
                "description": "Configura grupo de recursos por defecto",
            },
        ],
        [
            {
                "cmd": "az vm list --output table",
                "description": "Lista máquinas virtuales",
            },
            {"cmd": "az aks list --output table", "description": "Lista clusters AKS"},
        ],
        [
            {
                "cmd": "az vm create --name myvm --resource-group myrg --image UbuntuLTS --generate-ssh-keys",
                "description": "Crea una VM con SSH keys generadas",
            },
        ],
        [
            {
                "error": "AuthorizationFailed",
                "solution": "Verifica permisos RBAC en la suscripción.",
            },
            {
                "error": "ResourceGroupNotFound",
                "solution": "El grupo de recursos no existe, créalo primero.",
            },
        ],
        [
            "Usa Azure Cloud Shell para terminal con todas las herramientas",
            "Configura locales con 'az configure'",
            "Usa managed identities para autenticación",
        ],
        ["devops-aks", "devops-aws-cli"],
        [],
    ),
    (
        "devops-aks",
        "Azure Kubernetes Service (AKS)",
        "Servicio gestionado de Kubernetes en Azure.",
        "AKS ejecuta clústeres Kubernetes en Azure con control plane gratuito. Gestiona automáticamente el maestro y ofrece integración con servicios Azure.",
        "az aks [subcomando] [opciones]",
        [
            {"flag": "list", "description": "Lista clusters AKS"},
            {"flag": "create", "description": "Crea un nuevo cluster"},
            {"flag": "get-credentials", "description": "Configura kubectl"},
            {"flag": "scale", "description": "Cambia el número de nodos"},
            {"flag": "upgrade", "description": "Actualiza versión de Kubernetes"},
            {"flag": "nodepool", "description": "Gestión de node pools"},
        ],
        [
            {"cmd": "az aks list --output table", "description": "Lista clusters AKS"},
            {
                "cmd": "az aks get-credentials --resource-group myrg --name mycluster",
                "description": "Configura kubectl para AKS",
            },
        ],
        [
            {
                "cmd": "az aks create --resource-group myrg --name mycluster --node-count 3 --node-vm-size Standard_D2s_v3 --generate-ssh-keys",
                "description": "Crea un cluster AKS con 3 nodos",
            },
        ],
        [
            {
                "error": "AKSClusterCreationFailed",
                "solution": "Verifica permisos y cuotas de Azure.",
            },
            {
                "error": "InvalidParameter",
                "solution": "Revisa los parámetros como región y tipo de nodo.",
            },
        ],
        [
            "Usa Azure AD para autenticación del cluster",
            "Habilita Azure Policy para gobernanza",
            "Usa Virtual Node para auto-escalado serverless",
        ],
        ["devops-azure-cli", "devops-kubectl"],
        [],
    ),
    (
        "devops-digitalocean",
        "DigitalOcean CLI (doctl)",
        "CLI para gestionar recursos en DigitalOcean.",
        "doctl es la herramienta oficial de DigitalOcean para gestionar droplets, Kubernetes, Spaces (S3-compatible) y más desde la línea de comandos.",
        "doctl [servicio] [comando] [opciones]",
        [
            {"flag": "compute droplet list", "description": "Lista droplets"},
            {"flag": "kubernetes cluster list", "description": "Lista clusters K8s"},
            {"flag": "spaces list", "description": "Lista buckets Spaces"},
            {"flag": "--format", "description": "Columnas a mostrar"},
            {"flag": "--no-header", "description": "Omite encabezados"},
        ],
        [
            {
                "cmd": "doctl compute droplet list",
                "description": "Lista todos los droplets",
            },
            {
                "cmd": "doctl kubernetes cluster list",
                "description": "Lista clusters Kubernetes",
            },
        ],
        [
            {
                "cmd": "doctl compute droplet create myvm --size s-2vcpu-4gb --image ubuntu-22-04-x64 --region nyc1",
                "description": "Crea un droplet",
            },
        ],
        [
            {
                "error": "Unauthorized",
                "solution": "Verifica tu token de API con doctl auth.",
            },
            {
                "error": "Rate limit exceeded",
                "solution": "Reduce la frecuencia de llamadas API.",
            },
        ],
        [
            "Configura el token con doctl auth init",
            "Usa projects para organizar recursos",
            "Aprovecha el balanceo de carga gratuito",
        ],
        ["devops-aws-ec2", "devops-gke"],
        [],
    ),
    (
        "devops-github-actions",
        "GitHub Actions",
        "Plataforma de CI/CD integrada en GitHub.",
        "GitHub Actions automatiza workflows de build, test y deploy directamente en repositorios de GitHub. Usa YAML para definir pipelines con triggers, jobs y steps.",
        "Estructura de workflow en .github/workflows/",
        [
            {
                "flag": "on",
                "description": "Triggers: push, pull_request, schedule, workflow_dispatch",
            },
            {"flag": "jobs", "description": "Conjunto de trabajos a ejecutar"},
            {"flag": "steps", "description": "Pasos dentro de un job"},
            {"flag": "uses", "description": "Action a utilizar (reutilizable)"},
            {"flag": "run", "description": "Comando shell a ejecutar"},
            {"flag": "env", "description": "Variables de entorno"},
            {"flag": "secrets", "description": "Secretos del repositorio"},
        ],
        [
            {
                "cmd": "name: CI\non: [push, pull_request]\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n    - uses: actions/checkout@v4\n    - run: npm test",
                "description": "Workflow básico de CI con Node.js",
            },
        ],
        [
            {
                "cmd": "steps:\n- uses: actions/checkout@v4\n- uses: docker/build-push-action@v5\n  with:\n    push: true\n    tags: user/app:latest",
                "description": "Build y push de imagen Docker",
            },
        ],
        [
            {
                "error": "Job failed",
                "solution": "Revisa logs del step fallido, verifica secrets configurados.",
            },
            {
                "error": "Secret not found",
                "solution": "Agrega el secret en Settings > Secrets del repositorio.",
            },
        ],
        [
            "Usa cache de actions para acelerar builds",
            "Reutiliza actions existentes del marketplace",
            "Usa matrices para test en múltiples versiones",
        ],
        ["devops-gitlab-ci", "devops-jenkins"],
        [],
    ),
    (
        "devops-gitlab-ci",
        "GitLab CI/CD",
        "Sistema de integración y despliegue continuo de GitLab.",
        "GitLab CI/CD integra pipelines en el repositorio de GitLab. Usa un archivo .gitlab-ci.yml para definir stages, jobs y deploy con soporte para runners自管理 o compartidos.",
        "Estructura de .gitlab-ci.yml",
        [
            {"flag": "stages", "description": "Etapas: build, test, deploy"},
            {"flag": "script", "description": "Comandos del job"},
            {"flag": "image", "description": "Imagen Docker para el job"},
            {"flag": "only/except", "description": "Condiciones de ejecución"},
            {"flag": "artifacts", "description": "Archivos a conservar"},
            {"flag": "cache", "description": "Cache entre ejecuciones"},
            {"flag": "environment", "description": "Entorno de despliegue"},
        ],
        [
            {
                "cmd": "stages:\n  - build\n  - test\n  - deploy\n\nbuild:\n  stage: build\n  script:\n    - npm install\n    - npm run build",
                "description": "Pipeline básico con build y test",
            },
        ],
        [
            {
                "cmd": "deploy:\n  stage: deploy\n  script:\n    - kubectl apply -f k8s/\n  environment:\n    name: production\n  when: manual",
                "description": "Deploy manual a producción",
            },
        ],
        [
            {
                "error": "Pipeline stuck",
                "solution": "Verifica que los runners estén activos y no haya jobs pendientes.",
            },
            {
                "error": "Job failed",
                "solution": "Revisa logs y verifica variables CI/CD configuradas.",
            },
        ],
        [
            "Usa cache para acelerar builds",
            "Habilita review apps para PRs",
            "Usa environments para protección de deploy",
        ],
        ["devops-github-actions", "devops-cicd-pipeline"],
        [],
    ),
    (
        "devops-jenkins",
        "Jenkins",
        "Servidor de automatización de código abierto.",
        "Jenkins es un servidor de automatización de código abierto para CI/CD. Usa pipelines como código (Jenkinsfile) y tiene cientos de plugins para integración con herramientas de desarrollo.",
        "Jenkinsfile (Pipeline como código)",
        [
            {"flag": "pipeline", "description": "Define un pipeline declarativo"},
            {
                "flag": "agent",
                "description": "Nodo donde ejecutar (any, docker, label)",
            },
            {"flag": "stages", "description": "Conjunto de etapas"},
            {
                "flag": "post",
                "description": "Acciones post-ejecución: always, success, failure",
            },
            {"flag": "environment", "description": "Variables de entorno del pipeline"},
            {"flag": "credentials()", "description": "Acceso a credenciales seguras"},
        ],
        [
            {
                "cmd": "pipeline {\n  agent any\n  stages {\n    stage('Build') {\n      steps { sh 'npm install' }\n    }\n    stage('Test') {\n      steps { sh 'npm test' }\n    }\n  }\n}",
                "description": "Pipeline declarativo básico",
            },
        ],
        [
            {
                "cmd": "stage('Deploy') {\n  when { branch 'main' }\n  steps {\n    withCredentials([string(credentialsId: 'kubeconfig', variable: 'KUBECONFIG')]) {\n      sh 'kubectl apply -f k8s/'\n    }\n  }\n}",
                "description": "Deploy con credenciales y condicional",
            },
        ],
        [
            {
                "error": "Agent offline",
                "solution": "Verifica que el agente esté conectado al master.",
            },
            {
                "error": "Pipeline syntax error",
                "solution": "Valida el Jenkinsfile con la herramienta de sintaxis.",
            },
        ],
        [
            "Usa Blue Ocean para visualización de pipelines",
            "Almacena pipelines como código en el repositorio",
            "Usa shared libraries para reutilizar código",
        ],
        ["devops-github-actions", "devops-cicd-pipeline"],
        [],
    ),
    (
        "devops-cicd-pipeline",
        "Pipeline CI/CD",
        "Conceptos fundamentales de Integración y Despliegue Continuo.",
        "CI/CD automatiza el ciclo de vida del software: build, test, deploy. CI integra cambios frecuentemente, CD despliega automáticamente a producción.",
        "Conceptos clave de pipelines",
        [
            {
                "flag": "Continuous Integration",
                "description": "Build y test automático en cada commit",
            },
            {
                "flag": "Continuous Delivery",
                "description": "Deploy automático a staging, manual a prod",
            },
            {
                "flag": "Continuous Deployment",
                "description": "Deploy automático a producción",
            },
            {"flag": "Pipeline", "description": "Serie de pasos automatizados"},
            {"flag": "Artifact", "description": "Resultado del build desplegable"},
        ],
        [
            {
                "cmd": "git push → CI build → Unit tests → Integration tests → Deploy staging → Manual approval → Deploy prod",
                "description": "Pipeline típico de CI/CD",
            },
        ],
        [
            {
                "cmd": "Feature Branch → PR → CI Tests → Code Review → Merge → CI/CD → Staging → Production",
                "description": "Flujo completo con Git Flow",
            },
        ],
        [
            {
                "error": "Flaky tests",
                "solution": "Identifica tests inestables y repórtalos como issues.",
            },
            {
                "error": "Deployment failed",
                "solution": "Implementa rollbacks automáticos y alertas.",
            },
        ],
        [
            "Empieza con CI antes de CD",
            "Automatiza los tests más críticos primero",
            "Implementa feature flags para releases graduales",
        ],
        ["devops-github-actions", "devops-docker-buildx"],
        [],
    ),
    (
        "devops-docker-buildx",
        "Docker Buildx",
        "Herramienta extendida para builds de Docker.",
        "Buildx extiende las capacidades de docker build con soporte para múltiples plataformas, cache avanzado, y output options. Ideal para multi-arch y optimización de builds.",
        "docker buildx [comando] [opciones]",
        [
            {"flag": "build", "description": "Construye imagen con BuilderKit"},
            {
                "flag": "--platform linux/amd64,linux/arm64",
                "description": "Multi-plataforma",
            },
            {"flag": "--push", "description": "Push directo al registry"},
            {"flag": "--cache-from", "description": "Fuente de cache"},
            {"flag": "--cache-to", "description": "Destino de cache"},
            {"flag": "--load", "description": "Carga en daemon local"},
        ],
        [
            {
                "cmd": "docker buildx build --platform linux/amd64,linux/arm64 -t myapp:latest --push .",
                "description": "Build multi-plataforma y push",
            },
            {
                "cmd": "docker buildx create --name mybuilder --use",
                "description": "Crea y activa un builder nuevo",
            },
        ],
        [
            {
                "cmd": "docker buildx build --cache-from type=gha --cache-to type=gha,mode=max -t myapp:latest .",
                "description": "Cache con GitHub Actions cache backend",
            },
        ],
        [
            {
                "error": "Cannot push manifest",
                "solution": "Asegúrate de tener permisos de escritura en el registry.",
            },
            {
                "error": "Platform not found",
                "solution": "Verifica que la plataforma esté soportada por la imagen base.",
            },
        ],
        [
            "Usa buildx para multi-arch en producción",
            "Configura cache para acelerar builds en CI",
            "Usa --load para testing local antes de push",
        ],
        ["devops-docker-swarm", "devops-kubectl"],
        [],
    ),
    (
        "devops-docker-swarm",
        "Docker Swarm",
        "Orquestación de contenedores nativa de Docker.",
        "Docker Swarm orquesta clústeres de Docker de forma nativa. Es más simple que Kubernetes pero menos escalable. Ideal para entornos pequeños/medianos.",
        "docker swarm [comando] [opciones]",
        [
            {"flag": "init", "description": "Inicializa un nuevo swarm"},
            {"flag": "join", "description": "Únase a un swarm existente"},
            {"flag": "service create", "description": "Crea un servicio"},
            {"flag": "service ls", "description": "Lista servicios"},
            {"flag": "stack deploy", "description": "Despliega un stack completo"},
            {"flag": "node ls", "description": "Lista nodos del swarm"},
        ],
        [
            {
                "cmd": "docker swarm init --advertise-addr 192.168.1.10",
                "description": "Inicializa un swarm",
            },
            {
                "cmd": "docker service create --name myweb --replicas 3 -p 80:80 nginx",
                "description": "Crea un servicio con 3 réplicas",
            },
        ],
        [
            {
                "cmd": "docker stack deploy -c docker-compose.yml mystack",
                "description": "Despliega un stack completo desde compose",
            },
        ],
        [
            {
                "error": "Swarm not initialized",
                "solution": "Ejecuta docker swarm init primero.",
            },
            {
                "error": "Service not starting",
                "solution": "Revisa logs con docker service logs <service>.",
            },
        ],
        [
            "Usa secrets para configuración sensible",
            "Configura health checks para servicios",
            "Usa stacks con docker-compose para despliegues completos",
        ],
        ["devops-docker-buildx", "devops-kubectl"],
        [],
    ),
    (
        "devops-prometheus",
        "Prometheus",
        "Sistema de monitoreo y alertas open-source.",
        "Prometheus colecta métricas de sistemas y servicios. Usa un modelo de pull, almacena series temporales y permite alertas con Alertmanager.",
        "PromQL y configuración",
        [
            {"flag": "scrape_interval", "description": "Frecuencia de recolección"},
            {
                "flag": "evaluation_interval",
                "description": "Frecuencia de evaluación de reglas",
            },
            {"flag": "targets", "description": "Endpoints a monitorear"},
            {"flag": "query_range", "description": "Consulta de rango de tiempo"},
            {"flag": "rate()", "description": "Tasa por segundo de un counter"},
            {"flag": "histogram_quantile()", "description": "Cuantiles de histogramas"},
        ],
        [
            {
                "cmd": "rate(http_requests_total[5m])",
                "description": "Tasa de requests por segundo en 5 minutos",
            },
            {"cmd": "up", "description": "Verifica si los targets están arriba"},
        ],
        [
            {
                "cmd": "sum(rate(http_requests_total[5m])) by (status_code)",
                "description": "Agrupa requests por código de estado",
            },
        ],
        [
            {
                "error": "Target down",
                "solution": "Verifica que el endpoint esté accesible y exponga métricas.",
            },
            {
                "error": "High cardinality",
                "solution": "Evita labels con muchos valores, usa aggregation.",
            },
        ],
        [
            "Configura alerts basados en SLOs",
            "Usa recording rules para consultas costosas",
            "Mantén backups de la base de datos de series temporales",
        ],
        ["devops-grafana", "devops-elk"],
        [],
    ),
    (
        "devops-grafana",
        "Grafana",
        "Plataforma de visualización y dashboards.",
        "Grafana crea dashboards interactivos desde múltiples fuentes de datos: Prometheus, Elasticsearch, CloudWatch, etc. Es el estándar para visualización de métricas.",
        "dashboards y configuración",
        [
            {"flag": "Panel", "description": "Widget individual con gráficas"},
            {"flag": "Dashboard", "description": "Colección de paneles"},
            {"flag": "Data Source", "description": "Conexión a backend de datos"},
            {"flag": "Variable", "description": "Parámetro dinámico del dashboard"},
            {"flag": "Alert", "description": "Regla de notificación basada en query"},
        ],
        [
            {
                "cmd": "rate(http_requests_total[5m])",
                "description": "Consulta PromQL típica para Grafana",
            },
            {
                "cmd": "sum(rate(http_requests_total[5m])) by (method)",
                "description": "Métricas de requests por método HTTP",
            },
        ],
        [
            {
                "cmd": "template_variable = query_result(label_values(http_requests_total, instance))",
                "description": "Variable dinámica basada en instancias disponibles",
            },
        ],
        [
            {
                "error": "No data",
                "solution": "Verifica que la data source esté configurada y accesible.",
            },
            {
                "error": "Dashboard too slow",
                "solution": "Reduce intervalo de refresco y simplifica queries.",
            },
        ],
        [
            "Usa variables para dashboards reutilizables",
            "Organiza dashboards por equipo/servicio",
            "Configura alertas con canales de notificación",
        ],
        ["devops-prometheus", "devops-elk"],
        [],
    ),
    (
        "devops-elk",
        "ELK Stack (Elasticsearch, Logstash, Kibana)",
        "Suite completa de gestión de logs y búsqueda.",
        "ELK Stack centraliza logs: Logstash procesa, Elasticsearch indexa, Kibana visualiza. Ideal para debugging, auditoría y análisis de logs de aplicaciones.",
        "Comandos de Elasticsearch",
        [
            {"flag": "PUT /index", "description": "Crea un índice"},
            {"flag": "POST /index/_search", "description": "Búsqueda en un índice"},
            {"flag": "GET /_cat/indices", "description": "Lista todos los índices"},
            {"flag": "DELETE /index", "description": "Elimina un índice"},
            {"flag": "GET /_cluster/health", "description": "Salud del clúster"},
            {"flag": "GET /_nodes/stats", "description": "Estadísticas de nodos"},
        ],
        [
            {
                "cmd": "GET /_cat/indices?v",
                "description": "Lista índices con formato tabla",
            },
            {
                "cmd": "GET /logs-*/_search?q=error&size=10",
                "description": "Busca logs con errores",
            },
        ],
        [
            {
                "cmd": 'GET /logs-*/_search\n{\n  "query": {\n    "bool": {\n      "must": [{"match": {"level": "ERROR"}}],\n      "filter": [{"range": {"@timestamp": {"gte": "now-1h"}}}]\n    }\n  }\n}',
                "description": "Búsqueda avanzada con rango de tiempo y nivel",
            },
        ],
        [
            {
                "error": "Cluster red",
                "solution": "Revisa shards no asignados con GET /_cat/shards?v&h=index,shard,state.",
            },
            {
                "error": "Too many clauses",
                "solution": "Reduce la complejidad de queries o aumenta index.max_result_window.",
            },
        ],
        [
            "Configura Index Lifecycle Management (ILM)",
            "Usa shards y replicas apropiadamente",
            "Monitorea la salud del clúster con _cluster/health",
        ],
        ["devops-prometheus", "devops-grafana"],
        [],
    ),
    (
        "devops-nginx",
        "Nginx",
        "Servidor web y proxy reverso de alto rendimiento.",
        "Nginx maneja HTTP, HTTPS, proxy reverso, load balancing y caché. Es el servidor web más utilizado y sirve como base para muchos CDNs y plataformas.",
        "Comandos de Nginx",
        [
            {"flag": "-t", "description": "Test de configuración"},
            {"flag": "-s reload", "description": "Recarga configuración"},
            {"flag": "-s stop", "description": "Detiene Nginx"},
            {"flag": "worker_processes", "description": "Número de procesos worker"},
            {"flag": "server{}", "description": "Bloque de servidor"},
            {"flag": "location", "description": "Match de URL paths"},
            {"flag": "proxy_pass", "description": "Proxy reverso a upstream"},
        ],
        [
            {"cmd": "nginx -t", "description": "Valida la configuración actual"},
            {"cmd": "nginx -s reload", "description": "Recarga sin downtime"},
        ],
        [
            {
                "cmd": "server {\n  listen 443 ssl;\n  server_name example.com;\n  ssl_certificate /etc/ssl/cert.pem;\n  ssl_certificate_key /etc/ssl/key.pem;\n  location / {\n    proxy_pass http://backend:8080;\n  }\n}",
                "description": "Bloque server con SSL y proxy reverso",
            },
        ],
        [
            {
                "error": "502 Bad Gateway",
                "solution": "Verifica que el upstream esté accesible.",
            },
            {
                "error": "403 Forbidden",
                "solution": "Permisos de archivos o configuración de directorio.",
            },
        ],
        [
            "Usa nginx -t antes de reload",
            "Implementa gzip para compresión",
            "Configura buffers y timeouts apropiados",
        ],
        ["devops-apache", "devops-traefik"],
        [],
    ),
    (
        "devops-apache",
        "Apache HTTP Server",
        "Servidor web open-source más extendido del mundo.",
        "Apache (httpd) es un servidor web modular con soporte extenso de módulos. Confi guración mediante .htaccess y archivos de configuración principales.",
        "Comandos de Apache",
        [
            {"flag": "apachectl start", "description": "Inicia el servidor"},
            {"flag": "apachectl stop", "description": "Detiene el servidor"},
            {"flag": "apachectl restart", "description": "Reinicia el servidor"},
            {"flag": "apachectl configtest", "description": "Valida la configuración"},
            {"flag": "a2enmod/a2dismod", "description": "Habilita/deshabilita módulos"},
            {
                "flag": "a2ensite/a2dissite",
                "description": "Habilita/deshabilita sitios",
            },
        ],
        [
            {"cmd": "apachectl configtest", "description": "Valida configuración"},
            {"cmd": "apachectl restart", "description": "Reinicia el servidor"},
        ],
        [
            {
                "cmd": "a2enmod rewrite && apachectl restart",
                "description": "Habilita módulo rewrite y reinicia",
            },
        ],
        [
            {
                "error": "AH00558: apache2: Could not reliably determine the server's FQDN",
                "solution": "Configura ServerName en apache2.conf.",
            },
        ],
        [
            "Usa Virtual Hosts para múltiples sitios",
            "Configura .htaccess solo cuando es necesario",
            "Habilita módulos según necesidad (rewrite, ssl, etc.)",
        ],
        ["devops-nginx", "devops-systemd"],
        [],
    ),
    (
        "devops-systemd",
        "systemd",
        "Sistema de init y gestión de servicios en Linux.",
        "systemd gestiona el ciclo de vida de servicios (daemons) en Linux moderno. Controla inicio, parada y reinicio de servicios con dependencias y auto-restart.",
        "Comandos de systemd",
        [
            {"flag": "systemctl start", "description": "Inicia un servicio"},
            {"flag": "systemctl stop", "description": "Detiene un servicio"},
            {"flag": "systemctl restart", "description": "Reinicia un servicio"},
            {"flag": "systemctl status", "description": "Muestra estado del servicio"},
            {"flag": "systemctl enable", "description": "Habilita auto-inicio"},
            {"flag": "systemctl disable", "description": "Deshabilita auto-inicio"},
            {"flag": "journalctl -u SERVICE", "description": "Logs del servicio"},
        ],
        [
            {
                "cmd": "systemctl status nginx",
                "description": "Estado del servicio nginx",
            },
            {
                "cmd": "systemctl enable --now docker",
                "description": "Habilita e inicia Docker",
            },
        ],
        [
            {
                "cmd": "journalctl -u nginx --since '1 hour ago' -f",
                "description": "Logs de nginx de la última hora en tiempo real",
            },
        ],
        [
            {
                "error": "Failed to start",
                "solution": "Revisa logs con journalctl -u <service>.",
            },
        ],
        [
            "Usa systemctl edit para override sin modificar archivos originales",
            "Crea archivos .service personalizados en /etc/systemd/system/",
            "Usa journalctl para diagnóstico de servicios",
        ],
        ["devops-nginx", "devops-supervisord"],
        [],
    ),
    (
        "devops-supervisord",
        "Supervisord",
        "Sistema de gestión de procesos en Linux.",
        "Supervisord monitorea y controla procesos, reinicia automáticamente los que fallan. Es útil para aplicaciones que no manejan daemonización por sí mismas.",
        "Comandos de Supervisor",
        [
            {"flag": "supervisord", "description": "Inicia el daemon"},
            {
                "flag": "supervisorctl status",
                "description": "Estado de todos los procesos",
            },
            {"flag": "supervisorctl start NAME", "description": "Inicia un proceso"},
            {"flag": "supervisorctl stop NAME", "description": "Detiene un proceso"},
            {
                "flag": "supervisorctl restart NAME",
                "description": "Reinicia un proceso",
            },
            {"flag": "supervisorctl reread", "description": "Recarga configuración"},
        ],
        [
            {
                "cmd": "supervisorctl status",
                "description": "Lista todos los procesos gestionados",
            },
            {
                "cmd": "supervisorctl restart myapp",
                "description": "Reinicia la aplicación myapp",
            },
        ],
        [
            {
                "cmd": "[program:myapp]\ncommand=/usr/bin/python /app/main.py\nautostart=true\nautorestart=true\nstderr_logfile=/var/log/myapp.err.log",
                "description": "Configuración de programa en supervisor",
            },
        ],
        [
            {
                "error": "NOT RUNNING",
                "solution": "Verifica logs y ejecuta supervisorctl start.",
            },
        ],
        [
            "Usa autorestart=true para disponibilidad",
            "Configura stderr_logfile para debugging",
            "Usa numprocs para instancias múltiples",
        ],
        ["devops-systemd", "devops-consul"],
        [],
    ),
    (
        "devops-consul",
        "HashiCorp Consul",
        "Descubrimiento de servicios y mesh de servicio.",
        "Consul ofrece service discovery, health checking, KV store y service mesh. Permite que los servicios se encuentren y se comuniquen de forma segura.",
        "Comandos de Consul",
        [
            {"flag": "agent", "description": "Inicia el agente Consul"},
            {"flag": "services", "description": "Lista servicios registrados"},
            {"flag": "members", "description": "Lista miembros del clúster"},
            {"flag": "kv get KEY", "description": "Lee una clave del KV store"},
            {"flag": "kv put KEY VALUE", "description": "Escribe en el KV store"},
            {
                "flag": "health service NAME",
                "description": "Health checks de un servicio",
            },
        ],
        [
            {
                "cmd": "consul services list",
                "description": "Lista servicios registrados",
            },
            {
                "cmd": "consul kv get config/db_host",
                "description": "Lee la configuración de DB",
            },
        ],
        [
            {
                "cmd": "consul kv import @config.json",
                "description": "Importa configuración desde JSON",
            },
        ],
        [
            {
                "error": "No cluster leader",
                "solution": "Verifica que los agentes estén conectados y haya quórum.",
            },
        ],
        [
            "Usa intentions para control de tráfico en service mesh",
            "Configura health checks para detección de fallos",
            "Usa KV store para configuración centralizada",
        ],
        ["devops-vault", "devops-traefik"],
        [],
    ),
    (
        "devops-vault",
        "HashiCorp Vault",
        "Gestión segura de secretos y acceso dinámico.",
        "Vault almacena y gestiona secretos de forma segura con encriptación, auditoría y acceso dinámico. Emite credenciales de corta vida para bases de datos y clouds.",
        "Comandos de Vault",
        [
            {"flag": "vault server", "description": "Inicia el servidor Vault"},
            {"flag": "vault login", "description": "Autenticación"},
            {
                "flag": "vault secrets enable",
                "description": "Habilita un motor de secretos",
            },
            {"flag": "vault kv put", "description": "Almacena un secreto"},
            {"flag": "vault kv get", "description": "Lee un secreto"},
            {"flag": "vault policy write", "description": "Escribe una política ACL"},
        ],
        [
            {
                "cmd": "vault kv put secret/myapp db_pass=s3cr3t",
                "description": "Almacena un secreto",
            },
            {
                "cmd": "vault kv get -field=password secret/myapp",
                "description": "Lee solo el campo password",
            },
        ],
        [
            {
                "cmd": "vault secrets enable -path=database database\nvault write database/config/mydb plugin_name=postgresql-database-plugin ...",
                "description": "Habilita credenciales dinámicas para PostgreSQL",
            },
        ],
        [
            {
                "error": "permission denied",
                "solution": "Verifica la política y token de autenticación.",
            },
        ],
        [
            "Usa AppRole para autenticación de aplicaciones",
            "Configura auditoría para trazabilidad",
            "Rota secretos regularmente",
        ],
        ["devops-consul", "devops-ansible-vault"],
        [],
    ),
    (
        "devops-traefik",
        "Traefik",
        "Proxy reverso y load balancer cloud-native.",
        "Traefik se auto-descubre servicios de Docker, Kubernetes y más. Ofrece HTTPS automático con Let's Encrypt, dashboard web y configuración dinámica.",
        "Comandos de Traefik",
        [
            {"flag": "--api.dashboard", "description": "Habilita dashboard web"},
            {"flag": "--providers.docker", "description": "Descubrimiento Docker"},
            {
                "flag": "--providers.kubernetesIngress",
                "description": "Descubrimiento K8s Ingress",
            },
            {
                "flag": "--certificatesresolvers.letsencrypt",
                "description": "Certificados automáticos",
            },
            {"flag": "labels", "description": "Configuración via labels Docker"},
        ],
        [
            {
                "cmd": "docker run -d --name traefik -p 80:80 -p 443:443 -v /var/run/docker.sock:/var/run/docker.sock traefik --api.dashboard --providers.docker",
                "description": "Traefik con discovery Docker y dashboard",
            },
        ],
        [
            {
                "cmd": "labels:\n  - traefik.http.routers.myapp.rule=Host(`app.example.com`)\n  - traefik.http.routers.myapp.tls.certresolver=letsencrypt",
                "description": "Configuración de ruta con TLS automático",
            },
        ],
        [
            {
                "error": "Dashboard not accessible",
                "solution": "Verifica que el puerto esté expuesto y las labels estén correctas.",
            },
        ],
        [
            "Usa labels de Docker para configuración declarativa",
            "Habilita HTTPS con Let's Encrypt por defecto",
            "Usa middlewares para rate limiting y auth",
        ],
        ["devops-nginx", "devops-consul"],
        [],
    ),
    (
        "devops-rabbitmq",
        "RabbitMQ",
        "Sistema de mensajería open-source basado en AMQP.",
        "RabbitMQ es un message broker que implementa AMQP. Permite comunicación asíncrona entre servicios con colas, exchanges y bindings flexibles.",
        "Comandos de RabbitMQ (rabbitmqctl)",
        [
            {"flag": "rabbitmqctl status", "description": "Estado del nodo"},
            {"flag": "rabbitmqctl list_queues", "description": "Lista colas"},
            {"flag": "rabbitmqctl list_exchanges", "description": "Lista exchanges"},
            {"flag": "rabbitmqctl add_user USER PASS", "description": "Crea usuario"},
            {
                "flag": "rabbitmqctl set_permissions",
                "description": "Establece permisos",
            },
            {"flag": "rabbitmq-plugins enable", "description": "Habilita plugins"},
        ],
        [
            {
                "cmd": "rabbitmqctl list_queues name messages consumers",
                "description": "Lista colas con mensajes y consumidores",
            },
            {
                "cmd": "rabbitmq-plugins enable rabbitmq_management",
                "description": "Habilita la UI de gestión",
            },
        ],
        [
            {
                "cmd": "rabbitmqctl set_permissions -p myvhost myuser '.*' '.*' '.*'",
                "description": "Asigna permisos completos a usuario en vhost",
            },
        ],
        [
            {
                "error": "Connection refused",
                "solution": "Verifica que RabbitMQ esté corriendo y en el puerto correcto.",
            },
        ],
        [
            "Usa exchanges tipo topic para routing flexible",
            "Configura dead letter queues para mensajes fallidos",
            "Monitorea con la UI de management plugin",
        ],
        ["devops-redis", "devops-consul"],
        [],
    ),
    (
        "devops-redis",
        "Redis",
        "Almacén de datos en memoria con alta disponibilidad.",
        "Redis es una base de datos en memoria ultra-rápida. Soporta strings, hashes, lists, sets, sorted sets. Usado para caché, sesiones, colas de mensajes y análisis en tiempo real.",
        "Comandos de Redis (redis-cli)",
        [
            {"flag": "SET KEY VALUE", "description": "Almacena un valor"},
            {"flag": "GET KEY", "description": "Obtiene un valor"},
            {"flag": "DEL KEY", "description": "Elimina una clave"},
            {"flag": "EXISTS KEY", "description": "Verifica si existe una clave"},
            {"flag": "EXPIRE KEY SECONDS", "description": "Establece TTL"},
            {"flag": "HSET KEY FIELD VALUE", "description": "Almacena en hash"},
            {"flag": "LPUSH/RPUSH", "description": "Inserta en lista"},
        ],
        [
            {
                "cmd": 'redis-cli SET session:abc123 \'{"user":"admin"}\' EX 3600',
                "description": "Almacena sesión con TTL de 1 hora",
            },
            {
                "cmd": "redis-cli GET session:abc123",
                "description": "Recupera la sesión",
            },
        ],
        [
            {
                "cmd": "redis-cli KEYS 'user:*'",
                "description": "Lista todas las claves de usuarios (cuidado en producción)",
            },
        ],
        [
            {
                "error": "NOAUTH Authentication required",
                "solution": "Autentica con redis-cli -a PASSWORD o AUTH.",
            },
            {
                "error": "OOM command not allowed",
                "solution": "Aumenta maxmemory o libera memoria.",
            },
        ],
        [
            "Evita KEYS en producción, usa SCAN",
            "Usa TTL para expiración automática",
            "Habilita AOF o RDB para persistencia",
        ],
        ["devops-mongodb", "devops-rabbitmq"],
        [],
    ),
    (
        "devops-mongodb",
        "MongoDB",
        "Base de datos NoSQL orientada a documentos.",
        "MongoDB almacena documentos JSON flexibles en colecciones. Ideal para datos semi-estructurados, prototipado rápido y escalado horizontal.",
        "Comandos de MongoDB (mongosh)",
        [
            {"flag": "db.collection.find()", "description": "Busca documentos"},
            {
                "flag": "db.collection.insertOne()",
                "description": "Inserta un documento",
            },
            {
                "flag": "db.collection.updateOne()",
                "description": "Actualiza un documento",
            },
            {
                "flag": "db.collection.deleteOne()",
                "description": "Elimina un documento",
            },
            {
                "flag": "db.collection.aggregate()",
                "description": "Pipeline de agregación",
            },
            {"flag": "show dbs", "description": "Lista bases de datos"},
        ],
        [
            {
                "cmd": "db.users.find({status: 'active'}).limit(10)",
                "description": "Busca usuarios activos (máx 10)",
            },
            {
                "cmd": "db.users.insertOne({name: 'Juan', email: 'juan@example.com'})",
                "description": "Inserta un documento",
            },
        ],
        [
            {
                "cmd": "db.orders.aggregate([\n  {$match: {status: 'completed'}},\n  {$group: {_id: '$customerId', total: {$sum: '$amount'}}}\n])",
                "description": "Agrega órdenes por cliente",
            },
        ],
        [
            {
                "error": "MongoNetworkError",
                "solution": "Verifica la conexión y el URI de conexión.",
            },
        ],
        [
            "Usa índices para consultas frecuentes",
            "Configura replica sets para alta disponibilidad",
            "Usa aggregation pipelines para análisis complejo",
        ],
        ["devops-redis", "devops-postgres-admin"],
        [],
    ),
    (
        "devops-postgres-admin",
        "PostgreSQL Administration",
        "Administración y gestión de bases de datos PostgreSQL.",
        "PostgreSQL es una base de datos relacional robusta y extensible. Ofrece soporte JSON, tablas particionadas, extensiones y altísimo rendimiento para cargas de trabajo analíticas y transaccionales.",
        "Comandos de PostgreSQL (psql)",
        [
            {"flag": "\\l", "description": "Lista bases de datos"},
            {"flag": "\\dt", "description": "Lista tablas"},
            {"flag": "\\d TABLE", "description": "Describe una tabla"},
            {"flag": "\\du", "description": "Lista usuarios/roles"},
            {
                "flag": "SELECT pg_size_pretty(pg_database_size('mydb'))",
                "description": "Tamaño de la base de datos",
            },
            {
                "flag": "SELECT * FROM pg_stat_activity",
                "description": "Conexiones activas",
            },
        ],
        [
            {
                "cmd": "SELECT tablename FROM pg_tables WHERE schemaname = 'public'",
                "description": "Lista tablas del schema public",
            },
            {
                "cmd": "SELECT * FROM pg_stat_activity WHERE state = 'active'",
                "description": "Queries activas actualmente",
            },
        ],
        [
            {
                "cmd": "SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE state = 'idle' AND query_start < now() - interval '1 hour'",
                "description": "Termina conexiones idle por más de 1 hora",
            },
        ],
        [
            {
                "error": "FATAL: too many connections",
                "solution": "Aumenta max_connections o cierra conexiones idle.",
            },
            {
                "error": "deadlock detected",
                "solution": "Revisa el orden de locks y transacciones.",
            },
        ],
        [
            "Configura pg_hba.conf para acceso seguro",
            "Usa VACUUM ANALYZE regularmente",
            "Monitorea pg_stat_statements para queries lentas",
        ],
        ["devops-redis", "devops-kubectl"],
        [],
    ),
]

for entry in entries:
    add(*entry)

out = "C:/Users/Admon/Desktop/technology_stack/data/cheatsheets/devops.json"
with open(out, "w", encoding="utf-8") as f:
    json.dump(data, f, indent=2, ensure_ascii=False)
print(f"Written {len(data)} DevOps cheatsheet entries")
