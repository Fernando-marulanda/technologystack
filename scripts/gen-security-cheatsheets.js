const fs = require('fs');
const data = {};

const ICON = '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>';

function svg(icon) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${icon || ICON}</svg>`;
}

function add(id, title, desc, intro, syntax, opts, basic, adv, errors, practices, related, faq) {
  data[id] = {
    id, title, description: desc, category: 'Seguridad',
    icon: svg(ICON),
    introduction: intro, syntax, options: opts,
    basicExamples: basic, advancedExamples: adv,
    commonErrors: errors, bestPractices: practices,
    relatedCommands: related,
    resources: [{ title: 'Documentación en línea', href: 'https://wiki.archlinux.org/title/' + title.replace(/ .*/,'').toLowerCase() }],
    faq
  };
}

// ==========================================
// 1. iptables (Firewall)
// ==========================================
add('sec-firewall-iptables','iptables','Gestor de reglas de firewall para Linux.',
  'El comando <code>iptables</code> es la herramienta tradicional de Linux para configurar las reglas del cortafuegos del kernel (Netfilter). Permite filtrar tráfico de red, configurar NAT, redirección de puertos y más. Es fundamental para la seguridad de cualquier servidor Linux.',
  'iptables [opciones] [cadena] [regla]',
  [{flag:'-A',description:'Agrega una regla al final de la cadena'},{flag:'-I',description:'Inserta una regla al inicio de la cadena'},{flag:'-D',description:'Elimina una regla'},{flag:'-L',description:'Lista todas las reglas'},{flag:'-F',description:'Limpia (flush) todas las reglas'},{flag:'-P',description:'Establece la política por defecto de una cadena'},{flag:'-N',description:'Crea una nueva cadena personalizada'},{flag:'-j TARGET',description:'Salto a objetivo: ACCEPT, DROP, REJECT, LOG'},{flag:'-s IP',description:'Filtra por IP de origen'},{flag:'-d IP',description:'Filtra por IP de destino'},{flag:'-p tcp|udp|icmp',description:'Filtra por protocolo'},{flag:'--dport PORT',description:'Puerto de destino'},{flag:'--sport PORT',description:'Puerto de origen'}],
  [{desc:'Listar todas las reglas',cmd:'sudo iptables -L -v -n'},{desc:'Permitir conexiones SSH',cmd:'sudo iptables -A INPUT -p tcp --dport 22 -j ACCEPT'},{desc:'Bloquear IP específico',cmd:'sudo iptables -A INPUT -s 192.168.1.100 -j DROP'},{desc:'Permitir tráfico HTTP/HTTPS',cmd:'sudo iptables -A INPUT -p tcp -m multiport --dports 80,443 -j ACCEPT'}],
  [{desc:'Redirigir puerto 8080 a 80',cmd:'sudo iptables -t nat -A PREROUTING -p tcp --dport 8080 -j REDIRECT --to-port 80'},{desc:'Establecer política por defecto DENY',cmd:'sudo iptables -P INPUT DROP && sudo iptables -P FORWARD DROP && sudo iptables -P OUTPUT ACCEPT'},{desc:'Loggear tráfico bloqueado',cmd:'sudo iptables -A INPUT -j LOG --log-prefix "IPT-DROP: "'},{desc:'Limitar conexiones por IP',cmd:'sudo iptables -A INPUT -p tcp --dport 80 -m connlimit --connlimit-above 50 -j REJECT'}],
  [{error:'iptables: command not found',solution:'Instala con: sudo apt install iptables (Ubuntu) o sudo yum install iptables (CentOS). En algunas distros viene preinstalado.'},{error:'Permission denied',solution:'Ejecuta con sudo. iptables requiere privilegios root.'},{error:'No matching rule found for deletion',solution:'Usa iptables -L --line-numbers para ver el número exacto de la regla.'}],
  ['Siempre guarda tus reglas con iptables-save después de configurarlas','Establece la política por defecto a DROP y luego agrega reglas ACCEPT','Usa -v al listar para ver contadores de paquetes','Crea scripts de restauración para no perder reglas tras reinicio','Considera usar iptables-persistent para persistencia'],
  ['sec-firewall-ufw','sec-firewall-nftables','sec-tcpwrappers'],
  [{q:'¿iptables o ufw?',a:'iptables es la herramienta base, ufw es un frontend simplificado. Para servidores simples, ufw es más fácil. Para configuración avanzada, usa iptables directamente.'},{q:'¿Cómo guardar las reglas?',a:'Usa sudo iptables-save > /etc/iptables/rules.v4 para guardar y sudo iptables-restore < /etc/iptables/rules.v4 para restaurar.'}]);

// ==========================================
// 2. ufw (Firewall)
// ==========================================
add('sec-firewall-ufw','ufw','Interface sencilla de firewall para Linux.',
  'El comando <code>ufw</code> (Uncomplicated Firewall) es un frontend simplificado para iptables. Facilita enormemente la gestión de reglas de firewall, siendo ideal tanto para principiantes como para administradores que buscan rapidez.',
  'ufw [comando] [regla]',
  [{flag:'enable',description:'Activa el firewall'},{flag:'disable',description:'Desactiva el firewall'},{flag:'allow',description:'Permite tráfico en un puerto'},{flag:'deny',description:'Bloquea tráfico'},{flag:'reject',description:'Rechaza con notificación al cliente'},{flag:'status',description:'Muestra estado y reglas activas'},{flag:'delete',description:'Elimina una regla'},{flag:'default',description:'Establece política por defecto'},{flag:'logging on|off',description:'Activa/desactiva logging'},{flag:'number',description:'Muestra reglas numeradas'}],
  [{desc:'Activar ufw',cmd:'sudo ufw enable'},{desc:'Permitir SSH',cmd:'sudo ufw allow 22/tcp'},{desc:'Permitir HTTP y HTTPS',cmd:'sudo ufw allow 80,443/tcp'},{desc:'Ver estado',cmd:'sudo ufw status verbose'}],
  [{desc:'Bloquear IP específico',cmd:'sudo ufw deny from 192.168.1.100'},{desc:'Permitir subred completa',cmd:'sudo ufw allow from 10.0.0.0/8'},{desc:'Regla con logging',cmd:'sudo ufw allow 443/tcp log'},{desc:'Restringir acceso SSH a una IP',cmd:'sudo ufw allow from 192.168.1.50 to any port 22 proto tcp'}],
  [{error:'ERROR: Could not load ufw',solution:'Instala con: sudo apt install ufw'},{error:'Skipping adding existing rule',solution:'La regla ya existe. Elimínala primero con ufw delete.'},{error:'Deny outgoing by default',solution:'Usa ufw default deny outgoing con precaución, puede bloquear acceso a internet.'}],
  ['Activa ufw solo después de configurar allow 22 para no bloquearte','Usa ufw status verbose para ver detalles','Las reglas se aplican en orden: primero la más específica','Siempre prueba con ufw --dry-run si disponible'],
  ['sec-firewall-iptables','sec-firewall-nftables','sec-ssh-config'],
  [{q:'¿Cómo evitar bloquearme del servidor?',a:'Siempre permite SSH primero: sudo ufw allow 22/tcp antes de habilitar. Si te bloqueas, necesitarás consola física o IPMI.'}]);

// ==========================================
// 3. nftables
// ==========================================
add('sec-firewall-nftables','nftables','Framework moderno de firewall para Linux.',
  '<code>nftables</code> es el sucesor de iptables en el framework Netfilter de Linux. Ofrece una sintaxis más limpia, mejor rendimiento y soporte nativo para IPv4 e IPv6. Es el firewall predeterminado en muchas distribuciones modernas.',
  'nft [opciones] [regla]',
  [{flag:'list ruleset',description:'Muestra todas las reglas activas'},{flag:'flush ruleset',description:'Elimina todas las reglas'},{flag:'add rule',description:'Agrega una regla'},{flag:'add chain',description:'Crea una cadena'},{flag:'add table',description:'Crea una tabla'},{flag:'-f FILE',description:'Carga reglas desde archivo'}],
  [{desc:'Listar reglas',cmd:'sudo nft list ruleset'},{desc:'Agregar regla para aceptar SSH',cmd:'sudo nft add rule inet filter input tcp dport 22 accept'},{desc:'Crear tabla y cadena',cmd:'sudo nft add table inet filter && sudo nft add chain inet filter input { type filter hook input priority 0 \\; policy drop \\; }'},{desc:'Limpiar todas las reglas',cmd:'sudo nft flush ruleset'}],
  [{desc:'Bloquear IP y loggear',cmd:'sudo nft add rule inet filter input ip saddr 10.10.10.0/24 log prefix "BLOCKED: " drop'},{desc:'Persistir reglas',cmd:'sudo nft list ruleset > /etc/nftables.conf && sudo systemctl enable nftables'}],
  [{error:'nft: command not found',solution:'Instala con: sudo apt install nftables (Ubuntu) o sudo yum install nftables (CentOS).'},{error:'Error: Could not process rule',solution:'Verifica la sintaxis. nftables usa inet tables, no filter/nat separados como iptables.'}],
  ['nftables reemplaza a iptables en kernels modernos','Usa tablas inet para cubrir IPv4 e IPv6 simultáneamente','Guarda reglas con nft list ruleset > /etc/nftables.conf','Muchas distribuciones incluyen compatibilidad con iptables via nft'],
  ['sec-firewall-iptables','sec-firewall-ufw','sec-selinux'],
  [{q:'¿Debería migrar de iptables a nftables?',a:'Sí, si tu sistema lo soporta. nftables es más eficiente y mantenible. Existe compatibilidad con iptables (iptables-translate).'}]);

// ==========================================
// 4. SSH Keys
// ==========================================
add('sec-ssh-keys','SSH Keys','Generación y gestión de claves SSH para autenticación.',
  'Las <code>claves SSH</code> proporcionan autenticación más segura y conveniente que las contraseñas. Un par de claves consiste en una clave pública (que se copia al servidor) y una clave privada (que se mantiene secreta). Se recomienda usar Ed25519 como algoritmo moderno.',
  'ssh-keygen [opciones]',
  [{flag:'-t TYPE',description:'Tipo de clave: ed25519, rsa, ecdsa'},{flag:'-b BITS',description:'Tamaño en bits (RSA: 4096 mínimo)'},{flag:'-f FILE',description:'Ruta del archivo de salida'},{flag:'-N PASSPHRASE',description:'Frase de paso (vacía sin passphrase)'},{flag:'-C "comment"',description:'Comentario (email o identificador)'}],
  [{desc:'Generar clave Ed25519',cmd:'ssh-keygen -t ed25519 -C "admin@empresa.com"'},{desc:'Generar clave RSA 4096',cmd:'ssh-keygen -t rsa -b 4096 -C "admin@empresa.com"'},{desc:'Generar sin passphrase',cmd:'ssh-keygen -t ed25519 -N "" -f ~/.ssh/id_ed25519'},{desc:'Copiar clave al servidor',cmd:'ssh-copy-id -i ~/.ssh/id_ed25519.pub usuario@servidor'}],
  [{desc:'Cambiar passphrase de clave',cmd:'ssh-keygen -p -f ~/.ssh/id_ed25519'},{desc:'Verificar fingerprint',cmd:'ssh-keygen -lf ~/.ssh/id_ed25519.pub'},{desc:'Convertir clave OpenSSH a formato PEM',cmd:'ssh-keygen -p -m PEM -f clave.pem'}],
  [{error:'Permission denied (publickey)',solution:'Verifica permisos: ~/.ssh debe ser 700, clave privada 600, pública 644.'},{error:'ssh-keygen: command not found',solution:'Instala openssh-client: sudo apt install openssh-client'}],
  ['Usa Ed25519 como estándar, RSA solo por compatibilidad','Nunca compartas tu clave privada','Usa siempre passphrase en claves sensibles','Configura ~/.ssh/config para hosts frecuentes'],
  ['sec-ssh-config','sec-useradd','sec-sudo'],
  [{q:'¿Ed25519 o RSA?',a:'Ed25519 es más rápido, seguro y genera claves más cortas. RSA solo es necesario para compatibilidad con sistemas antiguos.'}]);

// ==========================================
// 5. SSH Configuration
// ==========================================
add('sec-ssh-config','SSH Configuration','Archivo de configuración del cliente SSH.',
  'El archivo <code>~/.ssh/config</code> permite definir parámetros de conexión por defecto para cada host, simplificando enormemente las conexiones SSH. También existe /etc/ssh/ssh_config para configuración global del cliente.',
  '# ~/.ssh/config\nHost mi-servidor\n    HostName 192.168.1.100\n    User admin\n    Port 22\n    IdentityFile ~/.ssh/id_ed25519',
  [{flag:'HostName',description:'Dirección IP o dominio del host'},{flag:'User',description:'Usuario por defecto'},{flag:'Port',description:'Puerto SSH'},{flag:'IdentityFile',description:'Ruta a la clave privada'},{flag:'ForwardAgent',description:'Reenvía el agente SSH'},{flag:'ProxyJump',description:'Salta por un host intermedio'},{flag:'ServerAliveInterval',description:'Intervalo de keepalive en segundos'},{flag:'StrictHostKeyChecking',description:'Verificación de host key (yes/no/accept-new)'}],
  [{desc:'Configuración básica de host',cmd:'cat >> ~/.ssh/config << EOF\nHost prod\n  HostName 10.0.0.5\n  User deploy\n  Port 2222\n  IdentityFile ~/.ssh/prod_key\nEOF'},{desc:'Conexión simplificada',cmd:'ssh prod  # usa la configuración definida'},{desc:'Configuración global del servidor',cmd:'sudo vim /etc/ssh/sshd_config'}],
  [{desc:'ProxyJump a través de bastión',cmd:'cat >> ~/.ssh/config << EOF\nHost internal\n  HostName 192.168.1.50\n  ProxyJump bastion\n  User admin\nEOF'},{desc:'Múltiples hosts con patrones',cmd:'cat >> ~/.ssh/config << EOF\nHost 192.168.*.*\n  User admin\n  IdentityFile ~/.ssh/internal_key\nEOF'}],
  [{error:'Bad owner or permissions',solution:'~/.ssh/config debe tener permisos 600 (chmod 600 ~/.ssh/config).'}],
  ['Configura permisos 600 en ~/.ssh/config','Usa ProxyJump para acceder a redes internas sin exponer servidores','ServerAliveInterval evita desconexiones por inactividad','IdentityFile te permite tener claves diferentes por servidor'],
  ['sec-ssh-keys','sec-firewall-iptables','sec-sudo'],
  [{q:'¿Cómo configurar salto por bastión?',a:'Usa ProxyJump en ~/.ssh/config para saltar por un host intermedio antes de llegar al destino final.'}]);

// ==========================================
// 6. useradd / adduser
// ==========================================
add('sec-useradd','useradd / adduser','Creación de usuarios en el sistema.',
  '<code>useradd</code> es el comando de bajo nivel para crear usuarios en Linux. <code>adduser</code> es un frontend más amigable (script Perl en Debian). La creación segura de usuarios es fundamental para controlar acceso al sistema.',
  'useradd [opciones] nombre_usuario',
  [{flag:'-m',description:'Crea directorio home'},{flag:'-d DIR',description:'Especifica directorio home'},{flag:'-g GRUPO',description:'Grupo principal'},{flag:'-G GRUPOS',description:'Grupos suplementarios'},{flag:'-s SHELL',description:'Shell por defecto (bin/bash)'},{flag:'-e DATE',description:'Fecha de expiración (YYYY-MM-DD)'},{flag:'-p PASS',description:'Contraseña encriptada'},{flag:'-c "COMENTARIO"',description:'Campo GECOS/comentario'},{flag:'-u UID',description:'ID de usuario específico'}],
  [{desc:'Crear usuario con home',cmd:'sudo useradd -m -s /bin/bash juan'},{desc:'Crear usuario sin login',cmd:'sudo useradd -r -s /usr/sbin/nologin servicio'},{desc:'Crear usuario con grupo específico',cmd:'sudo useradd -m -G docker,deploy juan'},{desc:'Usar adduser (Debian/Ubuntu)',cmd:'sudo adduser juan'}],
  [{desc:'Asignar contraseña al usuario',cmd:'sudo passwd juan'},{desc:'Agregar a grupo sudo',cmd:'sudo usermod -aG sudo juan'},{desc:'Establecer fecha de expiración',cmd:'sudo useradd -m -e 2025-12-31 juan'},{desc:'Verificar usuario creado',cmd:'id juan && getent passwd juan'}],
  [{error:'useradd: user already exists',solution:'El usuario ya existe. Verifica con id nombre.'},{error:'useradd: permission denied',solution:'Necesitas sudo para crear usuarios.'}],
  ['Siempre crea usuarios con home y shell válido','Desactiva usuarios inactivos en vez de eliminarlos','Establece fecha de expiración para cuentas temporales','Revisa /etc/login.defs para políticas por defecto'],
  ['sec-passwd','sec-sudo','sec-chmod'],
  [{q:'¿useradd o adduser?',a:'adduser (Debian) es interactivo y más amigable. useradd es el comando base disponible en todas las distribuciones.'}]);

// ==========================================
// 7. passwd
// ==========================================
add('sec-passwd','passwd','Gestión de contraseñas de usuarios.',
  'El comando <code>passwd</code> administra las contraseñas de los usuarios del sistema. Permite cambiar contraseñas, bloquear cuentas, configurar expiración y políticas de contraseñas.',
  'passwd [opciones] [usuario]',
  [{flag:'-l',description:'Bloquea la cuenta (lock)'},{flag:'-u',description:'Desbloquea la cuenta (unlock)'},{flag:'-e',description:'Fuerza cambio de contraseña en el próximo login'},{flag:'-x N',description:'Días máximos que la contraseña es válida'},{flag:'-n N',description:'Días mínimos antes de poder cambiar'},{flag:'-w N',description:'Días de advertencia antes de expirar'},{flag:'-S',description:'Muestra estado de la contraseña'},{flag:'--stdin',description:'Lee contraseña desde stdin (solo root)'}],
  [{desc:'Cambiar contraseña propia',cmd:'passwd'},{desc:'Cambiar contraseña de otro usuario',cmd:'sudo passwd juan'},{desc:'Bloquear cuenta',cmd:'sudo passwd -l juan'},{desc:'Ver estado de contraseña',cmd:'sudo passwd -S juan'}],
  [{desc:'Forzar cambio de contraseña',cmd:'sudo passwd -e juan'},{desc:'Establecer expiración a 90 días',cmd:'sudo passwd -x 90 juan'},{desc:'Desactivar cuenta temporalmente',cmd:'sudo usermod -L juan && sudo passwd -e juan'}],
  [{error:'passwd: Authentication token manipulation error',solution:'Verifica permisos de /etc/shadow (debe ser 640) y que no esté en sistema de archivos de solo lectura.'}],
  ['Establece políticas de expiración obligatorias','Usa passwd -e para forzar cambio tras reset','Bloquea cuentas inactivas en vez de eliminarlas','Monitorea cuentas con passwd -S periódicamente'],
  ['sec-useradd','sec-pam','sec-password-policy'],
  [{q:'¿Cómo restablecer contraseña de root?',a:'Desde recovery mode o live USB: mount /dev/sda1 /mnt && chroot /mnt && passwd root'}]);

// ==========================================
// 8. sudo
// ==========================================
add('sec-sudo','sudo','Ejecución de comandos con privilegios elevados.',
  '<code>sudo</code> (SuperUser DO) permite a usuarios ejecutar comandos con los privilegios de otro usuario (usualmente root). Es la herramienta estándar para administración de privilegios con auditoría completa.',
  'sudo [opciones] comando',
  [{flag:'-u USER',description:'Ejecuta como otro usuario'},{flag:'-i',description:'Inicia sesión como root (login shell)'},{flag:'-s',description:'Abre shell como root'},{flag:'-l',description:'Lista privilegios permitidos'},{flag:'-k',description:'Invalida la caché de contraseña'},{flag:'-v',description:'Renueva la caché de contraseña'},{flag:'-e FILE',description:'Edita un archivo con privilegios elevados'}],
  [{desc:'Ejecutar como root',cmd:'sudo comando'},{desc:'Ejecutar como otro usuario',cmd:'sudo -u www-data comando'},{desc:'Ver privilegios',cmd:'sudo -l'},{desc:'Abrir shell root',cmd:'sudo -i'}],
  [{desc:'Editar con editor preferido',cmd:'sudo -e /etc/nginx/nginx.conf'},{desc:'Ejecutar script como www-data',cmd:'sudo -u www-data bash script.sh'},{desc:'Listar reglas sudoers',cmd:'sudo -l 2>/dev/null | grep -A 50 "User"'}],
  [{error:'sudo: command not found',solution:'Instala con: sudo apt install sudo (raro que no esté instalado).'},{error:' usuario is not in the sudoers file',solution:'Agrega al usuario: sudo visudo y añade: usuario ALL=(ALL:ALL) ALL'}],
  ['Edita sudoers solo con visudo (valida sintaxis)','Usa grupos (NOPASSWD: %admin) en vez de usuarios individuales','Configura defaults: timestamp_timeout, passwd_tries','Audita uso de sudo en /var/log/auth.log'],
  ['sec-pam','sec-useradd','sec-chmod'],
  [{q:'¿Cómo agregar usuario a sudo?',a:'sudo usermod -aG sudo usuario (Debian/Ubuntu) o sudo usermod -aG wheel usuario (CentOS/RHEL).'}]);

// ==========================================
// 9. File Permissions (chmod)
// ==========================================
add('sec-chmod','File Permissions','Gestión de permisos de archivos y directorios.',
  'Linux utiliza un sistema de permisos basado en propietario, grupo y otros. Cada uno tiene permisos de lectura (r=4), escritura (w=2) y ejecución (x=1). La correcta configuración de permisos es fundamental para la seguridad del sistema.',
  'chmod [modo] archivo',
  [{flag:'u+x',description:'Agrega ejecución al propietario'},{flag:'g+w',description:'Agrega escritura al grupo'},{flag:'o-rwx',description:'Quita todos los permisos a otros'},{flag:'a+rw',description:'Agrega lectura/escritura a todos'},{flag:'755',description:'rwxr-xr-x (estándar directorios)'},{flag:'644',description:'rw-r--r-- (estándar archivos)'},{flag:'600',description:'rw------- (archivos sensibles)'},{flag:'444',description:'r--r--r-- (solo lectura para todos)'}],
  [{desc:'Hacer ejecutable',cmd:'chmod +x script.sh'},{desc:'Permisos estándar directorio',cmd:'chmod 755 directorio/'},{desc:'Permisos estándar archivo',cmd:'chmod 644 archivo.txt'},{desc:'Permisos seguros para clave',cmd:'chmod 600 clave_privada.pem'}],
  [{desc:'Cambiar permisos recursivamente',cmd:'chmod -R 755 /var/www/html/'},{desc:'Quitar ejecución de todos los .txt',cmd:'chmod -x *.txt'},{desc:'Permisos mínimos para .ssh',cmd:'chmod 700 ~/.ssh && chmod 600 ~/.ssh/*'}],
  [{error:'chmod: changing permissions: Operation not permitted',solution:'No eres propietario del archivo. Usa chown o sudo.'},{error:'chmod: invalid mode',solution:'Verifica la sintaxis octal (3 dígitos) o simbólica (u,g,o,a + r,w,x).'}],
  ['755 para directorios, 644 para archivos normales','600 para claves y contraseñas','Nunca uses 777 en producción','Revisa permisos regularmente con ls -la'],
  ['sec-useradd','sec-acl','sec-file-encryption'],
  [{q:'¿755 o 777?',a:'755: propietario tiene todo, otros solo lectura/ejecución. 777: todos tienen acceso total. Nunca uses 777.'}]);

// ==========================================
// 10. Access Control Lists (ACL)
// ==========================================
add('sec-acl','Access Control Lists (ACL)','Permisos granulares más allá del sistema tradicional.',
  'Las <code>ACLs</code> (Access Control Lists) extienden el sistema de permisos tradicional de Linux, permitiendo definir permisos para usuarios y grupos específicos. Son esenciales cuando los permisos rwx estándar no son suficientes.',
  'setfacl [opciones] regla archivo\ngetfacl [opciones] archivo',
  [{flag:'-m',description:'Modifica una ACL'},{flag:'-x',description:'Elimina una entrada ACL'},{flag:'-b',description:'Elimina todas las ACL'},{flag:'-R',description:'Operación recursiva'},{flag:'-d',description:'ACL por defecto para herencia'},{flag:'-k',description:'Elimina ACL por defecto'}],
  [{desc:'Dar permiso de lectura a usuario',cmd:'setfacl -m u:juan:r archivo.txt'},{desc:'Ver ACLs',cmd:'getfacl archivo.txt'},{desc:'Dar acceso completo a grupo',cmd:'setfacl -m g:dev:rwx directorio/'},{desc:'Eliminar ACL',cmd:'setfacl -x u:juan archivo.txt'}],
  [{desc:'ACL por defecto para herencia',cmd:'setfacl -d -m g:dev:rw directorio/'},{desc:'Copiar ACLs entre archivos',cmd:'getfacl plantilla.txt | setfacl --set-file=- nuevo.txt'},{desc:'Eliminar todas las ACL',cmd:'setfacl -b archivo.txt'}],
  [{error:'setfacl: command not found',solution:'Instala con: sudo apt install acl'},{error:'Operation not supported',solution:'El filesystem no soporta ACLs. Verifica con mount options.'}],
  ['Las ACLs son heredadas con -d en directorios','Combina getfacl y setfacl para copiar permisos','No todos los filesystems soportan ACLs (ext4 sí, btrfs sí)','Útiles cuando chmod básico no alcanza'],
  ['sec-chmod','sec-useradd','sec-chmod'],
  [{q:'¿Cuándo usar ACLs?',a:'Cuando necesitas permisos para usuarios/grupos específicos que no se ajustan al modelo owner/group/other.'}]);

// ==========================================
// 11. SSL/TLS
// ==========================================
add('sec-ssl-tls','SSL/TLS','Protocolos de comunicación cifrada.',
  '<code>SSL/TLS</code> son protocolos de cifrado que aseguran la comunicación en la red. TLS (Transport Layer Security) es la versión moderna y segura de SSL. Es la base de HTTPS, VPNs y muchos protocolos seguros.',
  'openssl [comando] [opciones]',
  [{flag:'s_client',description:'Cliente SSL/TLS para testing'},{flag:'x509',description:'Gestión de certificados'},{flag:'req',description:'Solicitud de certificado (CSR)'},{flag:'genrsa',description:'Genera clave RSA'},{flag:'verify',description:'Verifica un certificado'},{flag:'cipher',description:'Cifrado de datos'},{flag:'-connect HOST:PORT',description:'Conecta a servidor TLS'}],
  [{desc:'Verificar certificado de sitio',cmd:'openssl s_client -connect ejemplo.com:443'},{desc:'Verificar certificado y mostrar cadena',cmd:'echo | openssl s_client -connect ejemplo.com:443 2>/dev/null | openssl x509 -noout -text'},{desc:'Verificar expiración de certificado',cmd:'echo | openssl s_client -connect ejemplo.com:443 2>/dev/null | openssl x509 -noout -dates'}],
  [{desc:'Generar clave y CSR',cmd:'openssl req -new -newkey rsa:4096 -nodes -keyout key.pem -out csr.pem'},{desc:'Generar certificado autofirmado',cmd:'openssl req -x509 -newkey rsa:4096 -nodes -keyout key.pem -out cert.pem -days 365'},{desc:'Verificar cadena de certificados',cmd:'openssl verify -CAfile ca.pem cert.pem'}],
  [{error:'SSL: certificate subject name does not match',solution:'El certificado no corresponde al dominio. Verifica el CN o SAN del certificado.'},{error:'ssl handshake failure',solution:'Incompatibilidad de versiones TLS o cifrados. Prueba con -tls1_2 o -tls1_3.'}],
  ['TLS 1.3 es el estándar actual, deshabilita TLS 1.0/1.1','Usa certificados Let\'s Encrypt para producción','Renueva certificados antes de su expiración','Monitorea certificados con scripts automatizados'],
  ['sec-openssl','sec-certificate','sec-letsencrypt'],
  [{q:'¿TLS 1.2 o 1.3?',a:'TLS 1.3 es más rápido y seguro. Usa TLS 1.2 solo para compatibilidad con clientes antiguos.'}]);

// ==========================================
// 12. OpenSSL
// ==========================================
add('sec-openssl','OpenSSL','Toolkit completo de criptografía y certificados.',
  '<code>OpenSSL</code> es la herramienta de línea de comandos más completa para gestión de certificados SSL/TLS, generación de claves criptográficas, cifrado de datos y verificación de integridad.',
  'openssl [comando] [opciones]',
  [{flag:'req',description:'Genera solicitudes de certificado CSR'},{flag:'x509',description:'Gestión de certificados X.509'},{flag:'genrsa',description:'Genera clave RSA'},{flag:'genpkey',description:'Genera clave (RSA, Ed25519, etc.)'},{flag:'aes-256-cbc',description:'Cifrado AES-256'},{flag:'dgst',description:'Genera hash/checksum'},{flag:'enc',description:'Cifrado/descifrado de datos'},{flag:'rand',description:'Genera bytes aleatorios'}],
  [{desc:'Generar clave RSA 4096',cmd:'openssl genrsa -out clave.pem 4096'},{desc:'Generar CSR',cmd:'openssl req -new -key clave.pem -out solicitud.csr'},{desc:'Cifrar archivo',cmd:'openssl enc -aes-256-cbc -salt -in archivo.txt -out archivo.enc'},{desc:'Generar hash SHA256',cmd:'openssl dgst -sha256 archivo.txt'}],
  [{desc:'Generar certificado autofirmado',cmd:'openssl req -x509 -newkey rsa:4096 -nodes -keyout key.pem -out cert.pem -days 365'},{desc:'Ver certificado',cmd:'openssl x509 -in cert.pem -text -noout'},{desc:'Generar contraseña aleatoria',cmd:'openssl rand -base64 32'},{desc:'Descifrar archivo',cmd:'openssl enc -d -aes-256-cbc -in archivo.enc -out archivo.txt'}],
  [{error:'unable to load Private Key',solution:'Verifica la ruta y que la clave no esté corrupta. Si tiene passphrase, necesitas proporcionarla.'}],
  ['Guarda claves privadas con permisos 600','Usa passphrase en claves privadas en producción','openssl rand es mejor que /dev/urandom directamente','Renueva certificados antes de expirar'],
  ['sec-ssl-tls','sec-gpg','sec-hash-checksum'],
  [{q:'¿Cómo generar contraseña segura?',a:'openssl rand -base6in 32 genera 32 bytes aleatorios codificados en base64.'}]);

// ==========================================
// 13. GPG Encryption
// ==========================================
add('sec-gpg','GPG Encryption','Cifrado y firmado de archivos con GnuPG.',
  '<code>GPG</code> (GNU Privacy Guard) es la implementación open-source del estándar OpenPGP. Permite cifrar, descifrar y firmar archivos y emails, proporcionando confidencialidad, autenticidad e integridad.',
  'gpg [opciones]',
  [{flag:'-c',description:'Cifra con contraseña (simétrico)'},{flag:'-e',description:'Cifra con clave pública'},{flag:'-d',description:'Descifra'},{flag:'-s',description:'Firma'},{flag:'--gen-key',description:'Genera par de claves'},{flag:'--import',description:'Importa claves'},{flag:'--export',description:'Exporta claves'},{flag:'--list-keys',description:'Lista claves'},{flag:'--list-secret-keys',description:'Lista claves privadas'},{flag:'--armor',description:'Formato ASCII (text)'}],
  [{desc:'Cifrar archivo con contraseña',cmd:'gpg -c documento.txt'},{desc:'Descifrar archivo',cmd:'gpg -d documento.txt.gpg'},{desc:'Generar par de claves',cmd:'gpg --gen-key'},{desc:'Listar claves públicas',cmd:'gpg --list-keys'}],
  [{desc:'Cifrar para alguien',cmd:'gpg -e -r destinat@email.com documento.txt'},{desc:'Firmar archivo',cmd:'gpg --sign documento.txt'},{desc:'Exportar clave pública',cmd:'gpg --armor --export tu@email.com > clave_publica.asc'},{desc:'Importar clave de alguien',cmd:'gpg --import clave_publica.asc'}],
  [{error:'gpg: encryption failed: No such user',solution:'La clave del destinatario no está en tu keyring. Importa la clave pública primero.'}],
  ['Usa firmas digitales para autenticar archivos','Comparte claves públicas por canales seguros','Usa gpg --armor para compartir claves en texto','Protege tu clave privada con passphrase fuerte'],
  ['sec-openssl','sec-file-encryption','sec-hash-checksum'],
  [{q:'¿GPG o PGP?',a:'GPG es la implementación open-source de PGP. Son compatibles en formato pero GPG es libre y actualizado.'}]);

// ==========================================
// 14. Hash / Checksum
// ==========================================
add('sec-hash-checksum','Hash / Checksum','Verificación de integridad de archivos.',
  'Los <code>hashes</code> y <code>checksums</code> son valores numéricos calculados a partir del contenido de un archivo. Se usan para verificar la integridad: si el hash coincide, el archivo no ha sido modificado. Herramientas como sha256sum y md5sum son estándar en Linux.',
  'md5sum archivo\nsha256sum archivo',
  [{flag:'-c FILE',description:'Verifica checksum desde archivo'},{flag:'--check',description:'Modo verificación'},{flag:'-b',description:'Modo binario'},{flag:'-t',description:'Modo texto'}],
  [{desc:'Calcular SHA256',cmd:'sha256sum archivo.zip'},{desc:'Calcular MD5',cmd:'md5sum archivo.zip'},{desc:'Verificar contra checksum conocido',cmd:'echo "hash_esperado  archivo.zip" | sha256sum -c -'},{desc:'Calcular hashes de varios archivos',cmd:'sha256sum *.iso > checksums.txt'}],
  [{desc:'Verificar checksums desde archivo',cmd:'sha256sum -c checksums.txt'},{desc:'Comparar dos archivos',cmd:'md5sum archivo1 archivo2'}],
  [{error:'sha256sum: mismatch',solution:'El archivo ha sido modificado o corrupto. Descárgalo de nuevo.'}],
  ['Usa SHA256 o superior, evita MD5 para seguridad','Siempre verifica hashes tras descargar software','sha256sum es preferible a md5sum','Guarda checksums junto a los archivos'],
  ['sec-openssl','sec-file-encryption','sec-backup-security'],
  [{q:'¿MD5 o SHA256?',a:'MD5 es rápido pero con vulnerabilidades conocidas. SHA256 es el estándar actual para verificación de integridad.'}]);

// ==========================================
// 15. ClamAV (Antivirus)
// ==========================================
add('sec-clamav','ClamAV (Antivirus)','Antivirus open-source para Linux.',
  '<code>ClamAV</code> es el antivirus open-source más utilizado en servidores Linux. Detecta virus, malware, trojans y otros software malicioso. Es commonly usado en servidores de correo para escaneo de archivos adjuntos.',
  'clamscan [opciones] archivo/directorio\nfreshclam',
  [{flag:'-r',description:'Escaneo recursivo'},{flag:'-i',description:'Solo muestra archivos infectados'},{flag:'--remove',description:'Elimina archivos infectados'},{flag:'--move DIR',description:'Mueve infectados a directorio'},{flag:'--log FILE',description:'Guarda resultado en log'},{flag:'-v',description:'Verbose'},{flag:'--infected',description:'Solo muestra infectados'}],
  [{desc:'Escanear directorio',cmd:'clamscan -r /home/'},{desc:'Actualizar base de datos',cmd:'sudo freshclam'},{desc:'Escanear y eliminar infectados',cmd:'clamscan -r --remove /tmp/'},{desc:'Escanear archivos comprimidos',cmd:'clamscan -r --unzip /var/mail/'}],
  [{desc:'Escanear y mover infectados',cmd:'clamscan -r --move=/quarantine/ /home/'},{desc:'Escanear con log',cmd:'clamscan -r -i --log=scan.log /var/www/'}],
  [{error:'clamscan: command not found',solution:'Instala con: sudo apt install clamav clamav-daemon'},{error:'Can\'t initialize: DB loading error',solution:'Ejecuta sudo freshclam para actualizar las firmas de virus.'}],
  ['Actualiza las firmas regularmente con freshclam','Ejecuta clamscan en cronjob periódico','Usa ClamDaemon para escaneo en tiempo real','Combina con amavis en servidores de correo'],
  ['sec-fail2ban','sec-audit-logs','sec-backup-security'],
  [{q:'¿ClamAV es suficiente para seguridad?',a:'ClamAV es una capa más de seguridad. Úsalo junto con otras medidas: firewall, actualizaciones, mínimos privilegios.'}]);

// ==========================================
// 16. fail2ban
// ==========================================
add('sec-fail2ban','fail2ban','Protección contra fuerza bruta y ataques de red.',
  '<code>fail2ban</code> monitoriza logs de servicios y bloquea IPs que muestran patrones maliciosos (como intentos fallidos de login). Es esencial para proteger SSH, web servers y otros servicios de ataques de fuerza bruta.',
  'fail2ban-client [comando]\nfail2ban-regex [log] [regex]',
  [{flag:'start',description:'Inicia el servicio'},{flag:'stop',description:'Detiene el servicio'},{flag:'status',description:'Muestra estado y banlist'},{flag:'set JAIL banip IP',description:'Banea una IP manualmente'},{flag:'set JAIL unbanip IP',description:'Desbanea una IP'},{flag:'reload',description:'Recarga configuración'},{flag:'-c',description:'Verifica configuración'}],
  [{desc:'Ver estado general',cmd:'sudo fail2ban-client status'},{desc:'Ver bans de SSH',cmd:'sudo fail2ban-client status sshd'},{desc:'Banear IP manualmente',cmd:'sudo fail2ban-client set sshd banip 192.168.1.100'},{desc:'Desbanear IP',cmd:'sudo fail2ban-client set sshd unbanip 192.168.1.100'}],
  [{desc:'Verificar configuración',cmd:'sudo fail2ban-client -c'},{desc:'Recargar después de cambios',cmd:'sudo fail2ban-client reload'},{desc:'Ver reglas iptables de fail2ban',cmd:'sudo iptables -L f2b-sshd -n -v'}],
  [{error:'fail2ban: command not found',solution:'Instala con: sudo apt install fail2ban (Ubuntu) o sudo yum install fail2ban (CentOS)'},{error:'NOK: already banned',solution:'La IP ya está baneada. Verifica con fail2ban-client status.'}],
  ['Configura jail.local en vez de jail.conf para sobrescripciones','Ajusta bantime, findtime y maxretry según necesidad','Activa el email notification para bans','Monitorea bans con fail2ban-client status regularmente'],
  ['sec-firewall-iptables','sec-ssh-keys','sec-audit-logs'],
  [{q:'¿Cómo ver IPs baneadas?',a:'fail2ban-client status nombre_jail muestra las IPs baneadas activamente en ese jail.'}]);

// ==========================================
// 17. AppArmor
// ==========================================
add('sec-apparmor','AppArmor','Sistema de sandboxing y control de acceso para aplicaciones.',
  '<code>AppArmor</code> es un módulo de seguridad del kernel que confina programas usando perfiles de seguridad. Limita qué archivos, capacidades y redes puede usar cada aplicación, reduciendo el impacto de vulnerabilidades.',
  'aa-status\naa-enforce /etc/apparmor.d/profile',
  [{flag:'aa-status',description:'Muestra estado de perfiles cargados'},{flag:'aa-enforce',description:'Pone perfil en modo enforcement'},{flag:'aa-complain',description:'Pone perfil en modo complain (solo log)'},{flag:'aa-disable',description:'Deshabilita un perfil'},{flag:'aa-genprof',description:'Genera un perfil nuevo'},{flag:'aa-logprof',description:'Actualiza perfil basado en logs'}],
  [{desc:'Ver estado',cmd:'sudo aa-status'},{desc:'Poner perfil en enforce',cmd:'sudo aa-enforce /etc/apparmor.d/usr.sbin.nginx'},{desc:'Modo complain (test)',cmd:'sudo aa-complain /etc/apparmor.d/usr.sbin.nginx'},{desc:'Generar perfil',cmd:'sudo aa-genprof /usr/bin/programa'}],
  [{desc:'Actualizar perfil desde logs',cmd:'sudo aa-logprof'},{desc:'Desactivar un perfil',cmd:'sudo aa-disable /etc/apparmor.d/usr.sbin.nginx'}],
  [{error:'apparmor: command not found',solution:'Instala con: sudo apt install apparmor apparmor-utils'},{error:'Profile not found',solution:'Verifica el nombre en /etc/apparmor.d/. Usa aa-status para ver perfiles.'}],
  ['Empieza en modo complain para nuevos perfiles','Usa aa-logprof para refinar perfiles automáticamente','AppArmor usa rutas, es más fácil de configurar que SELinux','Desactiva AppArmor solo si es estrictamente necesario'],
  ['sec-selinux','sec-firewall-iptables','sec-pam'],
  [{q:'¿AppArmor o SELinux?',a:'AppArmor es más simple (usa rutas). SELinux es más potente pero complejo. Ubuntu usa AppArmor, RHEL/CentOS usa SELinux.'}]);

// ==========================================
// 18. SELinux
// ==========================================
add('sec-selinux','SELinux','Mandatory Access Control para Linux.',
  '<code>SELinux</code> (Security-Enhanced Linux) implementa control de acceso obligatorio (MAC). Cada proceso y archivo tiene etiquetas de seguridad que determinan qué puede hacer, más allá de los permisos tradicionales de Unix.',
  'getenforce\nsetenforce [0|1]\nsestatus',
  [{flag:'getenforce',description:'Muestra modo actual (Enforcing/Permissive/Disabled)'},{flag:'setenforce 0',description:'Cambia a Permissive (temporal)'},{flag:'setenforce 1',description:'Cambia a Enforcing'},{flag:'sestatus',description:'Muestra estado detallado'},{flag:'-Z',description:'Muestra contexto de seguridad'}],
  [{desc:'Ver estado SELinux',cmd:'getenforce'},{desc:'Cambiar a modo permisivo',cmd:'sudo setenforce 0'},{desc:'Ver contexto de un archivo',cmd:'ls -Z /var/www/html/'},{desc:'Ver contexto de un proceso',cmd:'ps auxZ | grep nginx'}],
  [{desc:'Corregir contexto de archivos',cmd:'sudo restorecon -Rv /var/www/html/'},{desc:'Cambiar contexto',cmd:'sudo chcon -t httpd_sys_content_t /var/www/custom/'},{desc:'Ver logs de AVC denegados',cmd:'sudo ausearch -m avc -ts recent'}],
  [{error:'SELinux: Permission denied despite file permissions',solution:'El contexto SELinux es incorrecto. Usa restorecon o chcon para corregir.'},{error:'Cannot setenforce: Invalid argument',solution:'SELinux puede estar deshabilitado en boot. Verifica /etc/selinux/config.'}],
  ['No deshabilites SELinux a menos que sea necesario','Usa permissive mode para debugging','restorecon restaura contextos correctos','setsebool modifica booleanos de SELinux'],
  ['sec-apparmor','sec-firewall-iptables','sec-audit-logs'],
  [{q:'¿Cómo verificar si SELinux causa un problema?',a:'Cambia a Permissive (setenforce 0) y revisa /var/log/audit/audit.log con ausearch.'}]);

// ==========================================
// 19. Audit Logs
// ==========================================
add('sec-audit-logs','Audit Logs','Sistema de auditoría del sistema (auditd).',
  'El <code>sistema de auditoría Linux</code> (auditd) registra eventos de seguridad relevantes como accesos a archivos, cambios de configuración, intentos de login y ejecución de comandos. Es esencial para cumplimiento normativo y análisis forense.',
  'auditctl [opciones]\naureport [opciones]\nausearch [opciones]',
  [{flag:'-w PATH',description:'Monitorea escrituras en una ruta'},{flag:'-p rwxa',description:'Permisos a monitorear'},{flag:'-k KEY',description:'Etiqueta para búsquedas'},{flag:'-l',description:'Lista reglas activas'},{flag:'-D',description:'Elimina todas las reglas'}],
  [{desc:'Agregar regla de auditoría',cmd:'sudo auditctl -w /etc/passwd -p wa -k password_changes'},{desc:'Buscar eventos por clave',cmd:'sudo ausearch -k password_changes'},{desc:'Reporte de login',cmd:'sudo aureport --login'},{desc:'Listar reglas activas',cmd:'sudo auditctl -l'}],
  [{desc:'Reporte completo',cmd:'sudo aureport --summary'},{desc:'Reporte de archivos auditados',cmd:'sudo aureport -f'},{desc:'Buscar eventos recientes',cmd:'sudo ausearch -ts recent'}],
  [{error:'auditd: command not found',solution:'Instala con: sudo apt install auditd (Ubuntu) o sudo yum install audit (CentOS)'},{error:'No rules',solution:'Agrega reglas con auditctl o edita /etc/audit/rules.d/audit.rules'}],
  ['Configura auditd para cumplimiento (PCI-DSS, HIPAA)','Usa claves (-k) para organizar y buscar eventos','Revisa aureport regularmente','Almacena logs en servidor centralizado para seguridad'],
  ['sec-rsyslog','sec-fail2ban','sec-selinux'],
  [{q:'¿Qué archivos debo auditar?',a:'/etc/passwd, /etc/shadow, /etc/sudoers, /var/log/auth.log, archivos de configuración crítica.'}]);

// ==========================================
// 20. rsyslog
// ==========================================
add('sec-rsyslog','rsyslog','Sistema de logging avanzado para Linux.',
  '<code>rsyslog</code> es el daemon de logging más utilizado en Linux. Recopila, procesa y almacena logs de múltiples fuentes. Soporta filtrado, reenvío a servidores remotos y múltiples formatos de salida.',
  'rsyslogd [opciones]\nlogger [opciones] mensaje',
  [{flag:'-n',description:'Modo non-interactive (daemon)'},{flag:'-c VERSION',description:'Compatibilidad con versión de configuración'},{flag:'-f FILE',description:'Archivo de configuración'},{flag:'-o FILE',description:'Archivo de salida para testing'}],
  [{desc:'Verificar estado',cmd:'sudo systemctl status rsyslog'},{desc:'Enviar mensaje de prueba',cmd:'logger "Mensaje de prueba desde el sistema"'},{desc:'Ver logs del sistema',cmd:'sudo tail -f /var/log/syslog'},{desc:'Reiniciar rsyslog',cmd:'sudo systemctl restart rsyslog'}],
  [{desc:'Configurar log remoto',cmd:'echo "*.* @@192.168.1.100:514" | sudo tee -a /etc/rsyslog.d/remote.conf'},{desc:'Filtrar logs por programa',cmd:'grep "sshd" /var/log/auth.log'},{desc:'Rotar logs con logrotate',cmd:'sudo logrotate -d /etc/logrotate.conf'}],
  [{error:'rsyslog: command not found',solution:'Instala con: sudo apt install rsyslog (usualmente viene preinstalado).'},{error:'rsyslog no arranca',solution:'Verifica la sintaxis de configuración con rsyslogd -N1.'}],
  ['Envía logs a servidor central para seguridad','Configura retención de logs según políticas','Usa plantillas para formato personalizado','Combina con logrotate para rotación automática'],
  ['sec-audit-logs','sec-fail2ban','sec-rsyslog'],
  [{q:'¿rsyslog o syslog-ng?',a:'rsyslog es el estándar de la mayoría de distribuciones. syslog-ng es alternativa con más features de routing.'}]);

// ==========================================
// 21. Password Policies
// ==========================================
add('sec-password-policy','Password Policies','Políticas de contraseñas y seguridad de cuentas.',
  'Las <code>políticas de contraseñas</code> definen reglas para la creación y mantenimiento de contraseñas seguras. Incluyen complejidad, expiración, historial y bloqueo de cuentas. Se configuran en /etc/login.defs y /etc/pam.d/.',
  '# /etc/login.defs\nPASS_MAX_DAYS   90\nPASS_MIN_DAYS    7\nPASS_MIN_LEN     12\nPASS_WARN_AGE   14',
  [{flag:'PASS_MAX_DAYS',description:'Días máximos de validez de contraseña'},{flag:'PASS_MIN_DAYS',description:'Días mínimos entre cambios'},{flag:'PASS_MIN_LEN',description:'Longitud mínima'},{flag:'PASS_WARN_AGE',description:'Días de advertencia antes de expirar'},{flag:'LOGIN_RETRIES',description:'Intentos máximos antes de bloquear'}],
  [{desc:'Ver políticas actuales',cmd:'grep PASS_ /etc/login.defs'},{desc:'Configurar expiración a 90 días',cmd:'sudo sed -i "s/PASS_MAX_DAYS.*/PASS_MAX_DAYS   90/" /etc/login.defs'},{desc:'Forzar cambio de contraseña',cmd:'sudo chage -M 90 usuario'},{desc:'Ver estado de expiración',cmd:'sudo chage -l usuario'}],
  [{desc:'Bloquear cuenta tras intentos fallidos',cmd:'echo "auth required pam_tally2.so deny=5 unlock_time=900" | sudo tee -a /etc/pam.d/common-auth'},{desc:'Configurar contraseña fuerte con pam_pwquality',cmd:'echo "password requisite pam_pwquality.so minlen=12 ucredit=-1 lcredit=-1 dcredit=-1" | sudo tee -a /etc/pam.d/common-password'}],
  [{error:'Password quality check failed',solution:'La contraseña no cumple los requisitos de complejidad. Aumenta longitud y caracteres especiales.'}],
  ['Configura mínimo 12 caracteres','Expira contraseñas cada 90 días en producción','Implementa historial para no reutilizar contraseñas','Usa pam_pwquality para complejidad'],
  ['sec-pam','sec-passwd','sec-useradd'],
  [{q:'¿Cuál es una contraseña segura?',a:'Mínimo 12 caracteres, combinando mayúsculas, minúsculas, números y símbolos. Usa frases de contraseña largas.'}]);

// ==========================================
// 22. PAM Authentication
// ==========================================
add('sec-pam','PAM Authentication','Framework modular de autenticación.',
  '<code>PAM</code> (Pluggable Authentication Modules) es el framework de autenticación de Linux. Gestiona login, contraseñas, sesiones y límites de recursos de forma modular, permitiendo configurar políticas de seguridad flexibles.',
  '# Configuración en /etc/pam.d/\ntype control module [options]',
  [{flag:'auth',description:'Verifica identidad (contraseña, clave)'},{flag:'account',description:'Verifica si la cuenta es válida'},{flag:'password',description:'Gestiona cambio de contraseña'},{flag:'session',description:'Gestiona apertura/cierre de sesión'},{flag:'required',description:'Módulo requerido, falla si no pasa'},{flag:'sufficient',description:'Si pasa, no necesita más módulos'},{flag:'requisite',description:'Fall inmediatamente si falla'}],
  [{desc:'Ver módulos PAM activos',cmd:'cat /etc/pam.d/common-auth'},{desc:'Bloquear tras 5 intentos fallidos',cmd:'echo "auth required pam_tally2.so deny=5 unlock_time=900" | sudo tee -a /etc/pam.d/common-auth'},{desc:'Configurar contraseña fuerte',cmd:'echo "password requisite pam_pwquality.so retry=3 minlen=12" | sudo tee -a /etc/pam.d/common-password'}],
  [{desc:'Habilitar MFA con Google Authenticator',cmd:'sudo apt install libpam-google-authenticator && google-authenticator'},{desc:'Configurar límite de sesiones',cmd:'echo "session required pam_limits.so" | sudo tee -a /etc/pam.d/sshd'}],
  [{error:'pam: module not found',solution:'Instala el módulo PAM necesario. Verifica con dpkg -l | grep pam.'}],
  ['Modifica /etc/pam.d/ con cuidado, un error puede bloquear el acceso','Siempre ten consola física de respaldo al modificar PAM','Usa pam_tally2 para bloqueo por intentos fallidos','Testea cambios con login en otra terminal'],
  ['sec-passwd','sec-ssh-keys','sec-useradd'],
  [{q:'¿Cómo habilitar autenticación de dos factores?',a:'Instala libpam-google-authenticator y agrega auth required pam_google_authenticator.so a /etc/pam.d/sshd.'}]);

// ==========================================
// 23. TCP Wrappers
// ==========================================
add('sec-tcpwrappers','TCP Wrappers','Control de acceso a servicios basado en red.',
  '<code>TCP Wrappers</code> proporciona control de acceso a servicios de red que usan libwrap. Permite permitir o denegar conexiones basándose en IP, hostname o dominio, actuando como una capa adicional de seguridad.',
  '# /etc/hosts.allow y /etc/hosts.deny\nsshd: 192.168.1.0/24\nvsftpd: ALL',
  [{flag:'hosts.allow',description:'Lista de hosts permitidos (se evalúa primero)'},{flag:'hosts.deny',description:'Lista de hosts denegados'},{flag:'ALL',description:'Coincide con todos los hosts'},{flag:'PARANOID',description:'Rechaza hosts sin resolución DNS inversa'}],
  [{desc:'Permitir SSH solo a subred local',cmd:'echo "sshd: 192.168.1.0/24" | sudo tee /etc/hosts.allow'},{desc:'Denegar todos por defecto',cmd:'echo "ALL: ALL" | sudo tee /etc/hosts.deny'},{desc:'Permitir FTP a un host específico',cmd:'echo "vsftpd: 10.0.0.5" | sudo tee -a /etc/hosts.allow'}],
  [{desc:'Denegar todos excepto una subred',cmd:'echo "ALL: 192.168.1.0/24" > /etc/hosts.allow && echo "ALL: ALL" > /etc/hosts.deny'},{desc:'Verificar si un servicio usa wrappers',cmd:'ldd /usr/sbin/sshd | grep libwrap'}],
  [{error:'TCP Wrappers no afecta a todos los servicios',solution:'Solo funciona con servicios compilados con libwrap. Verifica con ldd.'}],
  ['Complementa firewall, no lo reemplaza','Úsalo para servicios legacy que no soportan firewall a nivel de aplicación','hosts.allow tiene prioridad sobre hosts.deny','No todos los servicios modernos usan TCP Wrappers'],
  ['sec-firewall-iptables','sec-fail2ban','sec-ssh-config'],
  [{q:'¿TCP Wrappers o firewall?',a:'Firewall es más potente y trabaja a nivel de kernel. TCP Wrappers es una capa adicional a nivel de aplicación.'}]);

// ==========================================
// 24. Nmap Scanning
// ==========================================
add('sec-nmap-scan','Nmap Scanning','Escaneo de redes y descubrimiento de servicios.',
  '<code>Nmap</code> (Network Mapper) es la herramienta estándar para descubrimiento de red y auditoría de seguridad. Permite escanear puertos, detectar servicios, identificar sistemas operativos y descubrir vulnerabilidades.',
  'nmap [opciones] objetivo',
  [{flag:'-sS',description:'Escaneo SYN (stealth, requiere root)'},{flag:'-sT',description:'Escaneo TCP completo'},{flag:'-sU',description:'Escaneo UDP'},{flag:'-p PORTS',description:'Puertos específicos (1-1000, -p- para todos)'},{flag:'-O',description:'Detecta sistema operativo'},{flag:'-sV',description:'Detecta versión de servicios'},{flag:'-A',description:'Escaneo agresivo (OS + version + scripts + traceroute)'},{flag:'-T0 a -T5',description:'Velocidad del escaneo (0=lento, 5=rápido)'},{flag:'-oN',description:'Salida en formato normal'},{flag:'-oX',description:'Salida en XML'}],
  [{desc:'Escaneo rápido de puertos comunes',cmd:'nmap 192.168.1.1'},{desc:'Escaneo completo de todos los puertos',cmd:'nmap -p- 192.168.1.1'},{desc:'Detectar servicios y versiones',cmd:'nmap -sV 192.168.1.1'},{desc:'Escaneo stealth SYN',cmd:'sudo nmap -sS 192.168.1.0/24'}],
  [{desc:'Escaneo agresivo completo',cmd:'sudo nmap -A -T4 192.168.1.1'},{desc:'Escaneo UDP (lento)',cmd:'sudo nmap -sU --top-ports 100 192.168.1.1'},{desc:'Escaneo con scripts de vulnerabilidades',cmd:'nmap --script vuln 192.168.1.1'}],
  [{error:'You requested a scan type which requires root privileges',solution:'Escaneos SYN (-sS) y UDP requieren root. Usa sudo o el escaneo TCP (-sT).'},{error:'No hosts up',solution:'El host puede estar bloqueando ping. Usa -Pn para saltar descubrimiento.'}],
  ['Usa -T4 para escaneos más rápidos en redes internas','Nmap solo puede escanear redes a las que tienes acceso','Guarda resultados con -oX para análisis posterior','Combina con scripts NSE para funcionalidad extendida'],
  ['sec-nmap-aggressive','sec-nmap-scripts','sec-netcat-listen'],
  [{q:'¿Qué es un escaneo SYN?',a:'Envía SYN pero no completa el handshake TCP (no envía ACK). Es más rápido y menos detectable que un escaneo completo.'}]);

// ==========================================
// 25. whois
// ==========================================
add('sec-whois','whois','Consulta de información de dominios y direcciones IP.',
  '<code>whois</code> consulta la base de datos WHOIS para obtener información de registro de dominios, bloques de IP y autonomous systems. Es fundamental para reconocimiento y OSINT.',
  'whois [opciones] dominio/IP',
  [{flag:'-h HOST',description:'Servidor WHOIS específico'},{flag:'-p PORT',description:'Puerto del servidor'},{flag:'-a',description:'Busca en todos los servidores'}],
  [{desc:'Consultar dominio',cmd:'whois ejemplo.com'},{desc:'Consultar IP',cmd:'whois 8.8.8.8'},{desc:'Consultar bloque CIDR',cmd:'whois 192.168.0.0/16'}],
  [{desc:'Guardar resultado',cmd:'whois ejemplo.com > whois_ejemplo.txt'},{desc:'Buscar en servidor específico',cmd:'whois -h whois.arin.net 8.8.8.8'}],
  [{error:'whois: command not found',solution:'Instala con: sudo apt install whois (Ubuntu) o sudo yum install whois (CentOS)'},{error:'No match for dominio',solution:'El dominio no existe o no está registrado.'}],
  ['whois es el primer paso en reconocimiento de seguridad','La información puede estar protegida por privacidad de registrador','Útil para identificar propietarios de IPs maliciosas','Complementa con nslookup y dig para DNS'],
  ['sec-dig-nslookup','sec-osint','sec-nmap-scan'],
  [{q:'¿Qué información obtengo con whois?',a:'Registrante, fechas de registro/expiración, servidores DNS, contactos y rango de IPs asociado.'}]);

// ==========================================
// 26. dig / nslookup
// ==========================================
add('sec-dig-nslookup','dig / nslookup','Consulta de registros DNS.',
  '<code>dig</code> y <code>nslookup</code> son herramientas para consultar el Sistema de Nombres de Dominio (DNS). dig es más detallada y flexible, nslookup es más simple. Ambas son esenciales para diagnóstico de red y seguridad.',
  'dig [opciones] dominio [tipo]\nnslookup dominio',
  [{flag:'A',description:'Registro de dirección IPv4'},{flag:'AAAA',description:'Registro de dirección IPv6'},{flag:'MX',description:'Registro de correo'},{flag:'NS',description:'Registro de nameserver'},{flag:'TXT',description:'Registros de texto (SPF, DKIM)'},{flag:'CNAME',description:'Registro canónico'},{flag:'+short',description:'Salida breve (dig)'},{flag:'-x IP',description:'DNS inverso (resuelve IP a nombre)'}],
  [{desc:'Consultar registro A',cmd:'dig ejemplo.com A'},{desc:'Consulta breve',cmd:'dig +short ejemplo.com'},{desc:'Consultar MX',cmd:'dig ejemplo.com MX'},{desc:'DNS inverso',cmd:'dig -x 8.8.8.8'}],
  [{desc:'Consultar desde servidor específico',cmd:'dig @8.8.8.8 ejemplo.com'},{desc:'Ver toda la cadena de respuesta',cmd:'dig +trace ejemplo.com'},{desc:'Verificar registros SPF',cmd:'dig ejemplo.com TXT | grep spf'}],
  [{error:'dig: command not found',solution:'Instala con: sudo apt install dnsutils (Ubuntu) o sudo yum install bind-utils (CentOS)'},{error:'connection timed out; no servers could be reached',solution:'Verifica tu configuración DNS y conexión de red.'}],
  ['dig es más potente que nslookup para análisis detallado','Usa dig +trace para ver la resolución completa','Consulta TXT para verificar configuración email (SPF, DKIM)','dnsdig es útil para auditoría de configuración DNS'],
  ['sec-whois','sec-nmap-scan','sec-osint'],
  [{q:'¿dig o nslookup?',a:'dig es más detallado y flexible. nslookup es más simple y está disponible en más sistemas (Windows incluido).'}]);

// ==========================================
// 27. Wireshark (tshark)
// ==========================================
add('sec-wireshark','Wireshark (tshark)','Analizador de paquetes de red.',
  '<code>Wireshark</code> es el analizador de paquetes más popular del mundo. <code>tshark</code> es su versión de línea de comandos. Permite capturar y analizar tráfico de red en tiempo real, esencial para diagnóstico y seguridad.',
  'tshark [opciones]\nwireshark',
  [{flag:'-i INTERFAZ',description:'Interfaz de captura'},{flag:'-f FILTRO',description:'Filtro de captura (BPF)'},{flag:'-Y FILTRO',description:'Filtro de visualización (display)'},{flag:'-c N',description:'Captura N paquetes y para'},{flag:'-w FILE',description:'Guarda captura en archivo pcap'},{flag:'-r FILE',description:'Lee archivo pcap'},{flag:'-X',description:'Mostrar contenido hexadecimal'}],
  [{desc:'Capturar en interfaz',cmd:'sudo tshark -i eth0'},{desc:'Capturar 100 paquetes',cmd:'sudo tshark -i eth0 -c 100'},{desc:'Filtrar tráfico HTTP',cmd:'sudo tshark -i eth0 -f "tcp port 80"'},{desc:'Guardar captura',cmd:'sudo tshark -i eth0 -w captura.pcap'}],
  [{desc:'Leer captura guardada',cmd:'tshark -r captura.pcap'},{desc:'Filtrar por IP origen',cmd:'sudo tshark -i eth0 -Y "ip.src == 192.168.1.100"'},{desc:'Mostrar solo DNS',cmd:'sudo tshark -i eth0 -Y "dns"'},{desc:'Analizar tráfico cifrado',cmd:'sudo tshark -i eth0 -Y "tls.handshake" -T fields -e tls.handshake.type'}],
  [{error:'tshark: command not found',solution:'Instala con: sudo apt install tshark (Ubuntu) o sudo yum install wireshark-cli (CentOS)'},{error:'Permission denied',solution:'Necesitas sudo para capturar tráfico de red.'}],
  ['Combina tshark con grep/awk para análisis programático','Los filtros BPF son más rápidos que los filtros display','Guarda capturas para análisis posterior','tshark es ideal para servidores sin interfaz gráfica'],
  ['sec-tcpdump','sec-netcat-listen','sec-nmap-scan'],
  [{q:'¿Wireshark o tshark?',a:'Wireshark tiene GUI, mejor para análisis visual. tshark es CLI, ideal para servidores y scripts automatizados.'}]);

// ==========================================
// 28. tcpdump
// ==========================================
add('sec-tcpdump','tcpdump','Captura y análisis de tráfico de red en CLI.',
  '<code>tcpdump</code> es la herramienta de captura de paquetes más extendida en Linux. Permite filtrar tráfico con expresiones BPF y es esencial para diagnóstico de red y seguridad en servidores.',
  'tcpdump [opciones] [filtro]',
  [{flag:'-i INTERFAZ',description:'Interfaz de captura'},{flag:'-n',description:'No resuelve nombres DNS'},{flag:'-nn',description:'No resuelve nombres ni puertos'},{flag:'-w FILE',description:'Guarda en archivo pcap'},{flag:'-r FILE',description:'Lee archivo pcap'},{flag:'-c N',description:'Captura N paquetes'},{flag:'-s 0',description:'Captura paquetes completos (no truncados)'},{flag:'-X',description:'Muestra contenido hexadecimal y ASCII'}],
  [{desc:'Capturar tráfico',cmd:'sudo tcpdump -i eth0'},{desc:'Capturar sin DNS',cmd:'sudo tcpdump -i eth0 -nn'},{desc:'Filtrar por puerto',cmd:'sudo tcpdump -i eth0 port 80'},{desc:'Guardar en archivo',cmd:'sudo tcpdump -i eth0 -w captura.pcap -c 1000'}],
  [{desc:'Filtrar por IP',cmd:'sudo tcpdump -i eth0 host 192.168.1.100'},{desc:'Ver contenido HTTP',cmd:'sudo tcpdump -i eth0 -A port 80'},{desc:'Tráfico TCP SYN',cmd:'sudo tcpdump -i eth0 "tcp[tcpflags] & tcp-syn != 0"'},{desc:'Leer archivo guardado',cmd:'tcpdump -r captura.pcap -nn'}],
  [{error:'tcpdump: command not found',solution:'Instala con: sudo apt install tcpdump (Ubuntu) o sudo yum install tcpdump (CentOS)'},{error:'Permission denied',solution:'Necesitas sudo para capturar tráfico.'}],
  ['tcpdump es preinstalado en la mayoría de distribuciones','Combina con -nn para evitar resolución DNS lenta','Usa -w para guardar y analizar después con Wireshark','Las expresiones BPF son potentes y rápidas'],
  ['sec-wireshark','sec-netcat-listen','sec-nmap-scan'],
  [{q:'¿tcpdump o Wireshark?',a:'tcpdump es CLI, ideal para servidores y scripts. Wireshark es GUI, mejor para análisis visual interactivo.'}]);

// ==========================================
// 29. netcat Listening
// ==========================================
add('sec-netcat-listen','netcat Listening','Herramienta de red para lectura/escritura de conexiones.',
  '<code>netcat</code> (nc) es el "cuchillo suizo" de la red. Permite crear conexiones TCP/UDP, escuchar puertos, transferir archivos y interactuar con servicios de red. Es esencial para testing, debugging y pentesting.',
  'nc [opciones] host puerto',
  [{flag:'-l',description:'Modo escucha (listen)'},{flag:'-p PORT',description:'Puerto específico'},{flag:'-v',description:'Verbose'},{flag:'-n',description:'No resuelve DNS'},{flag:'-u',description:'UDP en vez de TCP'},{flag:'-e CMD',description:'Ejecuta comando en conexión (si está soportado)'},{flag:'-z',description:'Modo zero-I/O (solo escanear puertos)'}],
  [{desc:'Escuchar en puerto',cmd:'nc -lvp 4444'},{desc:'Conectar a servidor',cmd:'nc 192.168.1.100 80'},{desc:'Escanear puertos',cmd:'nc -zv 192.168.1.100 1-1000'},{desc:'Transferir archivo',cmd:'nc -l 4444 > archivo_recibido.txt'}],
  [{desc:'Enviar archivo',cmd:'cat archivo.txt | nc -l 4444'},{desc:'Chat entre dos máquinas',cmd:'Máquina 1: nc -lvp 4444 | Máquina 2: nc host 4444'},{desc:'Servidor HTTP simple',cmd:'while true; do echo -e "HTTP/1.1 200 OK\\n\\nHello" | nc -l -p 8080; done'}],
  [{error:'nc: command not found',solution:'Instala con: sudo apt install netcat (Ubuntu) o sudo yum install nmap-ncat (CentOS). La versión de nmap es ncat.'}],
  ['netcat es esencial para testing de red','nc -l puede exponer el sistema si se usa sin cuidado','ncat (de nmap) es más moderno y seguro','Úsalo para verificar conectividad antes de configurar firewalls'],
  ['sec-netcat-listen','sec-tcpdump','sec-reverse-shell'],
  [{q:'¿netcat y seguridad?',a:'netcat puede ser usado tanto para testing legítimo como por atacantes. Asegúrate de que no haya netcat en producción expuesto.'}]);

// ==========================================
// 30. rsync Security
// ==========================================
add('sec-rsync-secure','rsync Security','Sincronización segura de archivos con rsync.',
  '<code>rsync</code> con opciones de seguridad permite sincronizar archivos entre servidores manteniendo integridad y confidencialidad. A través de SSH, rsync cifra tanto los datos como los comandos ejecutados remotamente.',
  'rsync [opciones] origen destino',
  [{flag:'-a',description:'Modo archivo (preserva todo)'},{flag:'-z',description:'Comprime datos durante transferencia'},{flag:'-e ssh',description:'Usa SSH como transporte'},{flag:'--delete',description:'Elimina archivos que no existen en destino'},{flag:'--exclude',description:'Excluye patrones'},{flag:'--checksum',description:'Usa checksum en vez de timestamp'},{flag:'--partial',description:'Mantiene archivos parciales (reanudable)'},{flag:'-P',description:'Progreso + partial'}],
  [{desc:'Backup seguro por SSH',cmd:'rsync -avzP -e ssh /datos/ user@backup:/backup/'},{desc:'Sync con eliminación',cmd:'rsync -avz --delete -e ssh /www/ user@server:/www/'},{desc:'Excluir archivos',cmd:'rsync -avz -e ssh --exclude={"*.log",".git"} src/ dest/'},{desc:'Dry run (simulación)',cmd:'rsync -avzn -e ssh /datos/ user@backup:/backup/'}],
  [{desc:'Múltiples exclusiones',cmd:'rsync -avz -e ssh --exclude-from=exclusiones.txt /datos/ dest/'},{desc:'Usar clave específica',cmd:'rsync -avz -e "ssh -i /ruta/clave.pem" /datos/ user@server:/backup/'}],
  [{error:'rsync: failed to connect: Connection refused',solution:'Verifica que rsync esté instalado y ejecutándose en el servidor remoto.'},{error:'Permission denied (publickey)',solution:'Verifica permisos de claves SSH y que ssh-copy-id fue ejecutado.'}],
  ['Siempre usa SSH como transporte para rsync','Guarda claves privadas con permisos 600','Usa --delete con precaución','Configura exclusiones para no sincronizar archivos temporales'],
  ['sec-ssh-keys','sec-backup-security','sec-curl-security'],
  [{q:'¿Cómo sincronizar de forma segura?',a:'Usa rsync -avzP -e ssh para sincronizar datos cifrados entre servidores con autenticación por claves.'}]);

// ==========================================
// 31. curl Security Headers
// ==========================================
add('sec-curl-security','curl Security Headers','Verificación de cabeceras de seguridad HTTP.',
  '<code>curl</code> permite inspeccionar las cabeceras HTTP de seguridad de un sitio web. Cabeceras como Content-Security-Policy, X-Frame-Options y Strict-Transport-Security son cruciales para la seguridad web.',
  'curl -I [opciones] URL',
  [{flag:'-I',description:'Solo muestra cabeceras (HEAD)'},{flag:'-s',description:'Modo silencioso'},{flag:'-k',description:'Ignora certificados SSL'},{flag:'-o /dev/null',description:'Oculta salida del body'},{flag:'-w',description:'Formato de salida personalizado'}],
  [{desc:'Ver cabeceras HTTP',cmd:'curl -I https://ejemplo.com'},{desc:'Solo cabeceras HTTPS',cmd:'curl -sI https://ejemplo.com'},{desc:'Verificar HSTS',cmd:'curl -sI https://ejemplo.com | grep -i strict-transport'},{desc:'Verificar CSP',cmd:'curl -sI https://ejemplo.com | grep -i content-security-policy'}],
  [{desc:'Auditar todas las cabeceras de seguridad',cmd:'curl -sI https://ejemplo.com | grep -iE "(strict|csp|x-frame|x-content|x-xss|permissions|referrer|feature)"'},{desc:'Verificar certificado SSL',cmd:'curl -v https://ejemplo.com 2>&1 | grep -i "subject:\\|issuer:\\|expire"'},{desc:'Comparar HTTP vs HTTPS',cmd:'curl -sI http://ejemplo.com | head -5 && curl -sI https://ejemplo.com | head -5'}],
  [{error:'curl: (60) SSL certificate problem',solution:'El certificado no es válido. Para testing usa -k (no recomendado en producción).'},{error:'curl: (7) Failed to connect',solution:'Verifica la URL y tu conexión de red.'}],
  ['Verifica siempre que HSTS esté habilitado','Content-Security-Policy protege contra XSS','X-Frame-Options previene clickjacking','Copia todas las cabeceras con curl -D- para análisis completo'],
  ['sec-ssl-tls','sec-certificate','sec-letsencrypt'],
  [{q:'¿Qué cabeceras de seguridad debo verificar?',a:'HSTS, CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy y Permissions-Policy.'}]);

// ==========================================
// 32. Certificate Management
// ==========================================
add('sec-certificate','Certificate Management','Gestión de certificados digitales SSL/TLS.',
  'La <code>gestión de certificados</code> digitales es crucial para la seguridad web. Incluye creación, instalación, renovación y monitoreo de certificados SSL/TLS. Un certificado expuesto o mal configurado puede comprometer toda la seguridad del sitio.',
  'openssl [comando] certificado',
  [{flag:'x509',description:'Operaciones con certificados X.509'},{flag:'-noout',description:'No imprime el certificado codificado'},{flag:'-text',description:'Muestra información detallada'},{flag:'-dates',description:'Solo muestra fechas de validez'},{flag:'-subject',description:'Muestra el sujeto del certificado'},{flag:'-issuer',description:'Muestra el emisor'}],
  [{desc:'Ver información del certificado',cmd:'openssl x509 -in cert.pem -text -noout'},{desc:'Ver fechas de expiración',cmd:'openssl x509 -in cert.pem -noout -dates'},{desc:'Verificar contra una clave',cmd:'openssl x509 -in cert.pem -noout -modulus | diff - <(openssl rsa -in key.pem -noout -modulus)'}],
  [{desc:'Verificar cadena de certificados',cmd:'openssl verify -CAfile chain.pem cert.pem'},{desc:'Verificar certificado de servidor remoto',cmd:'echo | openssl s_client -connect ejemplo.com:443 2>/dev/null | openssl x509 -noout -dates'},{desc:'Generar certificado autofirmado',cmd:'openssl req -x509 -newkey rsa:4096 -keyout key.pem -out cert.pem -days 365 -nodes'}],
  [{error:'certificate has expired',solution:'Renueva el certificado. Si es autofirmado, genera uno nuevo.'},{error:'verify error:num=20',solution:'El certificado no está en la cadena de confianza. Instala el certificado CA intermedio.'}],
  ['Monitorea expiración de certificados regularmente','Usa Let\'s Encrypt para certificados gratuitos en producción','Nunca guardes claves privadas en repositorios','Implementa renovación automática de certificados'],
  ['sec-ssl-tls','sec-letsencrypt','sec-openssl'],
  [{q:'¿Cómo verificar si un certificado es válido?',a:'openssl x509 -in cert.pem -noout -dates para ver fechas y openssl s_client para verificar cadena de confianza.'}]);

// ==========================================
// 33. Let's Encrypt
// ==========================================
add('sec-letsencrypt',"Let's Encrypt",'Certificados SSL/TLS gratuitos y automáticos.',
  "<code>Let's Encrypt</code> es una Autoridad de Certificados que ofrece certificados SSL/TLS gratuitos. La herramienta <code>certbot</code> automatiza la obtención, instalación y renovación de certificados.",
  'certbot [opciones]',
  [{flag:'certonly',description:'Obtiene certificado sin instalar'},{flag:'--nginx',description:'Configura automáticamente Nginx'},{flag:'--apache',description:'Configura automáticamente Apache'},{flag:'--standalone',description:'Ejecuta servidor web temporal'},{flag:'-d DOMINIO',description:'Dominio para el certificado'},{flag:'--expand',description:'Expande certificado existente'},{flag:'--dry-run',description:'Simula renovación sin cambios'},{flag:'renew',description:'Renueva certificados próximos a expirar'}],
  [{desc:'Obtener certificado',cmd:'sudo certbot --nginx -d ejemplo.com -d www.ejemplo.com'},{desc:'Solo obtener certificado',cmd:'sudo certbot certonly --standalone -d ejemplo.com'},{desc:'Renovar certificados',cmd:'sudo certbot renew'},{desc:'Simular renovación',cmd:'sudo certbot renew --dry-run'}],
  [{desc:'Ver certificados',cmd:'sudo certbot certificates'},{desc:'Revocar certificado',cmd:'sudo certbot revoke --cert-name ejemplo.com'},{desc:'Agregar dominio',cmd:'sudo certbot --expand -d ejemplo.com -d www.ejemplo.com -d api.ejemplo.com'}],
  [{error:'certbot: command not found',solution:'Instala con: sudo apt install certbot python3-certbot-nginx (Ubuntu)'},{error:'Challenge failed',solution:'Verifica que el puerto 80 esté abierto y el DNS apunte al servidor.'}],
  ["Renueva automáticamente con cron: sudo certbot renew --quiet", 'Verifica renovación con --dry-run regularmente', 'Let\'s Encrypt tiene rate limits: no solicites demasiados certificados', 'Usa certbot plugins para Nginx o Apache'],
  ['sec-ssl-tls','sec-certificate','sec-nginx'],
  [{q:'¿Qué tan seguros son los certificados de Let\'s Encrypt?',a:'Son tan seguros como certificados pagados. Usan RSA 2048 o ECDSA, y son validados por la Autoridad de Certificados Let\'s Encrypt.'}]);

// ==========================================
// 34. HashiCorp Vault
// ==========================================
add('sec-vault','HashiCorp Vault','Gestión segura de secretos y datos sensibles.',
  '<code>HashiCorp Vault</code> es una herramienta para gestionar secretos, claves de cifrado y credenciales de forma segura. Proporciona acceso controlado a secretos con auditoría completa, renovación automática y políticas de acceso detalladas.',
  'vault [command] [options]',
  [{flag:'server',description:'Inicia el servidor Vault'},{flag:'status',description:'Muestra estado del servidor'},{flag:'seal / unseal',description:'Sella/desella el Vault'},{flag:'login',description:'Inicia sesión (autenticación)'},{flag:'kv get',description:'Obtiene un secreto'},{flag:'kv put',description:'Almacena un secreto'},{flag:'policy',description:'Gestiona políticas de acceso'},{flag:'audit',description:'Gestiona logs de auditoría'}],
  [{desc:'Verificar estado',cmd:'vault status'},{desc:'Almacenar secreto',cmd:'vault kv put secret/mi-app db_password=secreto123'},{desc:'Leer secreto',cmd:'vault kv get secret/mi-app'},{desc:'Leer solo valor',cmd:'vault kv get -field=password secret/mi-app'}],
  [{desc:'Listar secretos',cmd:'vault kv list secret/'},{desc:'Eliminar secreto',cmd:'vault kv metadata delete secret/mi-app'},{desc:'Ver auditoría',cmd:'vault audit list'}],
  [{error:'vault: command not found',solution:'Instala desde: https://developer.hashicorp.com/vault/install'},{error:'Vault is sealed',solution:'Desella con vault unseal usando las claves de unseal.'}],
  ['Nunca almacenes secretos en código fuente','Usa Vault para rotación automática de credenciales','Implementa políticas de acceso mínimas','Audita todos los accesos a secretos'],
  ['sec-kms','sec-file-encryption','sec-useradd'],
  [{q:'¿Vault o variables de entorno?',a:'Vault es más seguro: cifra secretos, controla acceso y audita. Variables de entorno son más simples pero menos seguras.'}]);

// ==========================================
// 35. Key Management (KMS)
// ==========================================
add('sec-kms','Key Management','Gestión de claves criptográficas.',
  'La <code>gestión de claves</code> criptográficas (KMS) es fundamental para la seguridad de datos. Implica la creación, distribución, rotación, almacenamiento y destrucción de claves de cifrado de forma segura.',
  '# AWS KMS\naws kms [comando] [opciones]\n# GCP KMS\ngcloud kms [comando]',
  [{flag:'create-key',description:'Crea una nueva clave KMS'},{flag:'encrypt',description:'Cifra datos con una clave'},{flag:'decrypt',description:'Descifra datos'},{flag:'enable / disable',description:'Activa/desactiva una clave'},{flag:'create-alias',description:'Crea un alias para la clave'},{flag:'schedule-key-deletion',description:'Programa eliminación de clave'}],
  [{desc:'Listar claves KMS (AWS)',cmd:'aws kms list-keys'},{desc:'Cifrar dato',cmd:'aws kms encrypt --key-id alias/mi-key --plaintext "dato secreto"'},{desc:'Descifrar dato',cmd:'aws kms decrypt --ciphertext-blob fileb://dato_cifrado.bin'},{desc:'Crear clave (AWS)',cmd:'aws kms create-key --description "Clave para mi-app"'}],
  [{desc:'Crear alias',cmd:'aws kms create-alias --alias-name alias/mi-app --target-key-id key-id'},{desc:'Rotar clave',cmd:'aws kms enable-key-rotation --key-id key-id'},{desc:'Ver políticas de clave',cmd:'aws kms get-key-policy --key-id key-id --policy-name default'}],
  [{error:'AccessDenied',solution:'Verifica que tu IAM tiene permisos kms:Encrypt, kms:Decrypt, etc.'}],
  ['Implementa rotación automática de claves','Usa claves diferentes por entorno (dev/staging/prod)','Almacena claves en HSM para máxima seguridad','Registra y audita todo uso de claves KMS'],
  ['sec-vault','sec-file-encryption','sec-disk-encryption'],
  [{q:'¿Qué es KMS?',a:'Key Management Service es un servicio que gestiona claves criptográficas de forma segura, generalmente en hardware dedicado (HSM).'}]);

// ==========================================
// 36. File Encryption
// ==========================================
add('sec-file-encryption','File Encryption','Cifrado de archivos individuales.',
  'El <code>cifrado de archivos</code> protege el contenido de archivos individuales usando algoritmos criptográficos. Herramientas como GPG, OpenSSL y eCryptfs permiten cifrar archivos con claves o contraseñas.',
  'gpg -c archivo\ngpg -e -r email archivo\nopenssl enc -aes-256-cbc -in archivo -out archivo.enc',
  [{flag:'-c',description:'Cifrado simétrico (contraseña)'},{flag:'-e',description:'Cifrado asimétrico (clave pública)'},{flag:'-d',description:'Descifrar'},{flag:'-aes-256-cbc',description:'Algoritmo AES-256'},{flag:'-pbkdf2',description:'Derivación de clave segura (OpenSSL)'},{flag:'-salt',description:'Agrega salt al cifrado'}],
  [{desc:'Cifrar con contraseña (GPG)',cmd:'gpg -c documento.txt'},{desc:'Descifrar (GPG)',cmd:'gpg -d documento.txt.gpg'},{desc:'Cifrar con AES-256 (OpenSSL)',cmd:'openssl enc -aes-256-cbc -pbkdf2 -salt -in archivo.txt -out archivo.enc'},{desc:'Descifrar AES-256',cmd:'openssl enc -d -aes-256-cbc -pbkdf2 -in archivo.enc -out archivo.txt'}],
  [{desc:'Cifrar para destinatario específico',cmd:'gpg -e -r destinat@email.com documento.txt'},{desc:'Cifrar directorio completo',cmd:'tar czf - directorio/ | gpg -c > directorio.tar.gz.gpg'},{desc:'Cifrar con clave simétrica',cmd:'openssl enc -aes-256-cbc -salt -pbkdf2 -in secreto.txt -out secreto.enc -pass file:clave.txt'}],
  [{error:'gpg: encryption failed: No such user',solution:'La clave del destinatario no está en tu keyring.'},{error:'openssl: bad magic number',solution:'Archivo corrupto o no cifrado. Verifica la extensión y el algoritmo.'}],
  ['Usa AES-256 con PBKDF2 para cifrado local','GPG asimétrico para compartir archivos seguros','Nunca almacenes contraseñas de cifrado en texto plano','Cifra backups antes de almacenarlos'],
  ['sec-gpg','sec-disk-encryption','sec-backup-security'],
  [{q:'¿GPG o OpenSSL para cifrar?',a:'GPG es mejor para compartir archivos (asimétrico). OpenSSL es mejor para cifrado local y scripts automatizados.'}]);

// ==========================================
// 37. Full Disk Encryption
// ==========================================
add('sec-disk-encryption','Full Disk Encryption','Cifrado completo de discos duros.',
  'El <code>cifrado completo de disco</code> (FDE) protege todos los datos del disco duro cifrándolos. Utiliza LUKS en Linux para cifrar particiones completas, protegiendo datos incluso si el dispositivo es robado.',
  'cryptsetup [opciones] acción dispositivo',
  [{flag:'luksFormat',description:'Formatea una partición con LUKS'},{flag:'luksOpen',description:'Abre una partición LUKS'},{flag:'luksClose',description:'Cierra una partición LUKS'},{flag:'luksDump',description:'Muestra información LUKS'},{flag:'--type luks2',description:'Usa LUKS2 (más moderno)'},{flag:'--cipher aes-xts-plain64',description:'Algoritmo de cifrado'},{flag:'--hash sha512',description:'Algoritmo de hash'},{flag:'--iter-time',description:'Tiempo de derivación en ms'}],
  [{desc:'Formatear partición con LUKS',cmd:'sudo cryptsetup luksFormat /dev/sdb1'},{desc:'Abrir partición LUKS',cmd:'sudo cryptsetup luksOpen /dev/sdb1 mi_volumen'},{desc:'Crear filesystem',cmd:'sudo mkfs.ext4 /dev/mapper/mi_volumen'},{desc:'Cerrar partición',cmd:'sudo cryptsetup luksClose mi_volumen'}],
  [{desc:'Ver información LUKS',cmd:'sudo cryptsetup luksDump /dev/sdb1'},{desc:'Agregar contraseña adicional',cmd:'sudo cryptsetup luksAddKey /dev/sdb1'},{desc:'Eliminar contraseña',cmd:'sudo cryptsetup luksRemoveKey /dev/sdb1'}],
  [{error:'Device not a LUKS device',solution:'La partición no está formateada con LUKS. Usa cryptsetup luksFormat.'}],
  ['Haz backup de la cabecera LUKS con luksHeaderBackup','Usa LUKS2 con argon2id para mejor seguridad','Almacena contraseñas LUKS en gestor de secretos','Prueba antes de cifrar datos importantes'],
  ['sec-file-encryption','sec-backup-security','sec-vault'],
  [{q:'¿LUKS1 o LUKS2?',a:'LUKS2 es más moderno: soporta más claves, mejor hash (argon2) y es más resiliente. Usa LUKS2 para nuevos volúmenes.'}]);

// ==========================================
// 38. Secure Backups
// ==========================================
add('sec-backup-security','Secure Backups','Estrategias de respaldo seguro de datos.',
  'Los <code>backups seguros</code> combinan estrategias de respaldo con medidas de seguridad: cifrado, verificación de integridad, almacenamiento offsite y acceso restringido. Un backup sin cifrado puede ser una vulnerabilidad de seguridad.',
  'rsync -avzP -e ssh origen/ destino/\ngpg -c backup.tar.gz\nsha256sum backup.tar.gz.gpg',
  [{flag:'-a',description:'Modo archivo (rsync)'},{flag:'-z',description:'Comprimir (rsync)'},{flag:'--backup',description:'Crea copia de seguridad de archivos modificados'},{flag:'--backup-dir',description:'Directorio para backups incrementales'},{flag:'--delete',description:'Elimina archivos obsoletos'}],
  [{desc:'Backup por SSH',cmd:'rsync -avzP -e ssh /datos/ user@backup:/backup/'},{desc:'Cifrar backup',cmd:'tar czf - /datos | gpg -c > backup.tar.gz.gpg'},{desc:'Verificar integridad',cmd:'sha256sum backup.tar.gz.gpg > checksum.txt'},{desc:'Backup incremental',cmd:'rsync -avz --backup --backup-dir=/backup/incr/ /datos/ /backup/full/'}],
  [{desc:'Backup automático con cron',cmd:'echo "0 2 * * * rsync -avz -e ssh /datos/ user@backup:/backup/" | crontab -'},{desc:'Restaurar backup cifrado',cmd:'gpg -d backup.tar.gz.gpg | tar xzf -'},{desc:'3-2-1 strategy',cmd:'echo "3 copias, 2 medios diferentes, 1 offsite"'}],
  [{error:'rsync: connection refused',solution:'Verifica que el servidor de backup esté accesible y sshd esté corriendo.'}],
  ['Implementa la regla 3-2-1: 3 copias, 2 medios, 1 offsite','Cifra siempre los backups','Verifica integridad con checksums regularmente','Prueba restauraciones periódicamente'],
  ['sec-rsync-secure','sec-file-encryption','sec-disk-encryption'],
  [{q:'¿Qué es la regla 3-2-1?',a:'3 copias de datos, en 2 medios diferentes, con 1 copia offsite. Es la estrategia estándar para protección contra desastres.'}]);

// ==========================================
// 39. Incident Response
// ==========================================
add('sec-incident-response','Incident Response','Procedimientos de respuesta a incidentes de seguridad.',
  '<code>Respuesta a incidentes</code> es el proceso de detectar, contener, erradicar y recuperarse de incidentes de seguridad. Un plan bien definido minimiza el impacto y reduce el tiempo de recuperación ante ataques o brechas.',
  'Fases: Detección → Contención → Erradicación → Recuperación → Lecciones aprendidas',
  [{flag:'dmesg',description:'Mensajes del kernel para detectar anomalías'},{flag:'journalctl',description:'Logs de servicios'},{flag:'ps aux',description:'Procesos en ejecución'},{flag:'netstat -tlnp',description:'Conexiones de red activas'},{flag:'last',description:'Historial de logins'},{flag:'find',description:'Buscar archivos modificados'}],
  [{desc:'Ver procesos sospechosos',cmd:'ps auxf | grep -v "\\[" | sort -nrk 3 | head -20'},{desc:'Ver conexiones de red activas',cmd:'ss -tlnp && ss -tnp'},{desc:'Buscar archivos modificados recientemente',cmd:'find / -mtime -1 -type f 2>/dev/null | head -30'},{desc:'Ver historial de login',cmd:'last -20 && lastb -20'}],
  [{desc:'Verificar crontabs sospechosos',cmd:'for user in $(cut -f1 -d: /etc/passwd); do crontab -u $user -l 2>/dev/null; done'},{desc:'Buscar binarios setuid',cmd:'find / -perm -4000 -type f 2>/dev/null'},{desc:'Verificar conexiones activas',cmd:'ss -tnp | grep ESTABLISHED'},{desc:'Analizar logs de autenticación',cmd:'grep "Failed password" /var/log/auth.log | tail -20'}],
  [{error:'No logs disponibles',solution:'Activa y configura auditd y rsyslog para futuros incidentes.'}],
  ['Mantén un plan de respuesta a incidentes documentado','Preserva evidencia: no modifies archivos durante investigación','Comunica el incidente a las partes afectadas','Realiza análisis post-mortem tras cada incidente'],
  ['sec-audit-logs','sec-rsyslog','sec-fail2ban'],
  [{q:'¿Qué hacer ante un incidente?',a:'1) Detectar y clasificar, 2) Contener (aislar sistema), 3) Erradicar causa raíz, 4) Recuperar, 5) Documentar lecciones.'}]);

// ==========================================
// 40. OSINT Tools
// ==========================================
add('sec-osint','OSINT Tools','Inteligencia de fuentes abiertas.',
  '<code>OSINT</code> (Open Source Intelligence) comprende herramientas y técnicas para recopilar información de fuentes públicas. Es fundamental tanto para pentesting ofensivo como para defensa de seguridad, permitiendo descubrir vulnerabilidades expuestas.',
  'herramientas OSINT:\n - whois\n - dig/nslookup\n - theHarvester\n - Maltego\n - Shodan\n - Google Dorks',
  [{flag:'whois',description:'Información de registro de dominios'},{flag:'dig',description:'Registros DNS'},{flag:'theHarvester',description:'Recopilación de emails y subdominios'},{flag:'Shodan',description:'Motor de búsqueda de dispositivos IoT'},{flag:'Google Dorks',description:'Búsqueda avanzada en Google'},{flag:'censys',description:'Escaneo de hosts y certificados'}],
  [{desc:'Buscar subdominios con theHarvester',cmd:'theHarvester -d ejemplo.com -b google,bing,linkedin'},{desc:'Buscar dispositivos con Shodan',cmd:'shodan search "apache country:ES" --fields ip_str,port,org'},{desc:'Google Dorks para vulnerabilidades',cmd:'site:ejemplo.com filetype:sql "password"'},{desc:'Consultar Censys',cmd:'censys search services.name: "HTTP" AND location.country: "Spain"'}],
  [{desc:'whois para información de dominio',cmd:'whois ejemplo.com'},{desc:'dig para registros DNS',cmd:'dig +short ejemplo.com ANY'},{desc:'Shodan CLI para buscar IPs',cmd:'shodan host 8.8.8.8'},{desc:'Reconocimiento con Recon-ng',cmd:'recon-ng -w mi_workspace'}],
  [{error:'shodan: command not found',solution:'Instala con: pip install shodan y configura tu API key.'}],
  ['OSINT es la primera fase de todo pentesting','Usa múltiples fuentes para cruzar información','Documenta todo el reconocimiento realizado','Respeta la privacidad y leyes locales al recopilar información'],
  ['sec-nmap-scan','sec-whois','sec-dig-nslookup'],
  [{q:'¿Es legal usar OSINT?',a:'OSINT usa fuentes públicas y es legal. Sin embargo, el uso de la información obtenida debe respetar leyes de privacidad y acceso no autorizado.'}])


// ==========================================
// Write output
// ==========================================
const outPath = 'C:/Users/Admon/Desktop/technology_stack/data/cheatsheets/security.json';
fs.writeFileSync(outPath, JSON.stringify(data, null, 2));
console.log('Written ' + Object.keys(data).length + ' Security cheatsheet entries');
