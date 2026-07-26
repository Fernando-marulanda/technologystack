#!/usr/bin/env python3
import json

path = r"C:\Users\Admon\Desktop\technology_stack\data\glossary\cloud.json"
terms = []


def add(
    title, slug, subcategory, level,
    shortDescription, description, importance, howItWorks, example,
    advantages, disadvantages, bestPractices, commonMistakes,
    relatedTools=None, relatedTutorials=None, relatedCheatSheets=None,
    relatedComparisons=None, faq=None, tags=None,
):
    terms.append({
        "id": len(terms) + 1, "title": title, "slug": slug,
        "category": "Cloud", "subcategory": subcategory, "level": level,
        "shortDescription": shortDescription, "description": description,
        "importance": importance, "howItWorks": howItWorks,
        "example": example, "advantages": advantages,
        "disadvantages": disadvantages, "bestPractices": bestPractices,
        "commonMistakes": commonMistakes,
        "relatedTools": relatedTools or [], "relatedTutorials": relatedTutorials or [],
        "relatedCheatSheets": relatedCheatSheets or [], "relatedComparisons": relatedComparisons or [],
        "faq": faq or [], "tags": tags or [],
    })


# ============================================================
# 1. CONCEPTOS FUNDAMENTALES (15 terminos)
# ============================================================

add(
    "Cloud Computing", "cloud-computing", "Conceptos Fundamentales", "Principiante",
    "Provision de recursos de TI a traves de internet bajo demanda.",
    "Cloud Computing es la entrega de servicios de computacion incluyendo servidores, almacenamiento, bases de datos, redes, software, analiticas e inteligencia a traves de internet. Permite a las organizaciones utilizar recursos de TI como un servicio pagado por uso.",
    "Es la base de la transformacion digital moderna. Permite a las empresas escalar rapidamente, reducir costos y acceder a tecnologias avanzadas sin grandes inversiones iniciales.",
    "Un proveedor de cloud opera centros de datos masivos. El usuario accede a estos recursos via internet. El proveedor gestiona hardware, red, virtualizacion y seguridad del centro de datos.",
    "Un startup utiliza AWS para ejecutar su aplicacion web. En lugar de comprar servidores por $50,000, utiliza instancias EC2 que le cuestan $500 al mes y escalan automaticamente.",
    "Escalabilidad elasticidad, pago por uso, acceso global, alta disponibilidad, innovacion rapida, reduccion de costos operativos.",
    "Dependencia del proveedor, latencia de red, problemas de soberania de datos, costos inesperados, downtime del proveedor.",
    ["Empieza con un proveedor principal y evalua migrar gradualmente.",
     "Monitorea costos continuamente para evitar sorpresas en la facturacion.",
     "Implementa estrategias de respaldo y recuperacion ante desastres."],
    ["No migrar todo a la nube sin un plan de arquitectura claro.",
     "Ignorar los costos ocultos como transferencia de datos y APIs.",
     "No implementar politicas de seguridad desde el inicio."],
    [], [], [], [],
    ["nube", "cloud", "computacion"])

add(
    "IaaS", "iaas", "Conceptos Fundamentales", "Principiante",
    "Infraestructura como Servicio: alquila recursos de computo basicos en la nube.",
    "IaaS es un modelo donde un proveedor ofrece infraestructura de TI como servicio virtualizado via internet. Incluye servidores virtuales, almacenamiento, redes y SO. El usuario gestiona las capas superiores.",
    "Elimina la necesidad de comprar y mantener hardware fisico. Permite escalar recursos bajo demanda y pagar solo por lo que se utiliza.",
    "El proveedor virtualiza servidores usando hipervisores. El usuario crea maquinas virtuales, configura redes y asigna almacenamiento. Los recursos se escalan dinamicamente.",
    "Amazon EC2 permite crear maquinas virtuales con diferentes configuraciones de CPU, memoria y almacenamiento. Un desarrollador puede lanzar una instancia t3.medium en minutos.",
    "Escalabilidad bajo demanda, sin compromiso a largo plazo, acceso inmediato, control total del SO, alta disponibilidad.",
    "Requiere conocimientos tecnicos para gestionar SO y redes, responsabilidad compartida de seguridad, costos ocultos por uso excesivo.",
    ["Automatiza el aprovisionamiento con Terraform o CloudFormation.",
     "Implementa monitoreo y alertas de uso de recursos.",
     "Utiliza grupos de auto-escalado para gestionar instancias."],
    ["No dimensionar las instancias correctamente desde el inicio.",
     "Olvidar configurar grupos de seguridad y firewalls.",
     "No implementar respaldos automaticos de las instancias."],
    ["AWS EC2", "Azure VM", "Google Compute Engine"], [], [], [],
    ["nube", "infraestructura", "servicio"])

add(
    "PaaS", "paas", "Conceptos Fundamentales", "Principiante",
    "Plataforma como Servicio: entorno gestionado para desarrollar y desplegar aplicaciones.",
    "PaaS proporciona un entorno de desarrollo y despliegue completo gestionado en la nube. Incluye SO, middleware, entornos de ejecucion y bases de datos. Los desarrolladores se enfocan en el codigo.",
    "Acelera el ciclo de desarrollo al eliminar la gestion de infraestructura. Permite a los equipos crear valor de negocio en lugar de administrar servidores.",
    "El proveedor gestiona todo el stack hasta la plataforma. Los desarrolladores suben codigo y la plataforma compila, ejecuta, escala y hace balanceo de carga automaticamente.",
    "Heroku permite hacer push de una aplicacion Node.js con 'git push heroku main' y la plataforma compila, despliega y escala automaticamente.",
    "Desarrollo rapido, sin gestion de infraestructura, escalabilidad automatica, integraciones preconfiguradas.",
    "Limitaciones en personalizacion del entorno, vendor lock-in, menos control sobre la infraestructura.",
    ["Usa control de versiones para todo el codigo desplegado en PaaS.",
     "Configura variables de entorno para informacion sensible.",
     "Monitorea el uso de recursos y ajusta la configuracion."],
    ["No utilizar variables de entorno para secretos.",
     "No monitorear los limites de recursos del plan.",
     "Ignorar los logs de la plataforma para diagnosticar problemas."],
    ["Heroku", "Google App Engine", "Azure App Service"], [], [], [],
    ["nube", "plataforma", "desarrollo"])

add(
    "SaaS", "saas", "Conceptos Fundamentales", "Principiante",
    "Software como Servicio: aplicaciones completas accesibles desde la nube.",
    "SaaS es un modelo donde las aplicaciones se alojan en la nube y se acceden via navegador web. El proveedor gestiona toda la infraestructura, plataforma y mantenimiento del software.",
    "Democratiza el acceso a software empresarial. Elimina la necesidad de instalar, mantener y actualizar software localmente.",
    "El proveedor aloja la aplicacion, gestiona actualizaciones y parches. Los usuarios acceden via navegador. Los datos se almacenan en la nube con respaldo.",
    "Google Workspace permite colaborar en documentos en tiempo real desde cualquier navegador, sin instalar software.",
    "Acceso desde cualquier lugar, sin instalacion, actualizaciones automaticas, escalabilidad, colaboracion en tiempo real.",
    "Dependencia de internet, preocupaciones de privacidad, falta de personalizacion profunda, migracion dificil.",
    ["Evalua la politica de retencion de datos antes de adoptar.",
     "Implementa autenticacion de dos factores para todas las cuentas.",
     "Revisa los SLA antes de contratar."],
    ["No revisar los terminos de propiedad de los datos.",
     "No considerar la latencia de red en la experiencia del usuario.",
     "Adoptar SaaS sin integrar con sistemas existentes."],
    ["Salesforce", "Slack", "Microsoft 365"], [], [], [],
    ["nube", "software", "aplicacion"])

add(
    "Nube Publica", "nube-publica", "Conceptos Fundamentales", "Principiante",
    "Infraestructura de cloud compartida por multiples organizaciones.",
    "Una nube publica es un entorno donde los recursos son propiedad de un tercero y compartidos entre multiples organizaciones via internet. Los usuarios consumen recursos elasticamente y pagan por uso.",
    "Ofrece la mayor elasticidad y el menor costo de entrada. Son ideales para startups y proyectos con picos de demanda.",
    "El proveedor construye centros de datos masivos con redundancia geografica. La virtualizacion permite compartir hardware de forma segura entre multiples clientes.",
    "Una empresa de e-commerce utiliza AWS. Durante Black Friday escapa miles de instancias adicionales y las libera cuando baja la demanda.",
    "Escalabilidad ilimitada, sin inversion inicial, alta disponibilidad, acceso global, mantenimiento gestionado.",
    "Menor control sobre la infraestructura, soberania de datos, costos variables, dependencia del proveedor.",
    ["Selecciona la region mas cercana a tus usuarios.",
     "Implementa politicas de seguridad desde el primer dia.",
     "Utiliza herramientas de monitorizacion de costos."],
    ["No configurar correctamente las listas de control de acceso.",
     "No implementar redundancia entre regiones para datos criticos.",
     "Ignorar las metricas de rendimiento del proveedor."],
    ["AWS", "Microsoft Azure", "Google Cloud Platform"], [], [], [],
    ["nube", "publica", "compartida"])

add(
    "Nube Privada", "nube-privada", "Conceptos Fundamentales", "Intermedio",
    "Infraestructura cloud exclusiva para una sola organizacion.",
    "Una nube privada es una arquitectura dedicada exclusivamente a una sola organizacion. Puede estar en centros de datos propios o gestionada por un tercero, sin compartir recursos.",
    "Es esencial para organizaciones con requisitos estrictos de cumplimiento normativo, seguridad o soberania de datos.",
    "La organizacion despliega infraestructura virtualizada con VMware, OpenStack o Kubernetes. Los recursos se provisionan de forma automatizada.",
    "Un banco utiliza una nube privada basada en VMware para ejecutar aplicaciones criticas. Los datos nunca salen de sus centros de datos.",
    "Control total, cumplimiento normativo, personalizacion profunda, aislamiento de recursos, seguridad mejorada.",
    "Costos iniciales altos, requiere equipo especializado, menor elasticidad, mantenimiento continuo.",
    ["Automatiza el aprovisionamiento con OpenStack o vRealize.",
     "Implementa monitoreo de rendimiento y disponibilidad.",
     "Planifica la capacidad para evitar cuellos de botella."],
    ["No dimensionar correctamente la capacidad inicial.",
     "No contar con un equipo dedicado para la gestion.",
     "Ignorar la actualizacion del software de virtualizacion."],
    ["VMware vSphere", "OpenStack", "Nutanix"], [], [], [],
    ["nube", "privada", "seguridad"])

add(
    "Nube Hibrida", "nube-hibrida", "Conceptos Fundamentales", "Intermedio",
    "Combinacion de nubes publicas y privadas con interoperabilidad.",
    "La nube hibrida combina nubes publicas y privadas permitiendo compartir datos y aplicaciones entre ellas. Ofrece flexibilidad de la publica con el control de la privada.",
    "Permite mantener cargas criticas en la nube privada mientras se usa la publica para picos de demanda, optimizando costos y cumplimiento.",
    "Las nubes se conectan via VPN dedicadas o interconexiones privadas como AWS Direct Connect. Los datos se orquestan entre entornos usando Kubernetes.",
    "Un retailer mantiene su BD de clientes en data center por cumplimiento, pero ejecuta su tienda online en AWS para escalabilidad.",
    "Flexibilidad, optimizacion de costos, cumplimiento normativo, continuidad del negocio, migracion gradual.",
    "Complejidad en gestion de dos entornos, desafios de red, inconsistencia en herramientas, mayor superficie de ataque.",
    ["Establece politicas claras de que datos van a cada nube.",
     "Implementa herramientas de orquestacion unificada.",
     "Asegura conectividad de alta disponibilidad entre nubes."],
    ["No tener una estrategia clara de que carga va a cada nube.",
     "Ignorar los costos de transferencia de datos entre nubes.",
     "No implementar monitoreo unificado de ambos entornos."],
    ["Azure Arc", "AWS Outposts", "Google Anthos"], [], [], [],
    ["nube", "hibrida", "estrategia"])

add(
    "Multi-Cloud", "multi-cloud", "Conceptos Fundamentales", "Intermedio",
    "Estrategia que utiliza servicios de dos o mas proveedores de cloud.",
    "Multi-Cloud implica utilizar servicios de dos o mas proveedores de nube de forma simultanea. Permite evitar dependencia de un solo proveedor y aprovechar fortalezas de cada uno.",
    "Reduce vendor lock-in, mejora la resiliencia y permite seleccionar la mejor plataforma para cada necesidad tecnica.",
    "Las organizaciones usan Terraform, Kubernetes o HashiCorp Vault para gestionar recursos en diferentes proveedores.",
    "Una empresa usa AWS para infraestructura, Azure para Microsoft 365, y GCP para cargas de aprendizaje automatico.",
    "Evita vendor lock-in, aprovecha fortalezas de cada proveedor, mejora resiliencia, optimiza costos.",
    "Complejidad operativa, necesidad de equipos con conocimientos multiples, desafios de integracion, costos elevados.",
    ["Define estandares de arquitectura para multiples proveedores.",
     "Utiliza Terraform o Pulumi para gestion multi-cloud.",
     "Implementa una capa de abstraccion para servicios comunes."],
    ["No tener estrategia clara de multi-cloud desde el inicio.",
     "Duplicar servicios en lugar de aprovechar fortalezas de cada proveedor.",
     "No invertir en capacitacion del equipo en multiples plataformas."],
    ["Terraform", "Kubernetes", "HashiCorp Vault"], [], [], [],
    ["multi-cloud", "estrategia", "proveedores"])

add(
    "Edge Computing", "edge-computing", "Conceptos Fundamentales", "Intermedio",
    "Procesamiento de datos cerca de la fuente en lugar de en la nube central.",
    "Edge Computing es un patron donde el procesamiento ocurre cerca de la fuente de datos, no en un centro centralizado. Reduce la latencia y el ancho de banda.",
    "Es critico para aplicaciones que requieren baja latencia como IoT, vehiculos autonomos, realidad aumentada y procesamiento de video.",
    "Los dispositivos edge procesan datos localmente y solo envian informacion resumida a la nube, reduciendo dramaticamente la latencia.",
    "Una fabrica utiliza sensores IoT con edge computing para detectar defectos de produccion en tiempo real, evitando enviar TB de datos a la nube.",
    "Baja latencia, reduccion de costos de transferencia, operacion sin conexion, privacidad de datos mejorada.",
    "Limitaciones de recursos, complejidad en gestion de multiples nodos, actualizaciones dificiles, seguridad de dispositivos.",
    ["Implementa estrategias de sincronizacion con la nube central.",
     "Mantene dispositivos edge actualizados con parches de seguridad.",
     "Utiliza contenedores para simplificar el despliegue."],
    ["No considerar las limitaciones de recursos de los dispositivos.",
     "No implementar mecanismos de recuperacion ante fallos de red.",
     "Ignorar la seguridad fisica de los dispositivos edge."],
    ["AWS Wavelength", "Azure IoT Edge", "Google Distributed Cloud"], [], [], [],
    ["edge", "iot", "latencia"])

