#!/usr/bin/env python3
import json

path = r"C:\Users\Admon\Desktop\technology_stack\data\glossary\kubernetes.json"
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
            "category": "Kubernetes",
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


# ─── 1. Conceptos Core (~12) ───────────────────────────────────────────────

add(
    "Pod",
    "pod",
    "Conceptos Core",
    "Básico",
    "Unidad más pequeña desplegable en Kubernetes que contiene uno o más contenedores.",
    "Un Pod es la unidad fundamental de despliegue en Kubernetes. Representa un grupo de uno o más contenedores que comparten almacenamiento, red y un ciclo de vida conjunto. Los contenedores dentro de un mismo Pod siempre se programan en el mismo nodo y comparten el mismo contexto de red, pudiendo comunicarse entre sí a través de localhost. Los Pods son efímeros y no se recrean automáticamente tras finalizar; para su gestión se utilizan controladores de alto nivel como Deployments o StatefulSets.",
    "Los Pods son la base de todo en Kubernetes. Sin Pods no existirían workloads. Entenderlos es esencial para diseñar arquitecturas correctas en clústeres.",
    "Kubernetes asigna un identificador único (UID) a cada Pod, le asigna un IP dentro del rango de red del clúster y ejecuta los contenedores definidos en su especificación. El kubelet en el nodo monitoriza el estado del Pod y reporta al API Server. Si un contenedor dentro del Pod falla, el reinicio se rige por la política de reinicio definida.",
    """apiVersion: v1
kind: Pod
metadata:
  name: mi-pod
  labels:
    app: mi-app
spec:
  containers:
    - name: nginx
      image: nginx:1.25
      ports:
        - containerPort: 80
      resources:
        requests:
          memory: "64Mi"
          cpu: "250m"
        limits:
          memory: "128Mi"
          cpu: "500m" """,
    [
        "Unidad de despliegue más ligera y simple",
        "Permite agrupar contenedores que deben coexistir",
        "Facilita la comunicación entre contenedores vía localhost",
    ],
    [
        "Crear Pods directamente en lugar de usar Deployments",
        "No definir requests y limits de recursos",
        "No usar labels para identificación",
    ],
    ["kubectl", "containerd"],
    [],
    [],
    [],
    ["kubernetes", "pod", "contenedores", "workloads"],
)

add(
    "Node",
    "node",
    "Conceptos Core",
    "Básico",
    "Máquina física o virtual que forma parte del clúster Kubernetes y ejecuta Pods.",
    "Un Node (nodo) es una máquina—física o virtual—que forma parte de un clúster Kubernetes y donde se ejecutan los Pods. Cada nodo contiene los servicios necesarios para ejecutar contenedores, incluyendo el kubelet, un agente de contenedor runtime y kube-proxy. Los nodos son gestionados por el control plane. Existen nodos master (de control) y nodos worker (de trabajo). Cada nodo tiene una dirección IP y es identificado por su nombre dentro del clúster.",
    "Los nodos son la infraestructura de cómputo del clúster. Sin nodos no hay capacidad para ejecutar workloads. La gestión correcta de nodos garantiza disponibilidad y escalabilidad.",
    "El kubelet en cada nodo se comunica con el API Server para recibir instrucciones sobre los Pods que debe ejecutar. El kube-proxy gestiona las reglas de red para redirigir tráfico hacia los Pods. El container runtime (como containerd o CRI-O) ejecuta los contenedores. El node reporta su estado (Ready, NotReady, etc.) al control plane periódicamente.",
    """# Verificar nodos del clúster
kubectl get nodes

# Etiquetar un nodo
kubectl label node nodo-1 ambiente=produccion

# Draineo de un nodo
kubectl drain nodo-1 --ignore-daemonsets --delete-emptydir-data

# Verificar estado de un nodo
kubectl describe node nodo-1""",
    [
        "Permite escalar el clúster añadiendo más capacidad",
        "Proporciona aislamiento de recursos entre workloads",
        "Soporta nodos con diferentes arquitecturas y sistemas operativos",
    ],
    [
        "No monitorizar el estado de los nodos regularmente",
        "No aplicar taints y tolerations para controlar asignación de Pods",
        "No planificar el capacity planning de los nodos",
    ],
    ["kubectl", "kubelet"],
    [],
    [],
    [],
    ["kubernetes", "node", "infraestructura", "clúster"],
)

add(
    "Cluster",
    "cluster",
    "Conceptos Core",
    "Básico",
    "Conjunto de nodos gestionados por Kubernetes que ejecutan aplicaciones en contenedores.",
    "Un clúster de Kubernetes es un conjunto de nodos (máquinas) que funcionan como una sola unidad para ejecutar aplicaciones containerizadas. Está compuesto por un plane de control (control plane) que gestiona el clúster y uno o más nodos de trabajo (worker nodes) que ejecutan los contenedores. El clúster permite orquestar, escalar y gestionar aplicaciones de forma declarativa, garantizando alta disponibilidad y tolerancia a fallos.",
    "El clúster es la unidad base de Kubernetes. Toda infraestructura k8s se organiza en clústeres. Entender su arquitectura es fundamental para operaciones exitosas.",
    "El control plane recibe las declaraciones del usuario a través del API Server, las almacena en etcd, calcula el estado deseado y el scheduler asigna Pods a nodos disponibles. Los controllers aseguran que el estado real converge con el estado deseado. Los nodos ejecutan los Pods reportando su estado al control plane continuamente.",
    """# Crear un clúster con kind
kind create cluster --name mi-cluser

# Verificar componentes del clúster
kubectl cluster-info

# Verificar el contexto actual
kubectl config current-context

# Listar todos los clústers configurados
kubectl config get-clusters""",
    [
        "Orquestación automática de contenedores",
        "Escalado horizontal automático",
        "Auto-sanación de workloads fallidos",
    ],
    [
        "No planificar la topología del clúster",
        "No configurar alta disponibilidad del control plane",
        "No monitorear el uso de recursos a nivel de clúster",
    ],
    ["kubectl", "kind", "minikube"],
    [],
    [],
    [],
    ["kubernetes", "cluster", "orquestación", "infraestructura"],
)

add(
    "Control Plane",
    "control-plane",
    "Conceptos Core",
    "Intermedio",
    "Componentes que gestionan el clúster Kubernetes, tomando decisiones globales y detectando eventos.",
    "El Control Plane (plano de control) es el conjunto de componentes que gobiernan el clúster de Kubernetes. Sus responsabilidades incluyen tomar decisiones globales sobre el clúster (por ejemplo, programar workloads), detectar y responder a eventos del clúster (por ejemplo, reiniciar un Pod cuando un contenedor falla), y ejecutar procesos de bucle de control que propagan cambios a través del clúster. Los componentes principales son: kube-apiserver, etcd, kube-scheduler y kube-controller-manager.",
    "El control plane es el cerebro del clúster. Sin él, no hay toma de decisiones ni gestión del estado. Su disponibilidad es crítica para la operación continua.",
    "El API Server expone la API de Kubernetes. etcd almacena el estado del clúster como fuente de verdad. El scheduler determina en qué nodo se ejecuta cada Pod. Los controladores monitorean el estado y realizan acciones para alcanzar el estado deseado. En clústeres gestionados (EKS, GKE, AKS), el control plane lo gestiona el proveedor.",
    """# Verificar componentes del control plane
kubectl get pods -n kube-system

# Verificar eventos del clúster
kubectl get events --sort-by='.lastTimestamp'

# Verificar componentes
kubectl componentstatuses""",
    [
        "Centraliza la gestión del clúster",
        "Permite alta disponibilidad con múltiples réplicas",
        "Mantiene el estado declarativo del sistema",
    ],
    [
        "No implementar HA en el control plane",
        "No respaldar etcd periódicamente",
        "No monitorear la latencia del API Server",
    ],
    ["kubectl", "etcd"],
    [],
    [],
    [],
    ["kubernetes", "control-plane", "arquitectura", "infraestructura"],
)

add(
    "API Server (kube-apiserver)",
    "api-server",
    "Conceptos Core",
    "Intermedio",
    "Componente central del control plane que expone la API de Kubernetes y procesa solicitudes REST.",
    "El kube-apiserver es el componente front-end del control plane de Kubernetes. Expone la API HTTP/REST que se utiliza para interactuar con el clúster. Es el punto de entrada central para todas las peticiones REST. Valida y procesa las solicitudes, interactúa con etcd para persistir el estado, y sirve como el punto de conexión entre las distintas partes del sistema. Es el único componente del control plane que se comunica directamente con etcd.",
    "El API Server es la puerta de entrada al clúster. Todas las operaciones pasan por él, incluyendo kubectl, el dashboard y cualquier cliente API. Su disponibilidad y rendimiento son críticos.",
    "El API Server recibe peticiones HTTP, las autentica y autoriza, valida el esquema, guarda el estado en etcd y retorna la respuesta. Utiliza watch para notificar a los controladores sobre cambios. Puede escalar horizontalmente detrás de un load balancer. Ofrece API groups y versionado para compatibilidad.",
    """# Consultar la API de Kubernetes
kubectl get --raw /api/v1/namespaces

# Verificar la versión de la API
kubectl api-versions

# Listar recursos disponibles
kubectl api-resources

# Consulta directa a la API
curl -k https://<api-server>:6443/api/v1/pods""",
    [
        "Punto único de entrada para toda gestión del clúster",
        "Soporta autenticación y autorización robusta",
        "Permite escalado horizontal del control plane",
    ],
    [
        "No configurar límites de concurrencia en el API Server",
        "No usar autenticación por certificados en producción",
        "No monitorear la latencia de las respuestas",
    ],
    ["kubectl"],
    [],
    [],
    [],
    ["kubernetes", "api-server", "control-plane", "rest-api"],
)

add(
    "etcd",
    "etcd",
    "Conceptos Core",
    "Intermedio",
    "Base de datos distribuida clave-valor que almacena el estado del clúster Kubernetes.",
    "etcd es una base de datos distribuida clave-valor de alta disponibilidad que sirve como el almacén de estado único (single source of truth) para todos los datos del clúster de Kubernetes. Almacena la configuración del clúster, los recursos y los secretos. Utiliza el protocolo Raft para el consenso entre nodos en un clúster distribuido. etcd es la pieza más crítica del clúster; sin ella, el control plane no puede funcionar.",
    "etcd es el corazón del estado del clúster. Si etcd pierde datos, el clúster pierde su estado conocido. Su disponibilidad y respaldo son absolutamente críticos para producción.",
    "etcd utiliza un modelo de consenso distribuido (Raft) para garantizar consistencia. Los datos se almacenan como pares clave-valor con soporte para watch y transacciones. En Kubernetes, el API Server es el único componente que se comunica con etcd. Se recomienda ejecutar un clúster etcd con al menos 3 miembros en producción.",
    """# Verificar clúster etcd (si está acceso directo)
ETCDCTL_API=3 etcdctl --endpoints=https://127.0.0.1:2379 \
  --cacert=/etc/kubernetes/pki/etcd/ca.crt \
  --cert=/etc/kubernetes/pki/etcd/server.crt \
  --key=/etc/kubernetes/pki/etcd/server.key \
  member list

# Realizar respaldo de etcd
ETCDCTL_API=3 etcdctl snapshot save /backup/etcd-snapshot.db

# Verificar estado del respaldo
ETCDCTL_API=3 etcdctl snapshot status /backup/etcd-snapshot.db --write-out=table""",
    [
        "Fuente única y consistente de estado para el clúster",
        "Soporta alta disponibilidad con replicación",
        "Permite watch para notificaciones de cambios en tiempo real",
    ],
    [
        "No respaldar etcd regularmente",
        "No ejecutar etcd con menos de 3 nodos en producción",
        "No monitorear el tamaño de la base de datos",
    ],
    ["etcd"],
    [],
    [],
    [],
    ["kubernetes", "etcd", "base-de-datos", "estado"],
)

add(
    "Scheduler (kube-scheduler)",
    "scheduler",
    "Conceptos Core",
    "Intermedio",
    "Componente que asigna Pods a nodos del clúster según restricciones y disponibilidad de recursos.",
    "El kube-scheduler es el componente del control plane responsable de asignar Pods nuevos a nodos del clúster. Observa los Pods creados que no tienen nodo asignado y asigna un nodo óptimo para su ejecución. El proceso de programación tiene múltiples fases: filtrado (elimina nodos que no cumplan requisitos) y puntuación (selecciona el nodo más adecuado entre los candidatos). Considera factores como recursos disponibles, afinidad/antiafinidad, taints/tolerations, y restricciones de política.",
    "El scheduler es responsable de la distribución eficiente de workloads en el clúster. Un buen scheduler garantiza que los recursos se usen de forma óptima y que los requisitos de los workloads se cumplan.",
    "Cuando un Pod se crea sin nodo específico, el scheduler entra en acción. Primero ejecuta filtros para descartar nodos inválidos (por falta de recursos, taints sin toleration, etc.). Luego aplica funciones de puntuación para rankear los nodos candidatos. El nodo con mayor puntuación recibe el Pod. Los usuarios pueden influir con nodeSelector, affinity, taints/tolerations y topologySpreadConstraints.",
    """# Forzar un Pod a un nodo específico
apiVersion: v1
kind: Pod
metadata:
  name: pod-en-nodo-especifico
spec:
  containers:
    - name: app
      image: nginx
  nodeSelector:
    kubernetes.io/os: linux

# Ver pods pendientes de programación
kubectl get pods --field-selector=status.phase=Pending""",
    [
        "Distribuye workloads de forma inteligente",
        "Soporta restricciones complejas de programación",
        "Extensible con custom schedulers",
    ],
    [
        "No configurar requests de recursos en los Pods",
        "No usar topologySpreadConstraints para distribución uniforme",
        "No monitorear Pods pendientes de scheduling",
    ],
    ["kubectl"],
    [],
    [],
    [],
    ["kubernetes", "scheduler", "programación", "control-plane"],
)

add(
    "Controller Manager (kube-controller-manager)",
    "controller-manager",
    "Conceptos Core",
    "Intermedio",
    "Proceso que ejecuta los bucles de control para mantener el estado del clúster.",
    "El kube-controller-manager es un daemon que ejecuta los controladores de bucle de control (control loops). Cada controlador observa el estado compartido del clúster a través del API Server y realiza cambios para mover el estado actual hacia el estado deseado. Los controladores incluyen: node controller (para nodos), replication controller (para réplicas de Pods), endpoint controller (para endpoints de servicios), y service account & token controllers (para cuentas de servicio).",
    "Los controladores son la fuerza motriz de Kubernetes. Ejecutan los bucles de reconciliación que mantienen el clúster en el estado declarado por el usuario.",
    "Cada controlador implementa un patrón de loop de control: observa el estado actual, compara con el estado deseado, y toma acciones para reconciliar diferencias. Por ejemplo, el ReplicaSet controller verifica que el número de réplicas corriendo coincida con el especificado. Si falta una réplica, crea un nuevo Pod. Todos los controladores ejecutan sus loops de forma concurrente y coordinada.",
    """# Ver los controladores activos en un namespace
kubectl get deployments -n kube-system

# Ver controladores replicaset
kubectl get replicasets

# Describir un deployment para ver su controller
kubectl describe deployment mi-deployment""",
    [
        "Mantiene automáticamente el estado deseado del clúster",
        "Cada controlador tiene una responsabilidad específica y acotada",
        "Permite reconciliación automática ante fallos",
    ],
    [
        "No entender qué controlador gestiona cada tipo de recurso",
        "No monitorear la latencia de reconciliación de controladores",
        "No configurar el --concurrent-syncs adecuadamente",
    ],
    ["kubectl"],
    [],
    [],
    [],
    ["kubernetes", "controller-manager", "control-plane", "bucles-de-control"],
)

