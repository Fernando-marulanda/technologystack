/** linux-commands.js */
export function init() {
  const commands = {
    'Archivos': [
      { cmd: 'ls -la', desc: 'Listar todos los archivos con detalles (permisos, tamaño, fecha)' },
      { cmd: 'cd /ruta', desc: 'Cambiar de directorio' },
      { cmd: 'cp archivo destino', desc: 'Copiar un archivo o directorio' },
      { cmd: 'mv archivo destino', desc: 'Mover o renombrar archivos' },
      { cmd: 'rm archivo', desc: 'Eliminar un archivo' },
      { cmd: 'rm -rf directorio', desc: 'Eliminar directorio y su contenido recursivamente' },
      { cmd: 'mkdir -p ruta/nueva', desc: 'Crear directorios anidados' },
      { cmd: 'rmdir directorio', desc: 'Eliminar un directorio vacío' },
      { cmd: 'touch archivo', desc: 'Crear un archivo vacío o actualizar timestamp' },
      { cmd: 'find / -name "*.log"', desc: 'Buscar archivos por nombre' },
      { cmd: 'find . -mtime -7', desc: 'Archivos modificados en los últimos 7 días' },
      { cmd: 'locate archivo', desc: 'Buscar archivos usando la base de datos del sistema' },
      { cmd: 'ln -s original enlace', desc: 'Crear un enlace simbólico' },
      { cmd: 'stat archivo', desc: 'Mostrar información detallada de un archivo' },
      { cmd: 'tree -L 2', desc: 'Mostrar estructura de directorios en árbol (profundidad 2)' },
      { cmd: 'du -sh *', desc: 'Tamaño de archivos/directorios en formato legible' },
      { cmd: 'df -h', desc: 'Uso de disco en formato legible' }
    ],
    'Red': [
      { cmd: 'ping host', desc: 'Verificar conectividad con un host' },
      { cmd: 'curl -I url', desc: 'Obtener headers HTTP de una URL' },
      { cmd: 'curl -X POST url -d "data"', desc: 'Enviar petición POST con datos' },
      { cmd: 'wget url', desc: 'Descargar un archivo desde una URL' },
      { cmd: 'wget -r url', desc: 'Descarga recursiva de un sitio web' },
      { cmd: 'ssh usuario@host', desc: 'Conexión SSH a un servidor remoto' },
      { cmd: 'scp archivo user@host:/ruta', desc: 'Copiar archivo vía SSH' },
      { cmd: 'rsync -avz src/ user@host:/dest/', desc: 'Sincronizar archivos de forma eficiente' },
      { cmd: 'ifconfig', desc: 'Configuración de interfaces de red (clásico)' },
      { cmd: 'ip addr show', desc: 'Mostrar direcciones IP de interfaces' },
      { cmd: 'netstat -tlnp', desc: 'Puertos TCP en escucha con procesos' },
      { cmd: 'ss -tlnp', desc: 'Puertos en escucha (alternativa moderna a netstat)' },
      { cmd: 'nmap -sV host', desc: 'Escanear puertos abiertos y versiones de servicios' },
      { cmd: 'host dominio', desc: 'Resolución DNS de un dominio' },
      { cmd: 'dig dominio', desc: 'Consulta DNS detallada' },
      { cmd: 'traceroute host', desc: 'Ruta que sigue un paquete hasta el host' },
      { cmd: 'iptables -L', desc: 'Listar reglas del firewall' }
    ],
    'Procesos': [
      { cmd: 'ps aux', desc: 'Listar todos los procesos en ejecución' },
      { cmd: 'ps aux | grep nombre', desc: 'Filtrar procesos por nombre' },
      { cmd: 'top', desc: 'Monitor de procesos en tiempo real' },
      { cmd: 'htop', desc: 'Monitor de procesos mejorado (interactivo)' },
      { cmd: 'kill PID', desc: 'Terminar un proceso por su PID' },
      { cmd: 'kill -9 PID', desc: 'Forzar terminación de un proceso' },
      { cmd: 'killall nombre', desc: 'Terminar todos los procesos con ese nombre' },
      { cmd: 'pkill patron', desc: 'Terminar procesos que coincidan con un patrón' },
      { cmd: 'pgrep nombre', desc: 'Obtener PID de procesos por nombre' },
      { cmd: 'nohup comando &', desc: 'Ejecutar proceso que sobrevive al cierre de terminal' },
      { cmd: 'bg / fg', desc: 'Enviar proceso a segundo plano / traer a primer plano' },
      { cmd: 'jobs', desc: 'Listar procesos del shell actual' },
      { cmd: 'nice -n 10 comando', desc: 'Ejecutar con prioridad reducida' },
      { cmd: 'renice -n -5 PID', desc: 'Cambiar prioridad de un proceso' },
      { cmd: 'lsof -i :80', desc: 'Procesos usando un puerto específico' },
      { cmd: 'strace comando', desc: 'Rastrear llamadas al sistema de un proceso' }
    ],
    'Texto': [
      { cmd: 'cat archivo', desc: 'Mostrar contenido de un archivo' },
      { cmd: 'head -n 20 archivo', desc: 'Mostrar primeras 20 líneas' },
      { cmd: 'tail -n 20 archivo', desc: 'Mostrar últimas 20 líneas' },
      { cmd: 'tail -f archivo.log', desc: 'Seguir un archivo en tiempo real' },
      { cmd: 'grep "texto" archivo', desc: 'Buscar texto en un archivo' },
      { cmd: 'grep -r "texto" /dir', desc: 'Buscar texto recursivamente en un directorio' },
      { cmd: 'grep -i "texto" archivo', desc: 'Búsqueda de texto sin distinguir mayúsculas' },
      { cmd: 'sed -i "s/old/new/g" archivo', desc: 'Reemplazar texto en archivo (in-place)' },
      { cmd: 'awk "{print $1}" archivo', desc: 'Imprimir primera columna de un archivo' },
      { cmd: 'sort archivo', desc: 'Ordenar líneas de un archivo' },
      { cmd: 'uniq archivo', desc: 'Eliminar líneas duplicadas consecutivas' },
      { cmd: 'wc -l archivo', desc: 'Contar líneas de un archivo' },
      { cmd: 'diff archivo1 archivo2', desc: 'Comparar dos archivos' },
      { cmd: 'cut -d"," -f1 archivo', desc: 'Extraer campo por delimitador' },
      { cmd: 'tr "a-z" "A-Z" < archivo', desc: 'Transformar caracteres (minúsculas a mayúsculas)' },
      { cmd: 'xargs -I {} comando {}', desc: 'Construir y ejecutar comandos desde entrada estándar' }
    ],
    'Permisos': [
      { cmd: 'chmod 755 archivo', desc: 'Establecer permisos rwxr-xr-x' },
      { cmd: 'chmod -R 644 directorio', desc: 'Aplicar permisos recursivamente (rw-r--r--)' },
      { cmd: 'chmod u+x script.sh', desc: 'Dar permiso de ejecución al propietario' },
      { cmd: 'chown usuario:grupo archivo', desc: 'Cambiar propietario de un archivo' },
      { cmd: 'chown -R user:group /dir', desc: 'Cambiar propietario recursivamente' },
      { cmd: 'umask 022', desc: 'Establecer máscara de permisos por defecto' },
      { cmd: 'ls -la | awk "{print \$1, \$9}"', desc: 'Mostrar permisos y nombres de archivos' }
    ],
    'Sistema': [
      { cmd: 'uname -a', desc: 'Información completa del sistema' },
      { cmd: 'hostname', desc: 'Mostrar nombre del host' },
      { cmd: 'uptime', desc: 'Tiempo de actividad del sistema' },
      { cmd: 'free -h', desc: 'Uso de memoria RAM en formato legible' },
      { cmd: 'whoami', desc: 'Usuario actual' },
      { id: 'who', cmd: 'who', desc: 'Usuarios conectados actualmente' },
      { cmd: 'id usuario', desc: 'UID, GID y grupos de un usuario' },
      { cmd: 'sudo comando', desc: 'Ejecutar con privilegios de superusuario' },
      { cmd: 'su - usuario', desc: 'Cambiar a otro usuario' },
      { cmd: 'systemctl status servicio', desc: 'Estado de un servicio systemd' },
      { cmd: 'systemctl start/stop/restart servicio', desc: 'Controlar servicios' },
      { cmd: 'journalctl -u servicio', desc: 'Logs de un servicio systemd' },
      { cmd: 'dmesg | tail', desc: 'Mensajes del kernel recientes' },
      { cmd: 'lscpu', desc: 'Información de la CPU' },
      { cmd: 'lshw -short', desc: 'Hardware del sistema en formato corto' },
      { cmd: 'date', desc: 'Fecha y hora actual' },
      { cmd: 'timedatectl', desc: 'Configuración de zona horaria' },
      { cmd: 'crontab -e', desc: 'Editar tareas programadas' },
      { cmd: 'crontab -l', desc: 'Listar tareas programadas' }
    ],
    'Disco': [
      { cmd: 'fdisk -l', desc: 'Listar particiones del disco' },
      { cmd: 'mount /dev/sda1 /mnt', desc: 'Montar una partición' },
      { cmd: 'umount /mnt', desc: 'Desmontar una partición' },
      { cmd: 'mkfs.ext4 /dev/sda1', desc: 'Formatear partición con ext4' },
      { cmd: 'dd if=/dev/zero of=archivo bs=1M count=100', desc: 'Crear archivo de tamaño específico' },
      { cmd: 'dd if=/dev/sda of=backup.img bs=4M', desc: 'Crear imagen de respaldo de disco' },
      { cmd: 'tar -czvf archivo.tar.gz /directorio', desc: 'Comprimir directorio en tar.gz' },
      { cmd: 'tar -xzvf archivo.tar.gz', desc: 'Descomprimir archivo tar.gz' },
      { cmd: 'zip -r archivo.zip directorio', desc: 'Comprimir en formato ZIP' },
      { cmd: 'unzip archivo.zip', desc: 'Descomprimir archivo ZIP' }
    ]
  };

  let activeCategory = 'Archivos';

  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">Linux Commands Reference</h1><p>Referencia interactiva de comandos Linux esenciales.</p></header>
    <div class="glass-panel p-6 max-w-4xl mx-auto">
      <div class="form-group mb-4">
        <label class="form-label">Buscar comando</label>
        <input id="linux-search" class="form-control" placeholder="Escribe para filtrar comandos..." oninput="linuxSearch()">
      </div>
      <div class="flex flex-wrap gap-2 mb-6" id="linux-tabs">
        ${Object.keys(commands).map(cat => `<button class="btn btn-sm ${cat === activeCategory ? 'btn-primary' : 'btn-outline'}" onclick="linuxSetCategory('${cat}')">${cat}</button>`).join('')}
      </div>
      <div id="linux-commands-list"></div>
    </div>`;

  console.log('Linux Commands Reference initialized');

  window.linuxSetCategory = function(cat) {
    activeCategory = cat;
    document.querySelectorAll('#linux-tabs button').forEach(b => {
      b.className = b.textContent.trim() === cat ? 'btn btn-sm btn-primary' : 'btn btn-sm btn-outline';
    });
    linuxRender();
  };

  window.linuxSearch = function() {
    linuxRender();
  };

  window.linuxRender = function() {
    const query = document.getElementById('linux-search').value.toLowerCase().trim();
    const container = document.getElementById('linux-commands-list');

    let cmds;
    if (query) {
      cmds = [];
      Object.entries(commands).forEach(([cat, items]) => {
        items.forEach(item => {
          if (item.cmd.toLowerCase().includes(query) || item.desc.toLowerCase().includes(query)) {
            cmds.push({ ...item, category: cat });
          }
        });
      });
    } else {
      cmds = commands[activeCategory] || [];
    }

    if (!cmds.length) {
      container.innerHTML = '<p class="text-muted">No se encontraron comandos para esta búsqueda.</p>';
      return;
    }

    container.innerHTML = `<div class="code-block-wrapper">
      <div class="code-block-header">
        <span class="code-block-desc">${query ? 'Resultados de la búsqueda' : activeCategory + ' (' + cmds.length + ' comandos)'}</span>
      </div>
      <table style="width:100%;border-collapse:collapse;">
        <thead><tr style="border-bottom:1px solid var(--color-border);text-align:left;">
          <th style="padding:12px 16px;font-size:13px;color:var(--color-text-muted);width:45%;">Comando</th>
          <th style="padding:12px 16px;font-size:13px;color:var(--color-text-muted);">Descripción</th>
        </tr></thead>
        <tbody>
          ${cmds.map(item => `<tr style="border-bottom:1px solid var(--color-border);cursor:pointer;" onmouseenter="this.style.background='rgba(255,255,255,0.03)'" onmouseleave="this.style.background='transparent'" onclick="linuxCopy('${item.cmd.replace(/'/g, "\\'").replace(/\\/g, "\\\\")}')">
            <td style="padding:12px 16px;font-family:var(--font-family-mono);font-size:13px;color:var(--color-primary);white-space:nowrap;">${item.cmd}</td>
            <td style="padding:12px 16px;font-size:13px;color:var(--color-text-secondary);">${item.desc}${query && item.category ? ` <span class="badge" style="font-size:10px;margin-left:6px;">${item.category}</span>` : ''}</td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
  };

  window.linuxCopy = function(cmd) {
    navigator.clipboard.writeText(cmd);
    if (typeof showToast === 'function') showToast('Comando copiado');
  };

  linuxRender();
}