add(
    "Serverless", "serverless", "Conceptos Fundamentales", "Intermedio",
    "Modelo donde el proveedor gestiona toda la infraestructura del servidor.",
    "Serverless es un modelo donde el proveedor gestiona la infraestructura y mantenimiento. Los desarrolladores escriben funciones que se ejecutan bajo demanda sin gestionar servidores.",
    "Elimina la gestion de infraestructura, reduce costos al pagar por ejecucion real y escala desde cero hasta miles de solicitudes.",
    "Las funciones se activan por eventos (HTTP, colas, BD). El proveedor asigna recursos, ejecuta la funcion y libera al terminar.",
    "Lambda ejecuta cada vez que recibe una peticion HTTP. Sin trafico no se cobra. Con 10,000 solicitudes ejecuta 10,000 instancias simultaneas.",
    "Escalado a cero, pago por uso real, sin gestion de servidores, despliegue rapido, alta disponibilidad.",
    "Cold starts, limites de tiempo de ejecucion, dificultad en debugging, vendor lock-in.",
    ["Disena funciones pequenas y enfocadas en una sola responsabilidad.",
     "Implementa manejo de errores robusto en cada funcion.",
     "Monitorea el rendimiento y costos de cada funcion."],
    ["Crear funciones monoliticas demasiado grandes.",
     "No implementar estrategias de manejo de cold starts.",
     "Olvidar configurar limites de tiempo y memoria."],
    ["AWS Lambda", "Azure Functions", "Google Cloud Functions"], [], [], [],
    ["serverless", "funciones", "eventos"])

add(
    "On-Demand", "on-demand", "Conceptos Fundamentales", "Principiante",
    "Capacidad de obtener recursos de computo inmediatamente bajo solicitud.",
    "On-Demand se refiere a provisionar y utilizar recursos inmediatamente cuando se necesitan, sin compromisos a largo plazo. Los recursos se activan en minutos y se pagan por uso.",
    "Fundamental para la agilidad empresarial. Permite responder rapidamente a cambios en la demanda y probar ideas sin compromiso.",
    "El usuario selecciona el recurso, configura especificaciones y lo lanza. El proveedor asigna recursos en minutos y se cobra por hora o minuto.",
    "Una startup usa instancias on-demand durante desarrollo, y cambia a reservadas solo en produccion con trafico predecible.",
    "Sin compromisos a largo plazo, activacion inmediata, flexibilidad para probar configuraciones.",
    "Mayor costo por hora que reservadas o spot, recursos sujetos a capacidad del proveedor.",
    ["Compara on-demand con reserved instances para workloads estables.",
     "Usa on-demand para cargas impredecibles o de prueba.",
     "Implementa automatizacion para escalar segun demanda."],
    ["Usar on-demand para workloads que pueden usar reservadas.",
     "No implementar monitoreo de costos.",
     "No planificar la capacidad y lanzar instancias excesivamente grandes."],
    [], [], [], [],
    ["on-demand", "demanda", "flexibilidad"])

add(
    "Elasticidad", "elasticidad", "Conceptos Fundamentales", "Intermedio",
    "Capacidad de escalar recursos automaticamente segun la demanda.",
    "Elasticidad es la capacidad de escalar automaticamente recursos hacia arriba o abajo segun la carga en tiempo real, sin intervencion humana.",
    "Es lo que diferencia al cloud de la infraestructura tradicional. Permite manejar picos de demanda y reducir costos cuando baja la demanda.",
    "Se definen reglas de escalado basadas en metricas (CPU, memoria). Cuando supera un umbral se agregan recursos; cuando baja, se eliminan.",
    "Un sitio de e-commerce configura auto-scaling. Durante promocion el trafico sube 10x y se lanzan 20 instancias. Cuando termina se eliminan.",
    "Optimizacion de costos, manejo automatico de picos, alta disponibilidad, mejor experiencia del usuario.",
    "Latencia en el escalado, configuraciones incorrectas, complejidad en reglas de escalado.",
    ["Configura escalado progresivo en lugar de brusco.",
     "Establece limites minimos y maximos.",
     "Monitorea el comportamiento bajo carga."],
    ["Configurar escalado basado solo en CPU.",
     "No establecer limites maximimos de instancias.",
     "No probar el comportamiento en staging."],
    ["AWS Auto Scaling", "Azure Autoscale", "Google Managed Instance Groups"], [], [], [],
    ["elasticidad", "escalado", "auto-scaling"])

add(
    "Provisioning", "provisioning", "Conceptos Fundamentales", "Intermedio",
    "Proceso de preparar y configurar recursos de TI para su uso.",
    "Provisioning es el proceso automatico de preparar, configurar y gestionar los recursos de TI para ejecutar aplicaciones o servicios de forma automatizada.",
    "Reduce el tiempo de despliegue de semanas a minutos, elimina errores manuales y permite gestion consistente a gran escala.",
    "Herramientas como Terraform o CloudFormation definen los recursos en archivos declarativos que se crean o eliminan automaticamente.",
    "Un archivo Terraform define una VPC, subnets y EC2. Al ejecutar 'terraform apply' se crean todos los recursos en AWS en minutos.",
    "Despliegue rapido y consistente, reduccion de errores humanos, versionado de infraestructura, reproducibilidad.",
    "Complejidad en manejo de estados, errores en archivos de definicion, requiere conocimiento de herramientas IaC.",
    ["Versiona todos los archivos de definicion de infraestructura.",
     "Implementa revisiones de codigo para cambios en infraestructura.",
     "Utiliza modulos reutilizables para estandarizar recursos."],
    ["No versionar los archivos de infraestructura.",
     "No probar cambios en staging antes de produccion.",
     "No revisar el plan de cambios antes de ejecutar."],
    ["Terraform", "Pulumi", "AWS CloudFormation"], [], [], [],
    ["provisioning", "iac", "automatizacion"])

add(
    "CapEx vs OpEx", "capex-vs-opex", "Conceptos Fundamentales", "Principiante",
    "Diferencia entre gasto de capital y gasto operativo en TI.",
    "CapEx es la inversion inicial en infraestructura fisica (servidores, licencias). OpEx son gastos recurrentes por servicios consumidos como tarifas mensuales de cloud.",
    "La transicion de CapEx a OpEx es uno de los beneficios financieros mas significativos del cloud. Convierte inversiones iniciales en costos predecibles.",
    "Con infraestructura propia se compran servidores por $50,000 (CapEx). Con cloud se pagan $2,000 mensuales (OpEx) por los mismos recursos.",
    "En lugar de comprar servidores por $100,000 para un proyecto de 2 anos, una empresa usa AWS con costo mensual de $4,000.",
    "Reduccion de inversion inicial, costos predecibles, escalabilidad financiera, sin depreciacion de activos.",
    "A largo plazo OpEx puede ser mas caro para cargas estables, dificultad en presupuestar gastos variables.",
    ["Analiza el TCO para cargas estables a 3-5 anos.",
     "Implementa herramientas de gestion de costos.",
     "Considera reservas de capacidad para workloads predecibles."],
    ["Migrar todo a cloud sin analizar el costo total a largo plazo.",
     "No considerar costos de migracion y capacitacion.",
     "Ignorar que algunas cargas pueden ser mas economicas en infraestructura propia."],
    [], [], [], [],
    ["finanzas", "costos", "capex", "opex"])

add(
    "Well-Architected Framework", "well-architected-framework", "Conceptos Fundamentales", "Avanzado",
    "Conjunto de mejores practicas para disenar arquitecturas en la nube.",
    "El Well-Architected Framework es un conjunto de principios para disenar arquitecturas seguras, eficientes, resistentes y economicas. Pilares: seguridad, fiabilidad, rendimiento, costos y excelencia operacional.",
    "Proporciona un enfoque sistematico para evaluar y mejorar arquitecturas en la nube, ayudando a tomar decisiones fundamentadas.",
    "Cada pilar contiene preguntas de revision y patrones de diseno. Las organizaciones responden y reciben recomendaciones especificas para mejorar.",
    "Una empresa realiza una revision y descubre falta de tolerancia a fallos. Implementa Multi-AZ en RDS y reduce RTO de 4 horas a 5 minutos.",
    "Disenio fundamentado en mejores practicas, reduccion de deuda tecnica, optimizacion de costos, arquitecturas resilientes.",
    "Puede ser abstracto y dificil de implementar completamente, requiere tiempo para las revisiones.",
    ["Realiza revisiones Well-Architected periodicamente.",
     "Enfocate en un pilar a la vez.",
     "Documenta las decisiones de arquitectura."],
    ["Implementar todas las mejoras de golpe sin priorizar.",
     "No documentar los hallazgos y acciones correctivas.",
     "No involucrar a todo el equipo en la revision."],
    ["AWS Trusted Advisor", "Azure Advisor", "Google Cloud Architecture Framework"], [], [], [],
    ["arquitectura", "mejores-practicas", "framework"])



# ============================================================
# 2. AWS (15 terminos)
# ============================================================

add(
    "Amazon EC2", "amazon-ec2", "AWS", "Principiante",
    "Servicio de maquinas virtuales escalables en la nube de Amazon.",
    "Amazon Elastic Compute Cloud (EC2) es el servicio de computo de AWS que proporciona capacidad de procesamiento virtualizable. Permite lanzar maquinas virtuales (instancias) con diferentes configuraciones de CPU, memoria y red.",
    "Es el servicio mas utilizado de AWS y la base para la mayoria de las arquitecturas en la nube de Amazon. Ofrece flexibilidad total en seleccion de SO y configuracion de red.",
    "EC2 utiliza virtualizacion KVM para crear maquinas virtuales. Cada instancia tiene un tipo que define sus recursos. Se ejecutan en Availability Zones con almacenamiento EBS.",
    "Una empresa lanza una instancia t3.medium con Amazon Linux 2 para su servidor web Apache. Configuran un Security Group para HTTP y lo conectan a RDS.",
    "Amplia variedad de tipos de instancia, SO flexibles, integracion con servicios AWS, alta disponibilidad con multiples AZ.",
    "Requiere gestion del SO y parches, posible desperdicio de recursos sin dimensionamiento correcto.",
    ["Selecciona el tipo de instancia optimizado para tu caso de uso.",
     "Utiliza Auto Scaling Groups para gestionar disponibilidad.",
     "Aplica parches de seguridad regularmente al SO."],
    ["Usar la instancia mas grande sin analizar necesidades reales.",
     "No configurar grupos de seguridad y depender de reglas por defecto.",
     "No implementar monitoreo con CloudWatch."],
    ["Azure VM", "Google Compute Engine"], [], [], [],
    ["aws", "compute", "virtual-machines"])

add(
    "Amazon S3", "amazon-s3", "AWS", "Principiante",
    "Servicio de almacenamiento de objetos escalable y duradero.",
    "Amazon Simple Storage Service (S3) es un servicio de almacenamiento de objetos que ofrece escalabilidad, durabilidad y acceso de alta velocidad. Almacena cualquier tipo de datos con 99.999999999% de durabilidad.",
    "Es el servicio de almacenamiento mas utilizado en AWS. Su escalabilidad y durabilidad lo hacen ideal desde almacenamiento simple hasta data lakes.",
    "S3 organiza objetos en buckets. Los objetos se almacenan replicados en multiples ubicaciones. Ofrece multiples clases de almacenamiento segun patron de acceso.",
    "Una empresa almacena respaldos diarios en S3 Glacier para largo plazo y archivos de acceso frecuente en S3 Standard.",
    "Escalabilidad ilimitada, 99.999999999% de durabilidad, multiples clases, acceso via API.",
    "Costos de transferencia de datos, latencia para archivos pequenos, complejidad en gestion de clases.",
    ["Implementa politicas de lifecycle para mover datos entre clases.",
     "Usa prefijos para organizar objects y mejorar rendimiento.",
     "Habilita versionado para proteger contra eliminaciones accidentales."],
    ["No configurar politicas de acceso y dejar buckets publicos.",
     "No usar clases de almacenamiento adecuadas.",
     "No implementar MFA Delete para datos criticos."],
    ["Azure Blob Storage", "Google Cloud Storage"], [], [], [],
    ["aws", "storage", "objetos"])

add(
    "AWS Lambda", "aws-lambda", "AWS", "Intermedio",
    "Servicio de computo serverless para ejecutar codigo bajo demanda.",
    "AWS Lambda es un servicio serverless que ejecuta codigo en respuesta a eventos sin requerir gestion de servidores. Soporta Python, Node.js, Java, Go y .NET. Cobra solo por tiempo de ejecucion.",
    "Es el servicio serverless por defecto de AWS. Permite construir aplicaciones reactivas, APIs y automatizaciones sin infraestructura.",
    "Lambda ejecuta funciones en entornos aislados basados en containers. Los eventos vienen de S3, API Gateway, DynamoDB, SNS y otros.",
    "Una funcion Lambda en Python procesa archivos subidos a S3, extrae texto con Textract y guarda resultados en DynamoDB.",
    "Escalado a cero, pago por uso real, sin gestion de servidores, integracion nativa con servicios AWS.",
    "Cold starts, limites de 15 minutos, dificultad en debugging, vendor lock-in.",
    ["Mantene las funciones pequenas y enfocadas.",
     "Usa Lambda Layers para compartir codigo comun.",
     "Implementa manejo de errores y reintentos con DLQ."],
    ["Crear funciones monoliticas que hacen demasiadas cosas.",
     "No configurar memoria suficiente, afectando rendimiento.",
     "No usar DLQ para manejar fallos."],
    ["Azure Functions", "Google Cloud Functions"], [], [], [],
    ["aws", "serverless", "funciones"])

add(
    "Amazon RDS", "amazon-rds", "AWS", "Principiante",
    "Servicio de base de datos relacional gestionado en la nube.",
    "Amazon RDS es un servicio gestionado que facilita configuracion y operacion de bases de datos relacionales. Soporta MySQL, PostgreSQL, MariaDB, Oracle, SQL Server y Aurora.",
    "Elimina la carga administrativa de gestionar BD, permitiendo a los equipos enfocarse en aplicaciones. Ofrece respaldos automaticos y escalabilidad.",
    "RDS ejecuta BD en instancias optimizadas con EBS. AWS gestiona respaldos, parches, replicacion Multi-AZ y Read Replicas.",
    "Una empresa crea RDS PostgreSQL db.t3.medium con Multi-AZ para su aplicacion web, respaldada automaticamente.",
    "Gestion simplificada, respaldos automaticos, alta disponibilidad Multi-AZ, escalabilidad con Read Replicas.",
    "Costos significativos para instancias grandes, limitaciones en personalizacion del motor.",
    ["Habilita Multi-AZ para cargas criticas.",
     "Usa Read Replicas para offload de lecturas.",
     "Configura respaldos automatizados y retencion adecuada."],
    ["No habilitar Multi-AZ en produccion.",
     "No monitorear el uso de almacenamiento.",
     "No configurar la seguridad de la red correctamente."],
    ["Azure SQL", "Google Cloud SQL"], [], [], [],
    ["aws", "database", "relacional"])