add(
    "Kubelet",
    "kubelet",
    "Conceptos Core",
    "Intermedio",
    "Agente que se ejecuta en cada nodo y确保a que los contenedores estén ejecutándose según lo definido.",
    "El kubelet es un agente que se ejecuta en cada nodo del clúster Kubernetes. Se encarga de asegurarse de que los contenedores definidos en los Pods asignados al nodo estén ejecutándose correctamente y de forma saludable. El kubelet interactúa directamente con el contenedor runtime (a través de CRI) para crear, eliminar y monitorear contenedores. También reporta el estado del nodo y de los Pods al API Server. No gestiona contenedores que no hayan sido creados por Kubernetes.",
    "El kubelet es el representante de Kubernetes en cada nodo. Sin él, el control plane no podría gestionar los contenedores en ese nodo. Es fundamental para el funcionamiento del clúster.",
    "El kubelet recibe las definiciones de Pods del API Server y los traduce en llamadas al contenedor runtime (CRI) para ejecutar los contenedores. Implementa health checks (liveness, readiness, startup probes) para monitorear la salud de los contenedores. Reporta métricas del nodo y estado de los Pods al API Server periódicamente. Gestiona los volumes montados en los Pods.",
    """# Verificar el estado del kubelet en un nodo
systemctl status kubelet

# Ver logs del kubelet
journalctl -u kubelet -f

# Verificar version del kubelet
kubelet --version""",
    [
        "Ejecuta y mantiene los contenedores en cada nodo",
        "Reporta estado del nodo y Pods al control plane",
        "Implementa health checks para auto-sanación",
    ],
    [
        "No configurar correctamente los health checks",
        "No monitorear el uso de recursos del kubelet",
        "No revisar los logs del kubelet ante problemas de Pods",
    ],
    ["kubelet", "containerd"],
    [],
    [],
    [],
    ["kubernetes", "kubelet", "agente", "nodo"],
)

add(
    "Kube-proxy",
    "kube-proxy",
    "Conceptos Core",
    "Intermedio",
    "Componente de red que gestiona las reglas de red para comunicar Pods y servicios dentro del clúster.",
    "Kube-proxy es un daemon que se ejecuta en cada nodo del clúster y es responsable de mantener las reglas de red que permiten la comunicación entre Pods dentro del clúster y hacia servicios externos. Implementa los conceptos de Service de Kubernetes proporcionando balanceo de carga, service discovery y reenvío de tráfico. Utiliza diferentes modos de implementación: iptables (por defecto), IPVS o eBPF (con Cilium).",
    "Kube-proxy es esencial para la comunicación de red dentro del clúster. Sin él, los Services de Kubernetes no funcionarían y los Pods no podrían comunicarse entre sí.",
    "Kube-proxy observa los cambios en los objetos Service y Endpoint en el API Server y actualiza las reglas de red del nodo en consecuencia. En modo iptables, crea reglas NAT para redirigir tráfico. En modo IPVS, usa tablas hash para mejor rendimiento con alto número de servicios. Distribuye el tráfico entre los Pods que conforman un servicio.",
    """# Ver reglas de kube-proxy
iptables -t nat -L KUBE-SERVICES

# Ver configuración de kube-proxy
kubectl get configmap kube-proxy -n kube-system -o yaml

# Cambiar modo de kube-proxy a IPVS
kubectl edit configmap kube-proxy -n kube-system""",
    [
        "Proporciona networking básico para Services en Kubernetes",
        "Soporta múltiples modos de implementación",
        "Se actualiza automáticamente cuando cambian los Services",
    ],
    [
        "No considerar IPVS para clústeres con muchos servicios",
        "No monitorear las reglas de kube-proxy",
        "No entender las diferencias entre modos iptables e IPVS",
    ],
    ["kube-proxy"],
    [],
    [],
    [],
    ["kubernetes", "kube-proxy", "red", "networking"],
)

add(
    "Container Runtime",
    "container-runtime",
    "Conceptos Core",
    "Intermedio",
    "Software que ejecuta y gestiona contenedores en los nodos del clúster.",
    "El Container Runtime es el software responsable de ejecutar y gestionar contenedores en los nodos de Kubernetes. Desde la versión 1.24, Kubernetes solo soporta runtimes que implementen la Container Runtime Interface (CRI). Los runtimes más comunes son containerd (usado por Docker Engine, EKS, GKE) y CRI-O (usado por OpenShift). Docker fue eliminado del soporte directo a partir de la versión 1.24, aunque containerd sigue siendo ampliamente utilizado.",
    "El container runtime es la capa fundamental que ejecuta los contenedores. Elegir el runtime adecuado afecta el rendimiento, seguridad y compatibilidad del clúster.",
    "El kubelet se comunica con el container runtime a través de CRI (Container Runtime Interface). El runtime se encarga de descargar imágenes, crear y ejecutar contenedores, y gestionar su ciclo de vida. En entornos avanzados se puede usar un runtime de bajo nivel como runC o Kata Containers para aislamiento adicional. La interfaz CRI permite intercambiar runtimes sin cambiar el kubelet.",
    """# Verificar el runtime del nodo
crictl info

# Listar contenedores en ejecución
crictl ps

# Listar imágenes descargadas
crictl images

# Verificar runtime en las nodes
kubectl get nodes -o jsonpath='{.items[*].status.nodeInfo.containerRuntimeVersion}'""",
    [
        "Permite flexibilidad en la elección del runtime",
        "CRI estandariza la interfaz entre kubelet y runtime",
        "containerd es ligero y maduro para producción",
    ],
    [
        "No verificar compatibilidad del runtime con la versión de Kubernetes",
        "No configurar la política de descarga de imágenes",
        "No monitorear el almacenamiento del runtime",
    ],
    ["containerd", "cri-o", "crictl"],
    [],
    [],
    [],
    ["kubernetes", "container-runtime", "containerd", "contenedores"],
)

add(
    "Namespace",
    "namespace",
    "Conceptos Core",
    "Básico",
    "Mecanismo para dividir físicamente un clúster en subclústeres virtuales.",
    "Un Namespace es una forma de dividir los recursos de un clúster Kubernetes en grupos lógicos y aislados. Permite que múltiples equipos o proyectos compartan el mismo clúster de forma ordenada, con cuotas de recursos, políticas de red y control de acceso independientes. Kubernetes incluye por defecto namespaces como default, kube-system, kube-public y kube-node-lease. Los usuarios pueden crear namespaces personalizados para organizar sus workloads.",
    "Los Namespaces son la herramienta de organización fundamental en clústeres compartidos. Permiten aislamiento lógico, control de acceso y cuotas de recursos por equipo o proyecto.",
    "Los namespaces crean un espacio de nombres aislado para recursos como Pods, Services, Deployments y ConfigMaps. Los recursos dentro de un namespace pueden comunicarse entre sí por nombre, pero requieren prefijo explícito para acceder a recursos en otros namespaces. Las NetworkPolicies, ResourceQuotas y RBAC se aplican por namespace, permitiendo un control granular.",
    """# Listar namespaces
kubectl get namespaces

# Crear un namespace
kubectl create namespace mi-equipo

# Ver recursos en un namespace
kubectl get all -n mi-equipo

# Establecer namespace por defecto
kubectl config set-context --current --namespace=mi-equipo""",
    [
        "Permite aislamiento lógico en un clúster compartido",
        "Facilita el control de acceso y cuotas de recursos",
        "Organiza workloads por equipo, proyecto o ambiente",
    ],
    [
        "Usar el namespace default para workloads de producción",
        "No configurar ResourceQuotas por namespace",
        "No crear namespaces innecesariamente",
    ],
    ["kubectl"],
    [],
    [],
    [],
    ["kubernetes", "namespace", "organización", "aislamiento"],
)

# ─── 2. Workloads (~12) ────────────────────────────────────────────────────

add(
    "Deployment",
    "deployment",
    "Workloads",
    "Básico",
    "Objeto de API que gestiona Pods replicados y despliegues declarativos de aplicaciones.",
    "Un Deployment es un objeto de API de Kubernetes que proporciona actualizaciones declarativas para Pods y ReplicaSets. Describes el estado deseado, y el Deployment controller cambia el estado actual al estado deseado a una velocidad controlada. Los Deployments son el caso de uso más común para stateless applications. Gestionan creación, escalado, actualizaciones y rollbacks de forma automática.",
    "Los Deployments son el workloads más utilizado en Kubernetes para aplicaciones stateless. Dominarlos es esencial para cualquier operador de Kubernetes.",
    "Un Deployment crea un ReplicaSet que asegura el número deseado de réplicas de Pods. Cuando se realiza un cambio en el pod template, el Deployment crea un nuevo ReplicaSet y migra los Pods gradualmente. Permite estrategias de despliegue como Rolling Update (por defecto) y Recreate. Los rollbacks se pueden realizar a revisiones anteriores.",
    """apiVersion: apps/v1
kind: Deployment
metadata:
  name: mi-app
spec:
  replicas: 3
  selector:
    matchLabels:
      app: mi-app
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0
  template:
    metadata:
      labels:
        app: mi-app
    spec:
      containers:
        - name: app
          image: mi-app:v2
          ports:
            - containerPort: 8080
          resources:
            requests:
              memory: "128Mi"
              cpu: "250m"
            limits:
              memory: "256Mi"
              cpu: "500m" """,
    [
        "Despliegues declarativos y automatizados",
        "Rollback automático ante fallos",
        "Escalado horizontal con replicas",
    ],
    [
        "No configurar strategy adecuadamente",
        "No definir readinessProbe para despliegues graduales",
        "No usar revisiones para rollbacks",
    ],
    ["kubectl", "Helm"],
    [],
    [],
    [],
    ["kubernetes", "deployment", "despliegue", "workloads"],
)

add(
    "StatefulSet",
    "statefulset",
    "Workloads",
    "Intermedio",
    "Objeto de API para gestionar workloads stateful con identidad estable y almacenamiento persistente.",
    "Un StatefulSet es un objeto de API de Kubernetes diseñado para gestionar aplicaciones stateful (con estado). A diferencia de los Deployments, los StatefulSets garantizan un orden de despliegue y eliminación establecido, identidad de red única y persistente, y almacenamiento persistente por Pod. Es ideal para bases de datos, sistemas de mensajería y cualquier aplicación que requiera identidad estable.",
    "Los StatefulSets son esenciales para workloads stateful como bases de datos, caches distribuidos y sistemas de mensajería en Kubernetes.",
    "Cada Pod en un StatefulSet tiene un nombre predecible (nombre-0, nombre-1, etc.) y una dirección de red estable. Se crean y eliminan en orden estricto (0 a N para creación, N a 0 para eliminación). Cada Pod puede tener su propio PersistentVolumeClaim. El Headless Service se usa comúnmente con StatefulSets para DNS estable.",
    """apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: mysql
spec:
  serviceName: mysql-headless
  replicas: 3
  selector:
    matchLabels:
      app: mysql
  template:
    metadata:
      labels:
        app: mysql
    spec:
      containers:
        - name: mysql
          image: mysql:8.0
          ports:
            - containerPort: 3306
          volumeMounts:
            - name: data
              mountPath: /var/lib/mysql
  volumeClaimTemplates:
    - metadata:
        name: data
      spec:
        accessModes: ["ReadWriteOnce"]
        storageClassName: fast
        resources:
          requests:
            storage: 10Gi""",
    [
        "Identidad estable para cada Pod",
        "Orden garantizado de despliegue y eliminación",
        "Almacenamiento persistente por Pod",
    ],
    [
        "No usar Headless Service con StatefulSets",
        "No configurar volumeClaimTemplates adecuadamente",
        "No planificar el orden de eliminación",
    ],
    ["kubectl"],
    [],
    [],
    [],
    ["kubernetes", "statefulset", "stateful", "workloads"],
)

add(
    "DaemonSet",
    "daemonset",
    "Workloads",
    "Intermedio",
    "Objeto que asegura que una copia de un Pod se ejecute en todos (o algunos) nodos del clúster.",
    "Un DaemonSet es un objeto de API de Kubernetes que asegura que exactamente una copia de un Pod se ejecute en todos los nodos del clúster (o en nodos seleccionados con tolerations). Es ideal para servicios de infraestructura como collectores de logs (Fluentd), monitoreo de red (Prometheus Node Exporter), almacenamiento distribuido (Ceph) y redes (Calico, Cilium). Los DaemonSets crean Pods conforme se añaden nodos al clúster.",
    "Los DaemonSets son fundamentales para servicios de infraestructura que deben ejecutarse en cada nodo. Son la base de许多 herramientas de monitoreo, redes y almacenamiento en Kubernetes.",
    "Cuando se crea un DaemonSet, crea Pods en todos los nodos que cumplan las condiciones (nodeAffinity, tolerations). Si un nodo es eliminado, el Pod correspondiente también se elimina. Las actualizaciones se pueden hacer de forma gradual con estrategias como RollingUpdate o OnDelete. El scheduler de Kubernetes ignora los DaemonSets ya que garantizan ejecución en cada nodo.",
    """apiVersion: apps/v1
kind: DaemonSet
metadata:
  name: prometheus-node-exporter
  namespace: monitoring
spec:
  selector:
    matchLabels:
      app: prometheus-node-exporter
  template:
    metadata:
      labels:
        app: prometheus-node-exporter
    spec:
      tolerations:
        - key: node-role.kubernetes.io/control-plane
          effect: NoSchedule
      containers:
        - name: node-exporter
          image: prom/node-exporter:latest
          ports:
            - containerPort: 9100
          volumeMounts:
            - name: proc
              mountPath: /host/proc
              readOnly: true
      volumes:
        - name: proc
          hostPath:
            path: /proc""",
    [
        "Garantiza ejecución en todos los nodos automáticamente",
        "Ideal para servicios de infraestructura y monitoreo",
        "Se adapta automáticamente a nuevos nodos",
    ],
    [
        "No configurar tolerations para nodos especiales",
        "No usar DaemonSets para workloads que no necesitan ejecutarse en todos los nodos",
        "No configurar recursos mínimos en los Pods del DaemonSet",
    ],
    ["kubectl"],
    [],
    [],
    [],
    ["kubernetes", "daemonset", "nodos", "infraestructura"],
)

add(
    "Job",
    "job",
    "Workloads",
    "Básico",
    "Objeto de API que crea uno o más Pods y se asegura de que terminen exitosamente.",
    "Un Job es un objeto de API de Kubernetes que crea uno o más Pods y garantiza que un número especificado de ellos termine exitosamente. Los Jobs son útiles para tareas de procesamiento por lotes, migraciones de datos, ejecución de scripts y cualquier tarea que tenga un inicio y fin definidos. A diferencia de los Deployments, los Pods de un Job no se reinician cuando terminan exitosamente.",
    "Los Jobs permiten ejecutar tareas de procesamiento por lotes en Kubernetes, algo que los Deployments no manejan de forma nativa.",
    "Un Job crea Pods que ejecutan un proceso hasta completarse. El parámetro completions define cuántos Pods deben terminar exitosamente. parallelism controla cuántos Pods corren simultáneamente. backoffLimit define cuántos reintentos se permiten antes de marcar el Job como fallido. Los Pods terminados no se eliminan automáticamente para permitir inspección de logs.",
    """apiVersion: batch/v1
kind: Job
metadata:
  name: migracion-datos
spec:
  completions: 5
  parallelism: 2
  backoffLimit: 3
  template:
    spec:
      containers:
        - name: migrador
          image: mi-app/migrador:v1
          command: ["python", "migrar.py"]
      restartPolicy: Never
  ttlSecondsAfterFinished: 3600""",
    [
        "Ejecuta tareas batch de forma nativa en Kubernetes",
        "Controla reintentos y paralelismo automáticamente",
        "Integración directa con el ecosistema Kubernetes",
    ],
    [
        "No configurar ttlSecondsAfterFinished para limpieza automática",
        "No definir backoffLimit adecuadamente",
        "Usar Jobs para procesos que deberían ser long-running",
    ],
    ["kubectl"],
    [],
    [],
    [],
    ["kubernetes", "job", "batch", "workloads"],
)

