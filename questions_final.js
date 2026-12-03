// Banco de 60 preguntas estructuradas: Cuestionario de Estudio y Repaso - Arquitectura de Computadoras
// Tematica: Circuitos Integrados, Almacenamiento y Mantenimiento Correctivo
// Basado estrictamente en el documento oficial proporcionado, sin invenciones.

const FINAL_QUESTIONS_DATA = [
  // BLOQUE I: TIPOS DE CIRCUITOS INTEGRADOS Y PRECAUCIONES EN SU MANEJO
  {
    id: 1,
    modulo: "Bloque I: Circuitos Integrados",
    pregunta: "1. ¿Qué es un circuito integrado (CI) y cuál es el material semiconductor en el que se fabrica habitualmente?",
    respuestaCorrecta: "Es un componente electrónico que integra múltiples elementos como transistores, resistencias, condensadores y diodos, fabricados e interconectados sobre una pequeña pieza de material semiconductor, generalmente silicio.",
    distractores: [
      "Es una placa de circuito impreso de gran tamaño que solo interconecta cables SATA y conectores de alimentación ATX mediante pistas de aluminio.",
      "Es un dispositivo mecánico con platos giratorios y cabezales móviles fabricado habitualmente sobre láminas de cobre puro.",
      "Es un encapsulado plástico vacío cuya única función es almacenar energía eléctrica de alto voltaje como un condensador independiente."
    ],
    explicacion: "Un circuito integrado reúne en un único chip múltiples componentes electrónicos microscópicos (transistores, resistencias, condensadores y diodos) sobre una oblea semiconductora, habitualmente de silicio."
  },
  {
    id: 2,
    modulo: "Bloque I: Circuitos Integrados",
    pregunta: "2. ¿Cuál es la función principal de los circuitos integrados dentro de una computadora?",
    respuestaCorrecta: "Permiten procesar información, almacenar datos, controlar dispositivos y administrar la comunicación entre los diferentes componentes del sistema.",
    distractores: [
      "Únicamente disipar el calor generado por los ventiladores del gabinete hacia el exterior sin intervenir en los datos.",
      "Reemplazar los cables de corriente alterna de la toma eléctrica para convertir la fuente ATX en un regulador mecánico.",
      "Limitarse exclusivamente a proteger los pines metálicos externos contra golpes físicos sin realizar procesamiento lógico."
    ],
    explicacion: "Dentro de la arquitectura de una computadora, los circuitos integrados cumplen funciones esenciales de procesamiento, almacenamiento, control de periféricos y gestión de la comunicación interna."
  },
  {
    id: 3,
    modulo: "Bloque I: Circuitos Integrados",
    pregunta: "3. ¿Qué sucede a nivel de circuitos integrados cuando un usuario ejecuta un programa en una computadora?",
    respuestaCorrecta: "El procesador utiliza sus circuitos integrados para interpretar instrucciones, realizar operaciones matemáticas y controlar el funcionamiento de otros componentes del sistema.",
    distractores: [
      "Los circuitos integrados analógicos desconectan la memoria RAM para convertir las instrucciones binarias en voltajes continuos de audio.",
      "El circuito BIOS/UEFI toma el control exclusivo de todas las operaciones matemáticas mientras el procesador permanece inactivo.",
      "Los encapsulados BGA cambian físicamente la posición de sus esferas de soldadura para crear nuevas particiones GPT en el disco."
    ],
    explicacion: "Al ejecutar un programa, los circuitos integrados del procesador decodifican e interpretan las instrucciones, ejecutan cálculos y coordinan al resto de los subsistemas."
  },
  {
    id: 4,
    modulo: "Bloque I: Circuitos Integrados",
    pregunta: "4. ¿Cómo se clasifican los circuitos integrados según el tipo de señal que procesan?",
    respuestaCorrecta: "Se clasifican en tres grandes categorías: circuitos integrados analógicos, circuitos integrados digitales y circuitos integrados mixtos.",
    distractores: [
      "Se clasifican únicamente en circuitos integrados de montaje superficial (SOIC) y de inserción tradicional (DIP).",
      "Se dividen en circuitos integrados de partición GPT, circuitos MBR y circuitos de sistema de archivos NTFS.",
      "Se agrupan en circuitos integrados de almacenamiento magnético, circuitos ópticos y circuitos de refrigeración líquida."
    ],
    explicacion: "Atendiendo al tipo de señal eléctrica que manipulan, los circuitos integrados se dividen en analógicos (señales continuas), digitales (niveles lógicos discretos) y mixtos (combinación de ambos)."
  },
  {
    id: 5,
    modulo: "Bloque I: Circuitos Integrados",
    pregunta: "5. ¿Qué son los circuitos integrados analógicos y qué tipo de señales procesan?",
    respuestaCorrecta: "Son aquellos que trabajan con señales continuas, es decir, señales eléctricas que cambian constantemente y pueden tomar diferentes valores dentro de un intervalo.",
    distractores: [
      "Son circuitos que procesan exclusivamente datos binarios discretos representados únicamente mediante los valores 0 y 1.",
      "Son dispositivos que convierten archivos del sistema NTFS en estructuras lógicas FAT32 para memorias USB.",
      "Son chips que solo funcionan cuando el voltaje permanece absolutamente fijo sin ninguna variación dentro de un sistema digital."
    ],
    explicacion: "Los circuitos integrados analógicos operan sobre señales continuas que varían de forma progresiva y pueden adoptar infinitos valores dentro de un rango determinado."
  },
  {
    id: 6,
    modulo: "Bloque I: Circuitos Integrados",
    pregunta: "6. ¿Cuáles son las principales características y áreas de aplicación de los circuitos integrados analógicos?",
    respuestaCorrecta: "Procesan señales continuas, trabajan con voltajes y corrientes variables y se emplean principalmente en amplificación y regulación de señales, siendo comunes en sistemas de audio, sensores y fuentes de alimentación.",
    distractores: [
      "Ejecutan instrucciones de programas en binario y se emplean únicamente en compuertas AND, memorias RAM y microprocesadores.",
      "Combinan exclusivamente señales digitales con particiones de disco para controlar las líneas PCI Express de la placa madre.",
      "Trabajan únicamente con niveles discretos de 0 y 1 y se usan solo para almacenar el firmware de inicialización BIOS/UEFI."
    ],
    explicacion: "Al manejar voltajes y corrientes variables de forma continua, los CI analógicos son ideales para amplificar y regular energía o señales en audio, sensores y fuentes de alimentación."
  },
  {
    id: 7,
    modulo: "Bloque I: Circuitos Integrados",
    pregunta: "7. ¿Cuál es la función del circuito integrado LM741 y a qué categoría pertenece?",
    respuestaCorrecta: "El LM741 es un amplificador operacional perteneciente a los circuitos integrados analógicos, utilizado para amplificar señales eléctricas de baja intensidad.",
    distractores: [
      "El LM741 es una compuerta lógica cuádruple AND perteneciente a los circuitos integrados digitales para operaciones booleanas.",
      "El LM741 es un circuito integrado mixto encargado de convertir señales de micrófono mediante códecs de audio hacia el bus PCIe.",
      "El LM741 es un regulador digital que entrega exactamente 12 voltios fijos en el conector ATX de 24 pines de la fuente."
    ],
    explicacion: "El LM741 es un amplificador operacional clásico de la categoría analógica, diseñado para incrementar la amplitud de señales eléctricas débiles."
  },
  {
    id: 8,
    modulo: "Bloque I: Circuitos Integrados",
    pregunta: "8. ¿Qué función cumple el circuito integrado regulador de voltaje 7805?",
    respuestaCorrecta: "Es un circuito integrado analógico que proporciona una salida regulada de aproximadamente 5 voltios dentro de sus condiciones especificadas de funcionamiento.",
    distractores: [
      "Es un circuito integrado digital que contiene cuatro compuertas lógicas AND para realizar operaciones aritméticas.",
      "Es un amplificador operacional mixto encargado de procesar gráficos en paralelo dentro de la GPU.",
      "Es un chip de memoria no volátil donde se almacena la tabla de particiones GPT del sistema operativo."
    ],
    explicacion: "El 7805 pertenece a los circuitos integrados analógicos y su tarea específica es mantener una salida de voltaje estable de aproximadamente 5 V."
  },
  {
    id: 9,
    modulo: "Bloque I: Circuitos Integrados",
    pregunta: "9. ¿Qué son los circuitos integrados digitales y mediante qué valores representan la información?",
    respuestaCorrecta: "Son circuitos que procesan información mediante niveles lógicos discretos, representados generalmente por los valores binarios 0 y 1.",
    distractores: [
      "Son circuitos que trabajan exclusivamente con señales eléctricas continuas que cambian constantemente dentro de un intervalo.",
      "Son amplificadores operacionales diseñados para elevar señales analógicas de sensores de temperatura sin usar lógica binaria.",
      "Son estructuras metálicas pasivas encargadas únicamente de sostener el chip semiconductor y protegerlo del polvo."
    ],
    explicacion: "Los CI digitales trabajan con estados discretos bien definidos (bajo/alto) que corresponden al sistema binario (0 y 1) para representar y procesar datos."
  },
  {
    id: 10,
    modulo: "Bloque I: Circuitos Integrados",
    pregunta: "10. ¿Qué capacidades de procesamiento e integración caracterizan a los circuitos integrados digitales?",
    respuestaCorrecta: "Procesan información binaria, realizan operaciones lógicas y aritméticas, se utilizan en sistemas de control y procesamiento, y pueden contener desde unas pocas compuertas hasta miles de millones de transistores.",
    distractores: [
      "Procesan únicamente voltajes analógicos continuos y no pueden superar nunca los diez transistores por encapsulado.",
      "Se limitan a regular el voltaje de salida a 5 voltios en fuentes de alimentación sin ejecutar operaciones lógicas ni aritméticas.",
      "Funcionan exclusivamente con platos magnéticos giratorios y cabezales móviles para almacenar datos temporales."
    ],
    explicacion: "Su escala de integración abarca desde sencillos circuitos de compuertas lógicas hasta complejos procesadores con miles de millones de transistores orientados al cálculo y control."
  },
  {
    id: 11,
    modulo: "Bloque I: Circuitos Integrados",
    pregunta: "11. Mencione tres ejemplos concretos de circuitos integrados digitales y la función de cada uno.",
    respuestaCorrecta: "1) Compuertas lógicas 74LS08 (contienen cuatro compuertas AND para realizar operaciones lógicas); 2) Microprocesadores (ejecutan instrucciones, realizan cálculos y coordinan operaciones); 3) Memorias RAM (almacenan temporalmente datos e instrucciones que utiliza el procesador).",
    distractores: [
      "1) Amplificador LM741 (amplifica señales bajas); 2) Regulador 7805 (entrega 5 voltios); 3) Convertidor ADC (digitaliza audio).",
      "1) Encapsulado DIP (protege el chip); 2) Cable SATA (conecta discos); 3) Probador ATX (verifica voltajes de la fuente).",
      "1) Códecs de audio (mezclan señales); 2) Encapsulado BGA (conecta con esferas); 3) Disco HDD (almacena en platos)."
    ],
    explicacion: "Las compuertas 74LS08, los microprocesadores y las memorias RAM operan íntegramente con lógica binaria (0 y 1), siendo ejemplos representativos de CI digitales."
  },
  {
    id: 12,
    modulo: "Bloque I: Circuitos Integrados",
    pregunta: "12. ¿Qué son los circuitos integrados mixtos y cuál es su utilidad principal en la interacción con el entorno?",
    respuestaCorrecta: "Son dispositivos que combinan circuitos analógicos y digitales dentro de un mismo chip, permitiendo procesar señales del mundo físico y convertirlas en información digital, o realizar el proceso inverso.",
    distractores: [
      "Son encapsulados híbridos que mezclan conexiones SATA y PATA dentro de una misma unidad de almacenamiento magnético.",
      "Son circuitos que exclusivamente realizan operaciones lógicas AND sin aceptar ningún tipo de señal continua del entorno.",
      "Son reguladores de voltaje que únicamente funcionan en tarjetas de expansión PCI Express de video antiguo."
    ],
    explicacion: "Los CI mixtos sirven de puente entre el mundo físico continuo (analógico) y el procesamiento lógico de la computadora (digital) integrando ambas tecnologías en un chip."
  },
  {
    id: 13,
    modulo: "Bloque I: Circuitos Integrados",
    pregunta: "13. Mencione cuatro ejemplos de circuitos integrados mixtos y explique cómo intervienen en una tarjeta de sonido.",
    respuestaCorrecta: "Ejemplos: convertidores analógico-digitales (ADC), convertidores digital-analógicos (DAC), circuitos de administración de energía y códecs de audio. En una tarjeta de sonido, convierten las señales analógicas provenientes de un micrófono en información digital procesable por la computadora, y viceversa para la salida de audio.",
    distractores: [
      "Ejemplos: 74LS08, RAM, CPU y BIOS. En una tarjeta de sonido regulan los 5 voltios del regulador 7805 hacia las bocinas.",
      "Ejemplos: encapsulados DIP, SOIC, QFP y BGA. En una tarjeta de sonido almacenan permanentemente los archivos de música en formato NTFS.",
      "Ejemplos: discos HDD, SSD SATA, M.2 NVMe y Molex. En una tarjeta de sonido verifican la salud SMART de los altavoces."
    ],
    explicacion: "Los ADC, DAC, circuitos de energía y códecs de audio integran secciones analógicas y digitales; en audio digitalizan la entrada de micrófono (ADC) y reconvierten datos binarios en ondas sonoras (DAC)."
  },
  {
    id: 14,
    modulo: "Bloque I: Circuitos Integrados",
    pregunta: "14. ¿Qué es el encapsulado de un circuito integrado y qué funciones cumple?",
    respuestaCorrecta: "Es la estructura física externa que protege el chip semiconductor interno contra daños físicos o ambientales y proporciona los terminales metálicos necesarios para conectarlo con otros componentes electrónicos.",
    distractores: [
      "Es el software de bajo nivel grabado en memoria que inicializa los dispositivos y verifica la tabla de particiones GPT.",
      "Es la capa de pasta térmica aplicada entre la base del disipador y la placa madre para evitar cortocircuitos por humedad.",
      "Es la herramienta de diagnóstico en consola utilizada para reparar el almacén de componentes del sistema operativo."
    ],
    explicacion: "El encapsulado cumple una doble función vital: resguardar el delicado núcleo de silicio frente al entorno y brindar los contactos o pines para montarlo y conectarlo en el circuito."
  },
  {
    id: 15,
    modulo: "Bloque I: Circuitos Integrados",
    pregunta: "15. ¿Qué características definen a los encapsulados DIP y SOIC?",
    respuestaCorrecta: "El encapsulado DIP (Dual In-line Package) posee dos filas paralelas de terminales metálicas y se usa en prácticas educativas y circuitos tradicionales; el SOIC (Small Outline Integrated Circuit) es un encapsulado de montaje superficial mucho más pequeño que el DIP.",
    distractores: [
      "El DIP utiliza pequeñas esferas de soldadura en la base inferior, mientras que el SOIC solo tiene terminales en los cuatro lados.",
      "El DIP es un estándar exclusivo de los microprocesadores modernos de alto rendimiento y el SOIC solo se usa en fuentes ATX.",
      "Ambos encapsulados carecen por completo de terminales metálicos y se conectan únicamente mediante ranuras M.2 NVMe."
    ],
    explicacion: "DIP se distingue por sus dos hileras paralelas de pines pasantes ideales para protoboards y circuitos clásicos; SOIC reduce drásticamente el tamaño al emplear montaje superficial (SMD)."
  },
  {
    id: 16,
    modulo: "Bloque I: Circuitos Integrados",
    pregunta: "16. ¿En qué se diferencian los encapsulados QFP y BGA?",
    respuestaCorrecta: "El QFP (Quad Flat Package) tiene sus terminales metálicos distribuidos en los cuatro lados del paquete, mientras que el BGA (Ball Grid Array) utiliza pequeñas esferas de soldadura ubicadas en la parte inferior del chip para realizar las conexiones eléctricas, siendo frecuente en procesadores modernos.",
    distractores: [
      "El QFP tiene únicamente dos filas paralelas de pines largos para prácticas escolares, mientras que el BGA usa cables planos IDE de 80 hilos.",
      "El QFP utiliza esferas de soldadura en la base inferior del chip, mientras que el BGA tiene pines en solo dos extremos opuestos.",
      "No tienen diferencias físicas; ambos son nombres comerciales del mismo encapsulado usado únicamente en reguladores analógicos 7805."
    ],
    explicacion: "QFP distribuye sus patas alrededor de los cuatro bordes del paquete plano, mientras que BGA aprovecha toda la cara inferior con una matriz de esferas de soldadura para lograr altísima densidad de conexiones."
  },
  {
    id: 17,
    modulo: "Bloque I: Circuitos Integrados",
    pregunta: "17. ¿Qué funciones cumplen el Chipset, la GPU y la memoria BIOS/UEFI dentro de la arquitectura de una computadora?",
    respuestaCorrecta: "El Chipset facilita la comunicación entre los componentes según la arquitectura; la GPU procesa gráficos y ejecuta operaciones paralelas; y el circuito BIOS/UEFI almacena el firmware encargado de la inicialización del equipo.",
    distractores: [
      "El Chipset amplifica señales de micrófono; la GPU regula los 5V de la fuente ATX; y la BIOS/UEFI particiona discos en formato exFAT.",
      "El Chipset almacena archivos de usuario; la GPU reemplaza al sistema operativo Windows; y la BIOS/UEFI mide el estado SMART de discos HDD.",
      "El Chipset ejecuta comandos SFC; la GPU controla los pines Maestro/Esclavo PATA; y la BIOS/UEFI enfría el procesador por aire."
    ],
    explicacion: "Cada uno cumple un rol específico: el Chipset gestiona los enlaces entre subsistemas, la GPU se especializa en cómputo gráfico/paralelo y el chip BIOS/UEFI aloja el firmware de arranque."
  },
  {
    id: 18,
    modulo: "Bloque I: Circuitos Integrados",
    pregunta: "18. ¿Por qué una computadora no puede funcionar correctamente si uno de sus circuitos integrados principales sufre daños?",
    respuestaCorrecta: "Porque los circuitos integrados trabajan de manera coordinada; el daño en uno esencial provoca fallos de arranque, pérdida de información, interrupciones en la comunicación interna o el mal funcionamiento de subsistemas y dispositivos específicos.",
    distractores: [
      "Porque el sistema operativo convierte automáticamente cualquier daño físico de silicio en un error lógico reparable con CHKDSK.",
      "Porque los demás chips aumentan su voltaje hasta quemar el cable de alimentación ATX de 24 pines de forma intencional.",
      "Porque los encapsulados BGA se desconectan de las ranuras PCI Express para proteger las memorias USB conectadas."
    ],
    explicacion: "La arquitectura computacional depende de la cooperación estricta entre sus CI esenciales; si uno falla, se rompe la cadena de comunicación, arranque, procesamiento o control."
  },
  {
    id: 19,
    modulo: "Bloque I: Circuitos Integrados",
    pregunta: "19. ¿Qué es una descarga electrostática (ESD) y qué medidas preventivas deben aplicarse al manipular circuitos integrados?",
    respuestaCorrecta: "Es la transferencia repentina de electricidad estática acumulada en el cuerpo humano hacia los terminales de un circuito integrado, dañando sus componentes internos. Se previene usando pulsera antiestática conectada a puesta a tierra, trabajando sobre superficies antiestáticas, evitando tocar los terminales y guardando los chips en bolsas antiestáticas.",
    distractores: [
      "Es una sobrecarga provocada por conectar un cable Molex invertido y se previene aplicando alcohol isopropílico sobre el chip encendido.",
      "Es la pérdida de datos al formatear una memoria USB en NTFS y se previene inicializando previamente el disco con estilo MBR.",
      "Es el sobrecalentamiento del encapsulado DIP al soldar sin pasta térmica y se previene instalando un controlador desde Windows Update."
    ],
    explicacion: "La descarga electrostática puede destruir microscópicamente las uniones internas del semiconductor; el protocolo ESD exige pulsera a tierra, tapete antiestático, manejo por bordes y bolsas ESD."
  },
  {
    id: 20,
    modulo: "Bloque I: Circuitos Integrados",
    pregunta: "20. ¿Cuáles son las reglas de manipulación física, control eléctrico y almacenamiento seguro de circuitos integrados?",
    respuestaCorrecta: "Físicamente: sujetarlos por los bordes sin tocar ni doblar los pines ni apoyarlos en superficies metálicas sin protección. Eléctricamente: verificar el voltaje nominal, respetar la polaridad, evitar cortocircuitos y controlar la temperatura de soldadura. Almacenamiento: guardarlos identificados en bolsas antiestáticas dentro de lugares secos y limpios.",
    distractores: [
      "Físicamente: sujetarlos por los pines para descargar estática sobre metal. Eléctricamente: ignorar la polaridad si el voltaje es menor a 12V. Almacenamiento: guardarlos sueltos en recipientes húmedos.",
      "Físicamente: doblar las patas para encajarlos en zócalos distintos. Eléctricamente: usar la máxima temperatura de soldadura posible. Almacenamiento: envolverlos en papel aluminio común sin etiquetar.",
      "Físicamente: limpiarlos con agua antes de montarlos. Eléctricamente: medir los pines energizados con un destornillador metálico. Almacenamiento: dejarlos expuestos al aire sobre la fuente ATX."
    ],
    explicacion: "El cuidado integral abarca tres frentes: trato mecánico cuidadoso por bordes sin deformar pines, rigor en voltajes/polaridad/temperatura térmica y resguardo seco e identificado en bolsas antiestáticas."
  },

  // BLOQUE II: ENSAMBLE Y CONFIGURACION DE UNIDADES DE DISCO Y TARJETAS DE EXPANSION
  {
    id: 21,
    modulo: "Bloque II: Almacenamiento y Expansión",
    pregunta: "21. ¿Qué es una unidad de almacenamiento en una computadora y de qué factores depende su rendimiento?",
    respuestaCorrecta: "Es un dispositivo encargado de conservar información de forma temporal o permanente (sistema operativo, programas y archivos). Su capacidad suele medirse en GB o TB, y su rendimiento depende principalmente de la tecnología interna, la interfaz de conexión y el tipo de carga de trabajo.",
    distractores: [
      "Es un circuito integrado analógico que regula 5 voltios y cuyo rendimiento depende únicamente del tamaño del encapsulado SOIC.",
      "Es una tarjeta de expansión PCIe exclusiva de audio cuyo rendimiento depende solo de la longitud del cable plano IDE de 40 hilos.",
      "Es una utilidad integrada de Windows encargada de limpiar el registro del sistema operativo sin conservar ningún archivo del usuario."
    ],
    explicacion: "Las unidades de almacenamiento retienen el SO, aplicaciones y datos (en GB o TB); su desempeño varía según si usan tecnología mecánica o flash, el bus/interfaz (SATA vs. PCIe/NVMe) y el patrón de trabajo."
  },
  {
    id: 22,
    modulo: "Bloque II: Almacenamiento y Expansión",
    pregunta: "22. ¿Qué características técnicas distinguen a un disco duro HDD?",
    respuestaCorrecta: "Utiliza platos magnéticos giratorios y cabezales móviles conectados habitualmente mediante interfaz SATA; ofrece gran capacidad de almacenamiento a menor costo, pero es sensible a golpes y vibraciones debido a sus piezas mecánicas.",
    distractores: [
      "Emplea exclusivamente chips de memoria flash sin partes móviles conectados directamente a la ranura M.2 mediante protocolo NVMe.",
      "Es una memoria volátil de estado sólido que pierde toda la información almacenada en el instante en que se desconecta el cable ATX.",
      "Posee resistencia total a caídas fuertes y vibraciones extremas gracias a que opera mediante esferas de soldadura BGA sin partes móviles."
    ],
    explicacion: "El HDD basa su funcionamiento en mecánica de precisión (platos magnéticos en rotación y cabezales lectores), logrando bajo costo por gigabyte a cambio de menor velocidad y fragilidad física."
  },
  {
    id: 23,
    modulo: "Bloque II: Almacenamiento y Expansión",
    pregunta: "23. ¿Cuál es la diferencia fundamental entre un SSD SATA y un SSD M.2 NVMe?",
    respuestaCorrecta: "Ambos utilizan memoria flash sin partes móviles, pero el SSD SATA está limitado por el ancho de banda de la interfaz SATA (con cables de datos y alimentación), mientras que el SSD M.2 NVMe se inserta en una ranura M.2 compatible utilizando el protocolo NVMe sobre líneas PCIe, logrando un rendimiento muy superior.",
    distractores: [
      "El SSD SATA funciona con platos magnéticos giratorios de 7200 RPM, mientras que el SSD M.2 NVMe utiliza cinta plana IDE de 80 hilos.",
      "El SSD M.2 NVMe requiere obligatoriamente un adaptador Molex de 4 pines y cable SATA de datos, mientras que el SSD SATA se atornilla en PCIe.",
      "No existe diferencia de velocidad ni de protocolo entre ambos; únicamente cambia el color de la etiqueta comercial del fabricante."
    ],
    explicacion: "Aunque ambos son de estado sólido (memoria flash), la interfaz SATA impone un cuello de botella heredado, mientras que NVMe a través de líneas PCI Express ofrece velocidades de lectura y escritura muy superiores."
  },
  {
    id: 24,
    modulo: "Bloque II: Almacenamiento y Expansión",
    pregunta: "24. ¿Qué cables e interfaces se requieren para conectar físicamente una unidad SATA frente a una unidad M.2?",
    respuestaCorrecta: "Una unidad SATA requiere un cable estrecho de datos SATA conectado a la placa madre y un conector de alimentación SATA proveniente de la fuente de poder, además de fijarse en una bahía de 2.5 o 3.5 pulgadas. Un módulo M.2 se inserta directamente en su ranura de la placa madre y se asegura con un tornillo o mecanismo de retención.",
    distractores: [
      "Una unidad SATA se inserta directamente en la ranura PCIe sin cables, mientras que una unidad M.2 necesita un cable plano ancho PATA y conector Molex.",
      "Ambas unidades requieren obligatoriamente dos cables SATA independientes y un puente jumper para definir si trabajan como Maestro o Esclavo.",
      "La unidad SATA utiliza un conector de alimentación ATX de 24 pines y la unidad M.2 se conecta externamente mediante un puerto USB."
    ],
    explicacion: "Las unidades SATA de 2.5\" o 3.5\" demandan conexión dual (datos hacia la motherboard y energía desde la fuente), mientras que los módulos M.2 reciben datos y energía directamente por el zócalo de la placa."
  },
  {
    id: 25,
    modulo: "Bloque II: Almacenamiento y Expansión",
    pregunta: "25. Describa la secuencia segura para instalar físicamente una unidad de almacenamiento en una computadora de escritorio.",
    respuestaCorrecta: "Apagar el equipo, desconectar el cable de alimentación, esperar unos segundos, trabajar en una superficie segura aplicando medidas contra descargas electrostáticas, ubicar el puerto o ranura compatible, fijar la unidad sin forzarla, conectar los cables correspondientes, cerrar el gabinete y encender el equipo para verificar su reconocimiento en el firmware y el sistema operativo.",
    distractores: [
      "Dejar el equipo encendido en el escritorio de Windows, conectar el cable de alimentación SATA en caliente, presionar la unidad con fuerza hasta que encaje y formatear antes de atornillarla.",
      "Desconectar únicamente el monitor dejando la fuente ATX conectada a la pared, manipular los contactos con las manos sin pulsera ESD y no cerrar el gabinete hasta instalar los drivers.",
      "Conectar primero el disco sin verificar compatibilidad de ranura, aplicar alcohol isopropílico en los conectores y ejecutar MemTest86 antes de encender la PC."
    ],
    explicacion: "La instalación física segura exige corte total de corriente, protección ESD, montaje mecánico sin forzar conectores y verificación final tanto en BIOS/UEFI como en el sistema operativo."
  },
  {
    id: 26,
    modulo: "Bloque II: Almacenamiento y Expansión",
    pregunta: "26. ¿Qué son las tarjetas de expansión y qué aspectos técnicos deben verificarse antes de instalar una en ranuras PCI Express (PCIe)?",
    respuestaCorrecta: "Son placas de circuito que agregan o mejoran funciones del equipo (red, sonido, video, controladoras). Antes de instalarlas se debe verificar el tamaño físico de la tarjeta y la ranura, el número de líneas PCIe disponibles, el espacio interno del gabinete, los requerimientos de alimentación eléctrica y la compatibilidad del sistema.",
    distractores: [
      "Son unidades externas USB cuya única verificación previa es confirmar que estén formateadas en FAT32 para archivos de menos de 4 GB.",
      "Son chips analógicos 7805 soldados directamente a la fuente de poder, donde solo se verifica si la carcasa metálica tiene tornillos.",
      "Son cables adaptadores Molex a SATA en los cuales basta con verificar que tengan conectores azul, gris y negro de 80 hilos."
    ],
    explicacion: "Antes de montar una tarjeta PCIe hay que validar compatibilidad mecánica y eléctrica: largo de tarjeta vs. gabinete, tipo de ranura y líneas PCIe, potencia disponible de la fuente y soporte del sistema."
  },
  {
    id: 27,
    modulo: "Bloque II: Almacenamiento y Expansión",
    pregunta: "27. ¿Cuál es el procedimiento técnico paso a paso para instalar una tarjeta de expansión PCIe?",
    respuestaCorrecta: "Apagar y desconectar el equipo, retirar la cubierta metálica de la ranura correspondiente en el gabinete, alinear cuidadosamente la tarjeta con la ranura PCIe, insertarla de forma firme y uniforme sin forzarla, atornillarla al gabinete, conectar cables de alimentación adicional si el fabricante lo exige, cerrar el equipo, encenderlo e instalar el controlador adecuado.",
    distractores: [
      "Con el equipo suspendido, doblar la pestaña de la ranura PCIe, insertar la tarjeta inclinada por un extremo sin atornillarla al chasis y ejecutar CHKDSK inmediatamente.",
      "Retirar todos los módulos de RAM, colocar la tarjeta PCIe en una ranura M.2, omitir los cables de alimentación adicional y utilizar drivers de paquetes desconocidos.",
      "Conectar primero los cables de energía adicionales a la tarjeta fuera del gabinete y luego empujarla dentro de la ranura con la fuente de poder encendida."
    ],
    explicacion: "El montaje correcto requiere desenergizar el equipo, liberar la bahía trasera, alinear e insertar parejo, fijar con tornillo, suplir alimentación auxiliar si aplica y cargar el driver oficial al iniciar."
  },
  {
    id: 28,
    modulo: "Bloque II: Almacenamiento y Expansión",
    pregunta: "28. Explique la diferencia conceptual entre inicializar y particionar un disco duro en Windows.",
    respuestaCorrecta: "Inicializar es preparar un disco nuevo para que el sistema operativo pueda administrar su estructura de particiones (eligiendo entre estilos como GPT o MBR). Particionar consiste en dividir el espacio físico de esa unidad inicializada en uno o más volúmenes o particiones independientes.",
    distractores: [
      "Inicializar consiste en asignar la letra D: o E: en el Explorador, mientras que particionar es leer los indicadores SMART con CrystalDiskInfo.",
      "Inicializar es borrar virus mediante Seguridad de Windows, mientras que particionar significa conectar el cable SATA a la placa madre.",
      "No existe diferencia conceptual; inicializar y particionar son sinónimos del proceso de instalar físicamente una tarjeta PCIe."
    ],
    explicacion: "Primero se inicializa la unidad definiendo el esquema maestro de tabla (GPT o MBR); luego, sobre ese disco ya inicializado, se crean las particiones o divisiones lógicas."
  },
  {
    id: 29,
    modulo: "Bloque II: Almacenamiento y Expansión",
    pregunta: "29. ¿Qué diferencia existe entre los estilos de partición GPT y MBR?",
    respuestaCorrecta: "GPT (GUID Partition Table) es el estándar utilizado en equipos actuales por sus capacidades modernas de direccionamiento y compatibilidad con UEFI, mientras que MBR (Master Boot Record) es un esquema heredado que se mantiene principalmente por compatibilidad con sistemas operativos y firmware antiguos.",
    distractores: [
      "MBR es el estándar moderno diseñado exclusivamente para unidades M.2 NVMe con UEFI, mientras que GPT solo funciona en discos IDE antiguos.",
      "GPT es un sistema de archivos limitado a archivos individuales de 4 GB en memorias USB, mientras que MBR soporta permisos avanzados de Windows.",
      "MBR permite administrar discos de mayor capacidad moderna que GPT y reemplaza por completo el uso de firmware UEFI en placas actuales."
    ],
    explicacion: "GPT responde a la arquitectura actual con soporte UEFI y amplio direccionamiento de almacenamiento; MBR es un esquema heredado reservado para compatibilidad con sistemas o BIOS antiguos."
  },
  {
    id: 30,
    modulo: "Bloque II: Almacenamiento y Expansión",
    pregunta: "30. ¿En qué consisten los procesos de formatear un volumen y asignarle una letra de unidad en Windows?",
    respuestaCorrecta: "Formatear es crear la estructura lógica de un sistema de archivos dentro de un volumen para que el sistema operativo pueda almacenar y organizar archivos. Asignar una letra consiste en vincular un identificador alfabético (como D: o E:) al volumen para que sea accesible desde el Explorador de archivos.",
    distractores: [
      "Formatear significa desarmar los platos magnéticos de un HDD para limpiarlos con alcohol, y asignar una letra es etiquetar físicamente el cable SATA.",
      "Formatear consiste en actualizar el firmware BIOS/UEFI del equipo, y asignar una letra es configurar el jumper Maestro/Esclavo en PATA.",
      "Formatear es comprobar los voltajes ATX con multímetro, y asignar una letra es ejecutar el comando DISM desde la consola de administrador."
    ],
    explicacion: "El formateo dota a la partición de un sistema de archivos operativo (ej. NTFS o exFAT), y la asignación de letra le otorga una ruta visible para que el usuario y las aplicaciones puedan acceder a ella."
  },
  {
    id: 31,
    modulo: "Bloque II: Almacenamiento y Expansión",
    pregunta: "31. Compare los sistemas de archivos NTFS, FAT32 y exFAT en cuanto a su uso habitual y limitaciones.",
    respuestaCorrecta: "NTFS es el estándar para unidades internas de Windows y soporta permisos avanzados y archivos de gran tamaño; FAT32 ofrece amplia compatibilidad entre dispositivos pero limita el tamaño individual de archivo a 4 GB; exFAT está diseñado para memorias USB y tarjetas SD con archivos mayores a 4 GB, manteniendo compatibilidad multiplataforma aunque sin las funciones avanzadas de seguridad de NTFS.",
    distractores: [
      "FAT32 es el estándar exclusivo para discos internos modernos de Windows con permisos avanzados; NTFS limita los archivos a 4 GB; exFAT solo sirve en BIOS heredado.",
      "exFAT ofrece todas las funciones avanzadas de seguridad y permisos de NTFS pero limita cada archivo individual a un máximo de 4 GB.",
      "NTFS solo funciona en memorias USB pequeñas y carece de soporte para archivos grandes, mientras que FAT32 no tiene ninguna limitación de tamaño de archivo."
    ],
    explicacion: "NTFS domina en unidades internas Windows por su seguridad y gran capacidad; FAT32 maximiza compatibilidad con el límite de 4 GB por archivo; exFAT supera ese límite en medios extraíbles conservando compatibilidad."
  },
  {
    id: 32,
    modulo: "Bloque II: Almacenamiento y Expansión",
    pregunta: "32. ¿Qué herramientas integradas en Windows y qué utilidad externa se emplean para administrar y verificar el estado de las unidades de almacenamiento?",
    respuestaCorrecta: "En Windows se utilizan Administración de discos (diskmgmt.msc), el Explorador de archivos y el Administrador de dispositivos; como herramienta externa opcional se emplea CrystalDiskInfo (descargada desde una fuente oficial) para consultar los indicadores de salud SMART de la unidad.",
    distractores: [
      "En Windows se usa exclusivamente MemTest86 y el probador de fuente ATX; como herramienta externa se utiliza un amplificador operacional LM741.",
      "En Windows solo existe el Bloc de notas para ver particiones GPT, y como utilidad externa se usa un encapsulado SOIC de prueba.",
      "Únicamente se emplea el comando 74LS08 en consola junto con el entorno de recuperación WinRE para consultar los valores SMART."
    ],
    explicacion: "Windows incluye diskmgmt.msc, Explorador y Administrador de dispositivos para gestionar volúmenes y hardware; CrystalDiskInfo complementa externamente leyendo la telemetría SMART del disco."
  },
  {
    id: 33,
    modulo: "Bloque II: Almacenamiento y Expansión",
    pregunta: "33. ¿Qué interfaz de conexión heredada se ilustra en el material didáctico junto con los adaptadores Molex a SATA?",
    respuestaCorrecta: "Se ilustra la interfaz paralela IDE (PATA), caracterizada por su cable plano ancho de cinta (ribbon cable) de 40/80 hilos con conectores azul, gris y negro, pines de configuración Maestro/Esclavo (jumper) y conector de alimentación Molex de 4 pines.",
    distractores: [
      "Se ilustra la interfaz M.2 NVMe sobre líneas PCI Express, caracterizada por tornillos de retención sin cables ni conectores de alimentación.",
      "Se ilustra el bus de expansión PCIe x16 utilizado exclusivamente en tarjetas gráficas modernas con conectores BGA.",
      "Se ilustra la interfaz serial USB 3.0 con sistema de archivos exFAT integrado directamente en los pines de la fuente ATX de 24 pines."
    ],
    explicacion: "La interfaz heredada IDE/PATA se reconoce por su ancho cable cinta de 40/80 hilos (conectores azul, gris y negro), configuración de jumpers Maestro/Esclavo y alimentación Molex de 4 pines."
  },
  {
    id: 34,
    modulo: "Bloque II: Almacenamiento y Expansión",
    pregunta: "34. ¿Qué precaución pedagógica y técnica debe observarse en el laboratorio cuando no se dispone de equipo físico para practicar ensamble?",
    respuestaCorrecta: "Se debe trabajar mediante fotografías, computadoras de demostración, captura de pantallas de Administración de discos o prácticas lógicas con una memoria USB vacía exclusiva para formateo, evitando siempre simular instalaciones físicas conectando componentes de forma improvisada.",
    distractores: [
      "Conectar discos internos en caliente usando cables improvisados y sin carcasa protectora para que los estudiantes prueben cortocircuitos.",
      "Formatear directamente la unidad principal C: del laboratorio para observar cómo Windows reconstruye el estilo de partición MBR.",
      "Abrir la fuente de alimentación del aula para mostrar los condensadores cargados mientras permanece enchufada a la red eléctrica."
    ],
    explicacion: "Cuando falta hardware de práctica, la enseñanza segura recurre a demostraciones guiadas, material visual y prácticas lógicas en USB dedicadas, jamás a improvisaciones riesgosas con componentes."
  },
  {
    id: 35,
    modulo: "Bloque II: Almacenamiento y Expansión",
    pregunta: "35. ¿Por qué es indispensable utilizar una memoria USB vacía y dedicada exclusivamente a la práctica al enseñar formateo en Windows?",
    respuestaCorrecta: "Porque el proceso de inicialización, particionado y formateo destruye la estructura lógica previa y borra el acceso a los datos existentes; usar una unidad dedicada evita la pérdida accidental de información personal o del sistema operativo del laboratorio.",
    distractores: [
      "Porque Windows prohíbe formatear cualquier unidad en NTFS o exFAT si detecta que no se ha instalado previamente CrystalDiskInfo.",
      "Porque las memorias USB usadas limitan automáticamente el bus PCI Express de la computadora a velocidades de interfaz PATA.",
      "Porque las memorias USB con archivos previos provocan descargas electrostáticas capaces de dañar los circuitos integrados digitales."
    ],
    explicacion: "El formateo y particionado eliminan el índice y estructura de datos previos; dedicar un pendrive vacío elimina el riesgo de destruir archivos personales o el sistema operativo de trabajo."
  },

  // BLOQUE III: MANTENIMIENTO CORRECTIVO DE COMPUTADORAS Y DIAGNOSTICO TECNICO
  {
    id: 36,
    modulo: "Bloque III: Mantenimiento Correctivo",
    pregunta: "36. ¿Qué es el mantenimiento correctivo de computadoras y cuál es su diferencia fundamental frente al mantenimiento preventivo?",
    respuestaCorrecta: "Es el conjunto de procedimientos técnicos destinados a identificar, diagnosticar, reparar o sustituir componentes de hardware y software con fallas para devolver el equipo a un estado operativo estable. A diferencia del preventivo, que busca reducir la probabilidad de fallos antes de que ocurran, el correctivo actúa cuando la falla ya se ha manifestado.",
    distractores: [
      "Es la limpieza rutinaria de polvo y cambio de pasta térmica antes de que haya fallas, mientras que el preventivo repara piezas quemadas tras una avería.",
      "Consiste únicamente en instalar software de oficina nuevo, mientras que el preventivo solo se aplica a redes eléctricas externas.",
      "Es una práctica prohibida en informática porque reemplaza piezas sin realizar pruebas previas ni confirmar síntomas de error."
    ],
    explicacion: "El mantenimiento correctivo es reactivo y reparador frente a una avería ya presente, a diferencia del mantenimiento preventivo, que busca evitar la aparición de fallos."
  },
  {
    id: 37,
    modulo: "Bloque III: Mantenimiento Correctivo",
    pregunta: "37. ¿En qué se diferencian el mantenimiento correctivo no planificado y el mantenimiento correctivo planificado?",
    respuestaCorrecta: "El no planificado responde a fallas inesperadas y críticas que interrumpen la operación y exigen atención inmediata (como un equipo que no enciende). El planificado aborda fallas ya detectadas cuya intervención puede programarse con antelación para preparar repuestos, respaldos y ventanas de tiempo (como cambiar un disco con alertas SMART).",
    distractores: [
      "El no planificado se realiza sobre el software mediante DISM, mientras que el planificado se realiza únicamente en encapsulados BGA.",
      "El planificado atiende emergencias repentinas cuando el equipo se apaga sin aviso, y el no planificado programa cambios de discos con meses de anticipación.",
      "No existe ninguna diferencia práctica; ambos consisten en sustituir todas las piezas del gabinete por sospecha sin elaborar respaldo."
    ],
    explicacion: "Aunque ambos reparan fallas existentes, el no planificado atiende paradas súbitas críticas, mientras que el planificado aprovecha detecciones tempranas (como alertas SMART) para agendar el cambio de forma controlada."
  },
  {
    id: 38,
    modulo: "Bloque III: Mantenimiento Correctivo",
    pregunta: "38. ¿Cuáles son los síntomas frecuentes de una falla en la fuente de alimentación y cómo se diagnostica de forma segura?",
    respuestaCorrecta: "Síntomas: el equipo no enciende, se apaga repentinamente, se reinicia bajo carga, los ventiladores no giran o se percibe olor a quemado. Diagnóstico: verificar toma eléctrica, cable e interruptor; comprobar conectores ATX de 24 pines y CPU; y medir salidas con un probador de fuente ATX o multímetro antes de sustituirla.",
    distractores: [
      "Síntomas: archivos mayores a 4 GB rechazados en FAT32. Diagnóstico: abrir la carcasa metálica de la fuente conectada a la pared y tocar los capacitores.",
      "Síntomas: errores de sintaxis en el comando SFC. Diagnóstico: ejecutar CrystalDiskInfo y cambiar el estilo de partición GPT a MBR.",
      "Síntomas: lentitud al abrir el Explorador de archivos. Diagnóstico: sustituir directamente la placa madre por sospecha sin comprobar la toma eléctrica."
    ],
    explicacion: "Las fallas de fuente provocan falta de encendido, apagones o reinicios bajo carga; su diagnóstico seguro procede externamente verificando red eléctrica, cableado ATX y voltajes con probador o multímetro."
  },
  {
    id: 39,
    modulo: "Bloque III: Mantenimiento Correctivo",
    pregunta: "39. ¿Por qué está estrictamente prohibido abrir la carcasa de una fuente de alimentación durante una intervención técnica?",
    respuestaCorrecta: "Porque sus condensadores internos almacenan cargas eléctricas de alto voltaje peligrosas que persisten incluso después de haber desconectado la fuente de la red eléctrica.",
    distractores: [
      "Porque el aire exterior desmagnetiza los platos giratorios del transformador y borra el firmware BIOS/UEFI de la placa madre.",
      "Porque al abrir los tornillos se pierde el formato NTFS de la fuente y deja de entregar energía a las ranuras M.2 NVMe.",
      "Porque los ventiladores internos giran a velocidades supersónicas si la tapa metálica no está atornillada."
    ],
    explicacion: "Los capacitores de la etapa primaria retienen tensiones potencialmente letales aun sin estar enchufada la fuente, haciendo inseguro destapar su carcasa en un servicio técnico convencional."
  },
  {
    id: 40,
    modulo: "Bloque III: Mantenimiento Correctivo",
    pregunta: "40. ¿Qué síntomas produce una falla en la memoria RAM y qué procedimiento y herramientas se utilizan para diagnosticarla?",
    respuestaCorrecta: "Síntomas: encendido sin imagen, fallos de inicio, pantallas azules, bloqueos o reinicios inesperados. Procedimiento: apagar, desconectar, usar protección ESD, retirar e inspeccionar los módulos, probarlos individualmente en distintas ranuras y ejecutar herramientas como Diagnóstico de memoria de Windows o MemTest86.",
    distractores: [
      "Síntomas: conector Molex suelto y pérdida de letra E:. Procedimiento: formatear los módulos en exFAT usando Administración de discos.",
      "Síntomas: olor a quemado en la toma de pared. Procedimiento: abrir la fuente de alimentación y medir cada chip de RAM con el equipo encendido.",
      "Síntomas: imposibilidad de guardar archivos de 5 GB. Procedimiento: limpiar los pines con agua destilada y ejecutar CrystalDiskInfo."
    ],
    explicacion: "Una RAM defectuosa causa falta de video al encender, BSOD o cuelgues; se diagnostica aislando módulos por ranura con protección ESD y realizando pruebas con Diagnóstico de memoria de Windows o MemTest86."
  },
  {
    id: 41,
    modulo: "Bloque III: Mantenimiento Correctivo",
    pregunta: "41. ¿Por qué una prueba satisfactoria en MemTest86 o Diagnóstico de memoria de Windows no descarta por completo una falla de RAM?",
    respuestaCorrecta: "Porque ciertas fallas de memoria son intermitentes o dependen de condiciones térmicas y de carga específicas; por ello, los resultados de las herramientas siempre deben correlacionarse con los síntomas observados en el equipo.",
    distractores: [
      "Porque esas herramientas solo analizan el disco duro mecánico HDD y nunca revisan las direcciones de la memoria RAM.",
      "Porque MemTest86 únicamente funciona si el disco está particionado en estilo MBR y formateado con el sistema FAT32.",
      "Porque las herramientas de diagnóstico siempre reportan errores falsos cuando la batería de la laptop está cargada al 100%."
    ],
    explicacion: "Un módulo puede aprobar un test breve en frío y fallar después bajo calor o carga real prolongada; el criterio técnico combina el resultado del software con los síntomas reales."
  },
  {
    id: 42,
    modulo: "Bloque III: Mantenimiento Correctivo",
    pregunta: "42. ¿Qué diferencia existe entre las fallas físicas de un HDD y las de un SSD, y cuál es el protocolo prioritario ante indicios de daño físico con datos valiosos?",
    respuestaCorrecta: "En un HDD suelen ocurrir averías mecánicas (platos, cabezales, motor), mientras que en un SSD fallan celdas de memoria flash, el controlador o el firmware. Ante indicios de daño físico y datos valiosos, se deben evitar pruebas intensivas o reparaciones improvisadas, priorizando el respaldo inmediato o una clonación/recuperación especializada.",
    distractores: [
      "En un SSD fallan los cabezales móviles y el motor de los platos, mientras que en un HDD falla la memoria flash NAND. Ante daño físico debe ejecutarse CHKDSK repetidamente.",
      "Ambos sufren exactamente las mismas averías mecánicas en sus platos giratorios; ante daño físico se recomienda formatear rápidamente en exFAT.",
      "Ante daño físico con datos valiosos se debe abrir la cubierta sellada del disco con destornillador y limpiar los platos con alcohol isopropílico."
    ],
    explicacion: "Los HDD fallan mecánicamente y los SSD electrónicamente (celdas/controlador/firmware). Si hay datos críticos y daño físico sospechado, forzar lecturas o CHKDSK puede destruir la información; la prioridad es respaldar o derivar a recuperación."
  },
  {
    id: 43,
    modulo: "Bloque III: Mantenimiento Correctivo",
    pregunta: "43. ¿Qué síntomas sugieren una falla en la placa madre y cómo se procede para su diagnóstico?",
    respuestaCorrecta: "Síntomas: el equipo no completa el POST, no reconoce memoria RAM ni unidades de almacenamiento, presenta puertos inoperativos, reinicios o daños físicos visibles. Diagnóstico: inspección visual, revisión de conectores y montaje, lectura de códigos LED o pitidos (beeps), verificación de BIOS/UEFI y pruebas controladas con componentes compatibles.",
    distractores: [
      "Síntomas: el sistema operativo muestra una actualización pendiente. Diagnóstico: ejecutar el limpiador de archivos temporales y asignar letra de unidad.",
      "Síntomas: imposibilidad de copiar archivos grandes en USB. Diagnóstico: cambiar la tarjeta madre inmediatamente sin revisar cables ni pitidos POST.",
      "Síntomas: suciedad en las teclas del teclado. Diagnóstico: utilizar el regulador 7805 para puentear las ranuras PCI Express."
    ],
    explicacion: "Los fallos de placa base se manifiestan en bloqueos de POST, puertos muertos o falta de detección de dispositivos; el técnico inspecciona físicamente, interpreta beeps/LEDs y descarta con piezas conocidas buenas."
  },
  {
    id: 44,
    modulo: "Bloque III: Mantenimiento Correctivo",
    pregunta: "44. ¿Cuáles son los síntomas de sobrecalentamiento o falla en el sistema de refrigeración del procesador y qué acciones correctivas se aplican?",
    respuestaCorrecta: "Síntomas: temperaturas elevadas, reducción automática de rendimiento (thermal throttling), apagados o reinicios repentinos y ventiladores detenidos. Corrección: comprobar giro de ventiladores y flujo de aire, monitorear temperaturas con HWiNFO, limpiar el polvo de forma segura, renovar la pasta térmica y fijar correctamente el disipador según especificaciones.",
    distractores: [
      "Síntomas: aumento automático de la velocidad de reloj del CPU y congelamiento de los condensadores. Corrección: retirar el disipador y operar sin pasta térmica.",
      "Síntomas: pantalla azul por partición GPT dañada. Corrección: reinstalar el navegador web y formatear la unidad en sistema FAT32.",
      "Síntomas: falta de reconocimiento de la unidad M.2 NVMe. Corrección: ejecutar MemTest86 y conectar un adaptador Molex a SATA."
    ],
    explicacion: "El exceso de temperatura dispara thermal throttling y apagados térmicos; se corrige validando sensores con HWiNFO, asegurando giro del ventilador, removiendo polvo, cambiando pasta térmica y ajustando bien el disipador."
  },
  {
    id: 45,
    modulo: "Bloque III: Mantenimiento Correctivo",
    pregunta: "45. ¿Para qué sirven los comandos SFC y DISM en el mantenimiento correctivo de software y en qué orden deben ejecutarse?",
    respuestaCorrecta: "SFC (sfc /scannow) examina y repara archivos protegidos dañados de Windows; DISM (DISM /Online /Cleanup-Image /RestoreHealth) repara la imagen del sistema y el almacén de componentes. Cuando se sospecha daño en el almacén de componentes, se recomienda ejecutar primero DISM y posteriormente SFC desde una consola con privilegios de administrador.",
    distractores: [
      "DISM examina la salud física SMART de los discos HDD y SFC desfragmenta memorias USB; deben ejecutarse primero SFC y luego DISM sin permisos de administrador.",
      "SFC formatea las particiones NTFS dañadas y DISM asigna letras de unidad en Windows; su orden de ejecución es completamente indiferente.",
      "Ambos comandos sirven únicamente para medir el voltaje de salida de la fuente ATX y deben ejecutarse desde el entorno BIOS/UEFI."
    ],
    explicacion: "DISM sanea la imagen base y el almacén de componentes del que depende SFC para restaurar archivos protegidos corruptos; por ello, en reparación se corre primero DISM y después SFC como administrador."
  },
  {
    id: 46,
    modulo: "Bloque III: Mantenimiento Correctivo",
    pregunta: "46. ¿Cómo se diagnostica y corrige un problema de controladores (drivers) en Windows?",
    respuestaCorrecta: "Se abre el Administrador de dispositivos para identificar elementos con iconos de advertencia o error, se revisa su estado y se descarga e instala el controlador compatible desde Windows Update o el sitio web oficial del fabricante, evitando paquetes de controladores de procedencia desconocida.",
    distractores: [
      "Se abre Administración de discos (diskmgmt.msc) para formatear la partición del sistema y se instalan controladores desde paquetes universales de sitios desconocidos.",
      "Se retira físicamente el chip BIOS/UEFI de la placa madre y se reemplaza por un regulador analógico 7805.",
      "Se ejecuta CrystalDiskInfo para reescribir el firmware de la tarjeta de sonido con controladores genéricos de impresora."
    ],
    explicacion: "El Administrador de dispositivos señala conflictos o falta de driver mediante alertas; la corrección segura consiste en obtener el controlador oficial desde Windows Update o el fabricante."
  },
  {
    id: 47,
    modulo: "Bloque III: Mantenimiento Correctivo",
    pregunta: "47. ¿Qué acciones correctivas corresponden ante infecciones por malware, aplicaciones defectuosas o problemas de arranque en Windows?",
    respuestaCorrecta: "Ante malware: aislar el equipo si procede y ejecutar análisis con Seguridad de Windows u otra solución confiable. Ante aplicaciones defectuosas: actualizar, reparar o reinstalar el programa. Ante problemas de arranque: utilizar el Entorno de Recuperación de Windows (WinRE) y la herramienta de diagnóstico de inicio.",
    distractores: [
      "Ante los tres casos se debe formatear inmediatamente sin respaldo previo y cambiar los módulos de memoria RAM por sospecha.",
      "Ante malware: conectar todas las memorias USB personales al equipo infectado. Ante fallos de arranque: abrir la fuente ATX con un destornillador.",
      "Ante aplicaciones defectuosas: desactivar permanentemente el antivirus y convertir el disco de estilo GPT a formato MBR."
    ],
    explicacion: "Cada fallo lógico tiene su remedio específico: aislamiento y análisis confiable para malware, reparación/reinstalación para software dañado, y WinRE con reparación de inicio para fallos de arranque."
  },
  {
    id: 48,
    modulo: "Bloque III: Mantenimiento Correctivo",
    pregunta: "48. Enumere en orden cronológico las ocho etapas de la metodología profesional de diagnóstico y reparación.",
    respuestaCorrecta: "1) Recepción; 2) Recopilación de síntomas; 3) Inspección inicial; 4) Diagnóstico; 5) Determinación de causa; 6) Intervención; 7) Verificación; y 8) Documentación y entrega.",
    distractores: [
      "1) Intervención; 2) Cambio de piezas por sospecha; 3) Recepción; 4) Formateo; 5) Inspección inicial; 6) Diagnóstico; 7) Entrega; 8) Recopilación de síntomas.",
      "1) Diagnóstico; 2) Recepción; 3) Documentación y entrega; 4) Determinación de causa; 5) Verificación; 6) Recopilación de síntomas; 7) Inspección inicial; 8) Intervención.",
      "1) Verificación; 2) Recepción; 3) Intervención; 4) Recopilación de síntomas; 5) Determinación de causa; 6) Diagnóstico; 7) Inspección inicial; 8) Entrega."
    ],
    explicacion: "El proceso técnico profesional sigue un flujo ordenado desde el ingreso del equipo (1-3), investigación y aislamiento de causa raíz (4-5), reparación (6), validación (7) y cierre documental (8)."
  },
  {
    id: 49,
    modulo: "Bloque III: Mantenimiento Correctivo",
    pregunta: "49. ¿En qué consiste el principio profesional fundamental que rige toda intervención de mantenimiento correctivo?",
    respuestaCorrecta: "No cambiar ni sustituir piezas por simple sospecha; toda acción correctiva debe estar respaldada por síntomas verificados, pruebas controladas, evidencias y criterios técnicos objetivos.",
    distractores: [
      "Reemplazar siempre primero la placa madre y el procesador ante cualquier falla menor para ahorrar tiempo de diagnóstico.",
      "Formatear e inicializar el disco duro en MBR antes de preguntar al usuario qué síntomas presentaba la computadora.",
      "Evitar documentar los resultados de las pruebas realizadas para entregar el equipo lo más rápido posible sin explicaciones."
    ],
    explicacion: "La regla de oro en mantenimiento correctivo prohíbe adivinar cambiando componentes; cada reemplazo o ajuste debe sustentarse en pruebas objetivas y evidencia verificada."
  },
  {
    id: 50,
    modulo: "Bloque III: Mantenimiento Correctivo",
    pregunta: "50. ¿Qué diferencia existe entre las etapas de 'Diagnóstico' y 'Determinación de causa' dentro de la metodología técnica?",
    respuestaCorrecta: "En el Diagnóstico se formulan hipótesis y se ejecutan pruebas controladas para confirmarlas o descartarlas; en la Determinación de causa se analiza la evidencia obtenida para aislar la causa raíz real del fallo y distinguirla de los síntomas secundarios.",
    distractores: [
      "En el Diagnóstico se entrega el equipo al cliente y en la Determinación de causa se reciben los accesorios de la computadora.",
      "El Diagnóstico consiste en cambiar piezas sin probarlas y la Determinación de causa consiste en instalar la aplicación defectuosa.",
      "No hay diferencia; ambas etapas ocurren únicamente después de la entrega final para archivar las piezas sustituidas."
    ],
    explicacion: "El diagnóstico es la fase experimental de hipótesis y pruebas; la determinación de causa interpreta esas evidencias para señalar con certeza el origen raíz y no confundirlo con efectos colaterales."
  },
  {
    id: 51,
    modulo: "Bloque III: Mantenimiento Correctivo",
    pregunta: "51. ¿Cuál es la utilidad del alcohol isopropílico, la pasta térmica y la memoria USB de diagnóstico en el taller de mantenimiento?",
    respuestaCorrecta: "El alcohol isopropílico permite realizar limpieza electrónica segura sin dejar residuos conductores; la pasta térmica mejora la transferencia de calor entre el encapsulado del CPU y el disipador; y la memoria USB de diagnóstico permite arrancar utilidades externas de prueba y recuperación independientemente del sistema operativo instalado.",
    distractores: [
      "El alcohol isopropílico lubrica los platos internos de discos HDD; la pasta térmica aísla la corriente en cables Molex; y la USB de diagnóstico solo sirve para guardar música.",
      "El alcohol isopropílico sirve para enfriar fuentes ATX abiertas; la pasta térmica reemplaza a las esferas de soldadura BGA; y la USB solo sirve como disco duro permanente.",
      "El alcohol isopropílico repara sectores defectuosos de Windows; la pasta térmica pega la RAM a la ranura; y la USB reemplaza la batería del equipo portátil."
    ],
    explicacion: "Cada insumo cubre una necesidad clave del taller: limpieza libre de residuos conductivos, acoplamiento térmico CPU-disipador y arranque autónomo de herramientas de test y rescate."
  },
  {
    id: 52,
    modulo: "Bloque III: Mantenimiento Correctivo",
    pregunta: "52. ¿Qué función cumplen las herramientas de software HWiNFO y CHKDSK durante un diagnóstico?",
    respuestaCorrecta: "HWiNFO permite consultar en tiempo real los sensores de temperatura, voltajes y parámetros de hardware del sistema; CHKDSK verifica la integridad lógica del sistema de archivos en una unidad de almacenamiento y corrige errores estructurales.",
    distractores: [
      "HWiNFO repara el almacén de componentes de Windows y CHKDSK convierte señales analógicas de micrófono en audio digital.",
      "HWiNFO formatea memorias USB en sistema exFAT y CHKDSK prueba exclusivamente los módulos de memoria RAM fuera del sistema operativo.",
      "HWiNFO reemplaza a la pulsera antiestática durante el ensamble y CHKDSK ajusta automáticamente el regulador de voltaje 7805."
    ],
    explicacion: "HWiNFO lee telemetría física en vivo (temperaturas, voltajes, relojes), mientras CHKDSK audita y repara la estructura lógica del sistema de archivos en el volumen de disco."
  },
  {
    id: 53,
    modulo: "Bloque III: Mantenimiento Correctivo",
    pregunta: "53. ¿Qué medidas de seguridad previas son obligatorias antes de manipular los componentes internos de una computadora de escritorio o portátil?",
    respuestaCorrecta: "Apagar completamente el equipo, desconectarlo de la corriente eléctrica, desconectar todos los periféricos externos, retirar la batería en equipos portátiles cuando el diseño lo permita y aplicar protección contra descargas electrostáticas.",
    distractores: [
      "Poner el sistema operativo en modo suspensión, mantener conectado el cable de red eléctrica para conservar tierra y trabajar sin pulsera antiestática.",
      "Retirar únicamente el mouse dejando la batería de la laptop instalada y usar un destornillador imantado sobre los capacitores de la fuente ATX.",
      "Rociar agua limpia sobre la superficie de trabajo para evitar chispas y desconectar el monitor con la PC aún encendida."
    ],
    explicacion: "Antes de intervenir el interior, es obligatorio eliminar toda fuente de energía (red, periféricos y batería removible) y asegurar protección ESD."
  },
  {
    id: 54,
    modulo: "Bloque III: Mantenimiento Correctivo",
    pregunta: "54. ¿Qué protocolos administrativos y de respaldo deben cumplirse antes de ejecutar operaciones que puedan borrar información como formatear o reinstalar el sistema?",
    respuestaCorrecta: "Se debe realizar previamente un respaldo verificado de la información importante del usuario y obtener su autorización explícita antes de ejecutar cualquier procedimiento destructivo de datos.",
    distractores: [
      "Formatear inmediatamente el disco sin consultar al cliente para agilizar la etapa de verificación y entregar el equipo el mismo día.",
      "Copiar los archivos únicamente a otra partición dentro del mismo disco que va a inicializarse en estilo GPT y no pedir autorización.",
      "Omitir el respaldo si la computadora tiene instalado CrystalDiskInfo y avisar al usuario únicamente después de borrar sus documentos."
    ],
    explicacion: "Toda operación destructiva exige doble resguardo técnico y legal: respaldo comprobado de los datos valiosos y consentimiento explícito del propietario."
  },
  {
    id: 55,
    modulo: "Bloque III: Mantenimiento Correctivo",
    pregunta: "55. ¿Qué información debe registrarse en la etapa final de 'Documentación y entrega' y qué se debe hacer con las piezas sustituidas?",
    respuestaCorrecta: "Se debe documentar el trabajo realizado, las piezas reemplazadas, los resultados de las pruebas de verificación y las recomendaciones técnicas para el usuario; además, las piezas retiradas deben conservarse debidamente identificadas para su entrega o disposición adecuada.",
    distractores: [
      "Se debe desechar inmediatamente cualquier pieza dañada sin identificarla y entregar el equipo sin registro escrito ni recomendaciones.",
      "Únicamente se anota la fecha de ingreso del equipo, dejando fuera los resultados de las pruebas de verificación y las piezas sustituidas.",
      "Se guarda la documentación dentro de una memoria USB sin formato y se reutilizan los componentes quemados en otras computadoras."
    ],
    explicacion: "La transparencia y trazabilidad del cierre exigen un informe completo (intervención, repuestos, pruebas y consejos) junto con la entrega o disposición transparente de las piezas cambiadas."
  },
  {
    id: 56,
    modulo: "Bloque III: Mantenimiento Correctivo",
    pregunta: "56. En el caso práctico donde una computadora enciende pero no muestra imagen en pantalla, ¿cuáles son los seis posibles subsistemas que el técnico debe evaluar antes de reemplazar piezas?",
    respuestaCorrecta: "Debe evaluar mediante pruebas ordenadas: el monitor, el cableado de video, los módulos de memoria RAM, la tarjeta gráfica, la fuente de alimentación y la placa madre.",
    distractores: [
      "Debe evaluar únicamente el teclado, el mouse, los puertos USB, la memoria exFAT, el sistema de archivos NTFS y el regulador 7805.",
      "Debe reinstalar inmediatamente Windows desde WinRE, ejecutar SFC /scannow, correr DISM, formatear en GPT, revisar CrystalDiskInfo y cambiar los cables SATA.",
      "Debe cambiar automáticamente el disco duro HDD y la pasta térmica del encapsulado DIP antes de revisar si el monitor está conectado."
    ],
    explicacion: "Cuando hay encendido sin video, el descarte lógico evalúa toda la cadena de imagen y arranque: monitor, cable de video, RAM, GPU, fuente de poder y placa madre."
  },
  {
    id: 57,
    modulo: "Bloque III: Mantenimiento Correctivo",
    pregunta: "57. ¿Qué diferencia práctica existe entre usar CrystalDiskInfo y usar CHKDSK al diagnosticar una unidad de almacenamiento?",
    respuestaCorrecta: "CrystalDiskInfo lee los atributos físicos y electrónicos reportados por el sistema SMART del disco (temperatura, sectores reasignados, horas de uso), mientras que CHKDSK analiza y repara errores lógicos en la estructura del sistema de archivos del volumen.",
    distractores: [
      "CrystalDiskInfo repara archivos protegidos de Windows mediante la red y CHKDSK mide el voltaje de salida de las fuentes de poder ATX.",
      "CHKDSK lee exclusivamente los sensores de temperatura de la tarjeta gráfica en tiempo real y CrystalDiskInfo formatea particiones en estilo MBR.",
      "Ambos programas realizan exactamente la misma prueba de superficie lógica sobre sistemas FAT32 y ninguno consulta datos SMART."
    ],
    explicacion: "CrystalDiskInfo inspecciona la salud hardware/firmware del disco vía SMART, mientras CHKDSK revisa y corrige la integridad lógica del sistema de archivos."
  },
  {
    id: 58,
    modulo: "Bloque III: Mantenimiento Correctivo",
    pregunta: "58. ¿Por qué se recomienda trabajar únicamente sobre superficies secas y nunca aplicar líquidos directamente sobre los circuitos?",
    respuestaCorrecta: "Porque la humedad y los líquidos aplicados directamente provocan cortocircuitos, corrosión en pistas y terminales metálicos, y daños eléctricos irreversibles en los componentes electrónicos.",
    distractores: [
      "Porque los líquidos convierten los circuitos integrados digitales en circuitos analógicos reduciendo su capacidad binaria.",
      "Porque las superficies húmedas impiden que el sistema operativo reconozca las particiones configuradas en formato GPT o exFAT.",
      "Porque el agua destilada aumenta el rendimiento térmico del encapsulado BGA provocando estrangulamiento en el monitor."
    ],
    explicacion: "Los líquidos sobre placas electrónicas crean caminos conductores indeseados (cortocircuitos) y oxidan pistas y terminales metálicos produciendo fallos permanentes."
  },
  {
    id: 59,
    modulo: "Bloque III: Mantenimiento Correctivo",
    pregunta: "59. ¿Qué datos deben registrarse en la primera etapa de 'Recepción' de un equipo para mantenimiento correctivo?",
    respuestaCorrecta: "Se debe registrar la identificación del usuario, las características del equipo, su número de inventario (si existe), los accesorios entregados junto con él y la descripción inicial del problema reportado.",
    distractores: [
      "Únicamente el resultado de las pruebas finales de MemTest86, las piezas que ya fueron sustituidas y la temperatura registrada en HWiNFO.",
      "Solo la contraseña de administrador del usuario y el estilo de partición del disco duro sin anotar accesorios ni fallas reportadas.",
      "Exclusivamente los códigos de error de DISM y SFC obtenidos tras formatear el equipo antes de encenderlo."
    ],
    explicacion: "Un buen registro de recepción documenta quién entrega el equipo, sus datos técnicos e inventario, con qué accesorios ingresa y cuál es la falla reportada inicialmente."
  },
  {
    id: 60,
    modulo: "Bloque III: Mantenimiento Correctivo",
    pregunta: "60. ¿Cómo se verifica que una intervención de mantenimiento correctivo ha sido exitosa antes de entregar el equipo?",
    respuestaCorrecta: "Repitiendo exactamente la prueba o condición que originalmente evidenciaba la falla para confirmar su desaparición y ejecutando pruebas adicionales de estabilidad general del sistema.",
    distractores: [
      "Entregando la computadora inmediatamente después de cerrar el gabinete sin encenderla ni reproducir la falla original.",
      "Formateando la memoria USB de práctica en formato FAT32 para comprobar que los archivos de 4 GB ya no presentan errores.",
      "Cambiando también el resto de los componentes funcionales por simple precaución para evitar futuras llamadas del usuario."
    ],
    explicacion: "La verificación valida el éxito reproduciendo el escenario exacto que causaba el fallo para confirmar su solución y comprobando la estabilidad integral del equipo."
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { FINAL_QUESTIONS_DATA };
}