add(
    "Amazon DynamoDB", "amazon-dynamodb", "AWS", "Intermedio",
    "Base de datos NoSQL gestionada con latencia de un solo digito de milisegundos.",
    "Amazon DynamoDB es una base de datos NoSQL completamente gestionada que ofrece escalabilidad de un solo digito de milisegundos a cualquier escala. Soporta modelos clave-valor y documento.",
    "Es ideal para aplicaciones que necesitan latencia predecible y escalabilidad masiva. Es la base de servicios criticos de Amazon.",
    "DynamoDB distribuye datos automaticamente en multiples servidores. Los datos se indexan por partition key y opcionalmente sort key.",
    "Una tabla DynamoDB almacena sesiones de usuario con partition key 'user_id'. Cada lectura tiene latencia de 5ms independientemente del tamano.",
    "Latencia consistente de un solo digito ms, escalabilidad automatica, integracion con Lambda.",
    "Costo complejo basado en lecturas/escrituras, limitaciones en consultas sin indices secundarios.",
    ["Disena el esquema alrededor de los patrones de acceso.",
     "Usa DAX para cache de lecturas con latencia de microsegundos.",
     "Implementa DynamoDB Streams para procesamiento de eventos."],
    ["No modelar los datos segun los patrones de acceso.",
     "No considerar costos de lecturas/escrituras provisionadas.",
     "No implementar cache con DAX para cargas intensivas."],
    ["Azure Cosmos DB", "Google Firestore"], [], [], [],
    ["aws", "database", "nosql"])

add(
    "Amazon VPC", "amazon-vpc", "AWS", "Intermedio",
    "Red privada virtual aislada dentro de la nube de AWS.",
    "Amazon VPC permite crear una red privada virtual aislada dentro de AWS. Define rangos de IP, subnets, tablas de enrutamiento, gateways y configuraciones de seguridad.",
    "Es fundamental para la seguridad en AWS. Aisla los recursos y controla el trafico de entrada y salida.",
    "Una VPC se divide en subnets (publicas y privadas) en multiples AZs. Security Groups y Network ACLs controlan el trafico. Internet Gateway permite acceso a internet.",
    "Una empresa crea una VPC con subnets publicas para web servers y subnets privadas para bases de datos RDS.",
    "Aislamiento de recursos, control granular de trafico, multiples niveles de seguridad, flexibilidad en red.",
    "Complejidad en diseno de red, costos adicionales por NAT Gateway, limites de subnets.",
    ["Disena la VPC con al menos 2 subnets en diferentes AZs.",
     "Usa Security Groups en lugar de NACLs cuando sea posible.",
     "Implementa Flow Logs para monitoreo de trafico."],
    ["No implementar subnets privadas para recursos sensibles.",
     "No usar grupos de seguridad especificos por tipo de recurso.",
     "No monitorear el trafico de red con Flow Logs."],
    ["Azure Virtual Network", "Google VPC"], [], [], [],
    ["aws", "red", "seguridad"])

add(
    "AWS IAM", "aws-iam", "AWS", "Intermedio",
    "Servicio de gestion de identidades y accesos de AWS.",
    "AWS IAM permite controlar el acceso seguro a los recursos de AWS. Gestionar usuarios, grupos, roles y politicas que definen quien puede acceder a que recursos.",
    "Es el pilar de la seguridad en AWS. Una configuracion correcta previene accesos no autorizados y limita el dano de compromisos.",
    "IAM se basa en politicas JSON que definen permisos (Allow/Deny) sobre acciones de servicios AWS en recursos especificos.",
    "Un politica IAM permite a un desarrollador acceder a S3 y EC2 pero no a RDS. Un rol IAM permite a Lambda acceder a DynamoDB.",
    "Control granular de acceso, principio de menor privilegio, MFA, integracion con todos los servicios AWS.",
    "Complejidad en gestion de politicas a gran escala, conflictos entre politicas, sobre-concesion comun.",
    ["Aplica el principio de menor privilegio siempre.",
     "Usa roles IAM en lugar de credenciales para servicios.",
     "Implementa MFA para todos los usuarios de la consola."],
    ["Usar credenciales root para tareas diarias.",
     "Conceder permisos '*' por defecto.",
     "No auditar periodicamente los permisos asignados."],
    ["Azure Active Directory", "Google Cloud IAM"], [], [], [],
    ["aws", "seguridad", "identidad"])

add(
    "Amazon CloudFront", "amazon-cloudfront", "AWS", "Intermedio",
    "Servicio CDN global que acelera la entrega de contenido en AWS.",
    "Amazon CloudFront es un servicio CDN que acelera la entrega de contenido a usuarios finales de todo el mundo. Distribuye contenido a traves de mas de 400 edge locations.",
    "Reduce la latencia al cachear contenido en ubicaciones cercanas a los usuarios. Es fundamental para sitios de alto trafico y streaming.",
    "Cuando un usuario solicita contenido, CloudFront lo sirve desde el edge mas cercano si esta en cache. Si no, lo obtiene del origen y lo cachea.",
    "Un sitio usa CloudFront para servir imagenes desde S3. Los usuarios en Europa reciben imagenes desde edge locations europeas, reduciendo latencia.",
    "Reduccion de latencia, alta disponibilidad, proteccion contra DDoS, integracion con S3 y ALB, caching configurable.",
    "Costos por transferencia de datos, complejidad en invalidacion de cache.",
    ["Configura politicas de cache por tipo de contenido.",
     "Usa Origin Access Control para proteger origenes S3.",
     "Implementa compresion automatica para archivos de texto."],
    ["No configurar invalidacion para contenido que cambia.",
     "No usar HTTPS para todo el contenido.",
     "No monitorear costos de transferencia de datos."],
    ["Azure CDN", "Google Cloud CDN"], [], [], [],
    ["aws", "cdn", "rendimiento"])

add(
    "Amazon Route 53", "amazon-route-53", "AWS", "Intermedio",
    "Servicio de DNS altamente disponible de AWS.",
    "Amazon Route 53 es un servicio DNS altamente disponible que traduce nombres de dominio a direcciones IP. Ofrece registro de dominios, health checks y routing policies avanzadas.",
    "Es critico para la disponibilidad de aplicaciones, dirigiendo el trafico de usuarios a los endpoints correctos.",
    "Route 53 responde consultas DNS. Los registros mapean dominios a recursos. Los health checks monitorean endpoints y actualizan registros automaticamente.",
    "Una empresa configura Route 53 con weighted routing para distribuir trafico 70/30 entre blue y green, y failover para respaldo.",
    "Alta disponibilidad global (100% SLA), routing policies avanzadas, health checks, registro de dominios.",
    "Costos por query DNS, complejidad en routing policies, propagation de cambios.",
    ["Usa health checks para detectar endpoints caidos.",
     "Configura registros de bajo TTL para cambios rapidos.",
     "Implementa routing policies segun necesidades."],
    ["No configurar health checks para endpoints criticos.",
     "Usar TTLs muy altos que dificultan cambios rapidos.",
     "No considerar latencia DNS en la experiencia del usuario."],
    ["Azure DNS", "Google Cloud DNS"], [], [], [],
    ["aws", "dns", "red"])

add(
    "Amazon SQS", "amazon-sqs", "AWS", "Intermedio",
    "Servicio de colas de mensajes para desacoplar componentes.",
    "Amazon SQS es un servicio de colas de mensajes completamente gestionado que permite desacoplar y escalar microservicios, distribuir tareas y comunicar componentes de forma fiable.",
    "Es fundamental para la arquitectura de microservicios en AWS. Permite comunicacion asincrona, mejorando resiliencia y escalabilidad.",
    "SQS almacena mensajes en colas. Productores envian y consumidores procesan. Ofrece Standard (sin orden) y FIFO (orden garantizado).",
    "Un sistema de pedidos envia mensajes a SQS. Inventario, facturacion y envios consumen los mensajes de forma independiente.",
    "Desacoplamiento de componentes, escalabilidad automatica, fiable y duradero, integracion con Lambda.",
    "Latencia en procesamiento, posible duplicacion en Standard, complejidad en gestion de colas.",
    ["Usa colas FIFO cuando el orden es critico.",
     "Implementa dead-letter queues para mensajes fallidos.",
     "Configura politicas de retencion y visibilidad timeout."],
    ["No implementar dead-letter queues.",
     "No configurar visibility timeout adecuadamente.",
     "Usar SQS Standard cuando se necesita orden garantizado."],
    ["Azure Service Bus", "Google Pub/Sub"], [], [], [],
    ["aws", "mensajes", "colas"])

add(
    "Amazon SNS", "amazon-sns", "AWS", "Intermedio",
    "Servicio de notificaciones push para multiples suscriptores.",
    "Amazon SNS es un servicio de mensajeria push que permite enviar notificaciones a multiples suscriptores simultaneamente. Soporta email, SMS, HTTP, Lambda y SQS.",
    "Es ideal para notificaciones, alertas y fan-out de mensajes. Permite desacoplar el envio de notificaciones del procesamiento.",
    "SNS utiliza un modelo pub/sub. Los productores envian a topics y los suscriptores reciben segun su protocolo. Puede enviar a multiples SQS colas.",
    "Una aplicacion usa SNS para notificar por email al cliente, por SMS al repartidor, y a una cola SQS para inventario.",
    "Fan-out a multiples suscriptores, integracion con multiples protocolos, escalable, bajo costo.",
    "No garantiza entrega, limites en suscriptores por topic, posible latencia.",
    ["Usa SNS con SQS para fan-out fiable.",
     "Implementa suscripciones con filtros.",
     "Configura reintentos y dead-letter topics."],
    ["No implementar reintento para mensajes fallidos.",
     "No usar filtros de suscripcion.",
     "No monitorear la tasa de entregas."],
    ["Azure Notification Hubs", "Google Pub/Sub"], [], [], [],
    ["aws", "notificaciones", "pub-sub"])

add(
    "Amazon EKS", "amazon-eks", "AWS", "Avanzado",
    "Servicio gestionado de Kubernetes para ejecutar contenedores en AWS.",
    "Amazon EKS es un servicio gestionado que facilita ejecutar Kubernetes en AWS sin gestionar el plano de control. Kubernetes es el estandar de orquestacion de contenedores.",
    "Permite ejecutar aplicaciones containerizadas en Kubernetes con infraestructura AWS. Ideal para organizaciones que ya usan Kubernetes.",
    "EKS gestiona el plano de control (API server, etcd, scheduler). Los usuarios gestionan nodos con EC2 o Fargate. Las aplicaciones se despliegan como pods.",
    "Una empresa despliega microservicios en EKS con 5 nodos EC2. Kubernetes distribuye pods, maneja auto-escalado y reinicia pods fallidos.",
    "Plano de control gestionado, integracion nativa con AWS, portabilidad de Kubernetes, auto-escalado de pods y nodos.",
    "Complejidad de Kubernetes, costos de nodos activos, learning curve significativa.",
    ["Utiliza namespaces para aislar entornos en el cluster.",
     "Implementa HPA para escalar pods segun demanda.",
     "Usa Fargate para workloads sin nodos dedicados."],
    ["No configurar limites de recursos para pods.",
     "No implementar RBAC para acceso al cluster.",
     "No monitorear estado de nodos y pods."],
    ["Azure Kubernetes Service", "Google Kubernetes Engine"], [], [], [],
    ["aws", "kubernetes", "contenedores"])

add(
    "Amazon ECS", "amazon-ecs", "AWS", "Intermedio",
    "Servicio de orquestacion de contenedores optimizado para AWS.",
    "Amazon ECS es un servicio de orquestacion de contenedores que permite ejecutar y gestionar contenedores Docker en un cluster. Ofrece lanzamiento EC2 o Fargate (serverless).",
    "Es la alternativa de AWS a Kubernetes, mas simple pero menos flexible. Ideal para orquestacion sin complejidad de K8s.",
    "ECS ejecuta contenedores en tasks agrupados en services. Los services mantienen el numero deseado de tasks. Fargate maneja la infraestructura automaticamente.",
    "Una empresa ejecuta 10 contenedores Docker en ECS con Fargate. Cada task ejecuta una parte de la aplicacion y ECS los mantiene ejecutandose.",
    "Mas simple que Kubernetes, integracion nativa con AWS, Fargate para ejecucion serverless, auto-escalado.",
    "Menos flexible que K8s, menor ecosistema, acoplamiento con servicios AWS.",
    ["Utiliza Fargate para workloads sin control de nodos.",
     "Configura service auto-scaling basado en metricas.",
     "Implementa health checks para disponibilidad de tasks."],
    ["No configurar health checks, causando trafico a tareas fallidas.",
     "No definir limites de recursos en definiciones de tareas.",
     "No implementar logging centralizado con CloudWatch."],
    ["Kubernetes", "Azure Container Instances"], [], [], [],
    ["aws", "contenedores", "orquestacion"])

add(
    "Amazon CloudWatch", "amazon-cloudwatch", "AWS", "Intermedio",
    "Servicio de monitorizacion y observabilidad para recursos y aplicaciones AWS.",
    "Amazon CloudWatch proporciona metricas, logs y alarmas para servicios y aplicaciones en AWS. Permite monitorear rendimiento, configurar alertas y ejecutar acciones automaticas.",
    "Es la herramienta central de observabilidad en AWS. Permite detectar problemas antes de afectar usuarios y automatizar respuestas.",
    "CloudWatch recopila metricas automaticas y personalizadas. Los logs se centralizan. Las alarmas monitorean metricas y ejecutan acciones (SNS, Auto Scaling).",
    "Una empresa configura una alarma que envia notificacion SNS cuando la CPU de EC2 supera el 80% durante 5 minutos, activando auto-scaling.",
    "Monitorizacion centralizada, metricas automaticas, alarmas configurables, integracion con AWS, dashboards.",
    "Costos por metricas adicionales y logs, complejidad en alarmas avanzadas, retencion limitada.",
    ["Define alarmas para metricas criticas de cada servicio.",
     "Usa CloudWatch Logs Insights para analizar logs.",
     "Implementa dashboards personalizados para visibilidad."],
    ["No configurar alarmas para metricas criticas.",
     "No implementar retencion de logs adecuada.",
     "No usar metricas personalizadas para la aplicacion."],
    ["Azure Monitor", "Google Cloud Monitoring"], [], [], [],
    ["aws", "monitoreo", "observabilidad"])

add(
    "AWS CloudFormation", "aws-cloudformation", "AWS", "Intermedio",
    "Servicio de Infrastructure as Code para modelar y provisionar recursos AWS.",
    "AWS CloudFormation permite modelar, provisionar y gestionar infraestructura de AWS usando archivos JSON o YAML. Proporciona un enfoque declarativo para IaC.",
    "Es la herramienta nativa de IaC de AWS. Permite versionar, reproducir y compartir configuraciones de infraestructura eliminando errores.",
    "Los templates definen recursos AWS deseados. CloudFormation crea los recursos en el orden correcto. Las actualizaciones se realizan con planes de cambio.",
    "Un template YAML define una VPC, subnets y EC2. Al crear el stack, CloudFormation crea todos los recursos y puede eliminarlos todos.",
    "Infraestructura como codigo, reproducibilidad, gestion de ciclos de vida, drift detection.",
    "Complejidad en templates grandes, debugging dificil, limitado a servicios AWS.",
    ["Usa modulos y nested stacks para templates grandes.",
     "Implementa change sets para revisar cambios.",
     "Versiona templates en repositorios de control de versiones."],
    ["No usar change sets para revisar cambios.",
     "No implementar stack policies para recursos criticos.",
     "No monitorear el estado de los stacks."],
    ["Terraform", "Azure Resource Manager"], [], [], [],
    ["aws", "iac", "cloudformation"])



# ============================================================
# 3. AZURE (15 terminos)
# ============================================================