add(
    "CronJob",
    "cronjob",
    "Workloads",
    "Básico",
    "Objeto que ejecuta Jobs de forma recurrente según una agenda de tiempo similar a cron.",
    "Un CronJob es un objeto de API de Kubernetes que crea Jobs de forma recurrente basándose en una expresión de cron. Es ideal para tareas programadas como respaldos diarios, reportes nocturnos, limpieza de datos y tareas de mantenimiento. Cada CronJob crea un Job que a su vez crea uno o más Pods para ejecutar la tarea.",
    "Los CronJobs son la forma nativa de ejecutar tareas programadas en Kubernetes, eliminando la necesidad de schedulers externos.",
    "El CronJob utiliza sintaxis de cron para definir la frecuencia de ejecución. Cuando se alcanza el horario programado, crea un Job que ejecuta la tarea. La concurrencia se puede controlar con las políticas Allow, Forbid o Replace. Los Jobs generados se pueden limitar con successfulJobsHistoryLimit y failedJobsHistoryLimit.",
    """apiVersion: batch/v1
kind: CronJob
metadata:
  name: respaldo-diario
spec:
  schedule: "0 2 * * *"
  concurrencyPolicy: Forbid
  successfulJobsHistoryLimit: 3
  failedJobsHistoryLimit: 1
  jobTemplate:
    spec:
      completions: 1
      template:
        spec:
          containers:
            - name: respaldador
              image: mi-app/backup:v1
              command: ["python", "respaldar.py"]
          restartPolicy: OnFailure""",
    [
        "Ejecución programada nativa en Kubernetes",
        "Control de concurrencia y limpieza automática",
        "Integración directa con el ecosistema Kubernetes",
    ],
    [
        "No usar zona horaria correcta en la expresión de cron",
        "No configurar concurrencyPolicy para evitar solapamientos",
        "No monitorear los CronJobs programados",
    ],
    ["kubectl"],
    [],
    [],
    [],
    ["kubernetes", "cronjob", "cron", "tareas-programadas"],
)

add(
    "ReplicaSet",
    "replicaset",
    "Workloads",
    "Básico",
    "Objeto que mantiene un conjunto estable de Pods replicados ejecutándose en todo momento.",
    "Un ReplicaSet es un objeto de API de Kubernetes cuyo propósito es mantener un conjunto estable de Pods replicados ejecutándose en todo momento. Asegura que un número específico de réplicas de un Pod esté disponible en cualquier momento. Los ReplicaSets rara vez se crean directamente; en su lugar, los Deployments los gestionan automáticamente. Los ReplicaSets son los sucesores de los ReplicationControllers con soporte para selectores de conjunto.",
    "Los ReplicaSets son los mecanismos subyacentes que garantizan la disponibilidad de Pods. Aunque rara vez se crean directamente, entenderlos es clave para comprender cómo funcionan los Deployments.",
    "Un ReplicaSet usa un selector de labels para identificar los Pods que gestiona. Si un Pod falla o es eliminado, el ReplicaSet lo reemplaza automáticamente. El campo replicas define cuántas réplicas deben existir en todo momento. Los ReplicaSets pueden escalar añadiendo o eliminando Pods según la demanda.",
    """apiVersion: apps/v1
kind: ReplicaSet
metadata:
  name: mi-replicaset
spec:
  replicas: 3
  selector:
    matchLabels:
      app: mi-app
  template:
    metadata:
      labels:
        app: mi-app
    spec:
      containers:
        - name: app
          image: nginx:1.25
          ports:
            - containerPort: 80""",
    [
        "Garantiza disponibilidad continua de Pods",
        "Reemplazo automático de Pods fallidos",
        "Base para los Deployments",
    ],
    [
        "Crear ReplicaSets directamente en lugar de usar Deployments",
        "No usar labels consistentes en los Pods",
        "No configurar el selector correctamente",
    ],
    ["kubectl"],
    [],
    [],
    [],
    ["kubernetes", "replicaset", "redundancia", "workloads"],
)

add(
    "ReplicationController",
    "replication-controller",
    "Workloads",
    "Básico",
    "Predecesor de ReplicaSet que garantiza un número específico de réplicas de un Pod.",
    "Un ReplicationController es un objeto de API de Kubernetes (ahora en desuso) que garantiza que un número específico de réplicas de un Pod se ejecute en todo momento. Es el predecesor del ReplicaSet y fue reemplazado por este último debido a que el ReplicationController solo soporta igualdad de etiquetas (equality-based) mientras que ReplicaSet soporta selectores de conjunto (set-based). Aún funciona pero no se recomienda su uso en nuevas configuraciones.",
    "Aunque el ReplicationController está obsoleto, comprenderlo ayuda a entender la evolución de Kubernetes y por qué los ReplicaSets son preferibles.",
    "El ReplicationController monitorea los Pods que coinciden con su selector. Si el número de Pods ejecutándose es menor al deseado, crea nuevos. Si hay más, elimina los excedentes. Utiliza una política de selección por igualdad de etiquetas, lo que limita su flexibilidad comparado con ReplicaSet.",
    """# ReplicationController (obsoleto, usar ReplicaSet)
apiVersion: v1
kind: ReplicationController
metadata:
  name: mi-rc
spec:
  replicas: 3
  selector:
    app: mi-app
  template:
    metadata:
      labels:
        app: mi-app
    spec:
      containers:
        - name: app
          image: nginx:1.25""",
    [
        "Concepto base para entender ReplicaSets y Deployments",
        "Todavía funciona en versiones actuales de Kubernetes",
    ],
    [
        "Usar ReplicationController en lugar de ReplicaSet o Deployment",
        "No migrar de ReplicationController a ReplicaSet",
        "Confundir ReplicationController con ReplicaSet",
    ],
    ["kubectl"],
    [],
    [],
    [],
    ["kubernetes", "replicationcontroller", "legacy", "workloads"],
)

add(
    "Pod Lifecycle",
    "pod-lifecycle",
    "Workloads",
    "Intermedio",
    "Fases del ciclo de vida de un Pod: Pending, Running, Succeeded, Failed y Unknown.",
    "El ciclo de vida de un Pod describe las diferentes fases por las que pasa un Pod desde su creación hasta su eliminación. Las fases son: Pending (aceptado pero contenedores no creados aún), Running (al menos un contenedor ejecutándose), Succeeded (todos los contenedores terminaron exitosamente), Failed (todos los contenedores terminaron y al menos uno falló), y Unknown (estado del Pod desconocido, generalmente por error de comunicación con el nodo).",
    "Comprender el ciclo de vida de un Pod es fundamental para diagnosticar problemas y diseñar aplicaciones resilientes en Kubernetes.",
    "Un Pod comienza en Pending cuando es aceptado pero aún no está ejecutándose. Pasa a Running cuando al menos un contenedor está ejecutándose. Puede transicionar a Succeeded si todos los contenedores terminan exitosamente (típico en Jobs). Fallinga si algún contenedor termina con error y no se reinicia. Se marca como Unknown cuando el kubelet no puede comunicarse con el Pod. Los Pods pueden tener initializers que retrasan su fase inicial.",
    """# Ver el estado de los Pods
kubectl get pods

# Ver estado detallado
kubectl get pods -o wide

# Ver eventos de un Pod
kubectl describe pod mi-pod

# Ver fase específica
kubectl get pods --field-selector=status.phase=Running""",
    [
        "Permite monitorear el estado de los workloads",
        "Facilita la identificación de problemas en los Pods",
        "Esencial para implementar health checks",
    ],
    [
        "No monitorear la fase de los Pods regularmente",
        "No entender las transiciones entre fases",
        "No configurar restartPolicy adecuadamente",
    ],
    ["kubectl"],
    [],
    [],
    [],
    ["kubernetes", "pod", "lifecycle", "ciclo-de-vida"],
)

add(
    "Init Containers",
    "init-containers",
    "Workloads",
    "Intermedio",
    "Contenedores de inicialización que se ejecutan antes que los contenedores principales de un Pod.",
    "Los Init Containers son contenedores especializados que se ejecutan de forma secuencial antes de que los contenedores principales de un Pod arranquen. Cada Init Container debe completar exitosamente antes de que el siguiente comience. Son útiles para tareas de configuración, espera de servicios externos, migraciones de base de datos y cualquier proceso de preparación que deba completarse antes de que la aplicación principal pueda ejecutarse.",
    "Los Init Containers permiten separar la lógica de inicialización de la lógica de la aplicación, haciendo los contenedores principales más simples y robustos.",
    "Los Init Containers se ejecutan en orden, uno a uno, hasta que todos completen exitosamente. Si uno falla, Kubernetes reinicia el Pod según la restartPolicy. Los Init Containers no soportan health checks de readiness. Pueden tener diferentes imágenes, comandos y sistemas de archivos que los contenedores principales.",
    """apiVersion: v1
kind: Pod
metadata:
  name: mi-app-con-init
spec:
  initContainers:
    - name: wait-for-db
      image: busybox:1.36
      command: ['sh', '-c', 'until nc -z mysql-service 3306; do echo esperando mysql; sleep 2; done']
    - name: migrar-schema
      image: mi-app/migrator:v1
      command: ['python', 'migrar.py']
  containers:
    - name: app
      image: mi-app:v1
      ports:
        - containerPort: 8080""",
    [
        "Separa inicialización de la lógica de la aplicación",
        "Permite esperar dependencias externas antes de arrancar",
        "Facilita migraciones y configuración previa",
    ],
    [
        "No manejar el fallo de Init Containers adecuadamente",
        "Usar Init Containers para tareas que deberían ser parte del contenedor principal",
        "No implementar health checks en Init Containers",
    ],
    ["kubectl"],
    [],
    [],
    [],
    ["kubernetes", "init-containers", "inicialización", "workloads"],
)

add(
    "Sidecar",
    "sidecar",
    "Workloads",
    "Intermedio",
    "Contenedor auxiliar que se ejecuta junto al contenedor principal en un Pod para funcionalidad extendida.",
    "Un Sidecar es un patrón de diseño en Kubernetes donde un contenedor auxiliar se ejecuta junto al contenedor principal dentro de un Pod, extendiendo o mejorando su funcionalidad. Los Sidecars son contenedores de infraestructura que agregan capacidades como proxies inversos (Envoy), colectores de logs (Fluentd), monitoreo, o_TUNNELS de seguridad. Comparten el mismo filesystem y red que el contenedor principal, permitiendo una estrecha cooperación.",
    "Los Sidecars son fundamentales para arquitecturas de microservicios, implementando patrones como proxy, adapter y ambassador de forma transparente.",
    "Un Sidecar se ejecuta como un contenedor adicional en el mismo Pod que la aplicación principal. Comparte los mismos volumes y red, pudiendo interceptar tráfico, recolectar logs o monitorear métricas sin modificar la aplicación. Los Sidecars se inician antes que el contenedor principal y se detienen después. Son la base de los Service Meshes como Istio.",
    """apiVersion: v1
kind: Pod
metadata:
  name: mi-app-con-sidecar
spec:
  containers:
    - name: app
      image: mi-app:v1
      ports:
        - containerPort: 8080
    - name: log-collector
      image: fluentd:v1.16
      volumeMounts:
        - name: logs
          mountPath: /var/log/app
  volumes:
    - name: logs
      emptyDir: {}""",
    [
        "Permite agregar funcionalidad sin modificar la aplicación",
        "Facilita la implementación de patrones de infraestructura",
        "Base para Service Meshes y observabilidad",
    ],
    [
        "No configurar los Sidecars de forma que afecten el rendimiento",
        "No considerar el impacto de los Sidecars en el uso de recursos",
        "No usar Sidecars para funcionalidad que debería estar en la aplicación",
    ],
    ["Envoy", "Fluentd"],
    [],
    [],
    [],
    ["kubernetes", "sidecar", "patrón", "microservicios"],
)

add(
    "Pod Disruption Budget",
    "pdb",
    "Workloads",
    "Intermedio",
    "Objeto que limita el número de Pods que pueden estar indisponibles simultáneamente debido a interrupciones voluntarias.",
    "Un Pod Disruption Budget (PDB) es un objeto de API de Kubernetes que limita el número de Pods de un workloads que pueden estar indisponibles simultáneamente debido a interrupciones voluntarias (voluntary disruptions) como nodrain, actualizaciones de nodos o escalado del clúster. No protege contra interrupciones involuntarias como caídas de nodos. Los PDBs son esenciales para mantener la disponibilidad durante mantenimientos y actualizaciones del clúster.",
    "Los PDBs son críticos para mantener la disponibilidad de aplicaciones durante operaciones de mantenimiento del clúster. Sin ellos, el clúster puede interrumpir demasiados Pods simultáneamente.",
    "Un PDB define el número mínimo de Pods que deben estar disponibles (minAvailable) o el máximo número que pueden estar indisponibles (maxUnavailable). Cuando el clúster necesita interrumpir Pods (drain de un nodo), verifica primero los PDBs y respeta las restricciones definidas. Los PDBs solo aplican a interrupciones voluntarias; no previenen caídas de nodos o fallos de hardware.",
    """apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: mi-pdb
spec:
  minAvailable: 2
  selector:
    matchLabels:
      app: mi-app""",
    [
        "Protege la disponibilidad durante mantenimientos",
        "Controla el impacto de interrupciones voluntarias",
        "Complementa las estrategias de actualización",
    ],
    [
        "No crear PDBs para workloads críticos",
        "Configurar minAvailable demasiado alto impidiendo drains",
        "Confundir interrupciones voluntarias con involuntarias",
    ],
    ["kubectl"],
    [],
    [],
    [],
    ["kubernetes", "pdb", "disponibilidad", "resiliencia"],
)

add(
    "Rolling Update",
    "rolling-update",
    "Workloads",
    "Básico",
    "Estrategia de despliegue que actualiza Pods de forma gradual minimizando tiempo de inactividad.",
    "Un Rolling Update es la estrategia de despliegue por defecto en Kubernetes que actualiza los Pods de forma gradual, reemplazando instancias antiguas con nuevas de forma incremental. Permite actualizar aplicaciones sin tiempo de inactividad (zero-downtime deployment). Los parámetros maxSurge y maxUnavailable controlan la velocidad del despliegue. maxSurge define cuántos Pods extra se pueden crear y maxUnavailable cuántos pueden estar indisponibles.",
    "El Rolling Update es la estrategia de despliegue más común y recomendada para aplicaciones stateless, garantizando actualizaciones sin interrupciones.",
    "Cuando se actualiza la imagen o configuración de un Deployment, Kubernetes crea gradualmente nuevos Pods con la configuración actualizada mientras elimina los antiguos. El control se realiza con maxSurge (máximo de Pods extra) y maxUnavailable (máximo de Pods indisponibles). Si el nuevo Pods falla, Kubernetes detiene el despliegue y puede hacer rollback automático.",
    """# Estrategia RollingUpdate en un Deployment
apiVersion: apps/v1
kind: Deployment
metadata:
  name: mi-app
spec:
  replicas: 4
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0
  selector:
    matchLabels:
      app: mi-app
  template:
    metadata:
      labels:
        app: mi-app
    spec:
      containers:
        - name: app
          image: mi-app:v2""",
    [
        "Actualizaciones sin tiempo de inactividad",
        "Rollback automático ante fallos en la actualización",
        "Control granular de la velocidad del despliegue",
    ],
    [
        "No configurar maxUnavailable a 0 para cero downtime",
        "No verificar que la nueva imagen funcione correctamente",
        "No monitorizar el progreso del rolling update",
    ],
    ["kubectl"],
    [],
    [],
    [],
    ["kubernetes", "rolling-update", "despliegue", "zero-downtime"],
)

