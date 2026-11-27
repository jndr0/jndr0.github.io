// All site copy lives here, in English (en) and Spanish (es).
// Each folder has a name per language and a list of files. File bodies are
// small HTML fragments shown inside the document windows.
window.SITE = {
  email: "penalversanchezalejandro@gmail.com",

  // Files that sit directly in ~ next to the folders.
  rootFiles: [
    { name: { en: "cv.pdf", es: "cv.pdf" }, href: "Alejandro_Penalver_Sanchez_CV.pdf", download: "Alejandro_Penalver_Sanchez_CV.pdf" }
  ],

  dirs: [
    {
      id: "about",
      name: { en: "about", es: "sobre-mi" },
      title: { en: "About", es: "Sobre mí" },
      files: [
        {
          name: { en: "readme.md", es: "leeme.md" },
          body: {
            en: `
<p>I'm Alejandro, a pentester in training. I have a master's degree in offensive security and I'm preparing for the OSCP.</p>
<p>Most of my practice happens on HackTheBox: web exploitation, Active Directory, and privilege escalation on Linux and Windows. I write up the machines I solve under the handle jndr0.</p>
<p>I come from telematics engineering. From 2024 to 2025 I worked at Qartia, moving live sensor data from physical infrastructure into real-time visualizations.</p>
<dl class="facts">
  <div><dt>Handle</dt><dd>jndr0</dd></div>
  <div><dt>Focus</dt><dd>Web, Active Directory, privilege escalation</dd></div>
  <div><dt>Based in</dt><dd>Cartagena, Spain</dd></div>
  <div><dt>Languages</dt><dd>Spanish (native), English (C1)</dd></div>
  <div><dt>Availability</dt><dd>Can start now</dd></div>
</dl>`,
            es: `
<p>Soy Alejandro, pentester en formación. Tengo un máster en ciberseguridad ofensiva y estoy preparando la OSCP.</p>
<p>Casi toda mi práctica es en HackTheBox: explotación web, Active Directory y escalada de privilegios en Linux y Windows. Documento las máquinas que resuelvo con el alias jndr0.</p>
<p>Vengo de la ingeniería telemática. Entre 2024 y 2025 trabajé en Qartia llevando datos de sensores en vivo desde infraestructura física hasta visualizaciones en tiempo real.</p>
<dl class="facts">
  <div><dt>Alias</dt><dd>jndr0</dd></div>
  <div><dt>Enfoque</dt><dd>Web, Active Directory, escalada de privilegios</dd></div>
  <div><dt>Vivo en</dt><dd>Cartagena, España</dd></div>
  <div><dt>Idiomas</dt><dd>Español (nativo), inglés (C1)</dd></div>
  <div><dt>Disponibilidad</dt><dd>Inmediata</dd></div>
</dl>`
          }
        }
      ]
    },
    {
      id: "writeups",
      name: { en: "writeups", es: "writeups" },
      title: { en: "Writeups", es: "Writeups" },
      files: [
        {
          name: { en: "readme.md", es: "leeme.md" },
          body: {
            en: `
<p>My HackTheBox writeups and hacking notes live on their own site. Each writeup follows a machine from the first scan to full compromise.</p>
<dl class="facts">
  <div><dt>Machines</dt><dd>Linux and Windows, from easy to hard</dd></div>
  <div><dt>Topics</dt><dd>Web exploitation, Active Directory and ADCS, Linux and Windows privilege escalation</dd></div>
  <div><dt>Author</dt><dd>jndr0</dd></div>
</dl>
<p class="actions"><a class="btn" href="https://jndr0.gitlab.io/" target="_blank" rel="noopener">Open jndr0.gitlab.io</a></p>`,
            es: `
<p>Mis writeups de HackTheBox y mis apuntes de hacking están en una web aparte. Cada writeup recorre una máquina desde el primer escaneo hasta el compromiso total.</p>
<dl class="facts">
  <div><dt>Máquinas</dt><dd>Linux y Windows, de fáciles a difíciles</dd></div>
  <div><dt>Temas</dt><dd>Explotación web, Active Directory y ADCS, escalada de privilegios en Linux y Windows</dd></div>
  <div><dt>Autor</dt><dd>jndr0</dd></div>
</dl>
<p class="actions"><a class="btn" href="https://jndr0.gitlab.io/" target="_blank" rel="noopener">Abrir jndr0.gitlab.io</a></p>`
          }
        }
      ]
    },
    {
      id: "skills",
      name: { en: "skills", es: "habilidades" },
      title: { en: "Skills", es: "Habilidades" },
      files: [
        {
          name: { en: "offensive.md", es: "ofensiva.md" },
          body: {
            en: `
<dl class="facts">
  <div><dt>Web</dt><dd>SQL injection, command injection, SSRF, XXE, file upload bypasses, path traversal</dd></div>
  <div><dt>Active Directory</dt><dd>Kerberoasting and AS-REP roasting, ACL abuse with BloodHound, ADCS abuse, delegation, DCSync</dd></div>
  <div><dt>Linux privesc</dt><dd>sudo misconfigurations, SUID, capabilities, PATH hijacking</dd></div>
  <div><dt>Windows privesc</dt><dd>Token privileges, service and group abuse, credential hunting</dd></div>
  <div><dt>In progress</dt><dd>OSCP preparation</dd></div>
</dl>`,
            es: `
<dl class="facts">
  <div><dt>Web</dt><dd>Inyección SQL, inyección de comandos, SSRF, XXE, evasión de subida de ficheros, path traversal</dd></div>
  <div><dt>Active Directory</dt><dd>Kerberoasting y AS-REP roasting, abuso de ACL con BloodHound, abuso de ADCS, delegación, DCSync</dd></div>
  <div><dt>Privesc en Linux</dt><dd>Configuraciones de sudo, SUID, capabilities, PATH hijacking</dd></div>
  <div><dt>Privesc en Windows</dt><dd>Privilegios de token, abuso de servicios y grupos, búsqueda de credenciales</dd></div>
  <div><dt>En curso</dt><dd>Preparación de la OSCP</dd></div>
</dl>`
          }
        },
        {
          name: { en: "code.md", es: "codigo.md" },
          body: {
            en: `
<dl class="skills">
  <div><dt>Python <span class="meter" data-level="3" aria-hidden="true"><i></i><i></i><i></i></span></dt><dd><span class="lvl">High.</span> Scripting, automation, and security and data-processing tools.</dd></div>
  <div><dt>Bash <span class="meter" data-level="2" aria-hidden="true"><i></i><i></i><i></i></span></dt><dd><span class="lvl">Intermediate.</span> Shell scripting and command-line work on Linux, including task automation.</dd></div>
  <div><dt>Java <span class="meter" data-level="1" aria-hidden="true"><i></i><i></i><i></i></span></dt><dd><span class="lvl">Basic.</span> Object-oriented fundamentals and core syntax.</dd></div>
</dl>`,
            es: `
<dl class="skills">
  <div><dt>Python <span class="meter" data-level="3" aria-hidden="true"><i></i><i></i><i></i></span></dt><dd><span class="lvl">Alto.</span> Scripting, automatización y herramientas de seguridad y de procesamiento de datos.</dd></div>
  <div><dt>Bash <span class="meter" data-level="2" aria-hidden="true"><i></i><i></i><i></i></span></dt><dd><span class="lvl">Intermedio.</span> Scripting y trabajo en línea de comandos en Linux, incluida la automatización de tareas.</dd></div>
  <div><dt>Java <span class="meter" data-level="1" aria-hidden="true"><i></i><i></i><i></i></span></dt><dd><span class="lvl">Básico.</span> Fundamentos de programación orientada a objetos y sintaxis del lenguaje.</dd></div>
</dl>`
          }
        },
        {
          name: { en: "systems.md", es: "sistemas.md" },
          body: {
            en: `
<dl class="facts">
  <div><dt>Networks and IoT</dt><dd>Sensor networks, MQTT, CoAP, IPv6 and 6LoWPAN</dd></div>
  <div><dt>Data pipelines</dt><dd>InfluxDB and real-time time-series data</dd></div>
  <div><dt>3D and VR</dt><dd>Unity, Unreal Engine 5, FARO scanners and Scene, Blender</dd></div>
  <div><dt>Systems</dt><dd>Linux</dd></div>
</dl>`,
            es: `
<dl class="facts">
  <div><dt>Redes e IoT</dt><dd>Redes de sensores, MQTT, CoAP, IPv6 y 6LoWPAN</dd></div>
  <div><dt>Pipelines de datos</dt><dd>InfluxDB y series temporales en tiempo real</dd></div>
  <div><dt>3D y RV</dt><dd>Unity, Unreal Engine 5, escáneres FARO y Scene, Blender</dd></div>
  <div><dt>Sistemas</dt><dd>Linux</dd></div>
</dl>`
          }
        }
      ]
    },
    {
      id: "education",
      name: { en: "education", es: "formacion" },
      title: { en: "Education", es: "Formación" },
      files: [
        {
          name: { en: "offensive-security-masters.md", es: "master-seguridad-ofensiva.md" },
          body: {
            en: `
<h4>Professional master's in offensive security</h4>
<p class="meta">Campus Internacional de Ciberseguridad</p>
<p class="meta when">October 2024 to June 2025</p>
<p>Hands-on offensive security training. Next step: the OSCP, which I'm preparing for now.</p>`,
            es: `
<h4>Máster profesional en seguridad ofensiva</h4>
<p class="meta">Campus Internacional de Ciberseguridad</p>
<p class="meta when">Octubre de 2024 a junio de 2025</p>
<p>Formación práctica en seguridad ofensiva. Siguiente paso: la OSCP, que estoy preparando.</p>`
          }
        },
        {
          name: { en: "iot-dublin.md", es: "iot-dublin.md" },
          body: {
            en: `
<h4>Internet of Things: protocols and data management</h4>
<p class="meta">Blended Intensive Programme, Dublin</p>
<p class="meta when">4 to 8 November 2024</p>
<p>Security and privacy of IoT ecosystems, sensor networks, PHY/MAC, IPv6 and 6LoWPAN, MQTT and CoAP, data pipelines and cloud integration, with hands-on work on real IoT hardware.</p>`,
            es: `
<h4>Internet de las cosas: protocolos y gestión de datos</h4>
<p class="meta">Blended Intensive Programme, Dublín</p>
<p class="meta when">Del 4 al 8 de noviembre de 2024</p>
<p>Seguridad y privacidad en ecosistemas IoT, redes de sensores, PHY/MAC, IPv6 y 6LoWPAN, MQTT y CoAP, pipelines de datos e integración en la nube, con prácticas sobre hardware IoT real.</p>`
          }
        },
        {
          name: { en: "telematics-engineering.md", es: "ingenieria-telematica.md" },
          body: {
            en: `
<h4>Bachelor's degree in telematics engineering</h4>
<p class="meta">Universidad Politécnica de Cartagena</p>
<p class="meta when">September 2019 to June 2025</p>`,
            es: `
<h4>Grado en ingeniería telemática</h4>
<p class="meta">Universidad Politécnica de Cartagena</p>
<p class="meta when">Septiembre de 2019 a junio de 2025</p>`
          }
        },
        {
          name: { en: "erasmus-bologna.md", es: "erasmus-bolonia.md" },
          body: {
            en: `
<h4>Erasmus+ student in computer engineering</h4>
<p class="meta">Alma Mater Studiorum, Università di Bologna</p>
<p class="meta when">September 2022 to February 2023</p>`,
            es: `
<h4>Estudiante Erasmus+ de ingeniería informática</h4>
<p class="meta">Alma Mater Studiorum, Università di Bologna</p>
<p class="meta when">Septiembre de 2022 a febrero de 2023</p>`
          }
        }
      ]
    },
    {
      id: "experience",
      name: { en: "experience", es: "experiencia" },
      title: { en: "Experience", es: "Experiencia" },
      files: [
        {
          name: { en: "qartia-developer.md", es: "qartia-desarrollador.md" },
          body: {
            en: `
<h4>VR developer: real-time data systems</h4>
<p class="meta">Qartia Smart Technologies, Cartagena</p>
<p class="meta when">June 2024 to May 2025</p>
<ul>
  <li>Worked with live data flows from physical infrastructure, and the pipelines that carry them into operational systems.</li>
  <li>Integrated real-time sensor data from an agri-food experimental station into a Unity VR application as interactive visualizations.</li>
  <li>Extended the application with new 3D scans of objects and environments, including the station itself.</li>
</ul>`,
            es: `
<h4>Desarrollador de RV: sistemas de datos en tiempo real</h4>
<p class="meta">Qartia Smart Technologies, Cartagena</p>
<p class="meta when">Junio de 2024 a mayo de 2025</p>
<ul>
  <li>Trabajé con flujos de datos en vivo procedentes de infraestructura física y con los pipelines que los llevan a sistemas operativos.</li>
  <li>Integré los datos en tiempo real de los sensores de una estación experimental agroalimentaria en una aplicación de RV en Unity, con visualizaciones interactivas.</li>
  <li>Amplié la aplicación con nuevos escaneos 3D de objetos y entornos, incluida la propia estación.</li>
</ul>`
          }
        },
        {
          name: { en: "qartia-internship.md", es: "qartia-practicas.md" },
          body: {
            en: `
<h4>VR developer, internship</h4>
<p class="meta">Qartia Smart Technologies, Cartagena</p>
<p class="meta when">February 2024 to June 2024</p>
<ul>
  <li>Designed and deployed a real-time data visualization system inside a VR environment, using InfluxDB for high-throughput time-series data.</li>
  <li>Digitized engine components in 3D with FARO scanners, then processed and optimized the meshes in Scene and Blender for Unreal Engine 5.</li>
</ul>`,
            es: `
<h4>Desarrollador de RV, prácticas</h4>
<p class="meta">Qartia Smart Technologies, Cartagena</p>
<p class="meta when">Febrero de 2024 a junio de 2024</p>
<ul>
  <li>Diseñé y desplegué un sistema de visualización de datos en tiempo real dentro de un entorno de RV, con InfluxDB para series temporales de alto volumen.</li>
  <li>Digitalicé componentes de motor en 3D con escáneres FARO y procesé y optimicé las mallas con Scene y Blender para Unreal Engine 5.</li>
</ul>`
          }
        }
      ]
    },
    {
      id: "contact",
      name: { en: "contact", es: "contacto" },
      title: { en: "Contact", es: "Contacto" },
      files: [
        {
          name: { en: "contact.md", es: "contacto.md" },
          body: {
            en: `
<p>Email is the quickest way to reach me.</p>
<dl class="facts">
  <div><dt>Email</dt><dd><span class="email">penalversanchezalejandro@gmail.com</span>
    <span class="copy-row"><button type="button" class="btn" data-copy="email">Copy email</button><span class="copy-status" role="status"></span></span></dd></div>
  <div><dt>LinkedIn</dt><dd><a href="https://www.linkedin.com/in/alejandrops/" target="_blank" rel="noopener">linkedin.com/in/alejandrops</a></dd></div>
  <div><dt>GitLab</dt><dd><a href="https://gitlab.com/jndr0" target="_blank" rel="noopener">gitlab.com/jndr0</a></dd></div>
  <div><dt>CV</dt><dd><a href="Alejandro_Penalver_Sanchez_CV.pdf" download="Alejandro_Penalver_Sanchez_CV.pdf">Download CV (PDF)</a></dd></div>
</dl>
<p>Based in Cartagena, Spain. Available to start now.</p>`,
            es: `
<p>El correo es la forma más rápida de contactar conmigo.</p>
<dl class="facts">
  <div><dt>Correo</dt><dd><span class="email">penalversanchezalejandro@gmail.com</span>
    <span class="copy-row"><button type="button" class="btn" data-copy="email">Copiar correo</button><span class="copy-status" role="status"></span></span></dd></div>
  <div><dt>LinkedIn</dt><dd><a href="https://www.linkedin.com/in/alejandrops/" target="_blank" rel="noopener">linkedin.com/in/alejandrops</a></dd></div>
  <div><dt>GitLab</dt><dd><a href="https://gitlab.com/jndr0" target="_blank" rel="noopener">gitlab.com/jndr0</a></dd></div>
  <div><dt>CV</dt><dd><a href="Alejandro_Penalver_Sanchez_CV.pdf" download="Alejandro_Penalver_Sanchez_CV.pdf">Descargar CV (PDF)</a></dd></div>
</dl>
<p>Vivo en Cartagena, España. Disponibilidad inmediata.</p>`
          }
        }
      ]
    }
  ],

  ui: {
    en: {
      user: "visitor",
      hint: "Click a folder, or type help.",
      help: [
        ["ls [folder]", "list folders, or the files in one"],
        ["open <folder>", "show everything in a folder"],
        ["cd <folder>", "move into a folder (cd .. to go back)"],
        ["cat <file>", "show one file"],
        ["nmap", "scan the lab network"],
        ["whoami", "who this machine belongs to"],
        ["lang en | es", "switch language"],
        ["clear", "clear the terminal"]
      ],
      whoami: [
        "Alejandro Peñalver Sánchez, also known as jndr0",
        "Pentester in training: web, Active Directory, Linux and Windows privilege escalation.",
        "Master's in offensive security. Preparing for the OSCP."
      ],
      boot: [
        ["Memory test", "640K OK"],
        ["Detecting drives", "/home/visitor"],
        ["Telematics engineering degree", "OK"],
        ["Offensive security master's", "OK"],
        ["OSCP", "in progress"],
        ["Loading modules", "web, ad, privesc"],
        ["Mounting writeups", "jndr0.gitlab.io"],
        ["Starting desktop", ""]
      ],
      bootSkip: "Press any key to skip",
      notFound: (c) => `${c}: command not found. Type help to see what works.`,
      noSuch: (p) => `${p}: no such file or folder. Type ls to see what's here.`,
      isDir: (p) => `${p} is a folder. Use open ${p} or ls ${p}.`,
      notDir: (p) => `${p} is a file, not a folder.`,
      binary: (p) => `${p} is a PDF. Use open ${p} to download it.`,
      catUsage: "cat needs a file name. Type ls to list files.",
      opened: (p) => `Opened ${p}`,
      downloading: (p) => `Downloading ${p}`,
      pickFolder: "Pick a folder:",
      langNow: "Language: English. Type lang es to switch.",
      langSet: "Language set to English.",
      langBad: "Use lang en or lang es.",
      sudo: "[sudo] password for visitor: nice try. This machine is out of scope.",
      exit: "Nothing to exit. Close the tab when you're done.",
      copied: "Copied to clipboard.",
      copyFail: "Couldn't copy. The address is selected: press Ctrl+C.",
      terminal: "Terminal",
      language: "Language",
      folders: "Folders",
      scan: "Live scan",
      skip: "Skip to terminal",
      quick: "Quick actions",
      copyEmail: "Copy email",
      cv: "Download CV (PDF)",
      nowTitle: "Status",
      // Edit these lines to keep the status block current.
      now: [
        ["OSCP", "in progress"],
        ["Available", "now"],
        ["Based in", "Cartagena, Spain"]
      ],
      writeups: "writeups"
    },
    es: {
      user: "invitado",
      hint: "Haz clic en una carpeta o escribe help.",
      help: [
        ["ls [carpeta]", "lista las carpetas o los archivos de una"],
        ["open <carpeta>", "muestra todo lo que hay en una carpeta"],
        ["cd <carpeta>", "entra en una carpeta (cd .. para volver)"],
        ["cat <archivo>", "muestra un archivo"],
        ["nmap", "escanea la red del laboratorio"],
        ["whoami", "de quién es esta máquina"],
        ["lang en | es", "cambia el idioma"],
        ["clear", "limpia la terminal"]
      ],
      whoami: [
        "Alejandro Peñalver Sánchez, alias jndr0",
        "Pentester en formación: web, Active Directory, escalada de privilegios en Linux y Windows.",
        "Máster en seguridad ofensiva. Preparando la OSCP."
      ],
      boot: [
        ["Test de memoria", "640K OK"],
        ["Detectando unidades", "/home/invitado"],
        ["Grado en ingeniería telemática", "OK"],
        ["Máster en seguridad ofensiva", "OK"],
        ["OSCP", "en curso"],
        ["Cargando módulos", "web, ad, privesc"],
        ["Montando writeups", "jndr0.gitlab.io"],
        ["Iniciando escritorio", ""]
      ],
      bootSkip: "Pulsa cualquier tecla para saltar",
      notFound: (c) => `${c}: comando no encontrado. Escribe help para ver los disponibles.`,
      noSuch: (p) => `${p}: no existe ese archivo o carpeta. Escribe ls para ver lo que hay.`,
      isDir: (p) => `${p} es una carpeta. Usa open ${p} o ls ${p}.`,
      notDir: (p) => `${p} es un archivo, no una carpeta.`,
      binary: (p) => `${p} es un PDF. Usa open ${p} para descargarlo.`,
      catUsage: "cat necesita un nombre de archivo. Escribe ls para listarlos.",
      opened: (p) => `Abierto ${p}`,
      downloading: (p) => `Descargando ${p}`,
      pickFolder: "Elige una carpeta:",
      langNow: "Idioma: español. Escribe lang en para cambiarlo.",
      langSet: "Idioma cambiado a español.",
      langBad: "Usa lang en o lang es.",
      sudo: "[sudo] contraseña para invitado: buen intento. Esta máquina está fuera del alcance.",
      exit: "No hay nada de lo que salir. Cierra la pestaña cuando termines.",
      copied: "Copiado al portapapeles.",
      copyFail: "No se pudo copiar. La dirección está seleccionada: pulsa Ctrl+C.",
      terminal: "Terminal",
      language: "Idioma",
      folders: "Carpetas",
      scan: "Escaneo en vivo",
      quick: "Acciones rápidas",
      copyEmail: "Copiar correo",
      cv: "Descargar CV (PDF)",
      nowTitle: "Estado actual",
      // Edita estas líneas para mantener el bloque al día.
      now: [
        ["OSCP", "en curso"],
        ["Disponibilidad", "inmediata"],
        ["Ubicación", "Cartagena, España"]
      ],
      skip: "Saltar a la terminal",
      writeups: "writeups"
    }
  }
};