add(
    "Azure Virtual Machines", "azure-virtual-machines", "Azure", "Principiante",
    "Servicio de maquinas virtuales escalables en Microsoft Azure.",
    "Azure Virtual Machines es el servicio IaaS de Microsoft Azure que permite crear y gestionar maquinas virtuales Windows y Linux en la nube. Ofrece variedad de tamanos optimizados.",
    "Permite a las organizaciones ejecutar aplicaciones en la nube de Microsoft sin comprar hardware fisico. Ideal para migraciones lift-and-shift.",
    "Azure utiliza Hyper-V para crear maquinas virtuales. Cada VM se ejecuta en un cluster con almacenamiento replicado. Los usuarios seleccionan el tipo (D, E, N series).",
    "Una empresa migra su servidor Windows Server a una VM Azure D2s_v3 con 2 vCPUs y 8GB de RAM. Configura NSG y conecta a Azure SQL.",
    "Amplia variedad de tipos de VM, integracion con Microsoft, soporte hibrido con Azure Arc, alta disponibilidad.",
    "Costos de licencias Windows Server, complejidad en red y seguridad, posibles costos de almacenamiento.",
    ["Selecciona el tipo de VM optimizado para tu carga de trabajo.",
     "Usa Availability Sets o Scale Sets para alta disponibilidad.",
     "Implementa Azure Monitor para vigilar el rendimiento."],
    ["No dimensionar correctamente las VMs.",
     "No configurar NSG con reglas especificas.",
     "No implementar respaldos con Azure Backup."],
    ["Amazon EC2", "Google Compute Engine"], [], [], [],
    ["azure", "compute", "virtual-machines"])

add(
    "Azure Blob Storage", "azure-blob-storage", "Azure", "Principiante",
    "Servicio de almacenamiento de objetos escalable y duradero de Azure.",
    "Azure Blob Storage es un servicio de almacenamiento de objetos optimizado para almacenar cantidades masivas de datos no estructurados. Ofrece niveles Hot, Cool, Cold y Archive.",
    "Es el servicio de almacenamiento fundamental de Azure, ideal para imagenes, videos, documentos, respaldos y data lakes.",
    "Azure almacena blobs en contenedores dentro de cuentas de almacenamiento. Los datos se replican automaticamente entre multiples copias.",
    "Una empresa almacena archivos de video en Blob Storage nivel Hot para edicion reciente, moviendo automaticamente los de mas de 90 dias a nivel Cool.",
    "Escalabilidad masiva, multiples niveles de acceso, replicacion geografica, integracion con servicios Azure.",
    "Costos de acceso frecuente en niveles frios, latencia para archivos Archive, complejidad en gestion de niveles.",
    ["Usa politicas de lifecycle para mover blobs entre niveles.",
     "Configura replicacion geo-redundante para datos criticos.",
     "Implementa Azure CDN para acelerar entrega de blobs."],
    ["No usar niveles de acceso adecuados y pagar de mas.",
     "No configurar replicacion para datos criticos.",
     "No monitorear costos de almacenamiento y acceso."],
    ["Amazon S3", "Google Cloud Storage"], [], [], [],
    ["azure", "storage", "objetos"])

add(
    "Azure Functions", "azure-functions", "Azure", "Intermedio",
    "Plataforma serverless para ejecutar codigo bajo demanda en Azure.",
    "Azure Functions es un servicio serverless que ejecuta fragmentos de codigo en respuesta a eventos sin gestionar infraestructura. Soporta C#, Java, JavaScript, Python y PowerShell.",
    "Permite construir aplicaciones reactivas y automatizaciones con modelo de pago por ejecucion. Ideal para procesamiento de datos, APIs e integraciones.",
    "Las funciones se activan por triggers (HTTP, Timer, Blob, Queue). El plan Consumption cobra por ejecucion, Flex Consumption ofrece mejor rendimiento.",
    "Una funcion Timer trigger en Python se ejecuta cada 5 minutos para procesar archivos CSV subidos a Blob Storage y guardar resultados en Cosmos DB.",
    "Escalado automatico, pago por ejecucion, multiples lenguajes, integracion con Azure, bajo costo para cargas esporadicas.",
    "Cold starts, limites de duracion, debugging distribuido dificil, vendor lock-in.",
    ["Mantene las funciones pequenas con una unica responsabilidad.",
     "Usa Azure Functions Proxies para simplificar APIs.",
     "Implementa Application Insights para monitoreo."],
    ["Crear funciones demasiado complejas.",
     "No implementar manejo de errores robusto.",
     "No monitorear ejecuciones con Application Insights."],
    ["AWS Lambda", "Google Cloud Functions"], [], [], [],
    ["azure", "serverless", "funciones"])

add(
    "Azure Cosmos DB", "azure-cosmos-db", "Azure", "Avanzado",
    "Base de datos NoSQL globalmente distribuida con latencia de un solo digito ms.",
    "Azure Cosmos DB es una base de datos NoSQL completamente gestionada con latencia de un solo digito de milisegundos a cualquier escala. Soporta documentos, clave-valor, columnas, graph y tabla.",
    "Es una de las bases de datos mas avanzadas de Azure. Su distribucion global y latencia consistente la hacen ideal para aplicaciones globales.",
    "Cosmos DB distribuye datos en multiples regiones. Los datos se particionan por partition key. Ofrece multiples niveles de consistencia.",
    "Una aplicacion de juegos usa Cosmos DB con consistencia Session para perfiles de jugadores. Datos replicados en 5 regiones con latencia de 5ms.",
    "Latencia de un solo digito ms, distribucion global, multiples modelos de datos, consistencia configurable.",
    "Costos elevados para cargas intensivas, complejidad en diseno de particiones, learning curve.",
    ["Disena el esquema alrededor de patrones de acceso.",
     "Selecciona el nivel de consistencia adecuado.",
     "Implementa Change Feed para procesamiento de eventos."],
    ["No considerar particion de datos al disenar esquema.",
     "No usar nivel de consistencia adecuado.",
     "No monitorear RU/s consumidas."],
    ["Amazon DynamoDB", "Google Firestore"], [], [], [],
    ["azure", "database", "nosql"])

add(
    "Azure SQL Database", "azure-sql-database", "Azure", "Principiante",
    "Servicio de base de datos relacional SQL gestionado en la nube de Microsoft.",
    "Azure SQL Database es un servicio de BD relacional completamente gestionado basado en Microsoft SQL Server. Ofrece multiples niveles de servicio y elastic pools.",
    "Elimina la necesidad de gestionar infraestructura de SQL Server. Incluye parches, respaldos y alta disponibilidad automaticos.",
    "Azure gestiona la infraestructura, actualizaciones, respaldos y replicacion. Los usuarios crean BD con el nivel de servicio adecuado via T-SQL.",
    "Una empresa crea Azure SQL S3 con elastic pool para 5 bases de datos con patrones de uso variables, compartiendo recursos de CPU.",
    "Gestion simplificada, respaldos automaticos, alta disponibilidad, escalabilidad elastic, integracion con Azure.",
    "Costos significativos para niveles Premium, limitaciones en personalizacion, latencia en consultas complejas.",
    ["Selecciona el nivel de servicio segun necesidades de rendimiento.",
     "Usa elastic pools para multiples BD con patrones variables.",
     "Implementa auditing y advanced threat protection."],
    ["No monitorear rendimiento y recursos consumidos.",
     "No configurar backups automatizados con retencion adecuada.",
     "No implementar seguridad con Azure AD y TDE."],
    ["Amazon RDS", "Google Cloud SQL"], [], [], [],
    ["azure", "database", "relacional"])

add(
    "Azure Virtual Network", "azure-virtual-network", "Azure", "Intermedio",
    "Red privada virtual aislada para recursos Azure.",
    "Azure VNet es un servicio que permite crear una red privada virtual aislada en Azure. Define rangos de IP, subnets, enrutamiento y configuraciones de seguridad.",
    "Es fundamental para la seguridad de red en Azure. Permite aislar recursos, controlar trafico y conectar entornos de forma segura.",
    "Una VNet se divide en subnets por funcionalidad. NSGs controlan el trafico. Azure Firewall proporciona proteccion. VPN Gateway conecta con redes locales.",
    "Una empresa crea VNet con subnet de DMZ para firewalls, subnet privada para aplicaciones y subnet de datos para bases de datos.",
    "Aislamiento de recursos, control de trafico, conectividad hibrida segura, integracion con servicios Azure.",
    "Complejidad en diseno de red, costos de VPN Gateway, limites de subnets.",
    ["Disena la VNet con al menos 3 subnets (DMZ, apps, datos).",
     "Usa NSGs con reglas minimas necesarias.",
     "Implementa Azure Firewall para inspeccion de trafico."],
    ["No usar subnets dedicadas por tipo de recurso.",
     "No configurar NSGs con reglas especificas.",
     "No implementar conectividad hibrida segura."],
    ["Amazon VPC", "Google VPC"], [], [], [],
    ["azure", "red", "seguridad"])

add(
    "Azure Active Directory", "azure-active-directory", "Azure", "Intermedio",
    "Servicio de gestion de identidades y accesos de Microsoft.",
    "Azure AD es un servicio de IAM de Microsoft. Proporciona autenticacion, autorizacion, SSO, MFA y proteccion contra amenazas para aplicaciones y servicios.",
    "Es el servicio de identidad central en el ecosistema Microsoft. Esencial para organizaciones que usan servicios cloud de Microsoft.",
    "Azure AD almacena directorios de usuarios y dispositivos. Proporciona autenticacion via OAuth 2.0, OpenID Connect y SAML. Integra con miles de aplicaciones SaaS.",
    "Una empresa configura Azure AD con MFA para todos, Conditional Access que requiere dispositivo registrado, y SSO para Salesforce y Google Workspace.",
    "Gestion centralizada de identidades, SSO, MFA, proteccion contra amenazas, integracion con Microsoft.",
    "Complejidad en configuracion avanzada, costos por licencias Premium, vendor lock-in con Microsoft.",
    ["Implementa MFA para todos los usuarios desde el inicio.",
     "Usa Conditional Access para politicas basadas en riesgo.",
     "Configura Passwordless authentication para mejorar experiencia."],
    ["No implementar MFA para todos los usuarios.",
     "No configurar Conditional Access para escenarios de alto riesgo.",
     "No monitorear registros de inicio de sesion."],
    ["AWS IAM", "Google Cloud Identity"], [], [], [],
    ["azure", "seguridad", "identidad"])

add(
    "Azure DevOps", "azure-devops", "Azure", "Intermedio",
    "Plataforma integral para planificacion, desarrollo y despliegue de software.",
    "Azure DevOps incluye Azure Boards (gestion de proyectos), Azure Repos (Git), Azure Pipelines (CI/CD), Azure Test Plans y Azure Artifacts.",
    "Proporciona una solucion completa para gestionar todo el ciclo de vida del desarrollo de software, desde planificacion hasta despliegue continuo.",
    "Azure Boards gestiona tareas con tableros Kanban/Scrum. Repos almacena codigo con Git. Pipelines automatiza construccion y despliegue.",
    "Un equipo usa Azure Boards para planificar sprints, Azure Repos para codigo, y Azure Pipelines para desplegar a Azure al hacer merge a main.",
    "Plataforma integrada, soporte para multiples lenguajes, integracion con Azure, gestion Agile.",
    "Costos por usuarios y ejecuciones, complejidad en pipelines avanzados, exceso de funcionalidad para proyectos pequenos.",
    ["Implementa branches protegidos con revisiones de codigo.",
     "Usa stages y environments para despliegues controlados.",
     "Integra SonarQube para calidad de codigo."],
    ["No implementar revisiones de codigo antes del merge.",
     "No usar stages de staging antes de produccion.",
     "No monitorear metricas de pipeline para optimizar tiempos."],
    ["GitHub Actions", "GitLab CI/CD", "Jenkins"], [], [], [],
    ["azure", "devops", "ci-cd"])

add(
    "Azure Kubernetes Service", "azure-kubernetes-service", "Azure", "Avanzado",
    "Servicio gestionado de Kubernetes para ejecutar contenedores en Azure.",
    "AKS es un servicio gestionado de Kubernetes que facilita ejecutar contenedores Docker en Azure. Microsoft gestiona el plano de control mientras el usuario gestiona nodos.",
    "Permite ejecutar aplicaciones containerizadas en Kubernetes con infraestructura Azure. Ideal para arquitecturas de microservicios.",
    "AKS ejecuta el plano de control de forma gratuita. Los usuarios pagan solo nodos worker. Integra con Azure Monitor, DevOps y Azure AD.",
    "Una empresa ejecuta 20 microservicios en AKS. Usa Azure DevOps para despliegues y Azure Monitor para monitorear pods y nodos.",
    "Plano de control gestionado y gratuito, integracion con Azure, auto-escalado, portabilidad de Kubernetes.",
    "Complejidad de Kubernetes, costos de nodos worker, learning curve significativa.",
    ["Utiliza Azure Monitor Container Insights para observabilidad.",
     "Implementa Azure Policy para compliance del cluster.",
     "Usa Virtual Nodes para workloads esporadicos."],
    ["No configurar limites de recursos para pods.",
     "No implementar RBAC para acceso al cluster.",
     "No monitorear estado de nodos y pods."],
    ["Amazon EKS", "Google Kubernetes Engine"], [], [], [],
    ["azure", "kubernetes", "contenedores"])

add(
    "Azure Monitor", "azure-monitor", "Azure", "Intermedio",
    "Servicio de monitorizacion y observabilidad para aplicaciones y servicios Azure.",
    "Azure Monitor es un servicio completo que recopila, analiza y actua sobre metricas y logs de aplicaciones y servicios en Azure. Incluye Application Insights y Log Analytics.",
    "Proporciona visibilidad completa del rendimiento y disponibilidad de aplicaciones. Permite detectar problemas, diagnosticar fallos y optimizar rendimiento.",
    "Azure Monitor recopila metricas automaticas y personalizadas, centraliza logs en Log Analytics, monitorea con Application Insights y ejecuta acciones con alertas.",
    "Una empresa usa Application Insights para monitorear su web app. Configura alertas que notifican cuando la tasa de error supera el 1% o latencia p95 supera 2 segundos.",
    "Monitorizacion centralizada, alertas configurables, analisis de logs avanzado, integracion con Azure, dashboards.",
    "Costos por metricas y logs adicionales, complejidad en configuracion avanzada.",
    ["Implementa Application Insights para todas las aplicaciones criticas.",
     "Usa Workbooks para dashboards de negocio.",
     "Configura alertas con acciones automaticas."],
    ["No monitorear aplicaciones con Application Insights.",
     "No configurar alertas para metricas criticas.",
     "No retener logs el tiempo suficiente para auditorias."],
    ["Amazon CloudWatch", "Google Cloud Monitoring"], [], [], [],
    ["azure", "monitoreo", "observabilidad"])