# ─── 3. Networking y Servicios (~10) ────────────────────────────────────────

add(
    "Service",
    "service",
    "Networking y Servicios",
    "Básico",
    "Abstracción que expone un conjunto de Pods como servicio de red con una IP estable.",
    "Un Service en Kubernetes es una abstracción que define un conjunto lógico de Pods y una política de acceso a ellos. Los Services proporcionan descubrimiento de servicios (service discovery) y balanceo de carga entre los Pods que coinciden con su selector. Cada Service recibe una IP estática (ClusterIP) que no cambia durante su existencia. Los tipos principales son ClusterIP (acceso interno), NodePort (acceso externo vía puerto del nodo) y LoadBalancer (balanceador de carga externo).",
    "Los Services son la forma fundamental de exponer y consumir aplicaciones en Kubernetes. Sin ellos, los Pods serían inaccesibles de forma estable.",
    "Un Service utiliza un selector para identificar los Pods objetivo. Crea endpoints que apuntan a las IPs de los Pods seleccionados. El kube-proxy actualiza las reglas de red (iptables/IPVS) para redirigir tráfico hacia los Pods. El DNS del clúster registra una entrada para cada Service permitiendo resolución por nombre. Los types determinan cómo se expone el servicio.",
    """apiVersion: v1
kind: Service
metadata:
  name: mi-service
spec:
  type: ClusterIP
  selector:
    app: mi-app
  ports:
    - port: 80
      targetPort: 8080
      protocol: TCP
---
# Service NodePort
apiVersion: v1
kind: Service
metadata:
  name: mi-service-nodeport
spec:
  type: NodePort
  selector:
    app: mi-app
  ports:
    - port: 80
      targetPort: 8080
      nodePort: 30080
---
# Service LoadBalancer
apiVersion: v1
kind: Service
metadata:
  name: mi-service-lb
spec:
  type: LoadBalancer
  selector:
    app: mi-app
  ports:
    - port: 80
      targetPort: 8080""",
    [
        "Service discovery y load balancing automático",
        "IP estable independiente de los Pods",
        "Múltiples tipos de exposición según necesidad",
    ],
    [
        "No usar ClusterIP para servicios que necesitan acceso externo",
        "No configurar nodePort en un rango seguro",
        "No usar LoadBalancer en cada servicio (es caro)",
    ],
    ["kubectl"],
    [],
    [],
    [],
    ["kubernetes", "service", "networking", "load-balancing"],
)

add(
    "Ingress",
    "ingress",
    "Networking y Servicios",
    "Intermedio",
    "Objeto que gestiona el acceso HTTP/HTTPS externo a los servicios dentro del clúster.",
    "Un Ingress es un objeto de API de Kubernetes que administra el acceso externo HTTP y HTTPS a los servicios dentro del clúster, típicamente para balanceo de carga, routing basado en host/path y terminación TLS. Los Ingress no exponen puertos directamente; definen reglas de routing. Requieren un Ingress Controller (como NGINX, Traefik o HAProxy) para funcionar. Los Ingress son la forma estándar de manejar tráfico web entrante en Kubernetes.",
    "Los Ingress son la puerta de entrada principal para tráfico web en Kubernetes. Permiten routing basado en host y path, terminación TLS y balanceo de carga.",
    "Un Ingress define reglas de routing que mapean hosts y paths a Services específicos. El Ingress Controller observa los objetos Ingress y configura el balanceador de carga externo (NGINX, HAProxy, etc.) según las reglas. Soporta TLS termination con certificados almacenados en Secrets. Permite anotaciones específicas del controlador para configuraciones avanzadas como rate limiting, CORS y reescritura de URLs.",
    """apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: mi-ingress
  annotations:
    nginx.ingress.kubernetes.io/rewrite-target: /
    nginx.ingress.kubernetes.io/ssl-redirect: "true"
spec:
  ingressClassName: nginx
  tls:
    - hosts:
        - app.ejemplo.com
      secretName: certificado-tls
  rules:
    - host: app.ejemplo.com
      http:
        paths:
          - path: /
            pathType: Prefix
            backend:
              service:
                name: mi-service
                port:
                  number: 80
          - path: /api
            pathType: Prefix
            backend:
              service:
                name: api-service
                port:
                  number: 8080""",
    [
        "Routing basado en host y path",
        "Terminación TLS centralizada",
        "Reutiliza un solo load balancer para múltiples servicios",
    ],
    [
        "No configurar TLS para producción",
        "No usar ingressClassName correcto",
        "No definir pathType adecuadamente",
    ],
    ["kubectl", "NGINX Ingress Controller", "Traefik"],
    [],
    [],
    [],
    ["kubernetes", "ingress", "routing", "http"],
)

add(
    "Ingress Controller",
    "ingress-controller",
    "Networking y Servicios",
    "Intermedio",
    "Componente que implementa las reglas de Ingress, gestionando el balanceo de carga HTTP/HTTPS.",
    "Un Ingress Controller es un componente que vive dentro del clúster de Kubernetes y se encarga de implementar las reglas definidas en los objetos Ingress. A diferencia de otros controladores de Kubernetes, los Ingress Controllers no se ejecutan automáticamente; deben instalarse por separado. Los más comunes son NGINX Ingress Controller, Traefik, HAProxy y Istio Gateway. Cada controller tiene sus propias anotaciones y características específicas.",
    "Los Ingress Controllers son el componentes que realmente procesa el tráfico HTTP/HTTPS. Sin uno instalado, los objetos Ingress no tienen efecto.",
    "El Ingress Controller observa los objetos Ingress en el clúster a través del API Server. Cuando detecta cambios, reconfigura su motor de routing interno (NGINX, Traefik, etc.) con las nuevas reglas. Típicamente se ejecuta como un Deployment o DaemonSet con un Service tipo LoadBalancer o NodePort para recibir tráfico externo. Cada controller soporta diferentes funcionalidades y anotaciones.",
    """# Instalar NGINX Ingress Controller con Helm
helm repo add ingress-nginx https://kubernetes.github.io/ingress-nginx
helm install ingress-nginx ingress-nginx/ingress-nginx \\
  --namespace ingress-nginx --create-namespace

# Ver Ingress Controllers instalados
kubectl get pods -n ingress-nginx

# Ver los Ingress configurados
kubectl get ingress""",
    [
        "Implementa las reglas de routing HTTP/HTTPS",
        "Múltiples opciones de controllers según necesidad",
        "Soporta TLS y configuraciones avanzadas",
    ],
    [
        "No instalar un Ingress Controller antes de crear Ingress objects",
        "No elegir el controller adecuado para el caso de uso",
        "No monitorizar el rendimiento del controller",
    ],
    ["kubectl", "NGINX Ingress Controller", "Traefik", "HAProxy"],
    [],
    [],
    [],
    ["kubernetes", "ingress-controller", "load-balancing", "http"],
)

add(
    "DNS (CoreDNS)",
    "dns-coredns",
    "Networking y Servicios",
    "Intermedio",
    "Servicio de DNS interno del clúster que permite resolución de nombres para Pods y Services.",
    "CoreDNS es el servidor DNS interno de Kubernetes que permite la resolución de nombres dentro del clúster. Proporciona registros DNS para Services y Pods, permitiendo que los componentes se comuniquen entre sí usando nombres en lugar de IPs. Cada Service recibe un registro DNS con el formato servicio.namespace.svc.cluster.local. CoreDNS reemplazó a kube-dns a partir de Kubernetes 1.12.",
    "CoreDNS es esencial para el service discovery en Kubernetes. Sin él, los Pods no podrían resolver nombres de Services y la comunicación entre servicios sería mucho más compleja.",
    "CoreDNS se ejecuta como un Deployment en el namespace kube-system. Observa la API de Kubernetes para cambios en Services y Pods y actualiza sus registros DNS dinámicamente. Los Pods reciben la IP de CoreDNS como servidor DNS a través de /etc/resolv.conf. Configurado con un Corefile que define las políticas de resolución y caché.",
    """# Ver CoreDNS en ejecución
kubectl get pods -n kube-system -l k8s-app=kube-dns

# Ver configuración de CoreDNS
kubectl get configmap coredns -n kube-system -o yaml

# Probar resolución DNS desde un Pod
kubectl run dns-test --image=busybox --rm -it -- nslookup mi-service

# Verificar resolución de servicio
kubectl run dns-test --image=busybox --rm -it -- nslookup mi-service.mi-namespace.svc.cluster.local""",
    [
        "Service discovery automático para servicios y Pods",
        "Resolución de nombres dentro del clúster",
        "Caché de resolución DNS para mejorar rendimiento",
    ],
    [
        "No monitorear el rendimiento de CoreDNS",
        "No configurar adecuadamente el Corefile",
        "No considerar escalabilidad de CoreDNS en clústeres grandes",
    ],
    ["CoreDNS", "kubectl"],
    [],
    [],
    [],
    ["kubernetes", "dns", "coredns", "service-discovery"],
)

add(
    "Network Policy",
    "network-policy",
    "Networking y Servicios",
    "Intermedio",
    "Objeto que define reglas de tráfico de red para controlar la comunicación entre Pods.",
    "Una Network Policy es un objeto de API de Kubernetes que especifica cómo los grupos de Pods están permitidos comunicarse entre sí y con otros endpoints de red. Permite definir reglas de ingress (tráfico entrante) y egress (tráfico saliente) a nivel de namespace y Pods. Las Network Policies son implementadas por los plugins CNI (como Calico, Cilium o Weave Net); no todos los CNI las soportan.",
    "Las Network Policies son fundamentales para la seguridad de red en Kubernetes. Sin ellas, todos los Pods pueden comunicarse libremente entre sí, lo cual es un riesgo en producción.",
    "Las Network Policies utilizan selectores de labels para identificar los Pods objetivo y definen reglas de tráfico ingress y egress. Si no hay Network Policy aplicada a un Pod, todo el tráfico está permitido. Cuando al menos una policy aplica al Pod, solo el tráfico explícitamente permitido está habilitado. Las policies son acumulativas y se aplican a nivel de namespace.",
    """apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: politica-basica
  namespace: mi-namespace
spec:
  podSelector:
    matchLabels:
      app: mi-app
  policyTypes:
    - Ingress
    - Egress
  ingress:
    - from:
        - podSelector:
            matchLabels:
              app: frontend
      ports:
        - port: 8080
          protocol: TCP
  egress:
    - to:
        - podSelector:
            matchLabels:
              app: base-de-datos
      ports:
        - port: 3306
          protocol: TCP""",
    [
        "Segmentación de red a nivel de Pod",
        "Seguridad zero-trust dentro del clúster",
        "Control granular de tráfico ingress y egress",
    ],
    [
        "No implementar Network Policies en producción",
        "No verificar que el CNI soporte Network Policies",
        "Usar selector vacío para aplicar a todos los Pods accidentalmente",
    ],
    ["Calico", "Cilium", "Weave Net"],
    [],
    [],
    [],
    ["kubernetes", "network-policy", "seguridad", "red"],
)

add(
    "CNI (Container Network Interface)",
    "cni",
    "Networking y Servicios",
    "Intermedio",
    "Especificación y conjunto de plugins que proporcionan networking a contenedores en Kubernetes.",
    "CNI (Container Network Interface) es una especificación y conjunto de bibliotecas para la configuración de interfaces de red en contenedores ligeros. En Kubernetes, los plugins CNI se encargan de asignar IPs a los Pods, configurar rutas de red y implementar Network Policies. Los plugins CNI más populares son Calico (políticas de red y BGP), Cilium (eBPF y seguridad), Flannel (simple y ligero), Weave Net (mesh networking) y AWS VPC CNI (integración con AWS VPC).",
    "Los CNI son la capa de networking fundamental en Kubernetes. La elección del CNI afecta directamente el rendimiento, seguridad y funcionalidades de red del clúster.",
    "Cuando un Pod es creado, el kubelet llama al plugin CNI configurado para asignar una IP al Pod, configurar la interfaz de red y establecer las rutas necesarias. Cada CNI implementa la especificación de manera diferente. Calico usa BGP para routing, Cilium usa eBPF para procesamiento de paquetes eficiente, Flannel usa overlays como VXLAN. El CNI también implementa las Network Policies de Kubernetes.",
    """# Ver plugins CNI instalados
ls /etc/cni/net.d/

# Ver configuración del CNI
cat /etc/cni/net.d/10-calico.conflist

# Verificar conectividad entre Pods
kubectl exec mi-pod -- ping -c 3 otro-pod-ip""",
    [
        "Proporciona networking básico para los Pods",
        "Soporta múltiples implementaciones según necesidad",
        "Integra Network Policies para seguridad",
    ],
    [
        "No elegir el CNI adecuado para el caso de uso",
        "No considerar el rendimiento del CNI en clústeres grandes",
        "No configurar las Network Policies del CNI",
    ],
    ["Calico", "Cilium", "Flannel", "Weave Net"],
    [],
    [],
    [],
    ["kubernetes", "cni", "networking", "red"],
)

add(
    "Service Mesh",
    "service-mesh",
    "Networking y Servicios",
    "Avanzado",
    "Infraestructura de red dedicada para manejar la comunicación entre microservicios de forma transparente.",
    "Un Service Mesh es una capa de infraestructura de red que se encarga de manejar la comunicación entre microservicios dentro de un clúster Kubernetes. Proporciona funcionalidades como balanceo de carga, encriptación mutua (mTLS), observabilidad, control de tráfico y políticas de seguridad de forma transparente para las aplicaciones. Los Service Meshes más populares son Istio (el más completo), Linkerd (más ligero), y Consul Connect.",
    "Los Service Meshes son fundamentales para arquitecturas de microservicios complejas, proporcionando observabilidad, seguridad y control de tráfico sin modificar las aplicaciones.",
    "Un Service Mesh implementa un patrón sidecar: un proxy (como Envoy) se ejecuta junto a cada contenedor de la aplicación, interceptando todo el tráfico de red. Un componente de control plane configura los proxies y aplica políticas de forma centralizada. Esto permite features como mTLS automático, circuit breaking, retries, timeouts, y métricas detalladas sin cambios en la aplicación.",
    """# Instalar Istio
istioctl install --set profile=demo

# Habilitar inyección automática de sidecar
kubectl label namespace mi-namespace istio-injection=enabled

# Verificar proxies sidecar
kubectl get pods -n mi-namespace -o jsonpath='{range .items[*]}{.metadata.name}{"\\t"}{range .spec.containers[*]}{.name}{" "}{end}{"\\n"}{end}'""",
    [
        "Observabilidad completa sin modificar aplicaciones",
        "Seguridad con mTLS automático entre servicios",
        "Control de tráfico avanzado (circuit breaking, retries)",
    ],
    [
        "Añade complejidad y overhead de rendimiento",
        "No es necesario para arquitecturas simples",
        "Requiere aprendizaje significativo para configurar correctamente",
    ],
    ["Istio", "Linkerd", "Consul Connect"],
    [],
    [],
    [],
    ["kubernetes", "service-mesh", "microservicios", "istio"],
)

