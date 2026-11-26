// Banco de 55 preguntas estructuradas de Mantenimiento Preventivo en Equipos Informaticos
// Cada pregunta contiene la respuesta textual oficial, 3 distractores basados exclusivamente en el temario,
// y la explicacion tecnica oficial.

const QUESTIONS_DATA = [
  // MODULO 1: FUNDAMENTOS
  {
    id: 1,
    modulo: "Modulo 1: Fundamentos",
    pregunta: "1. ¿Qué es el mantenimiento preventivo en equipos informáticos?",
    respuestaCorrecta: "Es el conjunto de acciones, inspecciones, limpiezas y ajustes periódicos realizados de forma planificada sobre el hardware y el software de un sistema informático, con el objetivo de evitar fallos futuros, prolongar su vida útil y mantener un rendimiento óptimo.",
    distractores: [
      "Es el mantenimiento que se realiza exclusivamente después de que el equipo ha fallado para reparar o sustituir los componentes dañados.",
      "Es una técnica basada exclusivamente en cuidar el entorno ambiental del equipo sin intervenir directamente en el hardware ni en el software.",
      "Es el procedimiento de formateo y reinstalación del sistema operativo ejecutado únicamente ante la presencia de sectores irrecuperables en el disco duro."
    ],
    explicacion: "El mantenimiento preventivo abarca acciones programadas sobre hardware y software para anticiparse a averías, extender la vida útil del equipo y asegurar su rendimiento óptimo antes de que ocurran fallos."
  },
  {
    id: 2,
    modulo: "Modulo 1: Fundamentos",
    pregunta: "2. ¿Cuál es la principal diferencia entre el mantenimiento preventivo y el mantenimiento correctivo?",
    respuestaCorrecta: "El mantenimiento preventivo se ejecuta antes de que ocurra una avería para evitar fallos y tiempos de inactividad no planificados, mientras que el mantenimiento correctivo se realiza después de que el equipo ha fallado para reparar o sustituir componentes dañados.",
    distractores: [
      "El mantenimiento preventivo se realiza únicamente en el software, mientras que el correctivo se aplica únicamente a los componentes físicos de hardware.",
      "El mantenimiento preventivo solo se aplica cuando el sistema emite alertas SMART, mientras que el correctivo es una rutina periódica planificada cada 6 meses.",
      "El mantenimiento preventivo sustituye siempre piezas electrónicas desgastadas, mientras que el correctivo solo realiza limpieza de polvo y optimización lógica."
    ],
    explicacion: "La diferencia fundamental radica en el momento de acción: el preventivo es proactivo y planificado antes del fallo, mientras que el correctivo es reactivo tras haberse producido una avería."
  },
  {
    id: 3,
    modulo: "Modulo 1: Fundamentos",
    pregunta: "3. ¿Qué diferencia existe entre el mantenimiento preventivo activo y el pasivo?",
    respuestaCorrecta: "El mantenimiento preventivo activo implica intervenir directamente el equipo mediante limpieza interna, cambio de pasta térmica, lubricación o actualizaciones de software; el pasivo consiste en cuidar el entorno del equipo (control de temperatura, humedad, estabilidad eléctrica y ubicación física) para evitar su deterioro.",
    distractores: [
      "El activo es ejecutado por el usuario final mediante comandos de consola, mientras que el pasivo es realizado exclusivamente por técnicos de laboratorio.",
      "El activo se enfoca únicamente en el sistema operativo y controladores, mientras que el pasivo se enfoca en el reemplazo de módulos de memoria y procesadores.",
      "El activo requiere que el equipo permanezca encendido durante toda la limpieza física, mientras que el pasivo se efectúa con el equipo desconectado."
    ],
    explicacion: "El mantenimiento activo interviene de forma directa en el hardware y software del equipo; el mantenimiento pasivo se enfoca en las condiciones ambientales externas (clima, polvo, electricidad) para proteger el equipo."
  },
  {
    id: 4,
    modulo: "Modulo 1: Fundamentos",
    pregunta: "4. ¿Qué es el mantenimiento predictivo y cómo se relaciona con el preventivo?",
    respuestaCorrecta: "Es una técnica basada en el monitoreo constante de parámetros del sistema (temperaturas, sectores reasignados en discos, estado SMART, voltajes) para anticipar fallos inminentes antes de que ocurran, complementando la programación periódica del mantenimiento preventivo.",
    distractores: [
      "Es la reparación de emergencia de componentes que ya han dejado de funcionar de manera repentina durante la operación normal del equipo.",
      "Es un tipo de mantenimiento correctivo que se aplica una vez que el procesador ha sufrido estrangulamiento térmico irreversible.",
      "Es la sustitución obligatoria de todos los condensadores y chips de la tarjeta madre cada 6 meses sin importar su estado operativo."
    ],
    explicacion: "El mantenimiento predictivo analiza variables y métricas en tiempo real (como telemetría S.M.A.R.T. o temperaturas) para prever fallas inminentes y alimentar la planificación del mantenimiento preventivo."
  },
  {
    id: 5,
    modulo: "Modulo 1: Fundamentos",
    pregunta: "5. ¿Con qué frecuencia general se recomienda realizar un mantenimiento preventivo físico a una computadora de escritorio de oficina?",
    respuestaCorrecta: "En entornos limpios de oficina se recomienda cada 6 meses; sin embargo, en ambientes industriales, con mucho polvo, humedad o presencia de mascotas, debe realizarse cada 3 meses.",
    distractores: [
      "Se recomienda cada 2 a 3 años en cualquier tipo de entorno para evitar desgaste innecesario en los conectores de la placa base.",
      "Debe realizarse obligatoriamente de forma mensual en oficinas limpias y anualmente en zonas industriales o talleres.",
      "Únicamente cuando el sistema operativo presente fallos de pantalla azul o cuando los ventiladores dejen de girar por completo."
    ],
    explicacion: "En entornos limpios de oficina la periodicidad recomendada es de 6 meses; si el ambiente tiene polvo, humedad o uso severo, el plazo se reduce a cada 3 meses."
  },
  {
    id: 6,
    modulo: "Modulo 1: Fundamentos",
    pregunta: "6. ¿Por qué las computadoras portátiles (laptops) requieren especial atención en su calendario de mantenimiento preventivo?",
    respuestaCorrecta: "Debido a su diseño compacto y reducido flujo de aire, las rejillas de ventilación y disipadores acumulan pelusa con mayor rapidez, provocando sobrecalentamiento y estrangulamiento térmico (thermal throttling) si no se limpian cada 4 a 6 meses.",
    distractores: [
      "Porque sus circuitos internos operan con tensiones superiores a 3,000 voltios, haciéndolas más vulnerables a descargas electrostáticas que una PC de escritorio.",
      "Debido a que la memoria CMOS se descarga completamente cada mes si no se retira la batería principal para mantenimiento.",
      "Porque carecen de pasta térmica entre la CPU y el disipador, requiriendo lubricación líquida en la superficie del teclado."
    ],
    explicacion: "Su arquitectura compacta y espacio reducido hacen que el disipador y las rejillas se obstruyan con pelusa rápidamente, originando sobrecalentamiento y caída drástica de rendimiento (thermal throttling) si no se limpian cada 4 a 6 meses."
  },
  {
    id: 7,
    modulo: "Modulo 1: Fundamentos",
    pregunta: "7. ¿Qué es una bitácora o historial de mantenimiento y qué datos debe registrar?",
    respuestaCorrecta: "Es un documento técnico de control donde se registra la fecha de intervención, datos del equipo (serie, modelo), estado inicial, tareas realizadas, insumos utilizados, piezas reemplazadas, observaciones técnicas y nombre del responsable.",
    distractores: [
      "Es una lista de programas que se ejecutan automáticamente en el arranque de Windows para medir el tiempo de inicio del sistema.",
      "Es el registro del BIOS/UEFI donde se guardan exclusivamente las contraseñas de seguridad de los discos duros y puertos USB.",
      "Es un archivo generado por el comando CHKDSK con el listado de sectores reasignados en la unidad de almacenamiento."
    ],
    explicacion: "La bitácora es el registro documental formal de todas las intervenciones técnicas efectuadas a un equipo, garantizando la trazabilidad, control de garantías e historial operativo."
  },
  {
    id: 8,
    modulo: "Modulo 1: Fundamentos",
    pregunta: "8. ¿Cuál es el primer paso obligatorio antes de abrir el gabinete de una computadora para realizar mantenimiento físico?",
    respuestaCorrecta: "Apagar completamente el sistema operativo, desconectar el cable de alimentación eléctrica de la toma de corriente, desconectar todos los periféricos externos y presionar el botón de encendido durante 5 segundos para descargar los capacitores residuales.",
    distractores: [
      "Retirar de inmediato la memoria RAM y la tarjeta gráfica con el equipo en suspensión para comprobar su temperatura de trabajo.",
      "Rociar alcohol isopropílico directamente sobre la fuente de poder encendida para desinfectar las rejillas exteriores.",
      "Aplicar aire comprimido a máxima potencia por las rejillas mientras el ventilador gira a altas revoluciones."
    ],
    explicacion: "Por seguridad del técnico y del equipo, se debe cortar la energía eléctrica, desconectar periféricos y presionar el botón de encendido 5 segundos para drenar la carga residual de los capacitores de la fuente y placa madre."
  },
  {
    id: 9,
    modulo: "Modulo 1: Fundamentos",
    pregunta: "9. ¿Por qué es importante realizar un diagnóstico inicial (encendido y pruebas básicas) antes de intervenir el equipo?",
    respuestaCorrecta: "Para verificar el estado operativo real de los componentes (video, audio, puertos, red, almacenamiento) y detectar fallas preexistentes antes de desarmar el equipo, evitando asumir responsabilidades por daños previos.",
    distractores: [
      "Para calibrar la velocidad de rotación de los ventiladores y forzarlos a girar en sentido contrario durante la limpieza.",
      "Para desfragmentar las celdas NAND de las unidades SSD antes de manipular físicamente sus conectores M.2.",
      "Para transferir la electricidad estática acumulada del técnico hacia el chasis a través del botón de encendido."
    ],
    explicacion: "El diagnóstico previo comprueba el estado inicial de funcionamiento de la máquina, protegiendo al técnico de reclamos por averías que ya estaban presentes antes de la intervención."
  },
  {
    id: 10,
    modulo: "Modulo 1: Fundamentos",
    pregunta: "10. ¿Qué beneficios económicos y operativos aporta un plan de mantenimiento preventivo en una empresa?",
    respuestaCorrecta: "Reduce los costos por reparaciones de emergencia, disminuye las pérdidas de productividad por equipos inactivos, protege la integridad de los datos corporativos y extiende el ciclo de amortización del hardware.",
    distractores: [
      "Elimina la necesidad de utilizar sistemas UPS o reguladores de voltaje en la red eléctrica de la empresa.",
      "Permite prescindir de licencias de software y copias de seguridad de los servidores corporativos.",
      "Duplica de manera automática la memoria RAM y la velocidad de reloj de los procesadores antiguos."
    ],
    explicacion: "Un plan preventivo reduce sustancialmente los gastos no presupuestados por paradas imprevistas, asegura la continuidad del negocio y prolonga la vida útil de los activos informáticos."
  },

  // MODULO 2: SEGURIDAD ELECTRICA, ESD Y HERRAMIENTAS TECNICAS
  {
    id: 11,
    modulo: "Modulo 2: Seguridad Eléctrica y ESD",
    pregunta: "11. ¿Qué es la descarga electrostática (ESD) y por qué representa un peligro para el hardware?",
    respuestaCorrecta: "La ESD es la transferencia repentina de electricidad estática entre dos objetos con diferente potencial eléctrico. Aunque el ser humano solo percibe descargas superiores a 3,000 voltios, un componente electrónico como la memoria RAM o el procesador puede dañarse irreversiblemente con apenas 30 a 100 voltios.",
    distractores: [
      "Es una fuga de corriente alterna provocada por la falta de un sistema UPS, la cual solo afecta si sobrepasa los 220 voltios.",
      "Es el recalentamiento de las pistas de cobre de la tarjeta madre originado por una velocidad insuficiente en el ventilador de la CPU.",
      "Es una interferencia electromagnética que borra de manera definitiva la configuración del BIOS pero no daña los circuitos integrados."
    ],
    explicacion: "La ESD es imperceptible para el técnico por debajo de 3,000V, pero voltajes tan bajos como 30 a 100V son suficientes para perforar y destruir las capas microscópicas de semiconductores como CPUs y memorias RAM."
  },
  {
    id: 12,
    modulo: "Modulo 2: Seguridad Eléctrica y ESD",
    pregunta: "12. ¿Cuál es la función de la pulsera antiestática y dónde debe conectarse correctamente?",
    respuestaCorrecta: "Su función es igualar el potencial eléctrico entre el cuerpo del técnico y el chasis del equipo para disipar cargas estáticas de forma segura. Debe colocarse en contacto directo con la piel de la muñeca y su pinza debe sujetarse a una parte metálica sin pintar del gabinete.",
    distractores: [
      "Su función es suministrar tierra física directamente a la toma de corriente conectando su pinza al neutro del enchufe mural.",
      "Su función es medir el voltaje residual de la fuente de poder sujetando la pinza a las aspas del ventilador principal.",
      "Debe colocarse sobre la ropa de la manga y sujetarse a la superficie plástica del monitor para evitar interferencias."
    ],
    explicacion: "La pulsera antiestática disipa las cargas del cuerpo hacia el chasis metálico sin pintar del gabinete mediante una resistencia de seguridad, manteniendo igualado el potencial electrostático."
  },
  {
    id: 13,
    modulo: "Modulo 2: Seguridad Eléctrica y ESD",
    pregunta: "13. ¿Qué precauciones se deben tomar al manipular módulos de memoria RAM, tarjetas gráficas o procesadores?",
    respuestaCorrecta: "Sujetarlos siempre por los bordes o esquinas aisladas, evitar tocar los pines dorados o circuitos integrados con los dedos, utilizar protección antiestática y colocarlos sobre tapetes antiestáticos o bolsas metalizadas ESD.",
    distractores: [
      "Sujetarlos firmemente por los pines dorados para descargar la electricidad estática acumulada en el cuerpo del técnico.",
      "Envolverlos en papel de aluminio doméstico o plástico de burbujas común antes de apoyarlos sobre la mesa de trabajo.",
      "Lavarlos con agua corriente y jabón neutro antes de instalarlos en las ranuras de expansión para retirar la grasa dactilar."
    ],
    explicacion: "Tocar los contactos dorados o microchips transfiere grasa, humedad y descargas ESD. Deben manipularse exclusivamente por los bordes y reposar sobre superficies antiestáticas seguras."
  },
  {
    id: 14,
    modulo: "Modulo 2: Seguridad Eléctrica y ESD",
    pregunta: "14. ¿Qué herramientas básicas conforman un kit de mantenimiento preventivo de hardware?",
    respuestaCorrecta: "Destornilladores de precisión (estrella/Phillips y planos), pulsera antiestática, brochas de cerdas suaves antiestáticas, aire comprimido o sopladora eléctrica, alcohol isopropílico, paños de microfibra sin pelusa, pasta térmica, bridas (cinchos) y pinzas de punta fina.",
    distractores: [
      "Martillo de bola, alicates de presión de electricista, taladro percutor, cinta de enmascarar, solvente thinner y trapos de lana.",
      "Pistola de silicón caliente, aspiradora doméstica con manguera plástica, alcohol etílico al 70%, esponjas de cocina y estropajo.",
      "Cautín industrial de 100W, multímetro de alta tensión trifásica, lija para metal de grano grueso y aceite lubricante 3 en 1 para circuitos."
    ],
    explicacion: "Un kit profesional de preventivo contiene herramientas de precisión no destructivas e insumos químicos no conductores específicos para electrónica (alcohol isopropílico, microfibra, brochas ESD, pasta térmica)."
  },
  {
    id: 15,
    modulo: "Modulo 2: Seguridad Eléctrica y ESD",
    pregunta: "15. ¿Por qué se utiliza alcohol isopropílico (con pureza del 90% al 99%) en lugar de alcohol etílico común o agua para limpiar componentes electrónicos?",
    respuestaCorrecta: "Porque el alcohol isopropílico de alta pureza se evapora casi instantáneamente, tiene un contenido mínimo de agua, no deja residuos minerales conductores y evita la oxidación o cortocircuitos en las placas electrónicas.",
    distractores: [
      "Porque el alcohol etílico contiene lubricantes espesos que obstruyen las pistas y elevan la temperatura de la placa madre.",
      "Debido a que el alcohol isopropílico es un conductor de alta potencia que ayuda a recargar los condensadores agotados.",
      "Porque el alcohol común es inflamable pero el alcohol isopropílico no presenta ningún riesgo de combustión térmica."
    ],
    explicacion: "La rápida evaporación y la ausencia de impurezas minerales o agua en el alcohol isopropílico (>90%) garantizan que no queden residuos conductivos ni se genere óxido en las pistas electrónicas."
  },
  {
    id: 16,
    modulo: "Modulo 2: Seguridad Eléctrica y ESD",
    pregunta: "16. ¿Qué precaución debe tenerse al utilizar una lata de aire comprimido para limpiar el interior de un equipo?",
    respuestaCorrecta: "Mantener la lata en posición vertical sin inclinarla ni agitarla durante su uso, aplicando ráfagas cortas a una distancia de 10 a 15 cm para evitar que expulse líquido propelente congelado que pueda dañar los circuitos.",
    distractores: [
      "Inclinar o invertir la lata completamente para que el líquido enfriador limpie la grasa directamente sobre el zócalo de la CPU.",
      "Mantener el gatillo presionado de forma ininterrumpida durante más de 3 minutos a 2 cm de los circuitos de la memoria.",
      "Agitarla enérgicamente mientras se rocía directamente sobre los chips en caliente con la PC conectada a la corriente."
    ],
    explicacion: "Si la lata se inclina o se agita, expulsa el gas propelente en estado líquido a temperaturas bajo cero, lo que causa choque térmico, condensación de humedad y daños inmediatos a los microchips."
  },
  {
    id: 17,
    modulo: "Modulo 2: Seguridad Eléctrica y ESD",
    pregunta: "17. ¿Por qué no se debe usar una aspiradora doméstica convencional para limpiar el interior de un gabinete?",
    respuestaCorrecta: "Porque las boquillas plásticas y el flujo de aire de una aspiradora doméstica generan altos niveles de electricidad estática, además de que la succión puede desprender jumpers o componentes pequeños de la placa base.",
    distractores: [
      "Porque la potencia de succión altera la calibración de fábrica del reloj en tiempo real (RTC) almacenado en el BIOS.",
      "Porque el motor de la aspiradora desmagnetiza de forma instantánea las memorias flash de las unidades SSD NVMe.",
      "Debido a que el aire absorbido produce un cortocircuito permanente en los módulos reguladores de voltaje (VRM)."
    ],
    explicacion: "El roce del aire a gran velocidad contra el plástico de una aspiradora doméstica genera estática (ESD) masiva, y la fuerza de succión puede succionar jumpers, cables delgados o componentes diminutos SMD."
  },
  {
    id: 18,
    modulo: "Modulo 2: Seguridad Eléctrica y ESD",
    pregunta: "18. ¿Qué dispositivos de protección eléctrica externa forman parte del mantenimiento preventivo pasivo?",
    respuestaCorrecta: "Los supresores de picos, reguladores de voltaje (AVR) y sistemas de alimentación ininterrumpida (UPS/SAI), los cuales protegen las fuentes de poder y placas base contra sobretensiones, apagones bruscos y ruido eléctrico.",
    distractores: [
      "Los transformadores reductores industriales, condensadores de arranque de motor y relés electromecánicos abiertos.",
      "Las pulseras antiestáticas de muñeca, tapetes conductivos de banco y guantes aislantes de látex quirúrgico.",
      "Los disipadores de cobre con cámara de vapor, almohadillas térmicas y ventiladores auxiliares con control PWM."
    ],
    explicacion: "Los supresores de picos, reguladores (AVR) y UPS/SAI constituyen la protección eléctrica externa pasiva indispensable para amortiguar anomalías en el suministro eléctrico de la red comercial."
  },
  {
    id: 19,
    modulo: "Modulo 2: Seguridad Eléctrica y ESD",
    pregunta: "19. ¿Qué riesgo existe al utilizar brochas de cerdas sintéticas baratas en lugar de brochas antiestáticas?",
    respuestaCorrecta: "La fricción de las cerdas sintéticas comunes contra las tarjetas electrónicas puede generar acumulación de carga electrostática capaz de dañar microchips sensibles.",
    distractores: [
      "Las cerdas comunes desprenden solventes ácidos que disuelven el estaño de las pistas en cuestión de minutos.",
      "Provocan un calentamiento excesivo que derrite los disipadores de aluminio de la placa madre.",
      "Producen una magnetización permanente en las celdas flash de los discos SSD M.2 impidiendo la lectura de datos."
    ],
    explicacion: "Las cerdas plásticas o sintéticas convencionales son materiales altamente triboeléctricos: la fricción con los componentes genera cargas estáticas de miles de voltios que dañan semiconductores."
  },
  {
    id: 20,
    modulo: "Modulo 2: Seguridad Eléctrica y ESD",
    pregunta: "20. ¿Cómo se debe proceder si se encuentra un capacitor electrolítico abombado o con fugas en la tarjeta madre durante una inspección preventiva?",
    respuestaCorrecta: "No se debe intentar limpiar el residuo para seguir operando; se debe documentar la anomalía, informar al usuario/empresa y programar el reemplazo preventivo de la placa madre o reparación electrónica especializada antes de que ocurra un fallo total.",
    distractores: [
      "Presionar la parte superior abombada con un destornillador plano para devolverle su forma plana original y continuar la limpieza.",
      "Aplicar una capa gruesa de pasta térmica sobre el capacitor para disipar el electrolito derramado en la tarjeta madre.",
      "Ignorarlo si la computadora aún enciende, ya que los capacitores solo cumplen una función estética en el diseño del circuito."
    ],
    explicacion: "Un capacitor abombado o con fuga indica degradación severa de filtrado de voltaje; mantenerlo en uso terminará provocando fallos de estabilidad, cortocircuitos o daños irreversibles a otros componentes."
  },

  // MODULO 3: LIMPIEZA FISICA INTERNA Y GESTION TERMICA
  {
    id: 21,
    modulo: "Modulo 3: Limpieza Física y Gestión Térmica",
    pregunta: "21. ¿Cuál es la función de la pasta térmica (compuesto térmico) entre el procesador y el disipador?",
    respuestaCorrecta: "Rellenar las imperfecciones microscópicas entre la superficie metálica del procesador (IHS) y la base del disipador, eliminando las bolsas de aire (que son aislantes térmicos) y maximizando la transferencia de calor.",
    distractores: [
      "Pegar permanentemente el procesador a la base del disipador para que nunca pueda soltarse durante el transporte del equipo.",
      "Servir como aislante eléctrico para evitar que la corriente de 220V pase del disipador hacia el zócalo de la placa base.",
      "Lubricar los pines del procesador para permitir un contacto más suave y deslizante dentro de las ranuras del socket."
    ],
    explicacion: "El aire atrapado entre dos metales microscópicamente rugosos actúa como aislante térmico. La pasta térmica sustituye el aire con un material térmicamente conductor facilitando la transferencia al disipador."
  },
  {
    id: 22,
    modulo: "Modulo 3: Limpieza Física y Gestión Térmica",
    pregunta: "22. ¿Cada cuánto tiempo se recomienda reemplazar la pasta térmica de un procesador o chip gráfico?",
    respuestaCorrecta: "Generalmente cada 1 a 2 años en equipos de uso estándar, o cada 6 a 12 meses en estaciones de trabajo de alto rendimiento, servidores o laptops sometidas a cargas térmicas intensivas.",
    distractores: [
      "Debe reemplazarse mensualmente en computadoras de oficina y de forma semanal en laptops o servidores.",
      "La pasta térmica original de fábrica dura de 10 a 15 años y nunca requiere renovación bajo ninguna circunstancia.",
      "Cada vez que se reinicie el sistema operativo o se instale una actualización de seguridad de Windows."
    ],
    explicacion: "Con el tiempo y los ciclos de calentamiento/enfriamiento, los solventes de la pasta térmica se evaporan y se reseca, perdiendo conductividad; por ello se reemplaza cada 1 a 2 años (o 6-12 meses en alto estrés)."
  },
  {
    id: 23,
    modulo: "Modulo 3: Limpieza Física y Gestión Térmica",
    pregunta: "23. ¿Cómo se debe retirar correctamente la pasta térmica seca antes de aplicar una nueva capa?",
    respuestaCorrecta: "Utilizando un paño de microfibra o hisopo humedecido con alcohol isopropílico, limpiando suavemente tanto la superficie del procesador como la base del disipador hasta dejarlas completamente libres de residuos y secas.",
    distractores: [
      "Raspando enérgicamente con una espátula de metal afilada o lija gruesa para emparejar la superficie de cobre del disipador.",
      "Aplicando abundante agua y jabón desengrasante directamente con una esponja abrasiva sobre el procesador montado.",
      "Colocando la nueva capa directamente sobre la pasta seca y dura para que el calor las fusione automáticamente."
    ],
    explicacion: "No deben utilizarse objetos metálicos ni abrasivos que rayen las superficies. Se utiliza alcohol isopropílico sobre microfibra o hisopo para disolver el residuo suavemente hasta que quede como un espejo limpio."
  },
  {
    id: 24,
    modulo: "Modulo 3: Limpieza Física y Gestión Térmica",
    pregunta: "24. ¿Qué ocurre si se aplica un exceso de pasta térmica sobre el procesador?",
    respuestaCorrecta: "El exceso puede desbordarse hacia los bordes del zócalo y ensuciar pines o componentes cercanos; además, una capa demasiado gruesa reduce la eficiencia de conducción térmica en lugar de mejorarla.",
    distractores: [
      "Aumenta la velocidad de reloj del procesador al enfriar instantáneamente los reguladores de voltaje circundantes.",
      "Genera un vacío hermético que impide que el sistema operativo pueda detectar el número correcto de núcleos.",
      "No tiene ningún efecto secundario; cuanto más gruesa sea la capa de pasta térmica, mejor refrigerado estará el microchip."
    ],
    explicacion: "Una capa gruesa actúa en contra de la física térmica al separar las superficies metálicas, reduciendo la transferencia de calor, además del riesgo de que el compuesto se desborde al zócalo y componentes SMD."
  },
  {
    id: 25,
    modulo: "Modulo 3: Limpieza Física y Gestión Térmica",
    pregunta: "25. ¿Qué precaución crítica se debe tomar al limpiar los ventiladores (coolers) con aire comprimido o sopladora?",
    respuestaCorrecta: "Sujetar o bloquear las aspas del ventilador con un dedo o herramienta no conductora para evitar que giren a revoluciones excesivas, ya que el giro forzado puede dañar los rodamientos o generar corriente inversa hacia la placa base.",
    distractores: [
      "Aplicar aceite lubricante de motor automotriz directamente sobre las aspas plásticas mientras giran a máxima velocidad.",
      "Desconectar los cables del ventilador únicamente con la PC encendida para comprobar si la alarma de temperatura se activa.",
      "Asegurarse de que el ventilador gire a las máximas revoluciones posibles para limpiar el bobinado por centrifugado."
    ],
    explicacion: "Un ventilador que gira forzado por aire a alta presión actúa como dínamo/generador, inyectando corriente parásita inversa a la placa base, además de quemar o destrozar los rodamientos por exceso de RPM."
  },
  {
    id: 26,
    modulo: "Modulo 3: Limpieza Física y Gestión Térmica",
    pregunta: "26. ¿Cómo se limpian correctamente los contactos dorados de los módulos de memoria RAM y tarjetas de expansión?",
    respuestaCorrecta: "Frotando suavemente los pines de cobre/oro con un borrador de lápiz blanco suave (retirando luego las virutas con brocha) o limpiándolos con un paño sin pelusa humedecido en alcohol isopropílico.",
    distractores: [
      "Lijándolos con papel de lija para metal grano 80 y frotándolos después con esponja metálica para pulir el cobre.",
      "Sumergiendo completamente el módulo en un recipiente con agua y cloro durante 15 minutos para desinfectar contactos.",
      "Rociando lubricante penetrante WD-40 directamente sobre los pines dorados y conectándolos húmedos a la ranura."
    ],
    explicacion: "El recubrimiento de oro es muy delgado (micras). Se limpia suavemente con borrador blanco de lápiz (limpiando los restos) o alcohol isopropílico con paño de microfibra sin pelusa para remover sulfato y suciedad sin rayar."
  },
  {
    id: 27,
    modulo: "Modulo 3: Limpieza Física y Gestión Térmica",
    pregunta: "27. ¿Qué importancia tiene la gestión del cableado interno (cable management) dentro del gabinete?",
    respuestaCorrecta: "Un cableado ordenado mediante bridas o canaletas evita que los cables obstruyan las aspas de los ventiladores, mejora el flujo de aire interno (airflow) reduciendo la temperatura del sistema y facilita futuras inspecciones.",
    distractores: [
      "Asegura que el voltaje de 12V viaje más rápido desde la fuente de alimentación hasta la tarjeta de video.",
      "Evita que el sistema operativo pierda paquetes de red Ethernet al mantener los cables de poder tensionados.",
      "Reduce el consumo total de electricidad de la toma de corriente hasta en un 40% al evitar enrollamientos de cable."
    ],
    explicacion: "El acomodo de cables no es solo visual: despeja el túnel de viento (airflow), reduce zonas de calor muerto dentro de la caja, previene que choquen con aspas y simplifica el mantenimiento posterior."
  },
  {
    id: 28,
    modulo: "Modulo 3: Limpieza Física y Gestión Térmica",
    pregunta: "28. ¿Qué son las almohadillas térmicas (thermal pads) y dónde suelen encontrarse?",
    respuestaCorrecta: "Son láminas flexibles conductoras de calor que transfieren temperatura desde componentes como los módulos VRM de la placa base, memorias VRAM de tarjetas gráficas o unidades SSD M.2 hacia los disipadores metálicos.",
    distractores: [
      "Son filtros de aire de espuma sintética colocados en las rejillas frontales para retener partículas microscópicas de polvo.",
      "Son aislantes de vibración fabricados en caucho que se colocan exclusivamente debajo de los discos mecánicos HDD.",
      "Son pegatinas de garantía que se rompen al abrir el gabinete para registrar si el equipo fue intervenido sin permiso."
    ],
    explicacion: "Los thermal pads rellenan huecos entre disipadores y componentes de alturas desiguales o irregulares (como VRMs, chips VRAM de GPU o SSDs NVMe) transmitiendo eficientemente el calor."
  },
  {
    id: 29,
    modulo: "Modulo 3: Limpieza Física y Gestión Térmica",
    pregunta: "29. ¿Cómo se realiza el mantenimiento preventivo de la fuente de poder (PSU) sin comprometer la seguridad?",
    respuestaCorrecta: "Se debe limpiar el polvo de sus rejillas y ventilador desde el exterior utilizando aire comprimido y una brocha; nunca debe abrirse la carcasa de una fuente de poder a menos que se sea técnico electrónico certificado, debido al riesgo letal de descarga de sus capacitores de alto voltaje.",
    distractores: [
      "Se debe destapar su chasis metálico para sumergir el circuito principal en alcohol isopropílico con el cable enchufado.",
      "Descargando sus capacitores grandes tocando sus dos terminales directamente con la punta de los dedos desnudos.",
      "Retirando el ventilador interno y dejándola operar de forma totalmente pasiva sin refrigeración forzada."
    ],
    explicacion: "Los capacitores primarios de una fuente retienen voltajes peligrosos (300V-400V DC) incluso horas después de estar apagada. El mantenimiento preventivo regular se limita a limpieza exterior con aire y brocha."
  },
  {
    id: 30,
    modulo: "Modulo 3: Limpieza Física y Gestión Térmica",
    pregunta: "30. ¿Cuál es la función de la batería CMOS (pila CR2032) en la placa base y cuándo debe cambiarse preventivamente?",
    respuestaCorrecta: "Mantiene energizada la memoria CMOS que guarda la configuración del BIOS/UEFI y el reloj en tiempo real (RTC) cuando el equipo está apagado. Debe reemplazarse preventivamente cada 3 a 5 años o cuando su voltaje sea inferior a 2.8V.",
    distractores: [
      "Proporciona energía de emergencia al procesador para que el sistema siga operando durante apagones de hasta 2 horas.",
      "Almacena permanentemente el sistema operativo Windows y todos los controladores de hardware de la computadora.",
      "Debe cambiarse cada 3 meses obligatoriamente para evitar que el ventilador del disipador pierda velocidad de giro."
    ],
    explicacion: "La pila de botón CR2032 alimenta el reloj en tiempo real y la memoria volátil del BIOS/UEFI cuando la PC está desconectada. Su vida típica es de 3 a 5 años y su voltaje nominal es 3V (si cae de 2.8V debe reemplazarse)."
  },
  {
    id: 31,
    modulo: "Modulo 3: Limpieza Física y Gestión Térmica",
    pregunta: "31. ¿Cómo deben limpiarse las pantallas LCD, LED u OLED de monitores y laptops sin dañar su recubrimiento?",
    respuestaCorrecta: "Con el monitor apagado y frío, utilizando un paño de microfibra limpio ligeramente humedecido con agua destilada o líquido limpiador específico para pantallas (sin alcohol ni amoníaco), aplicando presión muy suave sin rociar líquido directamente sobre el panel.",
    distractores: [
      "Rociando abundante limpiavidrios común con amoníaco directamente en la pantalla encendida y frotando con toallas de papel ásperas.",
      "Pasando una brocha de alambre fino para retirar las manchas adheridas y secando luego con alcohol etílico industrial.",
      "Aplicando pasta térmica diluida en agua para sellar posibles microfisuras en los píxeles de la pantalla."
    ],
    explicacion: "Los paneles modernos tienen filtros antireflejo muy frágiles que se destruyen con alcohol, amoníaco o limpiavidrios convencionales; nunca se rocía líquido directo para evitar que escurra a los marcos electrónicos inferiores."
  },
  {
    id: 32,
    modulo: "Modulo 3: Limpieza Física y Gestión Térmica",
    pregunta: "32. ¿Qué procedimiento se sigue para el mantenimiento preventivo de teclados y ratones (mouse)?",
    respuestaCorrecta: "Sacudir y aplicar aire comprimido entre las teclas para expulsar partículas, limpiar las superficies con paño humedecido en alcohol isopropílico, y en el ratón limpiar el sensor óptico inferior y los deslizadores (skates).",
    distractores: [
      "Sumergir el teclado completo en un balde con agua jabonosa mientras permanece conectado al puerto USB de la PC.",
      "Aplicar aceite lubricante en el lente óptico del ratón y calentar las teclas con una pistola de calor a 200°C.",
      "Retirar los resortes de cada tecla y lavarlos con solvente thinner para eliminar la grasa de los dedos."
    ],
    explicacion: "El mantenimiento de periféricos de entrada se basa en extraer residuos sólidos con aire comprimido, desinfectar teclas y chasis con paño y alcohol isopropílico, y mantener despejado el sensor óptico y pads del mouse."
  },

  // MODULO 4: MANTENIMIENTO PREVENTIVO LOGICO
  {
    id: 33,
    modulo: "Modulo 4: Mantenimiento Lógico",
    pregunta: "33. ¿Qué es el mantenimiento preventivo lógico o de software?",
    respuestaCorrecta: "Es el conjunto de tareas destinadas a optimizar el rendimiento, estabilidad y seguridad del sistema operativo y las aplicaciones, eliminando archivos innecesarios, corrigiendo errores lógicos y manteniendo el software actualizado.",
    distractores: [
      "Es la reparación de componentes electrónicos mediante soldadura de estaño y reemplazo de capacitores abombados.",
      "Es el cambio de la pasta térmica en los chips de la tarjeta de video y el soplado de polvo en los ventiladores.",
      "Es la sustitución física de las memorias RAM y de las unidades de estado sólido por modelos de mayor capacidad."
    ],
    explicacion: "El mantenimiento lógico abarca el software: depuración de temporales, optimización del sistema de archivos, parches de seguridad, drivers, eliminación de malware y gestión de inicio para asegurar fluidez y estabilidad."
  },
  {
    id: 34,
    modulo: "Modulo 4: Mantenimiento Lógico",
    pregunta: "34. ¿Por qué es fundamental instalar las actualizaciones periódicas del sistema operativo y de las aplicaciones?",
    respuestaCorrecta: "Porque corrigen vulnerabilidades críticas de seguridad (parches), solucionan errores de estabilidad (bugs) y mejoran la compatibilidad con el hardware y los controladores recientes.",
    distractores: [
      "Porque liberan automáticamente espacio físico en el disco duro eliminando los archivos personales del usuario.",
      "Porque aumentan la velocidad de giro de los discos duros mecánicos de 5400 RPM a 10000 RPM de forma lógica.",
      "Para evitar que la batería CMOS de la tarjeta madre se desgaste de manera prematura por falta de voltaje."
    ],
    explicacion: "Las actualizaciones periódicas cierran brechas de seguridad (vulnerabilidades zero-day, exploits), corrigen errores de software imprevistos y permiten una correcta interacción con componentes y periféricos modernos."
  },
  {
    id: 35,
    modulo: "Modulo 4: Mantenimiento Lógico",
    pregunta: "35. ¿Qué son los archivos temporales y por qué deben eliminarse regularmente?",
    respuestaCorrecta: "Son archivos creados por el sistema operativo y los programas para almacenar datos transitorios durante su ejecución. Si no se eliminan, ocupan espacio valioso en el disco y pueden ralentizar las búsquedas y el rendimiento general.",
    distractores: [
      "Son copias de respaldo permanentes e inalterables generadas por la regla 3-2-1 que protegen la información del usuario.",
      "Son instrucciones grabadas en el chip de la BIOS que inicializan el hardware al presionar el botón de encendido.",
      "Son controladores del chipset necesarios para que el microprocesador reconozca la memoria RAM instalada."
    ],
    explicacion: "Los archivos temporales se generan para operaciones transitorias (instaladores, renderizado, caché); una vez culminada la tarea, quedan como basura que satura el almacenamiento y fragmenta el sistema."
  },
  {
    id: 36,
    modulo: "Modulo 4: Mantenimiento Lógico",
    pregunta: "36. ¿Qué diferencia existe entre desfragmentar un disco duro mecánico (HDD) y optimizar (TRIM) una unidad de estado sólido (SSD)?",
    respuestaCorrecta: "En un HDD, la desfragmentación reorganiza los fragmentos de archivos dispersos para que el cabezal los lea más rápido; en un SSD nunca se debe desfragmentar porque desgasta innecesariamente sus celdas NAND, en su lugar se ejecuta el comando TRIM para liberar bloques marcados como borrados.",
    distractores: [
      "En un SSD se debe desfragmentar semanalmente para ordenar los sectores, mientras que en un HDD solo se debe aplicar TRIM.",
      "No existe ninguna diferencia técnica; tanto los discos HDD como las unidades SSD se desfragmentan de manera idéntica.",
      "En un HDD la desfragmentación borra todos los datos del usuario, mientras que en un SSD la función TRIM duplica la capacidad de almacenamiento."
    ],
    explicacion: "Un HDD tiene partes móviles mecánicas y sufre retrasos por fragmentación física. Los SSD tienen acceso electrónico aleatorio instantáneo; desfragmentarlos solo consume ciclos finitos de escritura de sus celdas flash NAND, requiriendo en su lugar la instrucción TRIM."
  },
  {
    id: 37,
    modulo: "Modulo 4: Mantenimiento Lógico",
    pregunta: "37. ¿Qué es la gestión de programas de inicio (Startup) y cómo beneficia al equipo?",
    respuestaCorrecta: "Consiste en deshabilitar aplicaciones innecesarias que se cargan automáticamente al encender la computadora, reduciendo significativamente el tiempo de arranque y liberando memoria RAM y ciclos de CPU.",
    distractores: [
      "Consiste en forzar a todos los programas instalados a ejecutarse en segundo plano desde el primer segundo de encendido.",
      "Es una función del BIOS para aumentar el voltaje suministrado a las ranuras PCIe de la tarjeta gráfica al iniciar.",
      "Es el procedimiento para eliminar los puntos de restauración del sistema y acelerar la velocidad del puntero del mouse."
    ],
    explicacion: "Al apagar los procesos y aplicaciones que se auto-inician con Windows, el sistema arranca mucho más rápido y arranca con memoria RAM despejada y CPU desahogada."
  },
  {
    id: 38,
    modulo: "Modulo 4: Mantenimiento Lógico",
    pregunta: "38. ¿Qué función cumple la herramienta CHKDSK (Check Disk) en Windows durante un mantenimiento preventivo?",
    respuestaCorrecta: "Analiza la integridad lógica del sistema de archivos y verifica la superficie del disco en busca de sectores defectuosos, reparando errores de índices y marcando sectores dañados para evitar la pérdida de datos.",
    distractores: [
      "Actualiza de forma automática todos los controladores de audio, red y video desde la página web del fabricante.",
      "Aplica un comando de borrado seguro que destruye el firmware de la placa base en caso de infección por malware.",
      "Monitorea la velocidad en revoluciones por minuto del ventilador del procesador para prevenir sobrecalentamiento."
    ],
    explicacion: "CHKDSK revisa la consistencia de metadatos del sistema de archivos (NTFS/FAT32), repara punteros rotos y escanea la superficie física para reubicar datos de sectores que fallan."
  },
  {
    id: 39,
    modulo: "Modulo 4: Mantenimiento Lógico",
    pregunta: "39. ¿Para qué se utilizan los comandos SFC (/scannow) y DISM en sistemas Windows?",
    respuestaCorrecta: "SFC verifica y repara archivos protegidos del sistema operativo que estén corruptos o modificados, mientras que DISM repara la imagen base del sistema Windows cuando el almacén de componentes presenta daños.",
    distractores: [
      "SFC formatea las unidades de almacenamiento secundarias y DISM limpia los contactos dorados de la memoria RAM.",
      "Son herramientas para clonar particiones de disco en la nube y configurar servidores de correo electrónico corporativo.",
      "SFC aumenta el espacio libre en el disco comprimiendo videos y DISM desinstala el navegador web predeterminado."
    ],
    explicacion: "System File Checker (SFC) repara archivos de sistema dañados comparándolos con una copia local; si el almacén de componentes de donde toma los reemplazos está dañado, DISM lo restaura desde Windows Update o una imagen oficial."
  },
  {
    id: 40,
    modulo: "Modulo 4: Mantenimiento Lógico",
    pregunta: "40. ¿Cuál es la importancia de actualizar los controladores (drivers) del sistema de manera controlada?",
    respuestaCorrecta: "Garantiza una comunicación eficiente entre el sistema operativo y los componentes de hardware (chipset, tarjeta gráfica, red, audio), corrigiendo fallos y mejorando el rendimiento; siempre deben descargarse desde los sitios oficiales de los fabricantes.",
    distractores: [
      "Modifica físicamente la arquitectura interna del procesador para permitir la instalación de más módulos de memoria.",
      "Elimina por completo la necesidad de conectar la pulsera antiestática durante el mantenimiento físico del gabinete.",
      "Permite que los periféricos USB funcionen sin recibir energía eléctrica desde la fuente de poder del equipo."
    ],
    explicacion: "Los controladores son el software puente entre el hardware y el SO. Actualizarlos con fuentes oficiales corrige incompatibilidades, pantallas azules (BSOD) y fallos de rendimiento."
  },
  {
    id: 41,
    modulo: "Modulo 4: Mantenimiento Lógico",
    pregunta: "41. ¿Por qué se debe revisar y desinstalar el software obsoleto o no utilizado (bloatware)?",
    respuestaCorrecta: "Porque los programas en desuso consumen espacio de almacenamiento, ejecutan servicios en segundo plano que degradan el rendimiento y pueden representar brechas de seguridad si dejan de recibir soporte.",
    distractores: [
      "Porque el software antiguo genera sobretensiones eléctricas en las tomas de corriente y daña la batería CMOS.",
      "Porque tener más de tres programas instalados en Windows desactiva automáticamente el comando TRIM en discos SSD.",
      "Debido a que el bloatware desgasta físicamente los rodamientos de los ventiladores del chasis durante la noche."
    ],
    explicacion: "El software redundante o sin soporte acumula vulnerabilidades que no serán parchadas, además de cargar librerías y servicios parásitos que agotan recursos de CPU y RAM."
  },
  {
    id: 42,
    modulo: "Modulo 4: Mantenimiento Lógico",
    pregunta: "42. ¿Qué función cumple el limpiador de caché de los navegadores web dentro del mantenimiento lógico?",
    respuestaCorrecta: "Elimina datos almacenados localmente (imágenes, scripts antiguos, cookies obsoletas) que pueden ocupar varios gigabytes o provocar errores de visualización y carga en sitios web modernos.",
    distractores: [
      "Borra permanentemente el sistema operativo instalado para forzar una restauración de fábrica en el equipo.",
      "Optimiza la alineación magnética de las pistas en los discos duros tradicionales de 7200 RPM.",
      "Bloquea las descargas electrostáticas que ingresan a través del cable de red estructurado RJ45."
    ],
    explicacion: "La acumulación prolongada de caché web consume gigabytes en disco y provoca conflictos al cargar versiones antiguas de scripts y estilos de páginas web."
  },

  // MODULO 5: ALMACENAMIENTO, RESPALDO Y SEGURIDAD PREVENTIVA
  {
    id: 43,
    modulo: "Modulo 5: Almacenamiento y Respaldo",
    pregunta: "43. ¿Qué es la tecnología S.M.A.R.T. y cómo se utiliza en el mantenimiento preventivo?",
    respuestaCorrecta: "Self-Monitoring, Analysis and Reporting Technology es un sistema integrado en discos HDD y SSD que monitorea indicadores de fiabilidad (temperatura, horas de encendido, sectores reasignados, desgaste de celdas) permitiendo detectar fallos antes de la pérdida total de datos.",
    distractores: [
      "Es una herramienta de software que desfragmenta las unidades SSD sin consumir ciclos de escritura de las celdas flash.",
      "Es un tipo de memoria volátil que sustituye a la batería CMOS para guardar la hora y fecha del sistema en tiempo real.",
      "Es un protocolo de red inalámbrica que cifra automáticamente los archivos temporales de los navegadores web."
    ],
    explicacion: "S.M.A.R.T. es un sistema predictivo de telemetría interno del almacenamiento que alerta cuando parámetros críticos (sectores reasignados, horas, temperatura, desgaste) sobrepasan los umbrales de seguridad."
  },
  {
    id: 44,
    modulo: "Modulo 5: Almacenamiento y Respaldo",
    pregunta: "44. ¿Por qué se considera indispensable realizar una copia de seguridad (backup) antes de ejecutar mantenimiento profundo de software?",
    respuestaCorrecta: "Para garantizar la recuperación íntegra de la información crítica del usuario en caso de que ocurra un corte eléctrico, un error en una actualización del sistema o el fallo repentino de la unidad de almacenamiento.",
    distractores: [
      "Para transferir los virus y troyanos detectados a una memoria USB y liberar espacio en la memoria RAM del equipo.",
      "Porque el sistema Windows borra automáticamente todos los documentos personales al ejecutar el comando SFC /scannow.",
      "Para reducir la acumulación de electricidad estática en los platos magnéticos del disco duro durante su escaneo."
    ],
    explicacion: "Cualquier operación profunda (reparación de particiones, actualización de BIOS/firmware, limpieza de registro o mantenimiento mayor) conlleva riesgos imprevistos; el backup asegura que los datos no se pierdan."
  },
  {
    id: 45,
    modulo: "Modulo 5: Almacenamiento y Respaldo",
    pregunta: "45. ¿En qué consiste la regla de respaldo 3-2-1?",
    respuestaCorrecta: "Consiste en mantener al menos 3 copias de los datos importantes, almacenadas en 2 tipos de medios diferentes (por ejemplo, disco interno y disco externo/NAS), con al menos 1 copia ubicada fuera del sitio físico o en la nube.",
    distractores: [
      "Realizar 3 copias en la misma memoria USB, esperando 2 minutos entre cada copia y ejecutando 1 reinicio del sistema.",
      "Mantener 3 computadoras idénticas conectadas a 2 redes WiFi diferentes con 1 sola contraseña compartida.",
      "Conservar los datos en 3 particiones del mismo disco duro mecánico, usando 2 contraseñas y 1 antivirus gratuito."
    ],
    explicacion: "La regla 3-2-1 es el estándar dorado de copias de seguridad: 3 copias de los datos, en 2 soportes o medios tecnológicos distintos, y 1 copia fuera de la sede/casa (off-site o nube) para resistir desastres físicos."
  },
  {
    id: 46,
    modulo: "Modulo 5: Almacenamiento y Respaldo",
    pregunta: "46. ¿Qué es un punto de restauración del sistema y cuándo debe crearse?",
    respuestaCorrecta: "Es una instantánea de la configuración, archivos de sistema y registro de Windows en un momento determinado. Debe crearse antes de instalar controladores nuevos, actualizaciones mayores o realizar modificaciones en el sistema.",
    distractores: [
      "Es una copia completa de todos los videos y fotos del usuario que se envía automáticamente al fabricante de la placa madre.",
      "Es un comando de limpieza que borra los archivos temporales y reinicia el contador de horas de la tecnología S.M.A.R.T.",
      "Es una calibración del voltaje que se realiza únicamente cuando la fuente de poder emite chispas o ruidos extraños."
    ],
    explicacion: "El punto de restauración captura el estado del registro y archivos esenciales de Windows, permitiendo revertir el sistema a un punto funcional previo si un cambio o driver genera inestabilidad."
  },
  {
    id: 47,
    modulo: "Modulo 5: Almacenamiento y Respaldo",
    pregunta: "47. ¿Qué acciones preventivas de ciberseguridad deben incluirse en una rutina de mantenimiento?",
    respuestaCorrecta: "Actualizar las definiciones de virus y ejecutar un análisis completo antimalware, verificar que el firewall esté activo, revisar cuentas de usuario con privilegios de administrador y comprobar el cifrado de unidades (como BitLocker).",
    distractores: [
      "Desactivar permanentemente el firewall y compartir todas las carpetas del disco duro en red local sin contraseña.",
      "Otorgar permisos de administrador a todos los programas de inicio y deshabilitar las actualizaciones automáticas del sistema.",
      "Rociar aire comprimido sobre el puerto de red Ethernet para evitar la propagación física de troyanos y gusanos informáticos."
    ],
    explicacion: "La seguridad preventiva informática comprende análisis antimalware actualizado, firewall activo, control riguroso de privilegios de usuario y verificación del cifrado de datos en reposo."
  },
  {
    id: 48,
    modulo: "Modulo 5: Almacenamiento y Respaldo",
    pregunta: "48. ¿Qué es el Firmware o BIOS/UEFI y qué precaución extrema requiere su actualización preventiva?",
    respuestaCorrecta: "Es el software de bajo nivel grabado en un chip de la placa base que inicializa el hardware al encender el equipo. Solo debe actualizarse si corrige fallos críticos o añade compatibilidad necesaria, asegurando suministro eléctrico continuo (UPS), ya que un apagón durante el proceso puede inutilizar la placa base.",
    distractores: [
      "Es un programa de diseño gráfico que se actualiza automáticamente cada semana sin requerir suministro eléctrico constante.",
      "Es un controlador de audio que puede interrumpirse y reiniciarse en cualquier momento sin riesgo para la computadora.",
      "Es el software de los ventiladores del gabinete que debe reinstalarse cada vez que se aplica pasta térmica nueva."
    ],
    explicacion: "La BIOS/UEFI es el microcódigo base que arranca la placa base. Una interrupción de corriente mientras se sobreescribe la memoria ROM deja el chip corrupto ('brickeado'), dejando inservible la placa madre."
  },
  {
    id: 49,
    modulo: "Modulo 5: Almacenamiento y Respaldo",
    pregunta: "49. ¿Por qué se recomienda dejar al menos un 15% a 20% de espacio libre en las unidades SSD?",
    respuestaCorrecta: "Para permitir que el controlador del SSD ejecute eficientemente algoritmos de nivelación de desgaste (wear leveling) y recolección de basura (garbage collection), manteniendo velocidades óptimas y prolongando la vida útil de las celdas flash.",
    distractores: [
      "Para evitar que el disco se vuelva demasiado pesado físicamente y doble los conectores de la ranura M.2.",
      "Para que la memoria CMOS pueda usar ese espacio como memoria RAM virtual durante el arranque del sistema.",
      "Para que el cabezal mecánico tenga espacio físico libre donde descansar cuando el equipo entra en suspensión."
    ],
    explicacion: "Los SSD necesitan espacio libre para rotar la escritura entre celdas (wear leveling) y reagrupar páginas válidas borrando bloques obsoletos (garbage collection). Si se llena, cae drásticamente su velocidad y vida útil."
  },
  {
    id: 50,
    modulo: "Modulo 5: Almacenamiento y Respaldo",
    pregunta: "50. ¿Cómo influye la temperatura ambiente y la humedad relativa en la conservación preventiva de los equipos?",
    respuestaCorrecta: "La temperatura ideal de operación debe oscilar entre 18°C y 24°C, y la humedad relativa entre 40% y 60%. El calor excesivo acelera la degradación de capacitores y procesadores; la humedad alta provoca corrosión, y la humedad muy baja favorece la acumulación de electricidad estática.",
    distractores: [
      "La temperatura debe mantenerse por debajo de -10°C y la humedad al 95% para evitar que la pasta térmica se seque.",
      "La temperatura y la humedad no influyen en absoluto en el hardware informático siempre que la PC esté conectada a un supresor de picos.",
      "La humedad relativa ideal es del 0% para eliminar por completo la presencia de vapor de agua y condensación en el aire."
    ],
    explicacion: "El rango óptimo es 18°C-24°C y 40%-60% de humedad. Por debajo de 40% de humedad el aire seco dispara la generación de estática (ESD); por encima de 60% se produce corrosión y condensación en placas."
  },
  {
    id: 51,
    modulo: "Modulo 5: Almacenamiento y Respaldo",
    pregunta: "51. ¿Qué es el estrangulamiento térmico (Thermal Throttling) y cómo lo previene el mantenimiento?",
    respuestaCorrecta: "Es un mecanismo de autoprotección mediante el cual el procesador o la tarjeta gráfica reducen automáticamente su frecuencia de reloj y voltaje al alcanzar temperaturas críticas. Se previene manteniendo limpios los disipadores, ventiladores y renovando la pasta térmica.",
    distractores: [
      "Es una aceleración forzada del reloj del procesador que ocurre al encender el equipo en ambientes extremadamente fríos.",
      "Es un comando de Windows que bloquea el acceso a internet cuando se detecta un archivo temporal infectado por malware.",
      "Es un fallo mecánico en el cual el cable de corriente presiona el botón de apagado de la fuente de poder."
    ],
    explicacion: "Cuando los componentes alcanzan su temperatura límite (Tjunction), reducen drásticamente su rendimiento para no autodestruirse. La limpieza periódica y el cambio de pasta térmica evitan que el equipo llegue a ese umbral."
  },
  {
    id: 52,
    modulo: "Modulo 5: Almacenamiento y Respaldo",
    pregunta: "52. ¿Qué aspectos se deben verificar en las baterías de las computadoras portátiles durante el mantenimiento preventivo?",
    respuestaCorrecta: "Revisar el nivel de desgaste (wear level) mediante reportes de energía, verificar que la batería no presente hinchazón física (riesgo de incendio/daño al chasis) y limpiar los pines de conexión.",
    distractores: [
      "Sumergir la batería en agua destilada durante 10 minutos para reactivar las celdas de litio descargadas.",
      "Descargar completamente la batería hasta 0V y cortocircuitar sus pines con un alambre para restablecer el ciclo de carga.",
      "Comprobar que su voltaje supere los 1000 voltios utilizando un multímetro para fuentes de poder trifásicas."
    ],
    explicacion: "Las baterías de iones de litio sufren degradación química; una batería hinchada produce presión contra el touchpad/chasis y riesgo grave de ignición química, por lo que debe monitorearse y retirarse de inmediato."
  },
  {
    id: 53,
    modulo: "Modulo 5: Almacenamiento y Respaldo",
    pregunta: "53. ¿Por qué es recomendable realizar pruebas de estrés (stress test) al finalizar un mantenimiento físico?",
    respuestaCorrecta: "Para validar bajo carga máxima del 100% que el sistema de refrigeración disipa correctamente el calor, que las temperaturas se mantienen dentro de rangos seguros y que el equipo no presenta apagados ni inestabilidad.",
    distractores: [
      "Para forzar al procesador a consumir toda la pasta térmica recién aplicada y secarla en menos de 5 minutos.",
      "Para desfragmentar las celdas flash de los discos SSD mediante ciclos continuos de sobrecalentamiento.",
      "Para desgastar intencionalmente los ventiladores y comprobar cuántas horas tardan en detenerse por fricción."
    ],
    explicacion: "La prueba de estrés verifica que el ensamble térmico (montaje de disipador, pasta térmica, contacto y flujo de aire) quedó perfectamente instalado y es capaz de sostener cargas máximas de trabajo sin reinicios ni sobrecalentamiento."
  },
  {
    id: 54,
    modulo: "Modulo 5: Almacenamiento y Respaldo",
    pregunta: "54. ¿Qué medidas preventivas se aplican en el cableado de red estructurado de una estación de trabajo?",
    respuestaCorrecta: "Verificar que los conectores RJ45 tengan sus pestañas de seguridad intactas, evitar dobleces pronunciados que dañen los pares trenzados, etiquetar los cables y mantenerlos alejados de cables de corriente eléctrica para evitar interferencias electromagnéticas.",
    distractores: [
      "Atar los cables de red firmemente junto a los cables de alta tensión de 220V para mejorar la velocidad de transmisión.",
      "Cortar las pestañas plásticas de los conectores RJ45 para que puedan desconectarse con mayor rapidez ante un tirón accidental.",
      "Pelar la cubierta exterior de los cables de red para permitir que los pares de cobre respiren y disipen calor ambiental."
    ],
    explicacion: "Mantener los cables UTP/STP sin dobleces cerrados, con conectores asegurados y distanciados de cables eléctricos previene diafonía (crosstalk), degradación de paquetes e inducción electromagnética."
  },
  {
    id: 55,
    modulo: "Modulo 5: Almacenamiento y Respaldo",
    pregunta: "55. ¿Qué recomendaciones finales de uso diario se deben entregar al usuario tras concluir el mantenimiento preventivo?",
    respuestaCorrecta: "No obstruir las rejillas de ventilación (especialmente en laptops sobre camas o telas), evitar ingerir alimentos o líquidos cerca del equipo, apagar correctamente el sistema operativo antes de desconectar la energía y reportar ruidos anómalos o lentitud inusual de inmediato.",
    distractores: [
      "Recomendar colocar toallas húmedas sobre las rejillas de la laptop para mantener refrigerado el teclado durante el uso.",
      "Aconsejar desconectar la PC jalando directamente el cable de corriente mientras Windows está actualizando archivos.",
      "Sugerir comer y beber directamente sobre el teclado para lubricar los mecanismos de las teclas con residuos orgánicos."
    ],
    explicacion: "La educación del usuario es clave en el mantenimiento pasivo: evitar bloquear el flujo de aire (como laptops en la cama), evitar derrames de líquidos y realizar un apagado ordenado preservan la salud del hardware y software."
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { QUESTIONS_DATA };
}