add(
    "Azure DevTest Labs", "azure-devtest-labs", "Azure", "Intermedio",
    "Servicio para crear entornos de prueba y desarrollo rapido en Azure.",
    "Azure DevTest Labs permite crear rapidamente entornos de prueba y desarrollo. Ofrece auto-escalado, limites de costos y automatizacion para el ciclo de vida de entornos.",
    "Es ideal para equipos que necesitan entornos de prueba reproducibles y economicos. Reduce tiempo de configuracion y controla costos.",
    "Los usuarios definen formulas de VMs con configuraciones predefinidas. Los laboratorios establecen limites de costo y automatizan apagado/encendido.",
    "Un equipo crea un laboratorio con formulas para Windows y Linux. Las VMs se apagan a las 8 PM y encienden a las 8 AM. Limite de $500/mes.",
    "Control de costos automatizado, entornos reproducibles, auto-apagado, formulas reutilizables, integracion con Azure DevOps.",
    "Funcionalidad limitada para casos avanzados, posibles costos ocultos, learning curve.",
    ["Define limites de costo claros para cada laboratorio.",
     "Usa formulas estandarizadas para reproducibilidad.",
     "Implementa auto-apagado para reducir costos."],
    ["No configurar limites de costo.",
     "No usar auto-apagado para VMs de prueba.",
     "No revisar los costos regularmente."],
    ["AWS Cloud9", "Google Cloud Shell"], [], [], [],
    ["azure", "devtest", "entornos"])

add(
    "ARM Templates", "arm-templates", "Azure", "Intermedio",
    "Lenguaje de declaracion JSON para desplegar recursos Azure de forma consistente.",
    "ARM Templates son archivos JSON declarativos que definen la infraestructura Azure a desplegar. Permiten Infrastructure as Code en Azure de forma consistente.",
    "Son la herramienta nativa de IaC en Azure. Permiten versionar, reproducir y compartir configuraciones de infraestructura.",
    "Los templates JSON definen recursos con propiedades y dependencias. ARM interpreta y crea recursos en orden correcto. Bicep es un alternativa mas simple.",
    "Un template ARM define una VPC, subnets, NSG y VM con Azure SQL. Al ejecutar, todos los recursos se crean automaticamente.",
    "Infraestructura como codigo, reproducibilidad, gestion de ciclos de vida, integracion con Azure, soporte para Bicep.",
    "Templates JSON largos y dificiles de leer, debugging complejo, learning curve.",
    ["Usa Bicep en lugar de JSON puro para mayor legibilidad.",
     "Implementa modulos para reutilizar configuraciones.",
     "Versiona templates en repositorios de control de versiones."],
    ["No usar modulos para organizar templates grandes.",
     "No probar templates en staging antes de produccion.",
     "No implementar what-if para revisar cambios."],
    ["Terraform", "AWS CloudFormation"], [], [], [],
    ["azure", "iac", "arm-templates"])

add(
    "Azure CDN", "azure-cdn", "Azure", "Intermedio",
    "Servicio de red de entrega de contenido global para acelerar la entrega web.",
    "Azure CDN acelera la entrega de contenido web al cachearlo en ubicaciones cercanas a los usuarios finales. Reduce latencia y mejora rendimiento de sitios web.",
    "Reduce la latencia al cachear contenido en multiples ubicaciones globalmente. Fundamental para sitios de alto trafico y experiencias globales.",
    "Distribuye contenido a traves de multiples puntos de presencia. Soporta multiples origenes (Blob, Web Apps, APIs) y compresion automatica.",
    "Un sitio de noticias usa Azure CDN para servir imagenes y videos desde Blob Storage. Los usuarios en Latinoamerica reciben contenido desde edge locations locales.",
    "Reduccion de latencia, alta disponibilidad, compresion automatica, proteccion basica contra DDoS, integracion con Azure.",
    "Costos por transferencia de datos, complejidad en invalidacion de cache, latencia para contenido dinamico.",
    ["Configura politicas de cache segun tipo de contenido.",
     "Usa origin shield para reducir carga en el origen.",
     "Implementa compresion automatica para archivos de texto."],
    ["No configurar invalidacion para contenido que cambia.",
     "No usar HTTPS para todo el contenido.",
     "No monitorear costos de transferencia."],
    ["Amazon CloudFront", "Google Cloud CDN"], [], [], [],
    ["azure", "cdn", "rendimiento"])

add(
    "Azure Key Vault", "azure-key-vault", "Azure", "Intermedio",
    "Servicio seguro para gestionar secretos, claves y certificados.",
    "Azure Key Vault es un servicio centralizado para gestionar secretos, claves de cifrado y certificados SSL/TLS de forma segura con acceso controlado por Azure AD.",
    "Es critico para la seguridad en Azure. Elimina la necesidad de hardcodear secretos en codigo o configuraciones.",
    "Almacena secretos, claves (RSA, EC) y certificados. El acceso se controla con permisos de Azure AD. Los secretos se cifran en reposo con claves HSM.",
    "Una empresa almacena la cadena de conexion de SQL Database en Key Vault. Las aplicaciones acceden usando identidad gestionada, sin hardcodear.",
    "Almacenamiento seguro de secretos, acceso controlado, auditoria, integracion con Azure, cumplimiento normativo.",
    "Costos por operaciones, complejidad en rotacion de secretos, posible punto unico de fallo.",
    ["Usa identidades gestionadas en lugar de secretos para acceso.",
     "Implementa rotacion automatica de secretos y certificados.",
     "Audita todos los accesos a Key Vault con diagnostic logs."],
    ["Almacenar secretos en codigo en lugar de Key Vault.",
     "No implementar rotacion de secretos.",
     "No auditar accesos a secretos criticos."],
    ["AWS Secrets Manager", "Google Secret Manager"], [], [], [],
    ["azure", "seguridad", "secretos"])

add(
    "Azure Logic Apps", "azure-logic-apps", "Azure", "Principiante",
    "Plataforma de integracion y automatizacion de flujos de trabajo.",
    "Azure Logic Apps permite automatizar y orquestar flujos de trabajo entre servicios y aplicaciones. Ofrece mas de 300 conectores para integrar servicios cloud y locales.",
    "Simplifica la integracion entre sistemas diferentes sin codigo complejo. Ideal para automatizar procesos de negocio con multiples aplicaciones.",
    "Utiliza un editor visual de flujos de trabajo con triggers, acciones y condiciones. Los conectores predefinidos facilitan la integracion con multiples servicios.",
    "Un flujo se activa con un email con adjuntos. Extrae archivos, los guarda en OneDrive y notifica por Teams. Todo sin escribir codigo.",
    "Mas de 300 conectores, editor visual sin codigo, escalabilidad automatica, integracion con Azure, pay-per-execution.",
    "Costos por ejecucion que se acumulan rapido, limitaciones en transformaciones complejas, debugging dificil.",
    ["Usa conectores estandar en lugar de premium cuando sea posible.",
     "Implementa manejo de errores con try-catch en cada accion.",
     "Monitorea ejecuciones y optimiza flujos regularmente."],
    ["No implementar manejo de errores en flujos.",
     "No usar limites de frecuencia para evitar ejecuciones excesivas.",
     "No monitorear costos de ejecucion."],
    ["Zapier", "MuleSoft", "AWS Step Functions"], [], [], [],
    ["azure", "integracion", "automatizacion"])



# ============================================================
# 4. GCP (12 terminos)
# ============================================================

add(
    "Google Compute Engine", "google-compute-engine", "GCP", "Principiante",
    "Servicio de maquinas virtuales en la nube de Google Cloud.",
    "Google Compute Engine (GCE) es el servicio IaaS de Google Cloud que permite crear y ejecutar maquinas virtuales en la infraestructura global de Google.",
    "Ofrece una de las mejores relaciones precio-rendimiento del mercado cloud. La red de Google esta disponible para los usuarios de GCE.",
    "GCE ejecuta VMs en la red global de Google. Los usuarios seleccionan el tipo (E2, N2, C2) segun necesidades de CPU, memoria y almacenamiento.",
    "Una empresa ejecuta aplicaciones de analiticas en VMs C2-8 con GPU para procesamiento paralelo de datos en us-central1.",
    "Relacion precio-rendimiento superior, red global de baja latencia, multiples tipos de VM, integracion con servicios GCP.",
    "Requiere gestion del SO, posibles costos de transferencia, menor variedad de servicios que AWS.",
    ["Selecciona el tipo de VM optimizado para tu carga.",
     "Usa VMs preemptibles para workloads tolerantes a fallos.",
     "Implementa autoscaling con Managed Instance Groups."],
    ["No dimensionar correctamente las VMs.",
     "No considerar VMs preemptibles para reducir costos.",
     "No implementar monitoreo con Cloud Monitoring."],
    ["Amazon EC2", "Azure VM"], [], [], [],
    ["gcp", "compute", "virtual-machines"])

add(
    "Google Cloud Storage", "google-cloud-storage", "GCP", "Principiante",
    "Servicio de almacenamiento de objetos escalable y duradero de Google.",
    "Google Cloud Storage (GCS) ofrece multiples clases de almacenamiento (Standard, Nearline, Coldline, Archive) para diferentes necesidades de acceso y costo.",
    "Ideal para almacenar datos de cualquier tamano con diferentes patrones de acceso. Su integracion con BigQuery lo hace popular para data lakes.",
    "GCS almacena objetos en buckets por prefijos. Los objetos se replican entre multiples ubicaciones. Las clases determinan disponibilidad y costo.",
    "Una empresa crea un data lake en GCS: datos diarios en Standard, mensuales en Nearline, respaldos anuales en Coldline.",
    "Escalabilidad ilimitada, multiples clases de almacenamiento, alta durabilidad, integracion con BigQuery, acceso global.",
    "Costos de acceso frecuente en clases frias, complejidad en gestion de clases, latencia para Archive.",
    ["Implementa lifecycle rules para mover datos entre clases.",
     "Usa dual-region o multi-region para alta disponibilidad.",
     "Integra con BigQuery para analiticas de datos."],
    ["No configurar lifecycle rules y pagar de mas.",
     "No usar clases de almacenamiento adecuadas.",
     "No monitorear costos de almacenamiento y acceso."],
    ["Amazon S3", "Azure Blob Storage"], [], [], [],
    ["gcp", "storage", "objetos"])

add(
    "Google Cloud Functions", "google-cloud-functions", "GCP", "Intermedio",
    "Plataforma serverless para ejecutar codigo en respuesta a eventos.",
    "Google Cloud Functions ejecuta fragmentos de codigo sin gestionar infraestructura. Soporta Python, Node.js, Java, Go, .NET y Ruby. Segunda generacion con HTTPS y eventarc.",
    "Permite construir aplicaciones reactivas y automatizaciones con modelo de pago por ejecucion. Ideal para procesamiento de datos, APIs y webhooks.",
    "Las funciones se activan por triggers (HTTP, Pub/Sub, Cloud Storage, Firestore). Se cobra solo por tiempo de ejecucion real con precision de 100ms.",
    "Una funcion en Python procesa archivos subidos a Cloud Storage, extrae metadatos y los guarda en Firestore para busquedas.",
    "Escalado automatico, pago por ejecucion, multiples lenguajes, integracion con GCP, ejecucion rapida.",
    "Cold starts, limites de duracion, debugging dificil, vendor lock-in.",
    ["Mantene las funciones pequenas y enfocadas.",
     "Usa segundo gen para soporte HTTP y mejoras de rendimiento.",
     "Implementa Cloud Logging para monitoreo."],
    ["Crear funciones demasiado complejas.",
     "No implementar manejo de errores robusto.",
     "No monitorear ejecuciones con Cloud Logging."],
    ["AWS Lambda", "Azure Functions"], [], [], [],
    ["gcp", "serverless", "funciones"])

add(
    "Google Cloud SQL", "google-cloud-sql", "GCP", "Principiante",
    "Servicio de base de datos relacional gestionado en Google Cloud.",
    "Google Cloud SQL es un servicio de BD relacional completamente gestionado que soporta MySQL, PostgreSQL y SQL Server. Ofrece alta disponibilidad y respaldos automaticos.",
    "Elimina la carga administrativa de gestionar BD relacionales en Google Cloud. Ideal para aplicaciones web, moviles y de analiticas.",
    "Ejecuta BD en maquinas virtuales optimizadas. Google gestiona respaldos, parches, replicacion y alta disponibilidad. El usuario controla configuracion.",
    "Una empresa ejecuta PostgreSQL en Cloud SQL con alta disponibilidad y read replicas para su aplicacion web.",
    "Gestion simplificada, respaldos automaticos, alta disponibilidad, escalabilidad automatica, multiples motores.",
    "Costos significativos para instancias grandes, limitaciones en personalizacion, dependencia de Google.",
    ["Habilita alta disponibilidad para cargas criticas.",
     "Usa read replicas para offload de lecturas.",
     "Configura alertas de uso de almacenamiento y CPU."],
    ["No habilitar alta disponibilidad en produccion.",
     "No monitorear rendimiento de la base de datos.",
     "No configurar seguridad de red correctamente."],
    ["Amazon RDS", "Azure SQL Database"], [], [], [],
    ["gcp", "database", "relacional"])

add(
    "BigQuery", "bigquery", "GCP", "Avanzado",
    "Plataforma serverless de analitica de datos a escala petabyte.",
    "Google BigQuery permite consultar y analizar conjuntos de datos masivos a escala petabyte usando SQL. Ofrece almacenamiento en columnas, procesamiento distribuido y ML integrado.",
    "Es una de las herramientas mas poderosas para analiticas de datos en la nube. Su arquitectura serverless permite enfocarse en el analisis sin preocuparse por infraestructura.",
    "Almacena datos en formato columnar optimizado. Las consultas SQL se procesan en miles de maquinas virtuales. BigQuery ML permite entrenar modelos directamente en SQL.",
    "Una empresa analiza 50TB de transacciones diarias en BigQuery. Una consulta SQL agrupa ventas por region y producto en 30 segundos.",
    "Analiticas a escala masiva, serverless, ML integrado, precios por consulta, alta velocidad.",
    "Costos pueden escalar rapido sin optimizacion, latencia para consultas pequenas, learning curve.",
    ["Usa particionamiento y clustering para optimizar consultas y costos.",
     "Implementa politicas de costos para evitar gastos inesperados.",
     "Usa BigQuery ML para modelos de ML sin mover datos."],
    ["No particionar tablas grandes y escanear toda la tabla.",
     "No usar clustering para consultas frecuentes.",
     "No monitorear costos de consultas."],
    ["Amazon Redshift", "Azure Synapse Analytics"], [], [], [],
    ["gcp", "analitica", "bigquery"])

add(
    "Google VPC", "google-vpc", "GCP", "Intermedio",
    "Red privada virtual global para recursos de Google Cloud.",
    "Google Cloud VPC es un servicio de red privada virtual global que permite conectar recursos de Google Cloud entre si de forma segura. Son globales por defecto.",
    "Proporciona aislamiento de red y control de trafico para todos los servicios de Google Cloud. Su naturaleza global simplifica la gestion.",
    "Las VPC en GCP son globales y se subdividen en subnets por region. Cloud NAT permite acceso a internet. Cloud Armor protege contra DDoS.",
    "Una empresa crea una VPC global con subnets en 3 regiones. Cloud NAT permite acceso a internet desde subnets privadas. Cloud Armor protege su web app.",
    "VPC global por defecto, sin costo por VPC, integracion con servicios GCP, Cloud Armor para proteccion.",
    "Complejidad en reglas de firewall globales, posible latencia inter-region, limites de subnets.",
    ["Disena subnets por region segun necesidades de baja latencia.",
     "Usa Shared VPC para compartir red entre proyectos.",
     "Implementa Cloud Armor para proteccion contra DDoS."],
    ["No usar reglas de firewall especificas.",
     "No configurar Cloud NAT para subnets privadas.",
     "No monitorear trafico de red con Flow Logs."],
    ["Amazon VPC", "Azure Virtual Network"], [], [], [],
    ["gcp", "red", "seguridad"])