add(
    "Endpoint",
    "endpoint",
    "Networking y Servicios",
    "Intermedio",
    "Objeto que contiene la dirección IP y puerto de los Pods que son objetivo de un Service.",
    "Un Endpoint es un objeto de API de Kubernetes que contiene la dirección IP y el puerto de los Pods que son objetivo de un Service. Los Endpoints se crean automáticamente cuando un Service tiene un selector que coincide con uno o más Pods. Cuando no se usa selector, se debe crear el Endpoint manualmente. Los Endpoints se actualizan dinámicamente cuando los Pods cambian (creación, eliminación, cambios de IP).",
    "Los Endpoints son el mecanismo que conecta los Services con los Pods. Sin ellos, el balanceo de carga de Services no funcionaría.",
    "Cuando un Service tiene un selector, el control plane de Kubernetes crea automáticamente un objeto Endpoints con las IPs y puertos de los Pods que coinciden. El kube-proxy usa estos Endpoints para crear las reglas de balanceo de carga. Si un Pod falla o es eliminado, su IP se retira de los Endpoints automáticamente. Los Endpoints son fundamentales para el funcionamiento de los Services.",
    """# Ver endpoints de un servicio
kubectl get endpoints mi-service

# Ver detalles de endpoints
kubectl describe endpoints mi-service

# Crear endpoint manual (para servicios sin selector)
apiVersion: v1
kind: Endpoints
metadata:
  name: servicio-externo
subsets:
  - addresses:
      - ip: 192.168.1.100
    ports:
      - port: 8080
        protocol: TCP""",
    [
        "Conecta Services con Pods automáticamente",
        "Se actualiza dinámicamente ante cambios en los Pods",
        "Permite servicios sin selector para recursos externos",
    ],
    [
        "No monitorear la disponibilidad de Endpoints",
        "No configurar health checks para mantener Endpoints precisos",
        "No entender la diferencia entre Endpoints y EndpointSlice",
    ],
    ["kubectl"],
    [],
    [],
    [],
    ["kubernetes", "endpoint", "service-discovery", "networking"],
)

add(
    "ExternalName",
    "externalname-service",
    "Networking y Servicios",
    "Intermedio",
    "Tipo de Service que mapea un nombre de servicio del clúster a un nombre DNS externo.",
    "Un ExternalName es un tipo de Service de Kubernetes que mapea un nombre de servicio dentro del clúster a un nombre DNS externo (CNAME). Permite que las aplicaciones dentro del clúster accedan a servicios externos usando el mismo patrón de descubrimiento de servicios que los servicios internos. A diferencia de otros tipos de Service, ExternalName no usa selectores ni define endpoints; simplemente crea un alias DNS CNAME.",
    "Los ExternalName Services permiten integrar servicios externos en el ecosistema de descubrimiento de servicios de Kubernetes de forma transparente.",
    "Cuando un Pod resuelve el nombre de un Service ExternalName, recibe un registro CNAME que apunta al nombre DNS externo configurado. Esto permite que las aplicaciones se comuniquen con servicios externos usando el mismo código que usa para servicios internos. Si el servicio externo cambia de dirección, solo se necesita actualizar el objeto Service ExternalName.",
    """apiVersion: v1
kind: Service
metadata:
  name: base-de-datos-externa
spec:
  type: ExternalName
  externalName: db.ejemplo.com
---
# Uso desde un Pod
# Resolución DNS: base-de-datos-externa.mi-namespace.svc.cluster.local
# Retorna CNAME: db.ejemplo.com""",
    [
        "Integra servicios externos en el descubrimiento de servicios",
        "Facilita la migración de servicios externos a internos",
        "Centraliza la configuración de servicios externos",
    ],
    [
        "No usar ExternalName para servicios que requieren balanceo de carga",
        "No considerar la latencia de servicios externos",
        "No combinar ExternalName con otros tipos de Service",
    ],
    ["kubectl"],
    [],
    [],
    [],
    ["kubernetes", "externalname", "servicios-externos", "dns"],
)

add(
    "Headless Service",
    "headless-service",
    "Networking y Servicios",
    "Intermedio",
    "Service sin IP cluster dedicado que retorna directamente las IPs de los Pods subyacentes.",
    "Un Headless Service es un Service de Kubernetes donde el campo clusterIP se establece explícitamente a None. En lugar de asignar una IP virtual y hacer balanceo de carga, el Headless Service retorna directamente las IPs de todos los Pods que coinciden con su selector. Esto permite a los clientes conectarse directamente a un Pod específico. Es fundamental para StatefulSets donde se necesita DNS estable por Pod.",
    "Los Headless Services son esenciales para workloads stateful que necesitan acceder a instancias específicas, como bases de datos con replicación maestro-esclavo.",
    "Cuando un DNS query se hace a un Headless Service, retorna todas las IPs de los Pods seleccionados en lugar de una sola IP. Para StatefulSets, cada Pod recibe un subdominio único (pod-name.service-name.namespace.svc.cluster.local) que resuelve a la IP específica de ese Pod. Esto permite acceso directo a instancias específicas de bases de datos, caches o cualquier servicio con estado.",
    """apiVersion: v1
kind: Service
metadata:
  name: mysql-headless
spec:
  clusterIP: None
  selector:
    app: mysql
  ports:
    - port: 3306
---
# StatefulSet usando Headless Service
apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: mysql
spec:
  serviceName: mysql-headless
  replicas: 3
  selector:
    matchLabels:
      app: mysql
  template:
    metadata:
      labels:
        app: mysql
    spec:
      containers:
        - name: mysql
          image: mysql:8.0""",
    [
        "Permite acceso directo a Pods específicos",
        "DNS estable para cada Pod en StatefulSets",
        "Ideal para bases de datos con replicación",
    ],
    [
        "Usar Headless Services cuando no se necesita acceso directo a Pods",
        "No entender la diferencia entre Headless y ClusterIP",
        "No configurar el serviceName correctamente en StatefulSets",
    ],
    ["kubectl"],
    [],
    [],
    [],
    ["kubernetes", "headless-service", "statefulset", "dns"],
)

# ─── 4. Almacenamiento (~8) ─────────────────────────────────────────────────

add(
    "PersistentVolume (PV)",
    "persistentvolume",
    "Almacenamiento",
    "Intermedio",
    "Recurso de almacenamiento provisionado por un administrador o dinámicamente para el clúster.",
    "Un PersistentVolume (PV) es un fragmento de almacenamiento en el clúster que ha sido provisionado por un administrador o dinámicamente para ser utilizado por los usuarios. Los PVs son recursos de nivel de clúster (no pertenecen a un namespace) y tienen un ciclo de vida independiente de los Pods que los consumen. Soportan diferentes tecnologías de almacenamiento como NFS, iSCSI, almacenamiento en la nube (EBS, Persistent Disk) y sistemas de archivos distribuidos.",
    "Los PVs abstraen los detalles del almacenamiento subyacente, permitiendo a los usuarios consumir almacenamiento sin conocer la implementación específica.",
    "Un PV representa un recurso de almacenamiento disponible en el clúster. Tiene una capacidad, modo de acceso (ReadWriteOnce, ReadOnlyMany, ReadWriteMany), storageClassName y reclaimPolicy. Los PersistentVolumeClaims (PVC) solicitan PVs que cumplan sus requisitos. El controlador de PV se encarga del provisioning y del ciclo de vida del almacenamiento.",
    """apiVersion: v1
kind: PersistentVolume
metadata:
  name: mi-pv
spec:
  capacity:
    storage: 10Gi
  accessModes:
    - ReadWriteOnce
  persistentVolumeReclaimPolicy: Retain
  storageClassName: standard
  hostPath:
    path: /mnt/data
    type: Directory""",
    [
        "Abstrae la infraestructura de almacenamiento subyacente",
        "Permite almacenamiento persistente para workloads stateful",
        "Soporta diferentes tecnologías de almacenamiento",
    ],
    [
        "No usar reclaimPolicy adecuado (Delete puede causar pérdida de datos)",
        "No configurar accessModes correctamente",
        "No monitorear el uso de almacenamiento de PVs",
    ],
    ["kubectl"],
    [],
    [],
    [],
    ["kubernetes", "persistentvolume", "almacenamiento", "pv"],
)

add(
    "PersistentVolumeClaim (PVC)",
    "persistentvolumeclaim",
    "Almacenamiento",
    "Intermedio",
    "Solicitud de almacenamiento por parte de un usuario que busca asignar un PersistentVolume.",
    "Un PersistentVolumeClaim (PVC) es una solicitud de almacenamiento hecha por un usuario del clúster. Los PVCs solicitan tamaño, modo de acceso y storageClassName específicos. El clúster busca un PV que cumpla con los requisitos del PVC y lo vincula. Si no existe un PV adecuado y hay un StorageClass con dynamic provisioning, se crea un PV automáticamente. Los PVCs son namespace-scoped y representan una solicitud de almacenamiento, no el almacenamiento en sí.",
    "Los PVCs son la interfaz que los usuarios utilizan para solicitar almacenamiento. Separan la solicitud del recurso subyacente, permitiendo una abstracción limpia.",
    "Cuando un usuario crea un PVC especificando tamaño, accessModes y storageClassName, el controlador busca un PV que cumpla los requisitos. Si lo encuentra, vincula el PV al PVC. Si no lo encuentra y existe un StorageClass compatible, provisions automáticamente un nuevo PV. El PVC se monta como un volume en el Pods que lo referencia.",
    """apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: mi-pvc
spec:
  accessModes:
    - ReadWriteOnce
  resources:
    requests:
      storage: 5Gi
  storageClassName: standard
---
# Referenciar PVC en un Pod
apiVersion: v1
kind: Pod
metadata:
  name: mi-pod
spec:
  containers:
    - name: app
      image: nginx
      volumeMounts:
        - name: almacenamiento
          mountPath: /data
  volumes:
    - name: almacenamiento
      persistentVolumeClaim:
        claimName: mi-pvc""",
    [
        "Interfaz simple para solicitar almacenamiento",
        "Dynamic provisioning automático con StorageClasses",
        "Combinación flexible con diferentes tecnologías de PV",
    ],
    [
        "No solicitar el tamaño correcto en el PVC",
        "No especificar storageClassName y quedarse con la default",
        "No considerar el modo de acceso necesario",
    ],
    ["kubectl"],
    [],
    [],
    [],
    ["kubernetes", "persistentvolumeclaim", "pvc", "almacenamiento"],
)

add(
    "StorageClass",
    "storageclass",
    "Almacenamiento",
    "Intermedio",
    "Clase de almacenamiento que define el tipo y provisionador de almacenamiento dinámico.",
    "Una StorageClass en Kubernetes define las clases de almacenamiento disponibles en el clúster. Cada StorageClass tiene un provisionador que sabe cómo reservar volumes cuando se crea un PersistentVolumeClaim. Las StorageClass permiten la provisión dinámica de almacenamiento: cuando un PVC referencia una StorageClass, se crea automáticamente un PV subyacente. Esto elimina la necesidad de que un administrador provisione PVs manualmente.",
    "Las StorageClass son esenciales para el dynamic provisioning de almacenamiento. Simplifican la gestión del almacenamiento al automatizar la creación de PVs.",
    "Una StorageClass especifica el provisionador (como kubernetes.io/aws-ebs, pd.csi.storage.gke.io, etc.), el tipo de volumen, parámetros específicos y la política de retención. Cuando se crea un PVC con una storageClassName específica, el provisionador correspondiente crea el volume subyacente. Las StorageClass permiten diferentes niveles de rendimiento (gp3, io2, standard, etc.).",
    """apiVersion: storage.k8s.io/v1
kind: StorageClass
metadata:
  name: fast
provisioner: kubernetes.io/aws-ebs
parameters:
  type: io1
  iopsPerGB: "10"
  fsType: ext4
reclaimPolicy: Delete
allowVolumeExpansion: true
volumeBindingMode: WaitForFirstConsumer""",
    [
        "Dynamic provisioning automático de almacenamiento",
        "Múltiples niveles de rendimiento disponibles",
        "Simplifica la gestión del almacenamiento para los usuarios",
    ],
    [
        "No configurar el provisionador correctamente",
        "No usar volumeBindingMode WaitForFirstConsumer en cloud",
        "No monitorear los volumes provisionados",
    ],
    ["kubectl"],
    [],
    [],
    [],
    ["kubernetes", "storageclass", "dynamic-provisioning", "almacenamiento"],
)

add(
    "ConfigMap",
    "configmap-almacenamiento",
    "Almacenamiento",
    "Básico",
    "Objeto que almacena datos de configuración no sensibles como pares clave-valor.",
    "Un ConfigMap es un objeto de API de Kubernetes que almacena datos de configuración no sensibles como pares clave-valor, archivos de configuración completos o archivos JSON. Los ConfigMaps se pueden consumir de formas diversas: como variables de entorno, como archivos montados en volumes, o como argumentos de comandos. Separa la configuración de los contenedores, facilitando la gestión de configuraciones por ambiente y la reutilización de imágenes de contenedor.",
    "Los ConfigMaps permiten desacoplar la configuración de las imágenes de contenedor, facilitando la gestión de configuraciones en diferentes ambientes.",
    "Un ConfigMap se crea con datos clave-valor o desde archivos. Los contenedores pueden consumirlos como variables de entorno (configMapKeyRef) o montarlos como archivos en un volume (configMap). Los archivos montados se actualizan automáticamente cuando el ConfigMap cambia. Los ConfigMaps son namespace-scoped y no deben contener datos sensibles.",
    """# Crear ConfigMap desde literal
kubectl create configmap mi-config \\
  --from-literal=DATABASE_HOST=mysql \\
  --from-literal=DATABASE_PORT=3306

# Crear ConfigMap desde archivo
kubectl create configmap mi-config-archivo \\
  --from-file=config.properties

# Usar ConfigMap en un Pod
apiVersion: v1
kind: Pod
metadata:
  name: mi-pod
spec:
  containers:
    - name: app
      image: nginx
      env:
        - name: DATABASE_HOST
          valueFrom:
            configMapKeyRef:
              name: mi-config
              key: DATABASE_HOST
      volumeMounts:
        - name: config-volume
          mountPath: /etc/config
  volumes:
    - name: config-volume
      configMap:
        name: mi-config""",
    [
        "Desacopla configuración de las imágenes de contenedor",
        "Facilita la gestión de configuraciones por ambiente",
        "Los cambios se propagan automáticamente a los Pods",
    ],
    [
        "Almacenar datos sensibles en ConfigMaps",
        ["No monitorear los cambios en ConfigMaps"],
        "No considerar el tamaño máximo de ConfigMaps",
    ],
    ["kubectl"],
    [],
    [],
    [],
    ["kubernetes", "configmap", "configuración", "almacenamiento"],
)

