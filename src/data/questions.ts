export interface Question {
  id: number;
  text: string;
  weight: number;
  recommendation: string;
  helpText: string;
}

export interface Section {
  id: string;
  title: string;
  questions: Question[];
}

export const evaluationData: Section[] = [
  {
    id: "business-plan",
    title: "Business Plan",
    questions: [
      {
        id: 1,
        text: "¿Has redactado el resumen ejecutivo que incluye una descripción del negocio, el modelo de negocio, la oportunidad y los resultados esperados?",
        weight: 10,
        recommendation: "Acción: Sintetiza en máximo 2 páginas el problema, la solución, el mercado y la rentabilidad. Debe ser lo suficientemente potente para que un inversionista decida leer el plan completo en menos de 5 minutos.",
        helpText: "El resumen debe responder: ¿Qué problema resuelves? ¿Cómo lo haces? ¿Qué tan grande es el mercado? y ¿Qué pides a cambio?"
      },
      {
        id: 2,
        text: "¿Has incluido la presentación detallada del empresario o del equipo emprendedor?",
        weight: 5,
        recommendation: "Acción: Documenta el 'track record' de cada socio. Demuestra por qué este equipo es el ideal (Founder-Market Fit) y cómo se complementan sus habilidades técnicas y gerenciales para ejecutar la visión.",
        helpText: "Incluye perfiles de LinkedIn, experiencia relevante previa y logros específicos que validen la capacidad de ejecución del equipo."
      },
      {
        id: 3,
        text: "¿Has definido claramente el modelo de negocio utilizando el Canvas?",
        weight: 5,
        recommendation: "Acción: Mapea los 9 bloques del Canvas asegurando coherencia interna. Verifica, por ejemplo, que tus canales de distribución tengan el alcance necesario para los segmentos de clientes definidos.",
        helpText: "Asegúrate de que la propuesta de valor esté conectada con los segmentos de clientes y que las fuentes de ingresos sean sostenibles."
      },
      {
        id: 4,
        text: "¿Has definido y documentado la oferta de valor de tu producto o servicio, incluyendo el Canvas de la oferta de valor?",
        weight: 5,
        recommendation: "Acción: Alinea las 'alegrías' y 'dolores' del cliente con los beneficios de tu producto usando el Canvas de Propuesta de Valor. Cuantifica el ahorro de tiempo o dinero que generas al usuario.",
        helpText: "Enfócate en los beneficios tangibles. ¿Tu producto ahorra dinero, tiempo o reduce riesgos significativamente?"
      },
      {
        id: 5,
        text: "¿Has descrito detalladamente el producto o servicio y su diferenciación con respecto a la competencia?",
        weight: 10,
        recommendation: "Acción: Identifica tu 'ventaja competitiva injusta' (aquello que es difícil de copiar). Explica cómo planeas mantenerla y protegerla mediante patentes, red de contactos o tecnología propietaria.",
        helpText: "No listes solo características. Explica por qué un cliente te elegiría a ti en lugar de a la competencia existente."
      },
      {
        id: 6,
        text: "¿Has realizado un análisis DOFA o similar del entorno en el que opera tu empresa?",
        weight: 5,
        recommendation: "Acción: Define estrategias FO, DO, FA, DA cruzando tus variables. Prioriza las 3 iniciativas más críticas para aprovechar oportunidades y mitigar amenazas externas detectadas en el PESTEL.",
        helpText: "Considera factores externos como regulaciones, cambios tecnológicos y tendencias sociales que puedan afectar tu negocio."
      },
      {
        id: 7,
        text: "¿Has completado un análisis de las cinco fuerzas de Porter?",
        weight: 5,
        recommendation: "Acción: Cuantifica el poder de negociación de clientes y proveedores. Define tácticas específicas para mejorar tu posición y reducir la dependencia de un solo actor en la cadena de valor.",
        helpText: "Evalúa la facilidad con la que nuevos competidores pueden entrar y qué tan fácil es para tus clientes cambiar a un sustituto."
      },
      {
        id: 8,
        text: "¿Has descrito cualitativamente la oportunidad del mercado?",
        weight: 5,
        recommendation: "Acción: Valida el 'timing' del mercado con fuentes secundarias confiables (Gartner, Statista). Documenta por qué este es el momento preciso para lanzar tu solución y qué tendencias lo respaldan.",
        helpText: "¿Por qué ahora? Identifica el cambio en el mercado que hace que tu solución sea necesaria hoy y no hace 5 años."
      },
      {
        id: 9,
        text: "¿Has calculado cuantitativamente el tamaño del mercado y la oportunidad para el nuevo producto o servicio?",
        weight: 5,
        recommendation: "Acción: Calcula el TAM, SAM y SOM usando datos locales verificables. Evita proyecciones genéricas; sustenta cada cifra con el número real de clientes potenciales que puedes alcanzar hoy.",
        helpText: "TAM: Mercado Total. SAM: Mercado que puedes alcanzar. SOM: Mercado que planeas capturar en el corto plazo."
      },
      {
        id: 10,
        text: "¿Has realizado un análisis de la competencia, incluyendo el mapa de posicionamiento?",
        weight: 5,
        recommendation: "Acción: Visualiza el 'espacio vacío' en un plano cartesiano usando los dos atributos más valorados por el cliente (ej. Precio vs. Rapidez). Explica por qué tu marca dominará ese cuadrante específico.",
        helpText: "Identifica a tus competidores directos e indirectos y mapea sus fortalezas y debilidades relativas a las tuyas."
      },
      {
        id: 11,
        text: "¿Has perfilado y segmentado a los clientes de tu negocio, incluyendo sus características y hábitos de consumo?",
        weight: 5,
        recommendation: "Acción: Diseña campañas de marketing hiper-dirigidas basadas en tu 'Buyer Persona'. Define qué canales digitales o físicos utilizarás para captar su atención de manera eficiente.",
        helpText: "Crea perfiles detallados de tus clientes ideales, incluyendo sus motivaciones, miedos y comportamientos de compra."
      },
      {
        id: 12,
        text: "¿Has definido la estrategia de precios, descuentos y márgenes para tus productos o servicios?",
        weight: 5,
        recommendation: "Acción: Asegura que el Valor de Vida del Cliente (LTV) sea al menos 3 veces superior al Costo de Adquisición (CAC). Define si tu estrategia ganadora será por liderazgo en costos o diferenciación.",
        helpText: "Tu precio debe reflejar el valor entregado, no solo el costo de producción más un margen."
      },
      {
        id: 13,
        text: "¿Has proyectado las ventas en términos de unidades y pesos y definido las políticas de marketing y distribución?",
        weight: 5,
        recommendation: "Acción: Define ratios de conversión para cada etapa de tu embudo de ventas (Funnel). Determina cuántos prospectos necesitas contactar para cerrar una venta y cumplir tus metas mensuales.",
        helpText: "Usa datos históricos o benchmarks de la industria para proyectar cuántos clientes puedes adquirir con tu presupuesto actual."
      },
      {
        id: 14,
        text: "¿Has definido la localización de la empresa y el talento requerido para el desarrollo del negocio?",
        weight: 5,
        recommendation: "Acción: Identifica los 3 cargos críticos para la operación. Define un plan de reclutamiento y la cultura organizacional necesaria para atraer y retener el talento de alto rendimiento.",
        helpText: "Considera si necesitas presencia física o si el modelo permite trabajo remoto para acceder a un pool de talento global."
      },
      {
        id: 15,
        text: "¿Has descrito el proceso de producción o la entrega del servicio, incluyendo la logística y la gestión de inventarios?",
        weight: 5,
        recommendation: "Acción: Mapea el diagrama de flujo de producción o el 'Blueprint' del servicio. Identifica cuellos de botella y explica cómo escalarás la operación cuando las ventas crezcan un 100%.",
        helpText: "Detalla cada paso desde que entra un pedido hasta que se entrega al cliente final, incluyendo controles de calidad."
      },
      {
        id: 16,
        text: "¿Has desarrollado los supuestos financieros del modelo y calculado el punto de equilibrio?",
        weight: 5,
        recommendation: "Acción: Calcula las unidades mensuales exactas para alcanzar el breakeven. Realiza pruebas de estrés: ¿qué sucede si el costo de adquisición de clientes sube un 20%?",
        helpText: "Identifica tus costos fijos y variables. El punto de equilibrio es cuando tus ingresos cubren exactamente todos tus costos."
      },
      {
        id: 17,
        text: "¿Has proyectado los estados financieros y calculado el flujo de caja?",
        weight: 5,
        recommendation: "Acción: Asegura un flujo de caja positivo antes de agotar el capital inicial (Cash Runway). Proyecta tus necesidades de financiamiento para los próximos 12, 24 y 36 meses.",
        helpText: "El flujo de caja es el rey. Asegúrate de entender cuándo entra y sale el dinero realmente, no solo cuándo facturas."
      },
      {
        id: 18,
        text: "¿Has realizado un análisis de riesgos, incluyendo un mapa de riesgos y definido las contingencias clave?",
        weight: 5,
        recommendation: "Acción: Asigna responsables y fechas límite a los riesgos clasificados como 'Rojos'. Define planes de contingencia específicos para mitigar el impacto financiero de estos eventos.",
        helpText: "Identifica qué podría salir mal (riesgos operativos, financieros, de mercado) y ten un Plan B para cada uno."
      }
    ]
  },
  {
    id: "finanzas",
    title: "NAVES (Finanzas)",
    questions: [
      {
        id: 1,
        text: "¿Has definido claramente el producto o servicio que venderás y el mercado objetivo al que te diriges?",
        weight: 5,
        recommendation: "Acción: Valida tu propuesta de valor con al menos 10 clientes potenciales reales. Define tu nicho de 'Early Adopters' para optimizar el presupuesto de lanzamiento.",
        helpText: "Identifica quién tiene el problema más urgente que resuelves y si están dispuestos a pagar por tu solución."
      },
      {
        id: 2,
        text: "¿Tienes calculados los ingresos (ventas) de tu producto o servicio basados en precio y cantidad vendida?",
        weight: 5,
        recommendation: "Acción: Sustenta tus precios mediante un análisis de 'disposición a pagar'. Proyecta ventas considerando estacionalidad y una curva de adopción de mercado realista.",
        helpText: "Multiplica el precio unitario por el volumen de ventas proyectado. Justifica por qué esos volúmenes son alcanzables."
      },
      {
        id: 3,
        text: "¿Has identificado y calculado correctamente los costos de ventas (variables y fijos)?",
        weight: 5,
        recommendation: "Acción: Calcula tus 'Unit Economics' por cliente. Identifica el Costo de Adquisición (CAC) y el Costo de Servicio (COGS) para asegurar que cada venta sea rentable desde el día 1.",
        helpText: "Incluye todos los costos directos asociados a la venta de una unidad adicional (materiales, comisiones, envío)."
      },
      {
        id: 4,
        text: "¿Tienes calculado el margen bruto y es suficiente para cubrir los gastos operacionales?",
        weight: 5,
        recommendation: "Acción: Asegura un margen bruto superior al 40% para absorber los gastos operativos. Si es menor, optimiza tu cadena de suministro o ajusta tu estrategia de precios.",
        helpText: "Margen Bruto = (Ventas - Costo de Ventas) / Ventas. Debe ser lo suficientemente alto para pagar administración y ventas."
      },
      {
        id: 5,
        text: "¿Has calculado el EBITDA incluyendo los gastos operacionales administrativos y de ventas?",
        weight: 5,
        recommendation: "Acción: Define el mes exacto en que alcanzarás el punto de equilibrio operativo. El EBITDA debe ser tu métrica principal de salud financiera y escalabilidad.",
        helpText: "El EBITDA mide la capacidad de generar caja de tu operación principal, antes de intereses e impuestos."
      },
      {
        id: 6,
        text: "¿Has calculado la depreciación de los activos necesarios para la producción de tu producto o servicio?",
        weight: 5,
        recommendation: "Acción: Calcula la depreciación de activos intangibles (software, patentes) y físicos. Esto te permitirá planificar la reinversión necesaria para mantener la competitividad.",
        helpText: "Distribuye el costo de tus activos (maquinaria, computadores) a lo largo de su vida útil estimada."
      },
      {
        id: 7,
        text: "¿Has calculado la utilidad neta (EBIT) después de depreciación, intereses e impuestos?",
        weight: 5,
        recommendation: "Acción: Resta intereses e impuestos para obtener la utilidad neta real. Asegúrate de que el margen neto sea suficiente para reinvertir en el crecimiento del negocio.",
        helpText: "Esta es la cifra final que queda para los dueños después de cumplir con todas las obligaciones legales y financieras."
      },
      {
        id: 8,
        text: "¿Tienes identificada la rentabilidad esperada por los inversionistas?",
        weight: 5,
        recommendation: "Acción: Supera el 25% de rentabilidad esperada por los inversionistas. Si tu modelo rinde menos, ajusta la estructura de costos o busca fuentes de ingresos adicionales.",
        helpText: "Investiga qué retorno esperan los inversionistas en tu sector y etapa. Suele ser mayor al 20% anual en startups."
      },
      {
        id: 9,
        text: "¿Has identificado y calculado los activos necesarios (caja, cuentas por cobrar, inventarios)?",
        weight: 5,
        recommendation: "Acción: Optimiza tu ciclo de conversión de efectivo (Cash Conversion Cycle). Intenta cobrar a clientes en menos de 30 días y negociar pagos a proveedores a 60 días.",
        helpText: "Define cuántos días de inventario necesitas y cuánto tiempo tardan tus clientes en pagarte realmente."
      },
      {
        id: 10,
        text: "¿Has calculado correctamente el valor de los activos fijos y su depreciación acumulada?",
        weight: 5,
        recommendation: "Acción: Detalla el calendario de inversiones en activos fijos (CAPEX). Explica cómo financiarás estas compras sin comprometer la liquidez operativa.",
        helpText: "Mantén un registro de tus activos físicos y cuánto valor han perdido desde su compra."
      },
      {
        id: 11,
        text: "¿Has calculado las cuentas por pagar y la deuda financiera para cubrir las NOF?",
        weight: 5,
        recommendation: "Acción: Negocia plazos de crédito con proveedores que superen tus días de inventario. Evita el sobre-endeudamiento bancario en la fase de lanzamiento.",
        helpText: "NOF: Necesidades Operativas de Fondos. Es el dinero que necesitas para operar el día a día."
      },
      {
        id: 12,
        text: "¿Tienes un balance entre los activos y el pasivo + patrimonio?",
        weight: 5,
        recommendation: "Acción: Asegura que Activo = Pasivo + Patrimonio en cada cierre mensual. Un balance sólido es indispensable para acceder a líneas de crédito o rondas de inversión.",
        helpText: "Todo lo que la empresa tiene (Activos) debe haber sido financiado por terceros (Pasivos) o por los dueños (Patrimonio)."
      },
      {
        id: 13,
        text: "¿Has calculado el capital social invertido y los resultados acumulados?",
        weight: 5,
        recommendation: "Acción: Documenta los aportes en especie (tiempo, equipos, software) de los fundadores. Esto demuestra compromiso real ('Skin in the game') ante terceros.",
        helpText: "Registra cuánto dinero han puesto los socios y cuánta utilidad se ha reinvertido en el negocio."
      },
      {
        id: 14,
        text: "¿Tu balance general está debidamente ajustado y balanceado?",
        weight: 5,
        recommendation: "Acción: Usa una plantilla contable estándar para evitar errores de cálculo. Un balance descuadrado anula inmediatamente la confianza de cualquier evaluador financiero.",
        helpText: "Verifica que la diferencia entre Activos y (Pasivos + Patrimonio) sea exactamente cero."
      },
      {
        id: 15,
        text: "¿Tienes el estado de resultados y el balance general construidos para proyectar el flujo de caja?",
        weight: 5,
        recommendation: "Acción: Integra los 3 estados financieros (P&G, Balance, Flujo de Caja). Cualquier cambio en las ventas debe actualizar automáticamente tu posición de liquidez.",
        helpText: "Usa un modelo financiero integrado donde los cambios en una hoja afecten a las demás automáticamente."
      },
      {
        id: 16,
        text: "¿Has calculado el NOPAT correctamente?",
        weight: 5,
        recommendation: "Acción: Calcula el NOPAT operativo para medir la rentabilidad pura del negocio, independientemente de cómo esté financiado (deuda vs. capital).",
        helpText: "NOPAT: Utilidad Operativa Neta después de Impuestos. Muestra la eficiencia del negocio por sí solo."
      },
      {
        id: 17,
        text: "¿Has calculado el flujo de caja libre correctamente?",
        weight: 5,
        recommendation: "Acción: Calcula el Flujo de Caja Libre (FCL) disponible para pagar deuda y dividendos. El FCL es la métrica definitiva de creación de valor para el accionista.",
        helpText: "Es el dinero que queda después de pagar todos los gastos operativos y las inversiones necesarias para mantener el negocio."
      },
      {
        id: 18,
        text: "¿Has revisado las proyecciones de tu flujo de caja para asegurar que es realista y sostenible?",
        weight: 5,
        recommendation: "Acción: Realiza pruebas de estrés asumiendo una caída del 30% en ventas. Mantén siempre una reserva de caja (Burn Rate) para cubrir al menos 6 meses de operación.",
        helpText: "Sé conservador. Es mejor subestimar ingresos y sobreestimar gastos en tus proyecciones."
      },
      {
        id: 19,
        text: "¿Has calculado el margen de contribución de tus productos o servicios?",
        weight: 3,
        recommendation: "Acción: Enfoca tus esfuerzos comerciales en los productos con mayor margen de contribución. Elimina o replantea aquellos que no cubren sus costos variables.",
        helpText: "Margen de Contribución = Precio de Venta - Costos Variables. Indica cuánto aporta cada unidad a pagar los costos fijos."
      },
      {
        id: 20,
        text: "¿Has calculado tu punto de equilibrio?",
        weight: 3,
        recommendation: "Acción: Establece metas de ventas semanales basadas en tu punto de equilibrio. Monitorea diariamente el cumplimiento para reaccionar a tiempo ante desviaciones.",
        helpText: "Determina el volumen de ventas mínimo para que la utilidad operativa sea cero."
      },
      {
        id: 21,
        text: "¿Has calculado el ROA, ROE y ROIC para evaluar la rentabilidad y eficiencia?",
        weight: 4,
        recommendation: "Acción: Aplica el análisis DuPont para identificar si tu rentabilidad proviene del margen de ventas, de la rotación de activos o del apalancamiento.",
        helpText: "ROE: Rentabilidad sobre el Patrimonio. ROA: Rentabilidad sobre los Activos. ROIC: Retorno sobre el Capital Invertido."
      }
    ]
  },
  {
    id: "mercado",
    title: "Mercado, Oportunidad, Competencia y Plan Comercial",
    questions: [
      {
        id: 1,
        text: "¿Está claramente descrita la oportunidad cualitativa del mercado?",
        weight: 5,
        recommendation: "Acción: Identifica el 'dolor' específico que resuelves al cliente. No vendas características; vende ahorros de tiempo, incrementos de ingresos o reducción de riesgos.",
        helpText: "Describe el problema real que enfrenta tu cliente y por qué las soluciones actuales no son suficientes."
      },
      {
        id: 2,
        text: "¿Existe una descripción cuantitativa del mercado objetivo?",
        weight: 5,
        recommendation: "Acción: Cuantifica el embudo de conversión: desde el número de leads necesarios hasta el cierre final. Define metas de conversión para cada etapa del funnel.",
        helpText: "Usa datos numéricos para describir cuántas personas o empresas tienen el problema que resuelves."
      },
      {
        id: 3,
        text: "¿Se ha calculado el tamaño total del mercado con metodología justificada?",
        weight: 5,
        recommendation: "Acción: Cita estudios de mercado de los últimos 24 meses. Si no existen, realiza encuestas propias a una muestra representativa de tu público objetivo.",
        helpText: "Explica cómo llegaste a la cifra del mercado total (TAM). ¿Usaste datos de censos, reportes de industria o cálculos propios?"
      },
      {
        id: 4,
        text: "¿Se ha calculado el tamaño específico de la oportunidad para el producto/servicio?",
        weight: 5,
        recommendation: "Acción: Define tu SOM (Serviceable Obtainable Market) de manera conservadora. Determina qué porcentaje real del mercado puedes capturar con tu fuerza de ventas actual.",
        helpText: "Del mercado total, ¿cuánto puedes capturar realmente dadas tus limitaciones de geografía, capacidad y presupuesto?"
      },
      {
        id: 5,
        text: "¿Se identifican claramente los competidores, quiénes son y cómo son?",
        weight: 5,
        recommendation: "Acción: Realiza un 'Mystery Shopping' a tus 3 principales competidores. Identifica fallos en su servicio y conviértelos en tu principal argumento de venta.",
        helpText: "No digas 'no tengo competencia'. Identifica quién se lleva hoy el dinero que tu cliente gastaría en ti."
      },
      {
        id: 6,
        text: "¿Se ha elaborado un mapa de posicionamiento con la oferta en relación a la competencia?",
        weight: 5,
        recommendation: "Acción: Identifica el 'Océano Azul' donde puedas competir por valor y no por precio. Define qué atributos de la competencia vas a eliminar, reducir o incrementar.",
        helpText: "Ubica a tu empresa y a tus competidores en un gráfico de dos ejes (ej. Calidad vs Precio)."
      },
      {
        id: 7,
        text: "¿Se explica por qué la oferta de valor es superior a la de los competidores?",
        weight: 5,
        recommendation: "Acción: Define tu USP (Propuesta Única de Venta) en una sola frase. Si el cliente no entiende tu diferencia en 10 segundos, tu estrategia comercial fallará.",
        helpText: "¿Cuál es tu 'salsa secreta'? ¿Por qué eres mejor, más rápido o más barato de una forma que ellos no pueden replicar?"
      },
      {
        id: 8,
        text: "¿Está definido el perfil del cliente, sus características y hábitos de consumo/uso?",
        weight: 5,
        recommendation: "Acción: Mapea el 'Customer Journey' identificando los momentos de la verdad. Asegura una experiencia de usuario (UX) impecable en cada punto de contacto.",
        helpText: "Describe a tu cliente ideal: edad, ubicación, intereses, qué lee, dónde compra y qué le motiva."
      },
      {
        id: 9,
        text: "¿Se ha realizado una segmentación clara (demográfica, psicográfica, actitudinal, etc.)?",
        weight: 5,
        recommendation: "Acción: Domina un nicho específico donde tu solución sea 10 veces mejor que la actual. El enfoque total en un segmento pequeño garantiza un crecimiento más rápido y rentable.",
        helpText: "Divide tu mercado en grupos más pequeños con necesidades similares para enfocar tus esfuerzos de marketing."
      },
      {
        id: 10,
        text: "¿Está definida la política de precios, descuentos y márgenes?",
        weight: 5,
        recommendation: "Acción: Implementa precios basados en el valor generado al cliente. Si tu producto ahorra $1.000, tu precio debe reflejar una fracción justa de ese beneficio tangible.",
        helpText: "Define cuánto cobrarás, si habrá descuentos por volumen y cuál es el margen de ganancia por cada venta."
      },
      {
        id: 11,
        text: "¿Se han proyectado las ventas en unidades y valores?",
        weight: 5,
        recommendation: "Acción: Calcula los ratios de conversión de tu pipeline comercial. Determina cuántas llamadas, correos o visitas se traducen en contratos firmados.",
        helpText: "Estima cuántas unidades venderás mes a mes y cuánto dinero representará eso para la empresa."
      },
      {
        id: 12,
        text: "¿Está definida la política de mercadeo y comunicación con presupuesto asociado?",
        weight: 5,
        recommendation: "Acción: Asegura un ROI positivo en cada canal de marketing. Si el costo de adquisición (CAC) supera el margen de la primera venta, replantea tu estrategia de captación.",
        helpText: "¿Cómo se enterarán los clientes de que existes? Define qué medios usarás y cuánto dinero invertirás en cada uno."
      },
      {
        id: 13,
        text: "¿Se han definido los canales de distribución apropiados?",
        weight: 5,
        recommendation: "Acción: Evalúa una estrategia Omnicanal que integre ventas físicas y digitales. El cliente debe poder transaccionar con tu marca de manera fluida en cualquier plataforma.",
        helpText: "¿Cómo llegará tu producto al cliente? (Venta directa, distribuidores, tienda online, etc.)"
      },
      {
        id: 14,
        text: "¿Se han definido planes de reacción ante posibles acciones de la competencia o riesgos del mercado?",
        weight: 5,
        recommendation: "Acción: Anticipa la respuesta de los incumbentes del mercado. Define tu estrategia de defensa: ¿competirás por innovación constante, por red de contactos o por agilidad operativa?",
        helpText: "¿Qué harás si un competidor baja sus precios a la mitad o si sale una nueva ley que afecta tu negocio?"
      }
    ]
  }
];