add(
    "Google Cloud IAM", "google-cloud-iam", "GCP", "Intermedio",
    "Servicio de gestion de identidades y accesos de Google Cloud.",
    "Google Cloud IAM permite controlar el acceso seguro a recursos de Google Cloud. Gestionar permisos para usuarios, grupos y servicios de forma granular.",
    "Es el pilar de la seguridad en Google Cloud. Permite implementar el principio de menor privilegio y controlar quien accede a que recursos.",
    "IAM se basa en politicas que asignan roles (predefinidos o custom) a miembros sobre recursos. Los roles definen acciones permitidas.",
    "Un politica permite a un desarrollador el rol 'Editor' en desarrollo pero solo 'Visualizador' en produccion.",
    "Control granular, principio de menor privilegio, integracion con Google Workspace, auditoria de accesos.",
    "Complejidad en roles personalizados, conflictos entre permisos, sobre-concesion comun.",
    ["Aplica el principio de menor privilegio siempre.",
     "Usa grupos de Google Workspace para gestionar permisos por equipo.",
     "Implementa IAM Recommender para optimizar permisos."],
    ["Conceder el rol de Editor o Owner por defecto.",
     "No usar grupos para gestionar permisos.",
     "No auditar periodicamente permisos asignados."],
    ["AWS IAM", "Azure Active Directory"], [], [], [],
    ["gcp", "seguridad", "identidad"])

add(
    "Google Kubernetes Engine", "google-kubernetes-engine", "GCP", "Avanzado",
    "Servicio gestionado de Kubernetes en Google Cloud.",
    "GKE es un servicio gestionado de Kubernetes construido por los creadores originales de Kubernetes. Ofrece la mejor experiencia de Kubernetes en la nube.",
    "Permite ejecutar contenedores en Kubernetes con infraestructura Google. Ofrece opciones avanzadas de auto-escalado y seguridad.",
    "GKE gestiona el plano de control. Los usuarios gestionan nodos con node pools. Autopilot gestiona nodos automaticamente. Integra con Identity Aware Proxy y Anthos.",
    "Una empresa ejecuta microservicios en GKE Autopilot, donde Google gestiona nodos automaticamente. Los pods se escalan con Horizontal Pod Autoscaler.",
    "Plano de control gestionado, Autopilot para nodos, integracion con Google, portabilidad, Anthos para multi-cloud.",
    "Complejidad de Kubernetes, costos de nodos en modo estandar, learning curve.",
    ["Usa Autopilot para simplificar gestion de nodos.",
     "Implementa Horizontal Pod Autoscaler para escalar pods.",
     "Integra con Cloud Monitoring para observabilidad."],
    ["No configurar limites de recursos para pods.",
     "No implementar RBAC para acceso al cluster.",
     "No monitorear estado de nodos y pods."],
    ["Amazon EKS", "Azure Kubernetes Service"], [], [], [],
    ["gcp", "kubernetes", "contenedores"])

add(
    "Google Cloud Run", "google-cloud-run", "GCP", "Intermedio",
    "Plataforma serverless para ejecutar contenedores sin gestion de infraestructura.",
    "Cloud Run ejecuta contenedores Docker sin gestionar infraestructura. Se activa por HTTP, Pub/Sub o Cloud Storage. Escala automaticamente incluso a cero.",
    "Combina simplicidad de serverless con flexibilidad de contenedores. Ideal para aplicaciones web, APIs y procesamiento de datos.",
    "Ejecuta contenedores en entorno gestionado. Escala automaticamente segun demanda y a cero cuando no hay trafico. Cobra por CPU y memoria real.",
    "Una empresa despliega una API REST en Cloud Run con Docker. La API escala de 0 a 100 instancias segun trafico y a cero sin costo cuando no hay peticiones.",
    "Escalado a cero, sin gestion de infraestructura, soporte para contenedores, pay-per-use, despliegue rapido.",
    "Cold starts, limites de concurrencia, debugging dificil, vendor lock-in.",
    ["Mantene imagenes Docker pequenas para reducir cold starts.",
     "Configura max instances para controlar costos.",
     "Usa Cloud Run Jobs para tareas batch."],
    ["No configurar max instances, permitiendo costos inesperados.",
     "No implementar manejo de errores en la aplicacion.",
     "No usar Cloud Run Jobs para tareas batch."],
    ["AWS Fargate", "Azure Container Instances"], [], [], [],
    ["gcp", "serverless", "contenedores"])

add(
    "Google Cloud Pub/Sub", "google-cloud-pubsub", "GCP", "Intermedio",
    "Servicio de mensajeria asincrona para desacoplar componentes.",
    "Google Cloud Pub/Sub es un servicio de mensajeria asincrona que permite desacoplar componentes de aplicaciones. Ofrece delivery at-least-once y escalabilidad automatica.",
    "Es fundamental para la arquitectura de eventos en Google Cloud. Permite comunicacion fiable y escalable entre componentes.",
    "Los productores envian mensajes a topics. Los suscriptores reciben mensajes. Garantiza entrega al menos una vez. Ofrece pull y push subscriptions.",
    "Una aplicacion envia eventos de pedidos a un topic Pub/Sub. Inventario, facturacion y envios procesan los eventos de forma independiente.",
    "Mensajeria fiable y escalable, delivery at-least-once, integracion con GCP, latencia baja, multiples patrones.",
    "Posible procesamiento duplicado, complejidad en gestion de suscriptores, latencia vs soluciones in-memory.",
    ["Usa pull subscriptions para controlar ritmo de procesamiento.",
     "Implementa dead-letter topics para mensajes fallidos.",
     "Configura Ack Deadline segun tiempo de procesamiento."],
    ["No implementar dead-letter topics.",
     "No configurar Ack Deadline adecuadamente.",
     "No monitorear tasa de mensajes no entregados."],
    ["Amazon SQS", "Azure Service Bus"], [], [], [],
    ["gcp", "mensajes", "pub-sub"])

add(
    "Google Cloud Spanner", "google-cloud-spanner", "GCP", "Avanzado",
    "Base de datos relacional globalmente distribuida con consistencia fuerte.",
    "Google Cloud Spanner combina capacidades de BD relacional con escalabilidad NoSQL. Ofrece consistencia fuerte globalmente, transacciones ACID y escalabilidad horizontal.",
    "Es una de las bases de datos mas avanzadas del mundo, ideal para aplicaciones que necesitan escalabilidad global con consistencia fuerte.",
    "Distribuye datos en multiples regiones con replicacion sincrona. Usa TrueTime para consistencia fuerte globalmente. Ofrece SQL completo con ACID.",
    "Una empresa fintech utiliza Spanner para transacciones financieras con consistencia fuerte entre multiples regiones. Maneja millones de transacciones por segundo.",
    "Consistencia fuerte globalmente, escalabilidad horizontal, SQL completo, alta disponibilidad, ACID distribuidos.",
    "Costos significativos, complejidad en diseno de esquemas, learning curve.",
    ["Disena esquema con interleaved tables para optimizar joins.",
     "Usa regional instances para baja latencia o multi-region para disponibilidad.",
     "Implementa stale reads para consultas sin consistencia fuerte."],
    ["No considerar el costo antes de implementar.",
     "No usar interleaved tables para optimizar rendimiento.",
     "No monitorear uso de CPU y espacio."],
    ["Amazon Aurora Global", "Azure Cosmos DB"], [], [], [],
    ["gcp", "database", "spanner"])

add(
    "Google Cloud Build", "google-cloud-build", "GCP", "Intermedio",
    "Servicio de integracion continua y despliegue continuo en la nube.",
    "Google Cloud Build ejecuta construccion, pruebas y despliegue de codigo de forma automatizada. Soporta multiples herramientas y despliega a GKE, Cloud Run y Artifact Registry.",
    "Automatiza el proceso de CI/CD, reduciendo errores humanos y acelerando la entrega de software en la plataforma de Google Cloud.",
    "Se activa por eventos (commit en Git, push a Container Registry). Ejecuta pasos en contenedores aislados. Los artefactos se almacenan en Artifact Registry.",
    "Un pipeline compila imagen Docker, ejecuta tests, publica en Artifact Registry y despliega a Cloud Run automaticamente al hacer push a main.",
    "Integracion nativa con GCP, ejecucion rapida, pasos configurables, integracion con Source Repositories.",
    "Limitado al ecosistema GCP, menos flexibilidad que Jenkins, posibles tiempos de construccion lentos.",
    ["Usa cache de Docker layers para acelerar construcciones.",
     "Implementa stages de construccion y despliegue separados.",
     "Usa Cloud Build Triggers para automatizar el pipeline."],
    ["No implementar cache de construccion.",
     "No ejecutar tests en el pipeline de CI/CD.",
     "No monitorear tiempos de construccion."],
    ["GitHub Actions", "Azure DevOps", "Jenkins"], [], [], [],
    ["gcp", "ci-cd", "build"])



# ============================================================
# 5. PATRONES Y ARQUITECTURA (12 terminos)
# ============================================================

add(
    "Auto-Scaling", "auto-scaling", "Patrones y Arquitectura", "Intermedio",
    "Patron que ajusta automaticamente la cantidad de recursos segun la demanda.",
    "Auto-Scaling ajusta automaticamente la cantidad de recursos de computo segun metricas de demanda como CPU, memoria o conexiones. Escala arriba cuando sube la demanda y abajo cuando baja.",
    "Es fundamental para la elasticidad en la nube. Permite manejar picos sin intervencion manual y reducir costos cuando la demanda baja.",
    "Monitora metricas definidas. Cuando supera un umbral, agrega recursos. Cuando baja, elimina recursos. Los algoritmos pueden ser predictivos, reactivos o de calendario.",
    "Un sitio configura auto-scaling basado en CPU. Cuando supera el 70%, agrega 2 instancias. Cuando baja del 30%, elimina. Minima 2, maxima 20.",
    "Manejo automatico de picos, optimizacion de costos, alta disponibilidad, mejor experiencia de usuario.",
    "Latencia en escalado (puede tardar minutos), configuraciones incorrectas, complejidad en metricas y umbrales.",
    ["Define metricas representativas de la carga real.",
     "Establece limites minimos y maximos.",
     "Prueba el comportamiento en staging."],
    ["Configurar escalado basado solo en CPU.",
     "No establecer limites maximimos de instancias.",
     "No probar bajo carga antes de produccion."],
    ["AWS Auto Scaling", "Azure Autoscale", "Kubernetes HPA"], [], [], [],
    ["auto-scaling", "escalado", "elasticidad"])

add(
    "Load Balancing", "load-balancing", "Patrones y Arquitectura", "Intermedio",
    "Distribucion de trafico entre multiples servidores para mejorar rendimiento y disponibilidad.",
    "Load Balancing distribuye el trafico de red entre multiples servidores para mejorar disponibilidad, fiabilidad y rendimiento. Previene que un servidor se sobrecargue.",
    "Es esencial para aplicaciones de alta disponibilidad. Distribuye carga, detecta fallos y redirige trafico a servidores saludables.",
    "El load balancer recibe solicitudes y las distribuye segun algoritmos (round robin, least connections). Health checks verifican servidores saludables.",
    "Un ALB en AWS distribuye trafico web entre 4 servidores EC2. Si un servidor falla, redirige trafico a los 3 restantes sin interrupcion.",
    "Alta disponibilidad, escalabilidad horizontal, distribucion optimizada, deteccion de fallos, termination de SSL.",
    "Costo adicional del load balancer, posible punto unico de fallo sin redundancia, complejidad en sesiones.",
    ["Implementa health checks para detectar servidores fallidos.",
     "Usa multiples Availability Zones para redundancia.",
     "Configura el algoritmo segun necesidades de la aplicacion."],
    ["No configurar health checks.",
     "No implementar multiples AZ para el load balancer.",
     "No considerar afinidad de sesiones cuando es necesaria."],
    ["AWS ALB", "Azure Load Balancer", "Google Cloud Load Balancing"], [], [], [],
    ["load-balancing", "red", "disponibilidad"])

add(
    "Circuit Breaker", "circuit-breaker", "Patrones y Arquitectura", "Avanzado",
    "Patron que previene fallos en cascada al detectar servicios no disponibles.",
    "Circuit Breaker monitorea llamadas a un servicio externo. Cuando detecta fallos repetidos, abre el circuito y deja de hacer llamadas, permitiendo que el servicio se recupere.",
    "Es critico en microservicios para prevenir que un servicio fallido afecte todo el sistema. Mejora resiliencia y experiencia del usuario.",
    "Tres estados: Closed (funcionando), Open (fallo detectado, sin llamadas), Half-Open (probando recuperacion). Transiciona segun resultados.",
    "Una app de e-commerce implementa Circuit Breaker para pagos. Si falla 5 veces, abre el circuito y muestra error en lugar de bloquear toda la app.",
    "Previene fallos en cascada, permite recuperacion, mejora experiencia de usuario, reduce carga sobre servicios fallidos.",
    "Complejidad en implementacion, posibles falsos positivos, necesidad de configurar timeouts adecuados.",
    ["Configura umbrales de fallo y tiempos de recuperacion adecuados.",
     "Implementa fallbacks para cuando el circuito esta abierto.",
     "Registra eventos de circuit breaker para monitoreo."],
    ["No implementar fallbacks cuando el circuito esta abierto.",
     "No configurar timeouts de recuperacion adecuados.",
     "No monitorear los estados del circuit breaker."],
    ["Netflix Hystrix", "Resilience4j", "Polly"], [], [], [],
    ["resiliencia", "microservicios", "patron"])

add(
    "CQRS", "cqrs", "Patrones y Arquitectura", "Avanzado",
    "Patron que separa operaciones de lectura y escritura de datos.",
    "CQRS separa las operaciones de lectura (Query) de las de escritura (Command), permitiendo que cada una use el modelo y BD optimizada para su proposito.",
    "Ideal para aplicaciones con cargas asimetricas de lectura/escritura. Permite optimizar independientemente el rendimiento de cada operacion.",
    "El lado de comando maneja escrituras en un modelo optimizado para ello. El lado de consulta maneja lecturas en un modelo optimizado. Eventos sincronizan ambos lados.",
    "Un e-commerce usa CQRS: el comando maneja pedidos con validaciones en SQL Server, mientras la consulta muestra productos y busquedas en Elasticsearch.",
    "Optimizacion independiente de lectura y escritura, escalabilidad asimetrica, mejor rendimiento, separation of concerns.",
    "Complejidad en sincronizacion, consistencia eventual, dos BD que mantener, learning curve.",
    ["Implementa eventos para sincronizar lados de comando y consulta.",
     "Usa consistencia eventual y maneja implicaciones en la UI.",
     "Monitorea la latencia de sincronizacion entre ambos lados."],
    ["No manejar consistencia eventual adecuadamente.",
     "Implementar CQRS cuando no es necesario (cargas simetricas).",
     "No monitorear la sincronizacion entre lados."],
    ["Event Sourcing", "MediatR"], [], [], [],
    ["cqrs", "arquitectura", "patron"])