add(
    "Secret",
    "secret-almacenamiento",
    "Almacenamiento",
    "Intermedio",
    "Objeto que almacena datos sensibles como contraseñas, tokens y certificados en formato codificado.",
    "Un Secret es un objeto de API de Kubernetes que almacena datos sensibles como contraseñas, tokens OAuth, certificados SSH y claves de API. Los datos se almacenan codificados en base64 en etcd (no encriptados por defecto). Los Secrets se pueden consumir como variables de entorno o montar como archivos en volumes. La encriptación en reposo (encryption at rest) debe habilitarse configurando el EncryptionConfiguration en el API Server.",
    "Los Secrets son la forma nativa de gestionar datos sensibles en Kubernetes, aunque requieren configuración adicional para ser verdaderamente seguros.",
    "Un Secret almacena datos en formato base64 que se pueden consumir de varias formas: como variables de entorno, montados como archivos en un volume (con tmpfs para evitar persistencia en disco), o referenciados por ServiceAccount. Los datos se almacenan en etcd y se distribuyen a los nodos que ejecutan los Pods que los referencian. Para mayor seguridad, se recomienda encriptación en reposo y uso de herramientas como Sealed Secrets.",
    """# Crear Secret desde literal
kubectl create secret generic mi-secret \\
  --from-literal=DATABASE_PASSWORD=secreto123

# Crear Secret desde archivo
kubectl create secret tls mi-tls \\
  --cert=certificado.crt --key=llave.key

# Usar Secret en un Pod
apiVersion: v1
kind: Pod
metadata:
  name: mi-pod
spec:
  containers:
    - name: app
      image: nginx
      env:
        - name: DATABASE_PASSWORD
          valueFrom:
            secretKeyRef:
              name: mi-secret
              key: DATABASE_PASSWORD
      volumeMounts:
        - name: secret-volume
          mountPath: /etc/secrets
          readOnly: true
  volumes:
    - name: secret-volume
      secret:
        secretName: mi-secret""",
    [
        "Almacena datos sensibles de forma centralizada",
        "Soporta múltiples formatos (TLS, Docker registry, genérico)",
        "Permite distribución automática a los nodos",
    ],
    [
        "No habilitar encriptación en reposo en etcd",
        "Almacenar secrets en control de versiones",
        "No rotar secrets regularmente",
    ],
    ["kubectl", "Sealed Secrets", "External Secrets"],
    [],
    [],
    [],
    ["kubernetes", "secret", "seguridad", "almacenamiento"],
)

add(
    "EmptyDir",
    "emptydir",
    "Almacenamiento",
    "Básico",
    "Volume efímero que se crea cuando un Pod se asigna a un nodo y se elimina cuando el Pod se elimina.",
    "Un EmptyDir es un tipo de volume de Kubernetes que se crea cuando un Pod es asignado a un nodo y comienza vacío. Los datos almacenados en un EmptyDir son efímeros: se pierden cuando el Pod es eliminado del nodo (a menos que el contenedor se reinicie). Los EmptyDir son ideales para almacenamiento temporal, como espacio de trabajo entre contenedores en un Pod (compartido vía sidecars) o para almacenamiento temporal durante procesamiento de datos.",
    "Los EmptyDir son los volumes más simples y rápidos en Kubernetes. Son ideales para almacenamiento temporal entre contenedores dentro de un Pod.",
    "Un EmptyDir se crea como un directorio vacío en el nodo donde se ejecuta el Pod. Puede estar respaldado por el disco del nodo o la memoria (medium: Memory para tmpfs). Los contenedores dentro del mismo Pod pueden compartir el mismo EmptyDir montándolo en diferentes paths. El EmptyDir se elimina automáticamente cuando el Pod es eliminado del nodo.",
    """apiVersion: v1
kind: Pod
metadata:
  name: shared-data
spec:
  containers:
    - name: writer
      image: busybox
      command: ['sh', '-c', 'echo hola > /data/mensaje.txt; sleep 3600']
      volumeMounts:
        - name: shared
          mountPath: /data
    - name: reader
      image: busybox
      command: ['sh', '-c', 'cat /data/mensaje.txt; sleep 3600']
      volumeMounts:
        - name: shared
          mountPath: /data
  volumes:
    - name: shared
      emptyDir:
        sizeLimit: 100Mi""",
    [
        "Almacenamiento temporal de alta velocidad",
        "Permite compartir datos entre contenedores",
        "No requiere configuración de almacenamiento externo",
    ],
    [
        "Almacenar datos permanentes en EmptyDir",
        "No configurar sizeLimit para evitar uso excesivo de disco",
        "No usar medium: Memory para datos grandes",
    ],
    ["kubectl"],
    [],
    [],
    [],
    ["kubernetes", "emptydir", "volume", "almacenamiento-temporal"],
)

add(
    "HostPath",
    "hostpath",
    "Almacenamiento",
    "Intermedio",
    "Volume que monta un archivo o directorio del sistema de archivos del nodo en un Pod.",
    "Un HostPath es un tipo de volume de Kubernetes que monta un archivo o directorio del sistema de archivos del nodo (host) directamente en un Pod. Permite a los contenedores acceder a archivos del nodo subyacente. Los HostPath son útiles para casos de uso específicos como acceso a dispositivos del sistema, monitoreo del nodo, o almacenamiento temporal, pero representan un riesgo de seguridad ya que permiten a los contenedores acceder a archivos del sistema del nodo.",
    "Los HostPath deben usarse con extrema precaución. Solo son adecuados para workloads de infraestructura que necesitan acceso al sistema de archivos del nodo.",
    "Un HostPath monta un path específico del nodo en el contenedor. El tipo de hostPath determina el comportamiento: DirectoryOrCreate crea el directorio si no existe, Directory espera que exista, FileOrCreate crea el archivo si no existe, File espera que exista. Los HostPath no son portables entre nodos y no sobreviven la migración de Pods a otros nodos.",
    """apiVersion: v1
kind: Pod
metadata:
  name: hostpath-ejemplo
spec:
  containers:
    - name: app
      image: nginx
      volumeMounts:
        - name: host-time
          mountPath: /etc/localtime
          readOnly: true
  volumes:
    - name: host-time
      hostPath:
        path: /etc/localtime
        type: File""",
    [
        "Acceso directo a archivos del nodo subyacente",
        "Útil para herramientas de infraestructura y monitoreo",
    ],
    [
        "Permitir acceso innecesario al sistema de archivos del nodo",
        "Usar HostPath para almacenamiento persistente",
        "No considerar los riesgos de seguridad",
    ],
    ["kubectl"],
    [],
    [],
    [],
    ["kubernetes", "hostpath", "volume", "nodo"],
)

add(
    "CSI (Container Storage Interface)",
    "csi",
    "Almacenamiento",
    "Avanzado",
    "Especificación estándar que permite a sistemas de almacenamiento integrarse con Kubernetes de forma portable.",
    "CSI (Container Storage Interface) es una especificación estándar que permite a los proveedores de almacenamiento implementar drivers que integren sus soluciones con Kubernetes de forma portable. CSI reemplazó los in-tree volume plugins y permite que cualquier proveedor de almacenamiento soporte Kubernetes sin modificar el código fuente de Kubernetes. Drivers CSI populares incluyen AWS EBS CSI, GCE PD CSI, Azure Disk CSI, Ceph CSI y Longhorn.",
    "CSI es el estándar actual para integración de almacenamiento en Kubernetes. Proporciona una interfaz uniforme para diferentes proveedores de almacenamiento.",
    "Un driver CSI consta de un Controller Service (para operaciones a nivel de clúster como crear/destruir volumes) y un Node Service (para operaciones a nivel de nodo como montar/desmontar). CSI implementa la funcionalidad de Provisioner, Attacher y Device Plugin. Soporta snapshots, clonación de volumes y扩容 de volumes. Los drivers CSI se despliegan como pods en el namespace kube-system.",
    """# Ver drivers CSI instalados
kubectl get csidrivers

# Crear StorageClass con driver CSI
apiVersion: storage.k8s.io/v1
kind: StorageClass
metadata:
  name: csi-aws-ebs
provisioner: ebs.csi.aws.com
parameters:
  type: gp3
  encrypted: "true"
reclaimPolicy: Retain
volumeBindingMode: WaitForFirstConsumer""",
    [
        "Estándar portátil para integración de almacenamiento",
        "Permite usar almacenamiento enterprise en Kubernetes",
        "Soporta snapshots, clonación y扩容 de volumes",
    ],
    [
        "No instalar los drivers CSI necesarios para el proveedor de almacenamiento",
        "No configurar los parámetros correctos del CSI driver",
        "No monitorear el estado de los drivers CSI",
    ],
    ["kubectl", "AWS EBS CSI", "Ceph CSI", "Longhorn"],
    [],
    [],
    [],
    ["kubernetes", "csi", "almacenamiento", "drivers"],
)

# ─── 5. Configuración y Seguridad (~10) ─────────────────────────────────────

add(
    "RBAC (Role-Based Access Control)",
    "rbac",
    "Configuración y Seguridad",
    "Intermedio",
    "Modelo de control de acceso que otorga permisos basados en roles asignados a usuarios o cuentas de servicio.",
    "RBAC (Role-Based Access Control) es el mecanismo de control de acceso por defecto en Kubernetes que otorga permisos a usuarios y cuentas de servicio basándose en roles. RBAC permite definir qué usuarios pueden realizar qué acciones sobre qué recursos en qué namespaces. Utiliza objetos Role/ClusterRole para definir permisos y RoleBinding/ClusterRoleBinding para asignarlos. RBAC es habilitado por defecto en todas las instalaciones modernas de Kubernetes.",
    "RBAC es fundamental para la seguridad en Kubernetes. Sin RBAC correctamente configurado, cualquier usuario o servicio podría tener acceso total al clúster.",
    "RBAC define permisos a través de reglas que especifican Verbs (get, list, create, update, delete), Resources (pods, services, deployments) y API Groups. Roles son namespace-scoped y ClusterRoles son cluster-scoped. Los RoleBindings vinculan Roles a usuarios, grupos o ServiceAccounts. El principio de menor privilegio es la práctica recomendada: solo otorgar los permisos necesarios.",
    """# Verificar si RBAC está habilitado
kubectl auth can-i --list

# Verificar permisos de un usuario
kubectl auth can-i list pods --as=usuario@ejemplo.com

# Ver Roles en el namespace
kubectl get roles -n mi-namespace

# Ver ClusterRoles
kubectl get clusterroles""",
    [
        "Control granular de acceso al clúster",
        "Principio de menor privilegio por defecto",
        "Integración con proveedores de identidad externos",
    ],
    [
        "No implementar RBAC en producción",
        "Otorgar permisos cluster-admin innecesariamente",
        "No auditar los permisos RBAC regularmente",
    ],
    ["kubectl"],
    [],
    [],
    [],
    ["kubernetes", "rbac", "seguridad", "control-de-acceso"],
)

add(
    "ServiceAccount",
    "serviceaccount",
    "Configuración y Seguridad",
    "Básico",
    "Identidad de proceso que se asigna a los Pods para autenticarse con el API Server.",
    "Un ServiceAccount es un objeto de API de Kubernetes que proporciona una identidad de proceso para los Pods. Cuando un Pod ejecuta operaciones que interactúan con el API Server (como obtener secrets, listar pods, etc.), utiliza el ServiceAccount asignado para autenticarse. Cada namespace tiene un ServiceAccount predeterminado (default). Los ServiceAccounts permiten implementar el principio de menor privilegio otorgando solo los permisos necesarios a cada servicio.",
    "Los ServiceAccounts son la forma en que los Pods se autentican con el API Server de Kubernetes. Son fundamentales para la seguridad y el RBAC.",
    "Cuando un Pod no especifica un ServiceAccount, se le asigna automáticamente el ServiceAccount default del namespace. El kubelet monta un token del ServiceAccount en el Pod (vía volume projectado). El Pod usa este token para autenticarse contra el API Server. Los permisos del ServiceAccount se definen mediante RoleBinding o ClusterRoleBinding. Los ServiceAccounts modernos usan tokens temporales expirables.",
    """# Crear ServiceAccount
kubectl create serviceaccount mi-sa

# Asignar permisos al ServiceAccount
kubectl create rolebinding mi-binding \\
  --role=mi-role \\
  --serviceaccount=mi-namespace:mi-sa \\
  -n mi-namespace

# Especificar ServiceAccount en un Pod
apiVersion: v1
kind: Pod
metadata:
  name: mi-pod
spec:
  serviceAccountName: mi-sa
  containers:
    - name: app
      image: nginx""",
    [
        "Autenticación de Pods con el API Server",
        "Principio de menor privilegio para cada servicio",
        "Soporta tokens temporales expirables",
    ],
    [
        "Usar el ServiceAccount default en producción",
        "No otorgar permisos mínimos necesarios",
        "No rotar los tokens de ServiceAccount",
    ],
    ["kubectl"],
    [],
    [],
    [],
    ["kubernetes", "serviceaccount", "seguridad", "autenticación"],
)

add(
    "Role y ClusterRole",
    "role-clusterrole",
    "Configuración y Seguridad",
    "Intermedio",
    "Objetos que definen permisos (verbs y resources) para ser asignados vía RoleBinding.",
    "Role y ClusterRole son objetos de API de Kubernetes que definen conjuntos de permisos sobre recursos específicos. Un Role define permisos dentro de un namespace específico, mientras que un ClusterRole define permisos a nivel del clúster completo (o para recursos cluster-scoped como nodos y PersistentVolumes). Los permisos se especifican mediante rules que indican apiGroups, resources y verbs (get, list, create, update, delete, watch, etc.).",
    "Roles y ClusterRoles son los componentes centrales de RBAC en Kubernetes. Definen qué acciones se pueden realizar sobre qué recursos.",
    "Un Role contiene reglas que especifican qué verbos (acciones) se permiten sobre qué recursos en un namespace. Un ClusterRole tiene la misma estructura pero aplica a nivel del clúster. Los Roles se usan típicamente con RoleBindings para otorgar permisos namespace-scoped, mientras que los ClusterRoles se usan con ClusterRoleBindings para permisos cluster-scoped o para agregar permisos a ServiceAccounts específicos.",
    """# Role namespace-scoped
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  namespace: mi-namespace
  name: mi-role
rules:
  - apiGroups: [""]
    resources: ["pods", "services"]
    verbs: ["get", "list", "watch"]
  - apiGroups: ["apps"]
    resources: ["deployments"]
    verbs: ["get", "list", "create", "update", "patch"]
---
# ClusterRole cluster-scoped
apiVersion: rbac.authorization.k8s.io/v1
kind: ClusterRole
metadata:
  name: cluster-reader
rules:
  - apiGroups: [""]
    resources: ["nodes", "namespaces"]
    verbs: ["get", "list", "watch"]""",
    [
        "Define permisos granulares y específicos",
        "Separación entre definición de permisos y asignación",
        "Soporta permisos namespace-scoped y cluster-scoped",
    ],
    [
        "Usar Cluster-admin para todos los usuarios",
        "No definir roles específicos para cada caso de uso",
        "No auditar los permisos de los roles regularmente",
    ],
    ["kubectl"],
    [],
    [],
    [],
    ["kubernetes", "rbac", "role", "clusterrole"],
)

add(
    "RoleBinding y ClusterRoleBinding",
    "rolebinding-clusterrolebinding",
    "Configuración y Seguridad",
    "Intermedio",
    "Objetos que vinculan Roles o ClusterRoles a usuarios, grupos o ServiceAccounts.",
    "RoleBinding y ClusterRoleBinding son objetos de API de Kubernetes que vinculan un Role o ClusterRole a sujetos (subjects) específicos como usuarios, grupos o ServiceAccounts. Un RoleBinding otorga los permisos de un Role dentro de un namespace específico. Un ClusterRoleBinding otorga los permisos de un ClusterRole a nivel del clúster completo. Son el mecanismo que conecta la definición de permisos (Roles) con los usuarios o servicios que los utilizarán.",
    "Los Bindings son el componente de RBAC que conecta los permisos definidos en Roles con los usuarios y servicios reales que los utilizarán.",
    "Un RoleBinding referencia un Role y lista los subjects (usuarios, grupos, ServiceAccounts) que recibirán esos permisos. Un ClusterRoleBinding hace lo mismo pero a nivel del clúster. Los usuarios se identifican por nombre, los grupos por grupo y los ServiceAccount por nombre y namespace. Un mismo Role puede vincularse a múltiples subjects y un mismo subject puede tener múltiples Roles.",
    """# RoleBinding
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: mi-binding
  namespace: mi-namespace
subjects:
  - kind: User
    name: usuario@ejemplo.com
    apiGroup: rbac.authorization.k8s.io
  - kind: ServiceAccount
    name: mi-sa
    namespace: mi-namespace
roleRef:
  kind: Role
  name: mi-role
  apiGroup: rbac.authorization.k8s.io
---
# ClusterRoleBinding
apiVersion: rbac.authorization.k8s.io/v1
kind: ClusterRoleBinding
metadata:
  name: mi-cluster-binding
subjects:
  - kind: Group
    name: admins
    apiGroup: rbac.authorization.k8s.io
roleRef:
  kind: ClusterRole
  name: cluster-admin
  apiGroup: rbac.authorization.k8s.io""",
    [
        "Conecta permisos con usuarios y servicios específicos",
        "Permite asignar permisos namespace-scoped y cluster-scoped",
        "Soporta múltiples sujetos por binding",
    ],
    [
        "No revisar los bindings regularmente",
        "Otorgar permisos más amplios de los necesarios",
        "No auditar quién tiene acceso a qué namespaces",
    ],
    ["kubectl"],
    [],
    [],
    [],
    ["kubernetes", "rbac", "rolebinding", "seguridad"],
)

