// Traducción español ⇄ inglés con un interruptor deslizante en la barra superior.
// El español del HTML es la fuente: cada texto se busca por su contenido en el diccionario EN.
(() => {
  const STORE = 'lang';

  // ---------- Diccionario: texto en español (espacios normalizados) → HTML en inglés ----------
  const EN = {
    // Meta
    'Portafolio web': 'Web portfolio',
    'Portafolio de César Uriel Ramírez Trejo: matemático y desarrollador de Inteligencia Artificial aplicada, con experiencia en optimización, análisis de procesos y automatización.': 'Portfolio of César Uriel Ramírez Trejo: mathematician and applied Artificial Intelligence developer, experienced in optimization, process analysis and automation.',

    // Navegación
    'Inicio': 'Home',
    'Principal': 'Main',
    'Perfil': 'Profile',
    'Educación': 'Education',
    'Experiencia': 'Experience',
    'Logros': 'Achievements',
    'Habilidades': 'Skills',
    'Contacto': 'Contact',
    'Cambiar idioma': 'Change language',

    // Portada
    'Optimización|Analítica de datos|Machine learning|Validación estadística': 'Optimization|Data analytics|Machine learning|Statistical validation',
    'Matemático y desarrollador de Inteligencia Artificial': 'Mathematician and Artificial Intelligence developer',
    'Aplico matemáticas, estadística e inteligencia artificial para optimizar y analizar procesos: identifico oportunidades de mejora y respaldo cada decisión con datos.': 'I apply mathematics, statistics and artificial intelligence to optimize and analyze processes: I spot opportunities for improvement and back every decision with data.',
    'Ver experiencia': 'See experience',
    'Querétaro, México': 'Querétaro, Mexico',
    'Maestría en IA · UAQ': 'M.Sc. in AI · UAQ',
    'Inglés B2': 'English B2',
    'Bajar': 'Scroll down',
    'Animaciones 3D ilustrativas de esta sección': 'Illustrative 3D animations for this section',

    // Perfil
    'Decisiones con fundamento matemático.': 'Decisions with a <em>mathematical</em> foundation.',
    'Matemático y desarrollador de Inteligencia Artificial aplicada, con experiencia en optimización y análisis de procesos. Me enfoco en la analítica para identificar oportunidades de mejora e impulsar decisiones basadas en datos.': 'Mathematician and applied Artificial Intelligence developer, experienced in optimization and process analysis. I focus on analytics to identify opportunities for improvement and drive data-driven decisions.',
    'Animación: Una nube de puntos fijos por encima y por debajo de una superficie que se ajusta hasta describirlos bien.': 'Animation: A cloud of fixed points above and below a surface that adjusts until it describes them well.',
    'Pilar 1': 'Pillar 1',
    'Fundamentación teórica': 'Theoretical foundation',
    'Cada decisión parte de una base matemática: modelos, optimización y demostración, no de corazonadas. En la animación, una nube de miles de puntos fijos y una función que se ajusta hasta describirlos bien.': 'Every decision starts from a mathematical basis: models, optimization and proof, not hunches. In the animation, a cloud of thousands of fixed points and a function that adjusts until it describes them well.',
    'Animación: Puntos que descienden por un terreno hasta encontrar los mínimos.': 'Animation: Points descending across a landscape until they find the minima.',
    'Pilar 2': 'Pillar 2',
    'Analítica y optimización': 'Analytics and optimization',
    'Identifico oportunidades de mejora en los procesos y las convierto en decisiones basadas en datos. En la animación, esa función se transforma en otra y muchos puntos descienden por su gradiente hasta los mínimos.': 'I identify opportunities to improve processes and turn them into data-driven decisions. In the animation, that function morphs into another one and many points descend along its gradient to the minima.',
    'Animación: Tablero de Galton con miles de bolas que forman una campana normal.': 'Animation: A Galton board with thousands of balls forming a normal bell curve.',
    'Pilar 3': 'Pillar 3',
    'Validación estadística': 'Statistical validation',
    'Los resultados se contrastan y se miden: lo que entrego está respaldado por la estadística. En la animación, un tablero de Galton: con miles de lanzamientos, el azar se acomoda en una campana normal.': 'Results are tested and measured: what I deliver is backed by statistics. In the animation, a Galton board: with thousands of drops, randomness settles into a normal bell curve.',

    // Educación
    'De la matemática pura a la inteligencia artificial.': 'From pure mathematics to <em>artificial intelligence</em>.',
    'Universidad Autónoma de Querétaro': 'Autonomous University of Querétaro',
    'Maestría en Ciencias en Inteligencia Artificial': 'Master of Science in Artificial Intelligence',
    'Énfasis en machine learning, optimización y ciencia de datos aplicada.': 'Focus on machine learning, optimization and applied data science.',
    'Animación: Canales de señal electroencefalográfica con una ventana que se decodifica en palabras.': 'Animation: Electroencephalographic signal channels with a window that is decoded into words.',
    'Tesis de posgrado': 'Graduate thesis',
    'Habla imaginada a partir de EEG': 'Imagined speech from EEG',
    'Clasificación de señales electroencefalográficas para decodificar el habla imaginada mediante algoritmos de inteligencia artificial. En la animación, un canal de EEG se convierte en una imagen bidimensional, pasa por filtros convolucionales, los mapas se promedian, se apilan y una red perceptrón los clasifica.': 'Classification of electroencephalographic signals to decode imagined speech using artificial intelligence algorithms. In the animation, an EEG channel becomes a two-dimensional image, goes through convolutional filters, the feature maps are averaged and stacked, and a perceptron network classifies them.',
    'Animación: Partículas que atraviesan un embudo que reduce su representación.': 'Animation: Particles passing through a funnel that reduces their representation.',
    'Artículo científico': 'Research paper',
    'Una cota de Fano para representaciones reducidas': 'A Fano bound for reduced representations',
    'Una cota de Fano para representaciones reducidas en la decodificación del habla imaginada por electroencefalografía. Presentado en la Conferencia Internacional de Mecatrónica, Control e Inteligencia Artificial.': 'A Fano bound for reduced representations in imagined speech decoding from electroencephalography. Presented at the International Conference on Mechatronics, Control and Artificial Intelligence.',
    'Ver artículo': 'View paper',
    'Animación: Búsqueda por parches, rejilla de confianza, clustering DBSCAN y bounding box que localiza los árboles de una imagen.': 'Animation: Patch search, confidence grid, DBSCAN clustering and a bounding box that locates the trees in an image.',
    'Proyecto': 'Project',
    'Localización de objetos en imágenes': 'Object localization in images',
    'Algoritmo de detección de objetos con una CNN y clustering por densidad (DBSCAN). En la animación: búsqueda multiescala por parches, rejilla de puntos, confianza conjunta, umbralización, DBSCAN, valores extremos y bounding box con margen.': 'Object detection algorithm using a CNN and density-based clustering (DBSCAN). In the animation: multiscale patch search, point grid, joint confidence, thresholding, DBSCAN, extreme values and a bounding box with margin.',
    'Este algoritmo utiliza como componente un modelo de detección en imágenes para localizar posiciones específicas de objetos (buscados por el modelo entrenado) dentro de imágenes.': 'This algorithm uses an image detection model as a component to locate the specific positions of objects (those the trained model looks for) within images.',
    'Ver PDF': 'View PDF',
    'Ver demo': 'View demo',
    'Animación: Fotogramas de video que pasan por una red convolucional y los violentos se censuran.': 'Animation: Video frames pass through a convolutional network and the violent ones are censored.',
    'Censura automática de violencia en video': 'Automatic censoring of violence in video',
    'MobileNetV2 con transfer learning y ajuste fino (92 % de precisión). Se revisa un fotograma de cada tres; en cada uno se buscan parches pequeños, medianos y la imagen completa, y si hay contenido no apto el fotograma se colorea por completo de rojo, se bloquean los dos fotogramas siguientes y se agrupan los avisos en una sola notificación.': 'MobileNetV2 with transfer learning and fine-tuning (92% accuracy). One out of every three frames is checked; in each one, small patches, medium patches and the full image are scanned. If there is unsuitable content, the frame is fully colored red, the next two frames are blocked and the alerts are grouped into a single notification.',
    'Animación: Un nodo central reparte trabajo entre los nodos de un clúster de cómputo.': 'Animation: A central node distributes work among the nodes of a computing cluster.',
    'Cómputo paralelo en el clúster LAVIS (UNAM)': 'Parallel computing on the LAVIS cluster (UNAM)',
    'Paralelización del procesamiento y de algoritmos. Se hizo uso de HPC para manejar grandes volúmenes de video y reducir los tiempos de cómputo.': 'Parallelization of processing and algorithms. HPC was used to handle large volumes of video and reduce computing times.',
    'El tiempo de ejecución se reduce drásticamente, como puede observarse en el trabajo presentado. El manejo de la supercomputadora es por medio de SLURM, para la asignación de recursos compartidos.': 'Execution time drops dramatically, as shown in the presented work. The supercomputer is managed through SLURM for the allocation of shared resources.',
    'Benemérita Universidad Autónoma de Puebla': 'Meritorious Autonomous University of Puebla',
    'Licenciatura en Matemáticas': 'B.Sc. in Mathematics',
    'Formación en matemática aplicada, estadística, optimización y modelado.': 'Training in applied mathematics, statistics, optimization and modeling.',
    'Puebla, México': 'Puebla, Mexico',
    'Animación: Una rejilla en el plano complejo que se deforma al iterar una función.': 'Animation: A grid in the complex plane that deforms as a function is iterated.',
    'Tesis': 'Thesis',
    'Convergencia de Carathéodory para dominios de Baker': 'Carathéodory convergence for Baker domains',
    'Una introducción a la dinámica compleja. La animación recorre conjuntos de Julia de polinomios cuadráticos z² + c mientras c se mueve por el plano.': 'An introduction to complex dynamics. The animation sweeps through Julia sets of quadratic polynomials z² + c as c moves across the plane.',
    'Mi trabajo explica a profundidad y desde los fundamentos una equivalencia entre la conmutación de dos operadores reduciendo la complejidad algorítmica considerablemente.': 'My work explains in depth, from first principles, an equivalence involving the commutation of two operators, considerably reducing algorithmic complexity.',
    'Animación: Una población donde una infección se propaga, junto con las curvas S, I y R.': 'Animation: A population in which an infection spreads, along with the S, I and R curves.',
    'Prácticas profesionales': 'Internship',
    'Modelado epidemiológico SIR': 'SIR epidemiological modeling',
    'Modelos compartimentales basados en sistemas de ecuaciones diferenciales para analizar la dinámica de propagación de enfermedades infecciosas.': 'Compartmental models based on systems of differential equations to analyze the spread dynamics of infectious diseases.',
    'El modelado se realizó de forma independiente con dos metodologías distintas obteniendo resultados similares: sistemas de ecuaciones diferenciales paramétricas y autómatas celulares bidimensionales.': 'The modeling was carried out independently with two different methodologies, yielding similar results: parametric differential equation systems and two-dimensional cellular automata.',
    'Animación: Modos de vibración de una cuerda y su suma.': 'Animation: Vibration modes of a string and their sum.',
    'Congreso': 'Conference',
    'Introducción al problema de Sturm–Liouville': 'Introduction to the Sturm–Liouville problem',
    'Ponencia sobre ecuaciones diferenciales, presentada en la Conferencia Internacional de Matemáticas y sus Aplicaciones.': 'Talk on differential equations, presented at the International Conference on Mathematics and its Applications.',
    'Ver reconocimiento': 'View certificate',

    // Experiencia
    'Experiencia profesional': 'Professional experience',
    'Automatización, optimización y datos en producción.': 'Automation, optimization and <em>data</em> in production.',
    'Gobierno Municipal de Emiliano Zapata, Hidalgo': 'Municipal Government of Emiliano Zapata, Hidalgo',
    'Desarrollador de Inteligencia Artificial (Freelance)': 'Artificial Intelligence Developer (Freelance)',
    'Remoto': 'Remote',
    'Animación: Un mensaje de WhatsApp pasa por n8n y se guarda en una hoja de cálculo.': 'Animation: A WhatsApp message goes through n8n and is saved to a spreadsheet.',
    'Chatbot de WhatsApp con n8n': 'WhatsApp chatbot with n8n',
    'Diseño e implementación para el registro de anomalías en la red carretera del municipio, automatizando la recepción y captura de reportes.': 'Design and implementation for logging issues in the municipal road network, automating the intake and capture of reports.',
    'Almacenamiento ligero y centralizado. Base de datos en Google Sheets y Google Drive para guardar de forma organizada los reportes y sus archivos asociados.': '<b>Lightweight, centralized storage.</b> A Google Sheets and Google Drive database to keep reports and their associated files organized.',
    'Animación: Un tablero con barras, línea, dona e indicadores que se actualizan.': 'Animation: A dashboard with bars, a line, a donut and indicators that update.',
    'Interfaz': 'Interface',
    'Monitoreo con Google Apps Script': 'Monitoring with Google Apps Script',
    'Interfaz gráfica para el monitoreo y la gestión de alto nivel de la información recopilada, que facilita su consulta y seguimiento.': 'Graphical interface for high-level monitoring and management of the collected information, making it easy to query and follow up.',
    'Animación: Piezas de distintos tamaños que una regla clasifica y envía a su carril.': 'Animation: Pieces of different sizes that a rule classifies and sends to their lane.',
    'Automatización': 'Automation',
    'Reglas de negocio': 'Business rules',
    'Acomodo de productos (bin packing) de la marca Cloe automatizado con Python y openpyxl.': 'Automated product arrangement (bin packing) for the Cloe brand with Python and openpyxl.',
    'Se hacen clusters de productos de la marca atendiendo a la disponibilidad del producto en CEDIS, peso, dimensiones, reglas del negocio de clientes, estabilidad física, disponibilidad y reglas de marcas de envío, fechas y tiempos de entrega.': 'The brand’s products are clustered according to stock availability at distribution centers, weight, dimensions, client business rules, physical stability, shipping carrier availability and rules, dates and delivery times.',
    'Animación: Cajas que se acomodan dentro de un contenedor en tres dimensiones.': 'Animation: Boxes being packed into a container in three dimensions.',
    'Algoritmo': 'Algorithm',
    'Bin packing 3D metaheurístico': 'Metaheuristic 3D bin packing',
    'Incorpora las restricciones operativas del negocio para optimizar el aprovechamiento del espacio.': 'Incorporates the business’s operational constraints to optimize space usage.',
    'Se optimiza el costo del envío en función de la elección de la marca y método de traslado, considerando en todo momento distribución de los pallets que contienen las cajas de productos y distancia entre tiendas y centros de distribución.': 'Shipping cost is optimized based on the choice of carrier and transport method, always taking into account the layout of the pallets holding the product boxes and the distance between stores and distribution centers.',
    'La herramienta tiene una interfaz gráfica en Streamlit para que el equipo operativo la use, con control de versiones en GitHub. Se implementó dentro de una máquina virtual, lo que permite la ejecución remota y la disponibilidad continua del algoritmo.': 'The tool has a Streamlit graphical interface for the operations team, with version control on GitHub. It was deployed on a virtual machine, enabling remote execution and continuous availability of the algorithm.',
    'Ensambladora JAC': 'JAC Assembly Plant',
    'Ingeniero de Manufactura': 'Manufacturing Engineer',
    'Sahagún, Hidalgo': 'Sahagún, Hidalgo',
    'Animación: Estaciones de producción donde se forma una fila en el cuello de botella hasta que se reconfigura.': 'Animation: Production stations where a queue builds up at the bottleneck until the line is reconfigured.',
    'Optimización': 'Optimization',
    'Teoría de grafos en la línea de producción': 'Graph theory on the production line',
    'Identificación de cuellos de botella en las secuencias de producción y propuesta de reconfiguraciones para reducir los tiempos muertos entre estaciones. En la animación, las estaciones forman un grafo y se lanza el algoritmo de Kruskal para obtener su árbol de expansión de costo mínimo (MCST).': 'Identification of bottlenecks in production sequences and proposed reconfigurations to reduce idle time between stations. In the animation, the stations form a graph and Kruskal’s algorithm is run to obtain its minimum-cost spanning tree (MCST).',
    'Animación: Existencias de herramientas que suben y bajan, con alertas cuando están por debajo del mínimo.': 'Animation: Tool stock levels rising and falling, with alerts when they drop below the minimum.',
    'Control de inventario de herramientas': 'Tool inventory control',
    'Interfaz gráfica en Python integrada a una base de datos SQL, con registro de movimientos, alertas de existencias mínimas y consulta en tiempo real para el personal administrativo.': 'Python graphical interface integrated with a SQL database, with movement logging, minimum-stock alerts and real-time lookups for administrative staff.',
    'Generación automática de códigos de barra únicos para cada producto, web scrapping para chequeo de precios en productos de consumo constante.': 'Automatic generation of unique barcodes for each product, and web scraping to check prices of frequently purchased items.',
    'Animación: Documentos que se llenan solos a partir de una plantilla y se apilan.': 'Animation: Documents that fill themselves in from a template and stack up.',
    'Macros de Excel (VBA)': 'Excel macros (VBA)',
    'Generación automática de documentación técnica y reportes recurrentes: elimina la elaboración manual y estandariza el formato entregado a otras áreas.': 'Automatic generation of technical documentation and recurring reports: it removes manual work and standardizes the format delivered to other departments.',
    'La incorporación de APIs de LLMs comerciales y open-access (Ollama) permite automatizar tareas complejas que antes de la implementación requerían horas de trabajo realizado por ingenieros de planta. Este tipo de trabajos permite a los expertos enfocarse en actividades que agreguen valor al proceso.': 'Integrating commercial and open-access LLM APIs (Ollama) makes it possible to automate complex tasks that previously took plant engineers hours of work. This lets experts focus on activities that add value to the process.',
    'Animación: Datos que se calculan como indicador y se reparten a varias personas.': 'Animation: Data computed into an indicator and distributed to several people.',
    'Workflows en Power Automate': 'Power Automate workflows',
    'Cálculo y distribución automática de indicadores clave de desempeño (KPIs), en lugar del reporteo manual entre turnos y áreas. En la animación, un flujo de 22 nodos: disparador, orígenes de datos, transformaciones, condiciones, ramas y acciones por las que circulan las ejecuciones.': 'Automatic calculation and distribution of key performance indicators (KPIs), replacing manual reporting between shifts and departments. In the animation, a 22-node flow: trigger, data sources, transformations, conditions, branches and actions through which runs flow.',
    'Animación: Datos de SQL, Excel y sistemas que llegan a un solo tablero.': 'Animation: Data from SQL, Excel and systems arriving at a single dashboard.',
    'Analítica': 'Analytics',
    'Dashboards en Power BI': 'Power BI dashboards',
    'Balances de todas las líneas de producción de la planta, con datos de SQL, Excel y sistemas de manufactura reunidos en un solo panel de seguimiento para la dirección.': 'Balances for every production line in the plant, with data from SQL, Excel and manufacturing systems brought together in a single tracking dashboard for management.',
    'Los datos fueron ingresados y gestionados por medio de Power Apps, una aplicación gratuita dentro de la suite de Office 365 para crear aplicaciones web, logrando una mejora considerable en la trazabilidad del proceso sin costo económico adicional.': 'Data was entered and managed through Power Apps, a free application within the Office 365 suite for building web apps, achieving a considerable improvement in process traceability at no additional cost.',
    'Animación: Una curva sigmoide que se ajusta para separar dos clases de puntos.': 'Animation: A sigmoid curve that adjusts to separate two classes of points.',
    'Regresión logística': 'Logistic regression',
    'Modelo para evaluar la efectividad del proceso de alineación, que aporta un criterio cuantitativo a decisiones que antes dependían solo de la inspección visual.': 'A model to evaluate the effectiveness of the alignment process, bringing a quantitative criterion to decisions that previously relied only on visual inspection.',
    'La implementación de este modelo redujo en 80 % las unidades inspeccionadas físicamente (instancias con confianza alta), disminuyendo el tiempo de procesamiento de las unidades.': 'Implementing this model cut physically inspected units by 80% (high-confidence instances), reducing unit processing time.',
    'Este fue el primer modelo de ML que conocí y decidí entonces estudiar la maestría en IA.': 'This was the first ML model I worked with, and it is what led me to pursue a master’s degree in AI.',
    'Bambú Diseño': 'Bambú Diseño',
    'Asistente de Diseño Gráfico': 'Graphic Design Assistant',
    'Apan, Hidalgo': 'Apan, Hidalgo',
    'Partidas que se suman automáticamente en un total mientras corre un cronómetro': 'Line items automatically adding up to a total while a stopwatch runs',
    'Presupuestos automáticos': 'Automated quotes',
    'Elaboración de presupuestos automatizada, que redujo el tiempo de cotización para los clientes.': 'Automated quote preparation, which reduced quoting time for clients.',
    'Una forma vectorial con puntos de anclaje y manejadores que se mueven': 'A vector shape with moving anchor points and handles',
    'Diseño': 'Design',
    'Diseño gráfico': 'Graphic design',
    'Piezas gráficas en Adobe Illustrator y procesamiento digital de imágenes para distintos proyectos.': 'Graphic pieces in Adobe Illustrator and digital image processing for various projects.',
    'Los bloques de una página web que se arman en su lugar': 'The blocks of a web page snapping into place',
    'Sitios web': 'Websites',
    'Desarrollo con HTML, CSS y JavaScript como apoyo a los servicios de la agencia.': 'Development with HTML, CSS and JavaScript supporting the agency’s services.',

    // Logros
    'Reconocimientos y logros': 'Awards and achievements',
    'Decisiones financieras que destacan.': 'Financial decisions that <em>stand out</em>.',
    'Un árbol de cinco capas de bolitas que se despliega, calcula el valor esperado hacia atrás y resalta el mejor camino': 'A five-layer tree of nodes that unfolds, computes the expected value backwards and highlights the best path',
    'Competencia nacional': 'National competition',
    'Finalista nacional · Business Talent': 'National finalist · Business Talent',
    'Destaqué entre equipos de todo el país por la solidez en la toma de decisiones financieras dentro de un simulador empresarial. La animación ilustra un árbol de decisión de cinco capas: se despliega desde la raíz hasta la última capa, se calcula el valor esperado hacia atrás y se recorre el mejor camino.': 'I stood out among teams from across the country for sound financial decision-making in a business simulator. The animation shows a five-layer decision tree: it unfolds from the root to the last layer, the expected value is computed backwards and the best path is traced.',

    // Habilidades
    'Herramientas para cada tipo de problema.': 'Tools for every <em>kind of problem</em>.',
    'Lenguajes y bases de datos': 'Languages and databases',
    'Analítica y modelado': 'Analytics and modeling',
    'PLN': 'NLP',
    'Estadística': 'Statistics',
    'Optimización matemática': 'Mathematical optimization',
    'Fine tuning': 'Fine-tuning',
    'Herramientas de negocio': 'Business tools',
    'Excel avanzado': 'Advanced Excel',
    'Idioma': 'Language',
    'Inglés · B2': 'English · <b>B2</b>',
    'Nivel intermedio-alto del Marco Común Europeo de Referencia.': 'Upper-intermediate level of the Common European Framework of Reference.',
    'Certificaciones': 'Certifications',
    'Diplomado en Análisis de Datos': 'Data Analysis Certificate',
    'Diplomado en Estadística Inferencial en R': 'Inferential Statistics in R Certificate',
    'Fundamentos de Power BI': 'Power BI Fundamentals',
    'Excel Avanzado': 'Advanced Excel',

    // Contacto
    '¿Trabajamos juntos?': 'Shall we work <em>together</em>?',
    '· Querétaro, Querétaro, México': '· Querétaro, Querétaro, Mexico',
    'Tu nombre': 'Your name',
    'Tu correo': 'Your email',
    'Cuéntame qué quieres resolver': 'Tell me what you want to solve',
    'Enviar mensaje': 'Send message',
    'Volver arriba ↑': 'Back to top ↑',

    // Slidebox y chat
    'Avance de la página': 'Page progress',
    '¿Quién soy?': 'Who am I?',
    'Cerrar chat': 'Close chat',
    'Abrir chat': 'Open chat',
    'Mensaje': 'Message',
    'Enviar': 'Send',
    'Escribe tu mensaje…': 'Type your message…',
  };
  // el título del chat lleva un punto de color (<i>) antes del texto
  const HTML_PREFIX = { '¿Quién soy?': '<i></i>' };

  const INLINE = new Set(['EM', 'B', 'I', 'BR', 'STRONG', 'SUP']);
  const SKIP = '.chat-log, .status, .err, .rotator, script, style, svg, canvas, textarea, input';
  const ATTRS = ['aria-label', 'placeholder', 'data-words', 'title'];
  const norm = (s) => s.replace(/\s+/g, ' ').trim();

  const origHTML = new WeakMap();   // elemento → { html, key }
  const origText = new WeakMap();   // nodo de texto → texto original
  const origAttr = new WeakMap();   // elemento → { atributo: valor original }

  let lang = 'es';
  try { lang = localStorage.getItem(STORE) === 'en' ? 'en' : 'es'; } catch (e) {}

  const isLeaf = (el) => [...el.children].every((c) => INLINE.has(c.tagName));

  function walk(el) {
    if (el.matches(SKIP)) return;
    if (el.children.length && isLeaf(el) || !el.children.length) {
      let o = origHTML.get(el);
      if (!o) { const key = norm(el.textContent); if (!(key in EN)) return; o = { html: el.innerHTML, key }; origHTML.set(el, o); }
      el.innerHTML = lang === 'en' ? (HTML_PREFIX[o.key] || '') + EN[o.key] : o.html;
      return;
    }
    [...el.childNodes].forEach((n) => {
      if (n.nodeType === 1) walk(n);
      else if (n.nodeType === 3) {
        let src = origText.get(n);
        if (src === undefined) { if (!(norm(n.data) in EN)) return; src = n.data; origText.set(n, src); }
        const lead = src.match(/^\s*/)[0], trail = src.match(/\s*$/)[0];
        n.data = lang === 'en' ? lead + EN[norm(src)] + trail : src;
      }
    });
  }

  function translateAttrs(el) {
    ATTRS.forEach((a) => {
      if (!el.hasAttribute(a)) return;
      let o = origAttr.get(el); if (!o) { o = {}; origAttr.set(el, o); }
      if (!(a in o)) { const v = el.getAttribute(a); if (!(norm(v) in EN)) return; o[a] = v; }
      el.setAttribute(a, lang === 'en' ? EN[norm(o[a])] : o[a]);
    });
  }

  // los campos de formulario y el chat solo necesitan sus atributos
  function walkAttrsOnly(root) { [root, ...root.querySelectorAll('*')].forEach(translateAttrs); }

  let metaDesc = null, metaOrig = null, titleOrig = null;
  function apply() {
    document.documentElement.lang = lang;
    if (titleOrig === null) titleOrig = document.title;
    document.title = lang === 'en' ? (EN[titleOrig] || titleOrig) : titleOrig;
    metaDesc = metaDesc || document.querySelector('meta[name="description"]');
    if (metaDesc) { if (metaOrig === null) metaOrig = metaDesc.content; metaDesc.content = lang === 'en' ? (EN[norm(metaOrig)] || metaOrig) : metaOrig; }
    walk(document.body);
    walkAttrsOnly(document.body);
    syncToggle();
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  }

  // ---------- Interruptor deslizante ES / EN ----------
  let toggle = null;
  function syncToggle() {
    if (!toggle) return;
    toggle.setAttribute('aria-checked', lang === 'en' ? 'true' : 'false');
    toggle.classList.toggle('en', lang === 'en');
  }
  function buildToggle() {
    const nav = document.getElementById('nav'); if (!nav) return;
    toggle = document.createElement('button');
    toggle.type = 'button'; toggle.className = 'lang';
    toggle.setAttribute('role', 'switch'); toggle.setAttribute('aria-label', 'Cambiar idioma');
    toggle.innerHTML = '<span class="lang-knob" aria-hidden="true"></span><span class="lang-opt" data-l="es">Español</span><span class="lang-opt" data-l="en">Inglés</span>';
    toggle.addEventListener('click', () => setLang(lang === 'en' ? 'es' : 'en'));
    const pill = nav.querySelector('.pill');
    const right = document.createElement('div'); right.className = 'nav-end';
    if (pill) { nav.insertBefore(right, pill); right.append(toggle, pill); } else { nav.appendChild(right); right.append(toggle); }
  }

  function setLang(l) {
    lang = l === 'en' ? 'en' : 'es';
    try { localStorage.setItem(STORE, lang); } catch (e) {}
    apply();
  }

  // texto para mensajes que se generan desde JavaScript
  const t = (es, en) => (lang === 'en' ? en : es);

  window.I18N = { get lang() { return lang; }, setLang, t };

  buildToggle();
  // se aplica cuando ya existen todos los elementos (incluido el chat, que se crea después)
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply); else apply();
})();