add(
    "Event Sourcing", "event-sourcing", "Patrones y Arquitectura", "Avanzado",
    "Patron que almacena todos los cambios de estado como una secuencia de eventos.",
    "Event Sourcing almacena todos los cambios de estado de una entidad como una secuencia inmutable de eventos. En lugar de solo el estado actual, almacena cada cambio.",
    "Proporciona historial completo de cambios, auditoria natural, capacidad de reprocesar eventos y debugging facilitado.",
    "Cada cambio se almacena como evento inmutable (PedidoCreado, PagoProcesado). El estado actual se deriva replaying los eventos. Snapshots optimizan rendimiento.",
    "Un sistema bancario usa Event Sourcing: cada transaccion (deposito, retiro) se almacena como evento. El saldo se calcula replaying todos los eventos.",
    "Historial completo, auditoria natural, debugging facilitado, Time Travel, desacoplamiento de componentes.",
    "Complejidad en manejo de eventos, consumo creciente de almacenamiento, necesidad de snapshots.",
    ["Implementa snapshots para entidades con muchos eventos.",
     "Maneja eventos duplicados adecuadamente.",
     "Versiona el esquema de eventos."],
    ["No implementar snapshots, causando rendimiento degenerado.",
     "No manejar eventos duplicados adecuadamente.",
     "No versionar el esquema de eventos."],
    ["CQRS", "Apache Kafka"], [], [], [],
    ["event-sourcing", "arquitectura", "patron"])

add(
    "Saga Pattern", "saga-pattern", "Patrones y Arquitectura", "Avanzado",
    "Patron para gestionar transacciones distribuidas a traves de multiples servicios.",
    "Saga gestiona transacciones distribuidas dividiendolas en secuencias de transacciones locales. Cada paso tiene una compensacion que se ejecuta si falla.",
    "Fundamental en microservicios donde no es posible usar ACID tradicionales entre multiples servicios. Mantiene consistencia eventual.",
    "Saga orquesta una secuencia de pasos. Cada paso ejecuta una transaccion local y publica un evento. Si falla, se ejecutan compensaciones de pasos anteriores.",
    "Un pedido usa Saga: 1) Reservar inventario, 2) Procesar pago, 3) Enviar pedido. Si falla paso 3, se reembolsa pago y libera inventario.",
    "Mantiene consistencia en microservicios, manejo de fallos con compensaciones, desacoplamiento.",
    "Complejidad en diseno de compensaciones, debugging dificil, estados intermedios visibles al usuario.",
    ["Disena compensaciones atomicas y completas para cada paso.",
     "Implementa logging detallado para debugging.",
     "Maneja estados intermedios en la UI."],
    ["No implementar compensaciones para todos los pasos.",
     "No manejar fallo en paso de compensacion.",
     "No monitorear estado de sagas en ejecucion."],
    ["AWS Step Functions", "Temporal", "Apache Airflow"], [], [], [],
    ["saga", "transacciones", "microservicios"])

add(
    "Strangler Fig", "strangler-fig", "Patrones y Arquitectura", "Avanzado",
    "Patron de migracion que reemplaza gradualmente un sistema legacy.",
    "Strangler Fig Pattern construye un nuevo sistema alrededor del existente, redirigiendo gradualmente trafico del viejo al nuevo hasta que el legacy se elimina.",
    "Permite migrar sistemas legacy sin Big Bang rewrites. Reduce riesgo con cambios incrementales, validando cada parte antes de eliminar el legacy.",
    "Se crea una capa de proxy o API Gateway que intercepta peticiones. Las nuevas van al nuevo sistema, las existentes al legacy. Se migra gradualmente.",
    "Una empresa migra monolito a microservicios: primero modulos de usuarios, luego productos, finalmente pedidos. Cada migracion se valida.",
    "Migracion incremental sin interrupciones, reduccion de riesgo, validacion gradual, rollback posible.",
    "Complejidad en capa de proxy, dos sistemas ejecutandose simultaneamente, inconsistencias temporales.",
    ["Comienza con funcionalidades de bajo riesgo y alta valor.",
     "Implementa feature flags para controlar la redireccion.",
     "Monitorea ambos sistemas durante la migracion."],
    ["Intentar migrar demasiadas funcionalidades a la vez.",
     "No implementar capa de proxy adecuada.",
     "No monitorear consistencia entre ambos sistemas."],
    ["API Gateway", "Istio", "Kong"], [], [], [],
    ["strangler-fig", "migracion", "legacy"])

add(
    "Blue-Green Deployment", "blue-green-deployment", "Patrones y Arquitectura", "Intermedio",
    "Estrategia de despliegue que mantiene dos entornos identicos.",
    "Blue-Green mantiene dos entornos de produccion identicos (Blue y Green). El trafico va a uno mientras se actualiza el otro. Cuando esta listo, se cambia el trafico.",
    "Permite despliegues cero-downtime y rollback instantaneo. Si falla, se redirige al entorno anterior sin interrupciones.",
    "Se mantienen dos entornos identicos. El trafico va a Blue. Se despliega en Green. Se prueba Green. Se cambia el Load Balancer. Green se convierte en Blue.",
    "Una empresa mantiene Blue y Green en AWS. Despliegan en Green, prueban, y cambian Route 53 a Green. Si hay problemas, cambian de vuelta a Blue.",
    "Despliegue sin downtime, rollback instantaneo, testing en produccion, reduccion de riesgo.",
    "Costo duplicado de infraestructura, complejidad en sincronizacion de datos, tiempo de preparacion.",
    ["Mantene ambos entornos identicos en configuracion.",
     "Automatiza la conmutacion con scripts o herramientas.",
     "Prueba exhaustivamente Green antes del cutover."],
    ["No mantener configuracion identica entre Blue y Green.",
     "No sincronizar datos entre entornos si es necesario.",
     "No automatizar el proceso de conmutacion."],
    ["Kubernetes", "AWS Elastic Beanstalk", "ArgoCD"], [], [], [],
    ["blue-green", "despliegue", "owntime"])

add(
    "Canary Release", "canary-release", "Patrones y Arquitectura", "Intermedio",
    "Estrategia que despliega una nueva version gradualmente a un subconjunto de usuarios.",
    "Canary Release despliega una nueva version gradualmente a un porcentaje pequeno de usuarios antes del lanzamiento completo. Permite detectar problemas con impacto minimo.",
    "Reduce riesgo al probar con un subconjunto de usuarios reales. Si hay problemas, solo afecta a un porcentaje pequeno y se puede revertir rapido.",
    "Se despliega la nueva version junto con la actual. Se redirige un porcentaje del trafico (1-5%). Se monitorean metricas. Si esta bien, se incrementa gradualmente.",
    "Una empresa despliega nueva version de API. El 5% va a la nueva version. Despues de 1 hora sin errores, sube al 25%. Despues de 2 horas, al 100%.",
    "Reduccion de riesgo, testing en produccion real, deteccion temprana, rollback rapido.",
    "Complejidad en gestion de dos versiones, posible inconsistencia de datos, necesidad de monitoreo avanzado.",
    ["Empieza con un porcentaje pequeno (1-5%).",
     "Implementa monitoreo detallado durante el canary.",
     "Automatiza rollback si metricas superan umbrales."],
    ["No monitorear metricas durante el despliegue.",
     "No tener un plan de rollback claro.",
     "Incrementar porcentaje demasiado rapido sin suficiente observacion."],
    ["Istio", "Argo Rollouts", "Flagger"], [], [], [],
    ["canary", "despliegue", "release"])

add(
    "Twelve-Factor App", "twelve-factor-app", "Patrones y Arquitectura", "Intermedio",
    "Metodologia para construir aplicaciones modernas portables y resilientes.",
    "Twelve-Factor App es una metodologia de 12 principios para disenar aplicaciones SaaS portables, resistentes a cambios en infraestructura y optimizadas para la nube.",
    "Los 12 factores proporcionan un marco de referencia para aplicaciones que funcionen bien en la nube, sean faciles de mantener y escalen automaticamente.",
    "Incluyen: I. Codigo base (un repo), II. Dependencias (declarar), III. Configuracion (ENV vars), IV. Backing services (adjuntos), V. Build/Release/Run, VI. Processes (sin estado), VII. Port binding, VIII. Concurrency, IX. Disposability, X. Dev/prod parity, XI. Logs (streams), XII. Admin processes.",
    "Una app Node.js sigue los 12 factores: configura en ENV vars, no almacena estado en procesos, genera artefactos inmutables, despliega en contenedores.",
    "Portabilidad entre proveedores, facilidad de mantenimiento, escalabilidad predecible, despliegue consistente.",
    "Requiere disciplina en diseno, puede ser excesivo para aplicaciones simples.",
    ["Aplica los 12 factores desde el inicio del proyecto.",
     "Usa variables de entorno para toda la configuracion.",
     "Trata servicios de respaldo como recursos adjuntos."],
    ["Hardcodear configuracion en el codigo.",
     "Almacenar estado en procesos.",
     "No tratar servicios de respaldo como adjuntos."],
    ["Heroku", "Docker", "Kubernetes"], [], [], [],
    ["twelve-factor", "metodologia", "arquitectura"])

add(
    "Infrastructure as Code", "infrastructure-as-code", "Patrones y Arquitectura", "Intermedio",
    "Practica de gestionar infraestructura mediante archivos de configuracion versionables.",
    "IaC es la practica de gestionar y provisionar infraestructura de TI mediante archivos de codigo fuente en lugar de configuracion manual. Permite versionar y reproducir.",
    "Es fundamental para la gestion moderna de infraestructura. Elimina errores manuales, permite revisiones de codigo y facilita la reproducibilidad.",
    "Se definen recursos en archivos declarativos o imperativos. Herramientas como Terraform o CloudFormation interpretan y crean, modifican o eliminan recursos.",
    "Un archivo Terraform define una VPC, subnets y EC2. Al ejecutar 'terraform apply', se crean en AWS. Los archivos se versionan en Git.",
    "Infraestructura versionada, reproducibilidad, colaboracion en equipo, reduccion de errores manuales, auditabilidad.",
    "Curva de aprendizaje, complejidad en manejo de estados, errores en archivos pueden causar problemas graves.",
    ["Almacena estado de Terraform en S3 con bloqueo DynamoDB.",
     "Implementa revisiones de codigo para cambios de infraestructura.",
     "Usa modulos reutilizables para estandarizar configuraciones."],
    ["No versionar los archivos de infraestructura.",
     "No usar control de versiones para cambios.",
     "No probar cambios en staging antes de produccion."],
    ["Terraform", "Pulumi", "AWS CloudFormation"], [], [], [],
    ["iac", "infraestructura", "automatizacion"])

add(
    "Immutable Infrastructure", "immutable-infrastructure", "Patrones y Arquitectura", "Intermedio",
    "Patron donde los servidores nunca se modifican despues del despliegue.",
    "Los servidores o contenedores nunca se modifican despues de su creacion. En lugar de actualizar in-place, se crean nuevos con la configuracion actualizada y se reemplazan los anteriores.",
    "Elimina la configuracion drift, simplifica rollback y garantiza consistencia entre entornos. Fundamental para contenedores y CI/CD.",
    "En lugar de 'ssh al servidor y cambiar configuracion', se crea una nueva imagen/contenedor con los cambios y se reemplaza el anterior. Los servidores son desechables.",
    "Una empresa usa Immutable Infrastructure con Docker: cada cambio genera una nueva imagen Docker que reemplaza los contenedores anteriores en el cluster.",
    "Consistencia entre entornos, eliminacion de configuracion drift, rollback simple, despliegues confiables.",
    "Mayor consumo de almacenamiento para imagenes, tiempo de despliegue inicial mayor, necesidad de automatizacion completa.",
    ["Usa contenedores Docker para implementar infraestructura inmutable.",
     "Genera artefactos versionados y numerados para cada despliegue.",
     "Nunca modifiques servidores o contenedores en produccion."],
    ["Modificar servidores en produccion en lugar de reemplazarlos.",
     "No automatizar completamente el proceso de construccion y despliegue.",
     "No mantener imagenes versionadas y auditables."],
    ["Docker", "Packer", "Ansible"], [], [], [],
    ["immutable", "infraestructura", "despliegue"])



# ============================================================
# 6. SERVICIOS GESTIONADOS (11 terminos)
# ============================================================

add(
    "Managed Databases", "managed-databases", "Servicios Gestionados", "Principiante",
    "Servicios de base de datos gestionados por el proveedor de cloud.",
    "Las bases de datos gestionadas son servicios donde el proveedor se encarga de la infraestructura, parches, respaldos, replicacion y alta disponibilidad de la base de datos.",
    "Eliminan la carga operativa de administrar bases de datos, permitiendo a los equipos enfocarse en el desarrollo de aplicaciones y el modelado de datos.",
    "El proveedor despliega la base de datos en maquinas virtuales optimizadas, gestiona respaldos automaticos, replicacion, parches de seguridad y alta disponibilidad.",
    "Amazon RDS, Azure SQL Database y Google Cloud SQL son ejemplos que gestionan automaticamente MySQL, PostgreSQL y SQL Server.",
    "Reduccion de carga operativa, respaldos automaticos, alta disponibilidad, escalabilidad automatica, parches gestionados.",
    "Menos control sobre la configuracion profunda del motor, costos potencialmente mas altos que autogestionado, vendor lock-in.",
    ["Selecciona el motor de BD adecuado para tu caso de uso.",
     "Habilita alta disponibilidad y respaldos automaticos.",
     "Monitorea el rendimiento y ajusta recursos segun necesidades."],
    ["No habilitar alta disponibilidad en cargas criticas.",
     "No monitorear el uso de almacenamiento y CPU.",
     "No revisar la estrategia de respaldos regularmente."],
    ["Amazon RDS", "Azure SQL Database", "Google Cloud SQL"], [], [], [],
    ["databases", "managed", "servicios-gestionados"])

add(
    "Message Queues", "message-queues", "Servicios Gestionados", "Intermedio",
    "Servicios de colas de mensajes para comunicacion asincrona entre componentes.",
    "Las colas de mensajes son servicios que permiten la comunicacion asincrona entre componentes de una aplicacion. Los productores envian mensajes y los consumidores los procesan de forma independiente.",
    "Son fundamentales para desacoplar componentes, mejorar la resiliencia y permitir el escalado independiente de diferentes partes del sistema.",
    "Los productores envian mensajes a una cola. Los consumidores reciben y procesan mensajes. Las colas actuan como buffer, absorbiendo picos de demanda y garantizando la entrega.",
    "Amazon SQS, Azure Service Bus y Google Pub/Sub son servicios de colas de mensajes que permiten comunicacion fiable entre microservicios.",
    "Desacoplamiento de componentes, tolerancia a fallos, escalabilidad independiente, procesamiento asincrono, absorcion de picos.",
    "Latencia en el procesamiento, posible procesamiento duplicado, complejidad en el diseno de colas y patrones de consumo.",
    ["Selecciona el tipo de cola adecuado (estandar vs FIFO).",
     "Implementa dead-letter queues para mensajes que fallan repetidamente.",
     "Configura politicas de retencion y timeout de visibilidad."],
    ["No implementar dead-letter queues para mensajes fallidos.",
     "No configurar el timeout de visibilidad adecuadamente.",
     "No monitorear la profundidad de la cola y el rendimiento."],
    ["Amazon SQS", "Azure Service Bus", "RabbitMQ"], [], [], [],
    ["mensajes", "colas", "asincrono"])