add(
    "Pod Security Policy (PSP)",
    "pod-security-policy",
    "Configuración y Seguridad",
    "Intermedio",
    "Objeto de control de acceso que define restricciones de seguridad para la creación de Pods (deprecado).",
    "Pod Security Policies (PSP) eran un objeto de API de Kubernetes que definía un conjunto de condiciones que un Pod debía cumplir para ser aceptado en el clúster. Controlaban aspectos como el uso de privilegios, capacidades Linux, tipo de volume, usuario del contenedor y más. Los PSP fueron oficialmente deprecados en Kubernetes 1.21 y eliminados en 1.25, siendo reemplazados por Pod Security Admission (PSA) y Pod Security Standards (PSS).",
    "Aunque los PSP han sido eliminados, entenderlos es importante para migrar a Pod Security Admission en versiones modernas de Kubernetes.",
    "Los PSP funcionaban como un mecanismo de validación: antes de crear un Pod, el API Server verificaba si cumplía con la PSP asignada. Si no la cumplía, el Pod era rechazado. Las PSP se asignaban mediante RBAC (RoleBinding/ClusterRoleBinding). El Pod Security Admission reemplaza esta funcionalidad con etiquetas en namespaces y políticas predefinidas (privileged, baseline, restricted).",
    """# PSP deprecado - Ejemplo referencial
apiVersion: policy/v1beta1
kind: PodSecurityPolicy
metadata:
  name: mi-psp
spec:
  privileged: false
  allowPrivilegeEscalation: false
  requiredDropCapabilities:
    - ALL
  volumes:
    - configMap
    - emptyDir
    - persistentVolumeClaim
    - secret
  hostNetwork: false
  hostIPC: false
  hostPID: false
  runAsUser:
    rule: MustRunAsNonRoot
  seLinux:
    rule: RunAsAny
  fsGroup:
    rule: RunAsAny""",
    [
        "Históricamente proporcionaba control de seguridad a nivel de Pod",
        "Fue reemplazado por Pod Security Admission más simple",
    ],
    [
        "Usar PSP en versiones de Kubernetes >= 1.25 (eliminado)",
        "No migrar a Pod Security Admission después de la deprecación",
        "No entender las diferencias entre PSP y PSA",
    ],
    ["kubectl"],
    [],
    [],
    [],
    ["kubernetes", "pod-security", "seguridad", "deprecated"],
)

add(
    "Resource Quotas",
    "resource-quotas",
    "Configuración y Seguridad",
    "Intermedio",
    "Objeto que limita la cantidad de recursos de computación y almacenamiento consumidos por un namespace.",
    "Un ResourceQuota es un objeto de API de Kubernetes que define cuánta cantidad de recursos de computación (CPU, memoria) y objetos (Pods, Services, ConfigMaps) pueden ser consumidos por un namespace. Los ResourceQuotas previenen que un equipo o proyecto consuma recursos excesivos que afecten a otros inquilinos del clúster. Cuando se supera la cuota, las nuevas solicitudes son rechazadas hasta que se liberen recursos.",
    "Los ResourceQuotas son fundamentales en clústeres multi-tenant para garantizar que ningún namespace consuma todos los recursos disponibles.",
    "Un ResourceQuota se aplica a un namespace específico y limita la suma de requests y limits de CPU y memoria de todos los Pods, así como la cantidad máxima de objetos que se pueden crear. Si se habilita LimitRanger, se pueden establecer valores por defecto y límites por contenedor dentro del namespace. Los usuarios pueden verificar cuántos recursos han consumido con kubectl describe resourcequota.",
    """apiVersion: v1
kind: ResourceQuota
metadata:
  name: mi-cuota
  namespace: mi-namespace
spec:
  hard:
    requests.cpu: "4"
    requests.memory: "8Gi"
    limits.cpu: "8"
    limits.memory: "16Gi"
    pods: "20"
    services: "10"
    persistentvolumeclaims: "5"
    configmaps: "20"
    secrets: "20""",
    [
        "Previene el consumo excesivo de recursos por un namespace",
        "Permite planificación de capacidad por equipo/proyecto",
        "Garantiza disponibilidad de recursos para otros inquilinos",
    ],
    [
        "No configurar ResourceQuotas en namespaces de producción",
        ["No monitorear el uso de cuotas regularmente"],
        "No establecer cuotas realistas según las necesidades del equipo",
    ],
    ["kubectl"],
    [],
    [],
    [],
    ["kubernetes", "resource-quota", "multi-tenant", "recursos"],
)

add(
    "Limit Range",
    "limitrange",
    "Configuración y Seguridad",
    "Intermedio",
    "Objeto que establece valores por defecto y límites máximos/mínimos para recursos de contenedores en un namespace.",
    "Un LimitRange es un objeto de API de Kubernetes que establece restricciones sobre los valores por defecto y límites máximos/mínimos para las solicitudes de recursos (CPU, memoria) de contenedores dentro de un namespace. Si un contenedor no especifica requests o limits, el LimitRange aplica valores por defecto. Si especifica valores que exceden los límites máximos o están por debajo de los mínimos, el contenedor es rechazado.",
    "Los LimitRange garantizan que ningún contenedor consuma recursos excesivos ni solicite recursos insuficientes, manteniendo la estabilidad del clúster.",
    "Un LimitRange se aplica a nivel de namespace y establece valores por defecto (default), valores por defecto de request (defaultRequest), límites máximos (max) y mínimos (min) para CPU y memoria por contenedor. También puede establecer límites por Pod y por PersistentVolumeClaim. Si se configura LimitRanger, los Pods que no especifican resources heredan los valores por defecto del LimitRange.",
    """apiVersion: v1
kind: LimitRange
metadata:
  name: mi-limitrange
  namespace: mi-namespace
spec:
  limits:
    - type: Container
      default:
        cpu: "500m"
        memory: "256Mi"
      defaultRequest:
        cpu: "100m"
        memory: "128Mi"
      max:
        cpu: "2"
        memory: "2Gi"
      min:
        cpu: "50m"
        memory: "64Mi"
    - type: Pod
      max:
        cpu: "4"
        memory: "4Gi" """,
    [
        "Establece valores por defecto y límites por contenedor",
        "Previene configuraciones de recursos incorrectas",
        "Facilita la estandarización de workloads",
    ],
    [
        "No configurar LimitRange en namespaces con workloads variados",
        "Establecer límites demasiado restrictivos",
        "No considerar las necesidades reales de los workloads",
    ],
    ["kubectl"],
    [],
    [],
    [],
    ["kubernetes", "limitrange", "recursos", "limites"],
)

add(
    "ConfigMap (Seguridad)",
    "configmap-security",
    "Configuración y Seguridad",
    "Intermedio",
    "Gestión segura de ConfigMaps evitando filtrar configuración sensible en contenedores.",
    "Los ConfigMaps son una herramienta poderosa para separar la configuración de las imágenes, pero es crucial entender qué datos son seguros para almacenar en ellos. Los ConfigMaps NO deben contener contraseñas, tokens, claves API ni ningún dato sensible. Deben usarse exclusivamente para datos de configuración no sensible como URLs de servicios, nombres de features, configuración de logging o parámetros de aplicación no críticos. La revisión periódica de ConfigMaps asegura que no se filtre información sensible.",
    "Entender cuándo usar ConfigMap vs Secret es fundamental para la seguridad. Almacenar datos sensibles en ConfigMaps expone información crítica sin protección.",
    "Los ConfigMaps se almacenan en texto plano en etcd sin encriptación. Cualquier usuario con acceso al API Server puede leer su contenido. Por eso, los datos sensibles como credenciales o tokens deben ir en Secrets. Las mejores prácticas incluyen: revisar el contenido antes de crear ConfigMaps, usar RBAC para restringir el acceso, y auditar periódicamente los ConfigMaps existentes para detectar datos sensibles accidentalmente almacenados.",
    """# MAL - ConfigMap con dato sensible (NUNCA hacer esto)
kubectl create configmap mi-config \\
  --from-literal=database_password=secreto123  # ¡ERROR!

# BIEN - ConfigMap solo con datos no sensibles
kubectl create configmap mi-config \\
  --from-literal=DATABASE_HOST=mysql \\
  --from-literal=APP_VERSION=v2.1.0""",
    [
        "Separación clara de configuración sensible y no sensible",
        "Facilita la gestión de configuraciones por ambiente",
        "Los cambios se propagan automáticamente",
    ],
    [
        "Almacenar datos sensibles en ConfigMaps por mistake",
        "No auditar el contenido de ConfigMaps existentes",
        "No usar RBAC para restringir acceso a ConfigMaps",
    ],
    ["kubectl", "Secret"],
    [],
    [],
    [],
    ["kubernetes", "configmap", "seguridad", "configuración"],
)

add(
    "Secret (Seguridad)",
    "secret-security",
    "Configuración y Seguridad",
    "Intermedio",
    "Buenas prácticas y configuración de seguridad para el manejo de Secrets en Kubernetes.",
    "Los Secrets en Kubernetes almacenan datos sensibles en base64, pero por defecto NO están encriptados en etcd. Para una seguridad adecuada se requiere: habilitar encryption at rest (EncryptionConfiguration), restringir acceso vía RBAC, usar External Secrets Operators o Sealed Secrets para secretos externos, rotar secrets regularmente, y nunca almacenarlos en control de versiones. Los tokens de ServiceAccount modernos son temporales y expirables por defecto.",
    "La configuración correcta de seguridad de Secrets es una de las áreas más críticas en producción. Un manejo inadecuado puede filtrar credenciales y comprometer todo el clúster.",
    "Para asegurar Secrets: habilitar la encriptación en reposo en etcd, restringir el acceso con RBAC (solo serviceaccounts y usuarios específicos), usar EncryptionConfiguration, integrar con sistemas de gestión de secretos externos (HashiCorp Vault, AWS Secrets Manager), rotar secrets periódicamente, y usar ephemeral volumes para evitar persistencia en disco. Los annotations en Secrets pueden usarse para marcar secrets que requieren rotación.",
    """# Habilitar encriptación en reposo
# En EncryptionConfiguration:
apiVersion: apiserver.config.k8s.io/v1
kind: EncryptionConfiguration
resources:
  - resources:
      - secrets
    providers:
      - aescbc:
          keys:
            - name: key1
              secret: <base64-encoded-secret>
      - identity: {}
---
# Usar Sealed Secrets para GitOps
kubectl create secret generic mi-secret \\
  --from-literal=key=value \\
  --dry-run=client -o yaml | kubeseal -o yaml > sealed-secret.yaml""",
    [
        "Encriptación en reposo para datos en etcd",
        "Acceso RBAC restringido a secrets críticos",
        "Integración con gestores de secretos externos",
    ],
    [
        "No habilitar encriptación en reposo",
        "Almacenar secrets en Git o control de versiones",
        "No rotar secrets después de un cambio de personal",
    ],
    ["kubectl", "Sealed Secrets", "External Secrets Operator", "HashiCorp Vault"],
    [],
    [],
    [],
    ["kubernetes", "secret", "seguridad", "encriptación"],
)

add(
    "Pod Security Standards",
    "pod-security-standards",
    "Configuración y Seguridad",
    "Intermedio",
    "Framework de seguridad que reemplaza Pod Security Policy con tres niveles: privileged, baseline y restricted.",
    "Los Pod Security Standards (PSS) son el reemplazo moderno de las deprecated Pod Security Policies. Definen tres niveles de seguridad: Privileged (sin restricciones, para infraestructura), Baseline (mínimo hardening, bloquea las configuraciones más peligrosas) y Restricted (hardening fuerte, sigue las mejores prácticas de seguridad del contenedor). Se implementan a través de Pod Security Admission (PSA) usando etiquetas en namespaces para definir el nivel de enforcement.",
    "Los Pod Security Standards son la forma actual de implementar políticas de seguridad de Pods en Kubernetes >= 1.25. Su adopción es crítica para la seguridad del clúster.",
    "Pod Security Admission (PSA) es un controlador de admission que evalúa los Pods contra los Pod Security Standards. Se configura mediante etiquetas en el namespace: pod-security.kubernetes.io/enforcement (enforce, audit, warn) y el nivel (privileged, baseline, restricted). El modo 'enforce' rechaza Pods que violan la política. 'audit' registra eventos. 'warn' retorna advertencias sin rechazar. Se pueden excluir excepciones específicas.",
    """# Configurar Pod Security Admission en un namespace
kubectl label namespace mi-namespace \\
  pod-security.kubernetes.io/enforcement=baseline \\
  pod-security.kubernetes.io/enforcement-version=v1.28

# Verificar las políticas activas
kubectl get ns mi-namespace --show-labels

# Namespace con nivel restricted
kubectl label namespace produccion \\
  pod-security.kubernetes.io/enforcement=restricted \\
  pod-security.kubernetes.io/audit=restricted \\
  pod-security.kubernetes.io/warn=restricted""",
    [
        "Reemplaza las obsoletas Pod Security Policies",
        "Tres niveles flexibles según necesidades de seguridad",
        "Integrado nativamente en Kubernetes >= 1.25",
    ],
    [
        "No implementar PSS en namespaces de producción",
        "Usar nivel privileged sin justificación",
        "No probar las políticas antes de aplicar enforce",
    ],
    ["kubectl"],
    [],
    [],
    [],
    ["kubernetes", "pod-security", "seguridad", "psa"],
)

# ─── 6. Monitoreo y Herramientas (~8) ────────────────────────────────────────

add(
    "kubectl",
    "kubectl",
    "Monitoreo y Herramientas",
    "Básico",
    "Herramienta de línea de comandos para interactuar con el API Server de Kubernetes.",
    "kubectl es la herramienta de línea de comandos (CLI) oficial de Kubernetes que permite ejecutar comandos para interactuar con el clúster. Es la herramienta principal para administrar recursos de Kubernetes: crear, inspeccionar, actualizar y eliminar objetos como Pods, Deployments, Services, etc. kubectl se comunica con el API Server de Kubernetes y procesa las respuestas en formato legible para humanos o estructurado (JSON, YAML).",
    "kubectl es la herramienta indispensable para cualquier operador de Kubernetes. Dominarla es requisito para trabajar con el sistema.",
    "kubectl traduce los comandos de CLI en llamadas HTTP al API Server de Kubernetes. Soporta múltiples formatos de salida (wide, json, yaml, go-template). Permite filtrar y ordenar recursos, ejecutar comandos en contenedores (exec), port-forward, copiar archivos y gestionar contextos de múltiples clústeres. Los plugins extienden kubectl con funcionalidades adicionales (kubectx, kubens, k9s).",
    """# Gestión de Pods
kubectl get pods -o wide
kubectl describe pod mi-pod
kubectl logs mi-pod -f
kubectl exec -it mi-pod -- /bin/bash

# Gestión de Deployments
kubectl get deployments
kubectl scale deployment mi-deployment --replicas=5
kubectl rollout status deployment mi-deployment
kubectl rollout undo deployment mi-deployment

# Gestión de recursos
kubectl get all -n mi-namespace
kubectl top nodes
kubectl top pods -n mi-namespace

# Port forwarding
kubectl port-forward svc/mi-service 8080:80""",
    [
        "Herramienta oficial y universal para Kubernetes",
        "Múltiples formatos de salida y filtrado",
        "Soporta plugins y extensibilidad",
    ],
    [
        "No usar aliases para comandos frecuentes",
        "No configurar contextos para múltiples clústeres",
        "No usar kubectl explain para entender recursos",
    ],
    ["kubectl"],
    [],
    [],
    [],
    ["kubernetes", "kubectl", "cli", "herramienta"],
)