add(
    "CDN", "cdn", "Servicios Gestionados", "Principiante",
    "Red de entrega de contenido para acelerar la entrega de archivos estaticos a usuarios globales.",
    "Una CDN (Content Delivery Network) es una red global de servidores distribuidos que cachean y sirven contenido estatico (imagenes, videos, CSS, JS) desde la ubicacion mas cercana al usuario.",
    "Reduce significativamente la latencia de entrega de contenido y mejora la experiencia del usuario. Tambien proporciona proteccion basica contra ataques DDoS.",
    "Los usuarios solicitan contenido y la CDN lo sirve desde el edge location mas cercano. Si no esta en cache, lo obtiene del origen, lo entrega y lo almacena para futuras solicitudes.",
    "Amazon CloudFront, Azure CDN y Google Cloud CDN son servicios CDN gestionados que distribuyen contenido a traves de cientos de ubicaciones globales.",
    "Reduccion de latencia, alta disponibilidad, compresion automatica, proteccion contra DDoS, reduccion de carga en el origen.",
    "Costos por transferencia de datos, complejidad en invalidacion de cache, no acelera contenido dinamico sin cache.",
    ["Configura politicas de cache segun tipo de contenido.",
     "Habilita compresion automatica para archivos de texto.",
     "Usa HTTPS para todo el contenido."],
    ["No configurar invalidacion para contenido que cambia frecuentemente.",
     "No usar HTTPS para todo el contenido.",
     "No considerar los costos de transferencia de datos."],
    ["Amazon CloudFront", "Azure CDN", "Cloudflare"], [], [], [],
    ["cdn", "rendimiento", "contenido"])

add(
    "DNS Management", "dns-management", "Servicios Gestionados", "Principiante",
    "Gestion del sistema de nombres de dominio para resolver nombres de dominio a direcciones IP.",
    "La gestion de DNS implica configurar y mantener registros DNS que traducen nombres de dominio (ej. ejemplo.com) a direcciones IP de los servidores que alojan los servicios.",
    "Es fundamental para la disponibilidad de cualquier aplicacion web. Un DNS bien configurado garantiza que los usuarios lleguen al endpoint correcto y permite failover automatico.",
    "Los registros DNS (A, AAAA, CNAME, MX, TXT) mapean dominios a diferentes tipos de recursos. Los TTL determinan cuanto tiempo se cachean las respuestas DNS.",
    "Amazon Route 53, Azure DNS y Google Cloud DNS son servicios de DNS gestionados que ofrecen alta disponibilidad, health checks y routing policies avanzadas.",
    "Resolucion rapida de dominios, alta disponibilidad global, health checks, routing policies avanzadas, registro de dominios.",
    "Propagation de cambios DNS que puede tardar, complejidad en routing policies avanzadas, puntos de fallo potenciales.",
    ["Configura TTLs adecuados segun la frecuencia de cambios.",
     "Implementa health checks y failover automatico.",
     "Usa multiples registros para redundancia."],
    ["No configurar health checks para endpoints criticos.",
     "Usar TTLs excesivamente altos que dificultan cambios.",
     "No considerar la latencia DNS en la experiencia del usuario."],
    ["Amazon Route 53", "Azure DNS", "Google Cloud DNS"], [], [], [],
    ["dns", "red", "disponibilidad"])

add(
    "Secrets Management", "secrets-management", "Servicios Gestionados", "Intermedio",
    "Gestion segura de contrasenas, claves API, certificados y otros datos sensibles.",
    "La gestion de secretos implica almacenar, acceder y rotar de forma segura datos sensibles como contrasenas, claves de cifrado, certificados y tokens de acceso.",
    "Es critico para la seguridad de cualquier aplicacion. Elimina la necesidad de hardcodear secretos en codigo o configuraciones, reduciendo el riesgo de exposicion.",
    "Los servicios de gestion de secretos almacenan datos sensibles cifrados, controlan el acceso con autenticacion y autorizacion, y proporcionan auditoria de accesos.",
    "Azure Key Vault, AWS Secrets Manager y Google Secret Manager permiten almacenar secretos de forma segura y acceder a ellos desde aplicaciones via identidades gestionadas.",
    "Almacenamiento seguro de datos sensibles, rotacion automatica, auditoria de accesos, acceso controlado, cumplimiento normativo.",
    "Posible punto unico de fallo si el servicio no esta disponible, costos por operaciones, complejidad en la migracion de secretos existentes.",
    ["Usa identidades gestionadas en lugar de secretos hardcodeados.",
     "Implementa rotacion automatica de secretos y certificados.",
     "Audita todos los accesos a secretos sensibles."],
    ["Almacenar secretos en codigo fuente o repositorios.",
     "No implementar rotacion automatica de secretos.",
     "No monitorear accesos a secretos criticos."],
    ["AWS Secrets Manager", "Azure Key Vault", "HashiCorp Vault"], [], [], [],
    ["secretos", "seguridad", "gestion"])

add(
    "Container Orchestration", "container-orchestration", "Servicios Gestionados", "Intermedio",
    "Automatizacion del despliegue, gestion y escalado de contenedores Docker.",
    "La orquestacion de contenedores es la automatizacion del despliegue, gestion, escalado y disponibilidad de aplicaciones en contenedores Docker a traves de multiples host o servidores.",
    "Es esencial para ejecutar aplicaciones containerizadas en produccion a gran escala. Kubernetes es el estandar de facto de la industria.",
    "El orquestador (Kubernetes, Docker Swarm, ECS) gestiona el ciclo de vida de los contenedores: los despliega, los mantiene ejecutandose, los escala, los balancea de carga y los reemplaza si fallan.",
    "Kubernetes gestiona un cluster de nodos. Los usuarios definen el estado deseado (cuantos replicas, que imagenes) y Kubernetes se encarga de mantener ese estado.",
    "Escalado automatico, autorrecuperacion, balanceo de carga, despliegue con cero downtime, gestion declarativa del estado.",
    "Complejidad significativa en la configuracion y mantenimiento, curva de aprendizaje elevada, sobrecarga de recursos para aplicaciones simples.",
    ["Comienza con un servicio gestionado (EKS, AKS, GKE) antes de autogestionar.",
     "Utiliza Helm charts o Kustomize para gestionar configuraciones.",
     "Implementa monitoring y logging centralizado para el cluster."],
    ["No configurar limites de recursos para contenedores.",
     "No implementar estrategias de despliegue (rolling update, canary).",
     "No monitorear el estado de salud de los nodos y pods."],
    ["Kubernetes", "Docker Swarm", "Amazon ECS"], [], [], [],
    ["contenedores", "orquestacion", "kubernetes"])

add(
    "CI/CD Pipelines", "ci-cd-pipelines", "Servicios Gestionados", "Intermedio",
    "Automatizacion de la construccion, pruebas y despliegue continuo de software.",
    "Los pipelines de CI/CD automatizan el proceso de integracion continua (CI: construir y probar codigo automaticamente) y despliegue continuo (CD: desplegar automaticamente a produccion).",
    "Son fundamentales para la entrega rapida y confiable de software. Reducen errores humanos, aceleran el ciclo de desarrollo y permiten despliegues frecuentes.",
    "Un pipeline se activa por eventos (commit en Git, pull request). Ejecuta pasos secuenciales: compilar, ejecutar tests, analizar codigo, construir imagen de despliegue y desplegar.",
    "GitHub Actions, Azure DevOps Pipelines y GitLab CI/CD ejecutan pipelines que compilan codigo, ejecutan pruebas unitarias y de integracion, y despliegan automaticamente.",
    "Automatizacion del proceso de entrega, reduccion de errores humanos, despliegues frecuentes y confiables, retroalimentacion rapida a desarrolladores.",
    "Configuracion compleja de pipelines, tiempos de ejecucion que pueden ser largos, mantenimiento de la infraestructura de CI/CD.",
    ["Mantene los pipelines rapidos para dar retroalimentacion pronto.",
     "Incluye pruebas automatizadas (unitarias, integracion, seguridad) en el pipeline.",
     "Implementa stages de aprobacion para despliegues a produccion."],
    ["No ejecutar pruebas automatizadas en el pipeline.",
     "No mantener la infraestructura de CI/CD actualizada.",
     "Desplegar directamente a produccion sin pasar por staging."],
    ["GitHub Actions", "GitLab CI/CD", "Jenkins"], [], [], [],
    ["ci-cd", "automatizacion", "despliegue"])

add(
    "Object Storage", "object-storage", "Servicios Gestionados", "Principiante",
    "Almacenamiento de datos como objetos inmutables en buckets o contenedores.",
    "El almacenamiento de objetos guarda datos como objetos inmutables en estructuras planas (buckets/contenedores). Cada objeto incluye datos, metadatos y un identificador unico.",
    "Es ideal para almacenar cantidades masivas de datos no estructurados como imagenes, videos, documentos, logs y copias de seguridad con alta durabilidad.",
    "Los objetos se almacenan en buckets con multiples clases de acceso. La durabilidad se garantiza replicando objetos en multiples ubicaciones fisicas.",
    "Amazon S3, Azure Blob Storage y Google Cloud Storage son servicios de almacenamiento de objetos que ofrecen escalabilidad practicamente ilimitada.",
    "Escalabilidad practicamente ilimitada, alta durabilidad (99.999999999%), multiples clases de almacenamiento, acceso via API REST.",
    "No ideal para datos que cambian frecuentemente, costos de transferencia de datos, latencia para acceso frecuente en clases frias.",
    ["Implementa politicas de lifecycle para optimizar costos.",
     "Usa versionado para proteger contra eliminaciones accidentales.",
     "Organiza objetos con prefijos para mejorar rendimiento de consultas."],
    ["No configurar permisos de acceso y dejar buckets publicos.",
     "No usar las clases de almacenamiento adecuadas segun patron de acceso.",
     "No monitorear los costos de almacenamiento y transferencia."],
    ["Amazon S3", "Azure Blob Storage", "Google Cloud Storage"], [], [], [],
    ["almacenamiento", "objetos", "buckets"])

add(
    "Block Storage", "block-storage", "Servicios Gestionados", "Principiante",
    "Almacenamiento de datos en bloques fijos que funcionan como discos duros virtuales.",
    "El almacenamiento de bloque divide los datos en bloques de tamano fijo que se almacenan y acceden como discos duros virtuales. Cada bloque tiene una direccion unica.",
    "Es ideal para almacenamiento de base de datos, sistemas operativos y aplicaciones que necesitan acceso rapido a datos con latencia baja y predecible.",
    "Los bloques se almacenan en discos virtuales (volumes) que se adjuntan a maquinas virtuales. Permiten operaciones de lectura/escritura aleatorias con baja latencia.",
    "Amazon EBS, Azure Managed Disks y Google Persistent Disk son servicios de almacenamiento de bloque que funcionan como discos duros virtuales para VMs.",
    "Latencia baja y predecible, alta velocidad de lectura/escritura, persistencia de datos, snapshots para backups.",
    "Costos mas altos que almacenamiento de objetos para datos no estructurados, limitaciones de tamano por volumen, disponibilidad limitada a una zona.",
    ["Selecciona el tipo de disco (SSD, HDD) segun necesidades de rendimiento.",
     "Implementa snapshots automaticos para backups.",
     "Usa multiples volumenes para separar datos del sistema operativo."],
    ["No seleccionar el tipo de disco adecuado para la carga de trabajo.",
     "No implementar backups con snapshots.",
     "No monitorear el uso de almacenamiento para evitar quedarse sin espacio."],
    ["Amazon EBS", "Azure Managed Disks", "Google Persistent Disk"], [], [], [],
    ["almacenamiento", "bloques", "discos"])

add(
    "File Storage", "file-storage", "Servicios Gestionados", "Principiante",
    "Almacenamiento de archivos en sistemas de archivos compartidos accesibles por multiples usuarios.",
    "El almacenamiento de archivos proporciona sistemas de archivos jerarquicos (carpetas y archivos) que pueden ser montados y accedidos por multiples maquinas virtuales simultaneamente.",
    "Es ideal para casos de uso que requieren acceso compartido a archivos como sistemas de archivos compartidos, CMS, development tools y legacy applications.",
    "Los archivos se organizan en directorios jerarquicos. Multiples clientes pueden acceder simultaneamente usando protocolos como NFS, SMB/CIFS o API proprietarias.",
    "Amazon EFS, Azure Files y Google Filestore proporcionan sistemas de archivos compartidos que pueden ser montados desde multiples VMs simultaneamente.",
    "Acceso compartido por multiples maquinas, jerarquia de archivos familiar, compatibilidad con protocolos estandar (NFS, SMB).",
    "Mayor costo por GB que almacenamiento de objetos o bloques, menor escalabilidad que almacenamiento de objetos, rendimiento limitado por numero de conexiones.",
    ["Usa almacenamiento de archivos solo cuando necesites acceso compartido.",
     "Implementa snapshots y backups regulares.",
     "Configura el rendimiento segun las necesidades de la aplicacion."],
    ["Usar almacenamiento de archivos para datos que no requieren acceso compartido.",
     "No monitorear el rendimiento y la capacidad del sistema de archivos.",
     "No implementar estrategia de respaldo y recuperacion."],
    ["Amazon EFS", "Azure Files", "Google Filestore"], [], [], [],
    ["almacenamiento", "archivos", "compartido"])

add(
    "API Gateway", "api-gateway", "Servicios Gestionados", "Intermedio",
    "Punto de entrada unico para todas las llamadas a APIs que gestiona trafico, autenticacion y rate limiting.",
    "Un API Gateway es un servicio que actua como punto de entrada unico para todas las llamadas a APIs. Gestiona autenticacion, autorizacion, rate limiting, cacheo y transformacion de solicitudes.",
    "Es fundamental en arquitecturas de microservicios para centralizar el acceso a multiples servicios backend, proporcionar seguridad y gestionar el trafico de forma uniforme.",
    "El gateway recibe las solicitudes de los clientes, las valida (autenticacion, rate limit), las enruta al servicio backend adecuado y retorna la respuesta al cliente.",
    "Amazon API Gateway, Azure API Management y Kong son soluciones que gestionan miles de llamadas API con autenticacion, throttling y transformacion.",
    "Centralizacion del acceso a APIs, gestion de autenticacion y autorizacion, rate limiting, cacheo, transformacion de solicitudes, monitoreo centralizado.",
    "Posible punto unico de fallo si no se configura con alta disponibilidad, latencia adicional en cada llamada, complejidad en la configuracion.",
    ["Implementa autenticacion (OAuth, API keys) en todas las APIs.",
     "Configura rate limiting para proteger contra abuso y picos de trafico.",
     "Usa cacheo en el gateway para reducir llamadas al backend."],
    ["No implementar autenticacion en el API Gateway.",
     "No configurar rate limiting, permitiendo abuso del servicio.",
     "No monitorear las metricas de llamadas API para detectar problemas."],
    ["Amazon API Gateway", "Kong", "Azure API Management"], [], [], [],
    ["api", "gateway", "microservicios"])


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

if len(terms) == 80:
    print("\nValidacion: EXACTAMENTE 80 terminos - OK")
else:
    print(f"\nValidacion: ESPERADOS 80, OBTENIDOS {len(terms)} - ERROR")