add(
    "Helm",
    "helm",
    "Monitoreo y Herramientas",
    "Intermedio",
    "Gestor de paquetes para Kubernetes que simplifica la instalación, actualización y gestión de aplicaciones.",
    "Helm es el gestor de paquetes (package manager) oficial para Kubernetes, similar a apt/yum para sistemas operativos. Permite definir, instalar y actualizar aplicaciones complejas de Kubernetes a través de Charts (paquetes que contienen plantillas YAML parametrizadas). Helm simplifica la gestión de múltiples recursos de Kubernetes, facilita las actualizaciones y rollbacks, y permite reutilizar configuraciones a través de Charts compartidos en repositorios.",
    "Helm es la herramienta estándar para gestionar aplicaciones complejas en Kubernetes. Su uso es casi obligatorio en entornos de producción.",
    "Helm utiliza Charts (plantillas parametrizadas de Kubernetes) que se pueden instalar en el clúster. Los Charts se almacenan en repositorios (comoArtifact Hub). Helm gestiona el ciclo de vida de las instalaciones (releases): instala, actualiza, rollback y elimina. Los values.yaml permiten personalizar cada instalación sin modificar los Charts originales. Helm 3 elimina el Tiller Server, simplificando la arquitectura.",
    """# Añadir repositorio de Charts
helm repo add bitnami https://charts.bitnami.com/bitnami

# Buscar Charts
helm search repo nginx

# Instalar una aplicación
helm install mi-release bitnami/nginx -n mi-namespace

# Actualizar una instalación
helm upgrade mi-release bitnami/nginx --set replicaCount=3

# Ver releases instalados
helm list -A

# Rollback a versión anterior
helm rollback mi-release 1

# Eliminar una instalación
helm uninstall mi-release -n mi-namespace""",
    [
        "Simplifica la gestión de aplicaciones complejas",
        "Gestión de versiones y rollbacks automáticos",
        "Reutilización de Charts a través de repositorios",
    ],
    [
        "No usar Charts oficiales de repositorios confiables",
        "No parametrizar valores específicos del entorno",
        "No realizar dry-run antes de instalar en producción",
    ],
    ["kubectl", "Artifact Hub", "Helm"],
    [],
    [],
    [],
    ["kubernetes", "helm", "package-manager", "charts"],
)

add(
    "Kustomize",
    "kustomize",
    "Monitoreo y Herramientas",
    "Intermedio",
    "Herramienta de personalización de YAMLs de Kubernetes sin usar plantillas.",
    "Kustomize es una herramienta integrada en kubectl (kubectl apply -k) que permite personalizar archivos YAML de Kubernetes sin usar plantillas. A diferencia de Helm, Kustomize modifica directamente los YAMLs existentes mediante overlays y parches, manteniendo la sintaxis YAML pura. Es ideal para gestionar diferentes ambientes (dev, staging, prod) a partir de una base común con personalizaciones específicas por entorno.",
    "Kustomize es ideal para equipos que prefieren YAML puro sin lenguaje de plantillas. Está integrado directamente en kubectl.",
    "Kustomize utiliza un directorio base con los YAMLs originales y overlays que aplican parches y personalizaciones para diferentes ambientes. Un kustomization.yaml define los recursos base y las personalizaciones (patches, namePrefix, namespace, commonLabels, etc.). Esto permite mantener una configuración base reutilizable con variaciones específicas para cada entorno sin duplicación de código.",
    """# Estructura de proyecto Kustomize
# base/
#   kustomization.yaml
#   deployment.yaml
#   service.yaml
# overlays/
#   dev/
#     kustomization.yaml
#     replicas-patch.yaml
#   prod/
#     kustomization.yaml
#     replicas-patch.yaml

# Aplicar un overlay
kubectl apply -k overlays/dev/

# Ver differencias
kubectl diff -k overlays/prod/""",
    [
        "Personalización de YAMLs sin plantillas",
        "Integrado directamente en kubectl",
        "Ideal para gestión multi-ambiente",
    ],
    [
        "Usar Kustomize para casos complejos donde Helm es mejor",
        "No mantener una base clara de recursos",
        "No verificar los cambios antes de aplicar",
    ],
    ["kubectl"],
    [],
    [],
    [],
    ["kubernetes", "kustomize", "personalización", "yaml"],
)

add(
    "Metrics Server",
    "metrics-server",
    "Monitoreo y Herramientas",
    "Intermedio",
    "Servidor de métricas que recopila datos de uso de CPU y memoria de nodos y Pods.",
    "Metrics Server es un servidor de métricas de uso de recursos que recopila datos de CPU y memoria de nodos y Pods. Es necesario para funcionalidades como kubectl top, Horizontal Pod Autoscaler (HPA) y Vertical Pod Autoscaler (VPA). Metrics Server no almacena métricas históricas; solo proporciona métricas actuales. Es un componente de clúster que se ejecuta como Deployment en el namespace kube-system.",
    "Metrics Server es necesario para el escalado automático y el monitoreo básico de recursos en Kubernetes. Sin él, HPA y kubectl top no funcionan.",
    "Metrics Server recopila métricas de los nodos a través del Summary API del kubelet en cada nodo. Agrega las métricas de CPU y memoria de los contenedores y las expone a través de una API REST. kubectl top usa estas métricas para mostrar el consumo de recursos. El HPA las usa para determinar cuándo escalar o reducir réplicas de un Deployment.",
    """# Verificar si Metrics Server está instalado
kubectl get deployment metrics-server -n kube-system

# Ver métricas de nodos
kubectl top nodes

# Ver métricas de Pods
kubectl top pods -n mi-namespace

# Ver métricas de un Pod específico
kubectl top pod mi-pod --containers""",
    [
        "Proporciona métricas de uso de recursos en tiempo real",
        "Necesario para HPA y VPA",
        "Integrado con kubectl top",
    ],
    [
        "No instalar Metrics Server después de crear el clúster",
        "No verificar que HPA funcione correctamente",
        "No monitorear el uso de recursos de los Pods",
    ],
    ["kubectl", "Metrics Server"],
    [],
    [],
    [],
    ["kubernetes", "metrics-server", "monitoreo", "recursos"],
)

add(
    "Prometheus",
    "prometheus",
    "Monitoreo y Herramientas",
    "Intermedio",
    "Sistema de monitoreo y alertas de código abierto diseñado para Kubernetes y microservicios.",
    "Prometheus es un sistema de monitoreo y alertas de código abierto creado por CNCF. Está diseñado para recopilar y almacenar métricas en formato de series temporales, permitir consultas con PromQL, y generar alertas basadas en reglas. En Kubernetes, Prometheus recopila métricas de los nodos, Pods, servicios y control plane. Es el estándar de facto para monitoreo en Kubernetes y se integra con Grafana para visualización.",
    "Prometheus es el sistema de monitoreo estándar en Kubernetes. Su integración con el ecosistema cloud-native lo convierte en la elección natural.",
    "Prometheus utiliza un modelo pull: accede periódicamente a los endpoints /metrics de los targets configurados para recopilar métricas. En Kubernetes, usa service discovery para encontrar automáticamente los targets. Las métricas se almacenan en una base de datos de series temporales local. Alertmanager gestiona las alertas generadas por las reglas de Prometheus. El operador de Prometheus simplifica su despliegue en Kubernetes.",
    """# Ver Prometheus en el clúster
kubectl get pods -n monitoring -l app=prometheus

# Configurar scraping de métricas
scrape_configs:
  - job_name: 'kubernetes-pods'
    kubernetes_sd_configs:
      - role: pod
    relabel_configs:
      - source_labels: [__meta_kubernetes_pod_annotation_prometheus_io_scrape]
        action: keep
        regex: true

# Consulta PromQL
sum(rate(container_cpu_usage_seconds_total{namespace="mi-namespace"}[5m])) by (pod)""",
    [
        "Monitoreo completo del ecosistema Kubernetes",
        "Service discovery automático con Kubernetes",
        "Integración con Grafana y Alertmanager",
    ],
    [
        "No configurar la retención de datos adecuadamente",
        "No establecer alertas para métricas críticas",
        "No monitorear el propio Prometheus",
    ],
    ["Prometheus", "Alertmanager", "Grafana"],
    [],
    [],
    [],
    ["kubernetes", "prometheus", "monitoreo", "metricas"],
)

add(
    "Grafana",
    "grafana",
    "Monitoreo y Herramientas",
    "Intermedio",
    "Plataforma de visualización y análisis de datos que crea dashboards a partir de múltiples fuentes.",
    "Grafana es una plataforma de visualización y análisis de código abierto que permite crear dashboards interactivos a partir de múltiples fuentes de datos como Prometheus, Elasticsearch, InfluxDB y bases de datos SQL. En el ecosistema Kubernetes, Grafana se utiliza principalmente junto con Prometheus para visualizar métricas del clúster, workloads y aplicaciones. Ofrece alertas, anotaciones y una amplia galería de dashboards predefinidos.",
    "Grafana es la herramienta de visualización estándar para métricas de Kubernetes. Su integración con Prometheus proporciona dashboards completos del clúster.",
    "Grafana se conecta a Prometheus como fuente de datos y ejecuta consultas PromQL para renderizar gráficos y tablas en dashboards. Los dashboards se pueden crear manualmente o importar de la galería pública. Grafana soporta múltiples paneles, variables, alertas visuales y anotaciones. Se despliega típicamente como Deployment con un Service tipo LoadBalancer o Ingress para acceso web.",
    """# Ver Grafana en el clúster
kubectl get pods -n monitoring -l app=grafana

# Port-forward para acceder localmente
kubectl port-forward svc/grafana 3000:3000 -n monitoring

# Dashboard de ejemplo Prometheus+Grafana
# Importar dashboard ID 315 (Kubernetes Cluster Monitoring)""",
    [
        "Visualización completa de métricas de Kubernetes",
        "Múltiples fuentes de datos en un solo lugar",
        "Dashboards predefinidos para el ecosistema cloud-native",
    ],
    [
        "No configurar autenticación robusta en Grafana",
        "No limitar el acceso a dashboards sensibles",
        "No crear dashboards personalizados para necesidades específicas",
    ],
    ["Grafana", "Prometheus"],
    [],
    [],
    [],
    ["kubernetes", "grafana", "visualización", "dashboards"],
)

add(
    "K9s",
    "k9s",
    "Monitoreo y Herramientas",
    "Básico",
    "Herramienta de terminal para monitorear y gestionar clústeres Kubernetes de forma interactiva.",
    "K9s es una herramienta de línea de comandos de código abierto que proporciona una interfaz de terminal interactiva para gestionar clústeres de Kubernetes. Ofrece una experiencia de usuario basada en TUI (Terminal User Interface) que facilita la navegación, filtrado y gestión de recursos de Kubernetes. K9s actualiza automáticamente la vista en tiempo real, permitiendo monitorear Pods, servicios y otros recursos de forma continua.",
    "K9s acelera significativamente las operaciones diarias de Kubernetes. Es una herramienta indispensable para desarrolladores y operadores.",
    "K9s se conecta al API Server de Kubernetes y presenta los recursos en una interfaz de terminal interactiva. Permite filtrar recursos por nombre, namespace o labels. Ofrece acceso rápido a logs, ejecución de comandos en Pods, port-forwarding y gestión de recursos. Los atajos de teclado permiten realizar acciones comunes como eliminar Pods, escalar deployments y ver eventos.",
    """# Instalar K9s
brew install k9s  # macOS
# o
curl -sS https://webinstall.dev/k9s | bash

# Ejecutar K9s
k9s

# Filtrar Pods por namespace
# :pods mi-namespace

# Ver logs de un Pod
# Seleccionar Pod y presionar l

# Ejecutar comando en un Pod
# Seleccionar Pod y presionar s (shell)""",
    [
        "Interfaz interactiva para gestión rápida de Kubernetes",
        "Monitoreo en tiempo real de recursos",
        "Atajos de teclado para acciones comunes",
    ],
    [
        "No instalar K9s en lugar de aprender kubectl básico",
        ["No configurar el contexto correcto antes de ejecutar K9s"],
        "No usar K9s para tareas automatizadas",
    ],
    ["kubectl", "K9s"],
    [],
    [],
    [],
    ["kubernetes", "k9s", "terminal", "herramienta"],
)

add(
    "Lens",
    "lens",
    "Monitoreo y Herramientas",
    "Básico",
    "IDE de escritorio para Kubernetes que ofrece una interfaz gráfica completa para gestionar clústeres.",
    "Lens es una IDE (Integrated Development Environment) de escritorio para Kubernetes que proporciona una interfaz gráfica completa y intuitiva para gestionar clústeres de Kubernetes. Ofrece métricas en tiempo real, gestión de recursos, logs, terminal integrado y soporte para múltiples clústeres. Lens funciona como una aplicación Electron que se conecta directamente a los clústeres de Kubernetes configurados en kubeconfig.",
    "Lens es ideal para usuarios que prefieren una interfaz gráfica para gestionar Kubernetes. Es especialmente útil para equipos que están comenzando con el sistema.",
    "Lens se instala como aplicación de escritorio y se conecta a los clústeres de Kubernetes definidos en el kubeconfig. Proporciona paneles con métricas de nodos y Pods, editor de manifiestos YAML, logs en tiempo real, terminal integrado, y gestión de namespaces y contextos. Lens permite trabajar con múltiples clústeres simultáneamente y ofrecer una vista unificada de todos ellos.",
    """# Instalar Lens desde https://k8slens.dev/
# O usar snap en Linux
sudo snap install lens

# Lens se configura automáticamente con kubeconfig
# Abrir Lens y seleccionar el clúster a gestionar""",
    [
        "Interfaz gráfica intuitiva para Kubernetes",
        "Métricas y logs integrados en la interfaz",
        "Soporte para múltiples clústeres simultáneamente",
    ],
    [
        "Usar Lens sin entender kubectl y conceptos básicos",
        "No configurar permisos de acceso adecuados en el kubeconfig",
        "No usar Lens para tareas que requieren automatización",
    ],
    ["kubectl", "Lens"],
    [],
    [],
    [],
    ["kubernetes", "lens", "gui", "ide"],
)

# ─── Guardar y reportar ─────────────────────────────────────────────────────

with open(path, "w", encoding="utf-8") as f:
    json.dump(terms, f, ensure_ascii=False, indent=2)

print(f"Total de términos: {len(terms)}")
print("\nDesglose por subcategoría:")
subcats = {}
for t in terms:
    subcats[t["subcategory"]] = subcats.get(t["subcategory"], 0) + 1
for sub, count in subcats.items():
    print(f"  {sub}: {count}")
