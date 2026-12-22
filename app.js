/* ==========================================================================
   ENSŌ · Calificador Multiply
   Lee el dominio con un lector público, evalúa 27 señales en las ocho letras,
   suma ocho preguntas (una por letra) y arma el reporte. Todo en el navegador:
   el reporte viaja dentro del enlace (#r=…).
   ========================================================================== */

(() => {
  "use strict";

  document.documentElement.classList.add("js");

  const CONFIG = {
    // A definir: enlace de agenda real (HubSpot Meetings, Calendly…). Hoy va al sitio.
    agendaUrl: "https://beenso.com",
    email: "camilo@camiloclavijo.com",
    reader: "https://r.jina.ai/",
    timeoutMs: 35000,
  };

  /* ------------------------------------------------------------------------
     Metodología: las ocho letras
     ------------------------------------------------------------------------ */

  const LETTERS = [
    {
      id: "m",
      l: "M",
      nombre: "Multiplicar",
      tag: "Transversal",
      base: true,
      desc: "La IA que multiplica lo que hace tu equipo.",
      pregunta: "¿Qué parte del trabajo comercial ya hace la IA por tu equipo?",
      opciones: [
        "Nada todavía. Todo lo hacemos a mano.",
        "Cada quien usa ChatGPT a su manera.",
        "Tenemos uno o dos procesos con IA: correos, investigación.",
        "Hay agentes trabajando todos los días y una persona los aprueba.",
      ],
      dolor: "la IA todavía no le quita trabajo a tu equipo",
      enso: "Instalamos agentes que preparan el trabajo (investigación, primeros mensajes, seguimiento) y una persona de tu equipo los aprueba. Tu gente vende; el sistema prepara.",
      bench: {
        num: "87 %",
        txt: "de los equipos comerciales ya usa IA y el 54 % ya probó agentes. Los de mejor desempeño usan 1,7 veces más agentes de prospección.",
        src: "Salesforce State of Sales 2026",
      },
    },
    {
      id: "u",
      l: "U",
      nombre: "Ubicar",
      tag: "Atraer",
      desc: "ICP y diagnóstico del go-to-market.",
      pregunta: "¿A quién le vendes, por qué te compra y por dónde llegas?",
      opciones: [
        "Le vendemos a quien llegue.",
        "Tenemos una idea, pero no está escrita.",
        "Está escrita, pero el equipo no la usa.",
        "Escrita, con razones de compra y canales, y el equipo la usa.",
      ],
      dolor: "todavía no está claro a quién le vendes ni por qué te compra",
      enso: "Escribimos tu cliente ideal con lo que ya saben tus vendedores y tus mejores clientes: a quién le vendes, por qué te compra y por dónde llega. Después lo convertimos en mensajes y listas.",
      bench: {
        num: "67 %",
        txt: "de los compradores B2B prefiere comprar sin hablar con un vendedor, y el 45 % ya usó IA para decidir.",
        src: "Gartner · 646 compradores B2B, 2025",
      },
    },
    {
      id: "ld",
      l: "L",
      nombre: "Lanzar demanda",
      tag: "Atraer",
      desc: "Marketing con estrategia y contenido.",
      pregunta: "¿Cómo generas oportunidades nuevas cada semana?",
      opciones: [
        "Dependemos de referidos.",
        "Publicamos cuando hay tiempo.",
        "Un canal funciona, pero no es constante.",
        "Varias fuentes, con meta semanal y medida.",
      ],
      dolor: "las oportunidades nuevas no llegan de forma constante",
      enso: "Un agente de contenido investiga, escribe y mide piezas para tus canales cada semana, y te dice qué funciona. Oportunidades nuevas que no dependen solo de referidos.",
      bench: {
        num: "5 %",
        txt: "de tus compradores potenciales está comprando este trimestre. Al otro 95 % hay que hablarle antes, para ser la primera opción cuando llegue el momento.",
        src: "Ehrenberg-Bass Institute · LinkedIn B2B Institute",
      },
    },
    {
      id: "t",
      l: "T",
      nombre: "Tesis de valor",
      tag: "Convertir",
      desc: "Vender beneficios, no fichas técnicas.",
      pregunta: "¿Cuál es tu propuesta de valor única que nadie puede copiar?",
      opciones: [
        "Vendemos características y precio.",
        "Solo el dueño la cuenta bien.",
        "Está escrita, pero cada vendedor la cuenta distinto.",
        "Todo el equipo la cuenta igual, con casos y cifras.",
      ],
      dolor: "tu propuesta de valor no se ve ni se cuenta igual",
      enso: "Bajamos tu propuesta de valor a una historia que todo el equipo cuenta igual: beneficios, casos y cifras, no fichas técnicas. Y entrenamos al equipo para sostenerla frente a las objeciones.",
      bench: {
        num: "31 %",
        txt: "de los vendedores llegó a su cuota en 2024. Los mejores tienen 843 % más probabilidad de superar las objeciones.",
        src: "Ebsta y Pavilion · 4,2 millones de oportunidades",
      },
    },
    {
      id: "i",
      l: "I",
      nombre: "Integrar",
      tag: "Base",
      base: true,
      desc: "Tus herramientas actuales trabajando juntas.",
      pregunta: "¿Tus herramientas se hablan entre sí?",
      opciones: [
        "Excel, correo y WhatsApp.",
        "Hay CRM, pero se llena a mano o nadie lo usa.",
        "Algunas herramientas conectadas.",
        "CRM, correo, chat y datos conectados: una sola fuente.",
      ],
      dolor: "tus herramientas no se hablan entre sí",
      enso: "Conectamos las herramientas que ya pagas (CRM, correo, chat, WhatsApp) en una sola fuente de verdad. Nada de otro software.",
      bench: {
        num: "79 %",
        txt: "de los equipos de mejor desempeño cuida la calidad de sus datos, frente al 54 % del resto.",
        src: "Salesforce State of Sales 2026",
      },
    },
    {
      id: "p",
      l: "P",
      nombre: "Pipeline",
      tag: "Convertir",
      desc: "Etapas claras y seguimiento semanal.",
      pregunta: "¿Sabes cuántas oportunidades hay y quién las tiene?",
      opciones: [
        "Está en la cabeza de cada vendedor.",
        "Hay una lista, pero desactualizada.",
        "Etapas claras, pero la revisión es irregular.",
        "Etapas claras y revisión semanal con próximos pasos.",
      ],
      dolor: "nadie sabe con certeza cuántas oportunidades hay ni quién las tiene",
      enso: "Etapas claras, un agente que prioriza cuentas y prepara el primer mensaje, y una revisión semanal con próximos pasos. Sabes cuántas oportunidades hay y quién las tiene.",
      bench: {
        num: "42 h",
        txt: "tarda en promedio una empresa en responder un lead nuevo, y el 23 % nunca responde. Quien contesta en menos de una hora tiene 7 veces más probabilidad de calificarlo.",
        src: "Harvard Business Review · 2.241 empresas",
      },
    },
    {
      id: "le",
      l: "L",
      nombre: "Lealtad",
      tag: "Crecer",
      desc: "Cuentas clave que crecen con upselling.",
      pregunta: "¿Tus clientes crecen contigo y te recomiendan nuevos clientes?",
      opciones: [
        "Después de la venta, casi no volvemos a hablar.",
        "Algunos repiten por su cuenta.",
        "Hacemos seguimiento, pero sin plan.",
        "Plan por cuenta clave, con upselling y referidos.",
      ],
      dolor: "tus clientes actuales no están creciendo contigo",
      enso: "Un agente detecta señales de expansión y de riesgo en tus cuentas y te avisa a quién llamar y qué ofrecerle, antes de que se enfríe.",
      bench: {
        num: "+5 %",
        txt: "de retención puede subir la utilidad entre 25 y 95 %, según la industria.",
        src: "Bain & Company · Frederick Reichheld",
      },
    },
    {
      id: "y",
      l: "Y",
      nombre: "Yield",
      tag: "Cierra el ciclo",
      base: true,
      desc: "Datos para decidir y reinvertir.",
      pregunta: "¿Cuánto te rinde cada peso, cada hora y cada cuenta?",
      opciones: [
        "No lo medimos.",
        "Miramos las ventas totales a fin de mes.",
        "Hay reportes, pero no decidimos con ellos.",
        "Un tablero vivo con el que decidimos dónde reinvertir.",
      ],
      dolor: "no está claro cuánto rinde cada peso y cada hora",
      enso: "Un tablero en vivo que junta leads y oportunidades de marketing y ventas: dónde se atora el embudo y dónde reinvertir cada peso.",
      bench: {
        num: "40 %",
        txt: "de la semana de un vendedor se va en vender. El resto es preparar, buscar y registrar.",
        src: "Salesforce State of Sales 2026 · 4.050 vendedores",
      },
    },
  ];

  const FRENTES = ["u", "ld", "t", "p", "le"];
  const LETTER = Object.fromEntries(LETTERS.map((x) => [x.id, x]));

  /* ------------------------------------------------------------------------
     Detectores de herramientas
     ------------------------------------------------------------------------ */

  const CHAT = [
    ["Intercom", /intercom/],
    ["Drift", /drift\.com|driftt/],
    ["Tidio", /tidio/],
    ["Crisp", /crisp\.chat/],
    ["Tawk.to", /tawk\.to/],
    ["LiveChat", /livechatinc/],
    ["Zendesk", /zdassets|zopim/],
    ["HubSpot Chat", /usemessages/],
    ["Freshchat", /freshchat/],
    ["Botpress", /botpress/],
    ["Voiceflow", /voiceflow/],
    ["Chatbase", /chatbase/],
    ["Landbot", /landbot/],
    ["ManyChat", /manychat/],
    ["Olark", /olark/],
    ["Smartsupp", /smartsupp/],
    ["JivoChat", /jivosite|jivochat/],
    ["Chatwoot", /chatwoot/],
    ["GoHighLevel", /leadconnectorhq.*chat|msgsndr.*chat/],
    ["Typebot", /typebot/],
    ["Gorgias", /gorgias/],
  ];

  const CRM = [
    ["HubSpot", /js\.hs-scripts|js\.hsforms|hs-analytics|js\.hs-banner|hubspotusercontent|hsforms\.net/],
    ["Salesforce", /pardot|salesforce-sites|force\.com\/|salesforceliveagent/],
    ["Pipedrive", /pipedrive|leadbooster/],
    ["Zoho", /zohocrm|salesiq|zohopublic|zoho\.com\/crm/],
    ["ActiveCampaign", /activecampaign|trackcmp/],
    ["Mailchimp", /list-manage\.com|chimpstatic|mailchimp/],
    ["Klaviyo", /klaviyo/],
    ["RD Station", /rdstation|rd-station/],
    ["Brevo", /sendinblue|brevo\.com|sibforms/],
    ["GoHighLevel", /leadconnectorhq|msgsndr|gohighlevel/],
    ["Marketo", /marketo|munchkin/],
    ["Kommo", /kommo|amocrm/],
    ["Clientify", /clientify/],
    ["Bitrix24", /bitrix24/],
    ["Keap", /infusionsoft|keap\.com/],
  ];

  const FORMS = /hsforms|typeform|jotform|tally\.so|forms\.gle|docs\.google\.com\/forms|formstack|cognitoforms|wufoo|paperform|fillout|wpcf7|gravityforms|wpforms|elementor-form|formspree|sibforms|list-manage\.com/;

  const TAGS = /googletagmanager\.com\/gtm\.js|gtm-[a-z0-9]{5,}|cdn\.segment\.com|rudderstack|tealium/;

  const ANALYTICS = [
    ["Google Analytics", /gtag\/js|google-analytics\.com|googletagmanager\.com/],
    ["Plausible", /plausible\.io/],
    ["Matomo", /matomo|piwik/],
    ["PostHog", /posthog/],
    ["Mixpanel", /mixpanel/],
    ["Amplitude", /amplitude/],
    ["Segment", /cdn\.segment\.com/],
    ["Fathom", /usefathom/],
    ["Umami", /umami/],
    ["Vercel Analytics", /_vercel\/insights|va\.vercel-scripts/],
    ["HubSpot Analytics", /hs-analytics/],
    ["Adobe Analytics", /adobedtm|omniture/],
  ];

  const PIXELS = [
    ["Meta", /connect\.facebook\.net|fbq\(|facebook\.com\/tr/],
    ["LinkedIn", /snap\.licdn\.com|_linkedin_partner_id|px\.ads\.linkedin/],
    ["Google Ads", /googleadservices|googleads\.g\.doubleclick|['"]aw-\d{6,}/],
    ["TikTok", /analytics\.tiktok\.com|ttq\.load/],
    ["X", /static\.ads-twitter|twq\(/],
    ["Microsoft Ads", /bat\.bing\.com/],
  ];

  const BEHAVIOR = [
    ["Hotjar", /hotjar/],
    ["Microsoft Clarity", /clarity\.ms/],
    ["FullStory", /fullstory/],
    ["Mouseflow", /mouseflow/],
    ["Smartlook", /smartlook/],
    ["Lucky Orange", /luckyorange/],
    ["Crazy Egg", /crazyegg/],
  ];

  const SOCIAL = [
    ["LinkedIn", /linkedin\.com\/(company|in|school|showcase)\//],
    ["Instagram", /instagram\.com\//],
    ["YouTube", /youtube\.com\/|youtu\.be\//],
    ["TikTok", /tiktok\.com\/@/],
    ["X", /(?:\/\/|\.)(x|twitter)\.com\//],
    ["Facebook", /facebook\.com\/(?!tr|sharer|dialog|plugins)/],
  ];

  const AI_BOTS = ["gptbot", "chatgpt-user", "oai-searchbot", "claudebot", "claude-web", "anthropic-ai", "perplexitybot", "google-extended"];

  const detectAll = (list, s) => list.filter(([, re]) => re.test(s)).map(([n]) => n);
  const clip = (s, n = 90) => {
    const t = String(s || "").replace(/\s+/g, " ").trim();
    return t.length > n ? t.slice(0, n - 1) + "…" : t;
  };
  const pass = (ev) => ({ ok: true, ev });
  const fail = (ev) => ({ ok: false, ev });

  /* ------------------------------------------------------------------------
     Las 27 señales
     ------------------------------------------------------------------------ */

  const CHECKS = [
    // M · Multiplicar
    {
      id: "m-chat",
      letra: "m",
      nombre: "Hay un chat o asistente que atiende",
      pts: 3,
      test: (c) => {
        const f = detectAll(CHAT, c.lower);
        return f.length ? pass("Detectamos " + f.join(", ") + ".") : fail("No encontramos chat ni asistente en la página de inicio.");
      },
      fix: ["Pon un asistente que responda a tus compradores", "Un chat o agente que conteste precio, para quién es y cómo empezar, a cualquier hora, y que pase a una persona cuando la conversación lo pide."],
    },
    {
      id: "m-llms",
      letra: "m",
      nombre: "Publica llms.txt para los asistentes de IA",
      pts: 2,
      test: (c) => (c.llms ? pass("Encontramos /llms.txt: «" + clip(c.llms.split("\n").find((x) => x.trim()) || "", 60) + "».") : fail("No encontramos /llms.txt.")),
      fix: ["Publica un llms.txt", "Un archivo de texto en tudominio.com/llms.txt que le explica a ChatGPT, Claude o Gemini qué vendes, para quién y dónde está cada cosa. Te toma una tarde."],
    },
    {
      id: "m-bots",
      letra: "m",
      nombre: "Los asistentes de IA pueden leer el sitio",
      pts: 2,
      test: (c) => {
        if (!c.robots) return pass("No hay robots.txt que bloquee a los asistentes.");
        const blocked = blockedBots(c.robots);
        return blocked.length ? fail("Tu robots.txt bloquea a: " + blocked.join(", ") + ".") : pass("Tu robots.txt deja pasar a GPTBot, ClaudeBot y PerplexityBot.");
      },
      fix: ["Deja que los asistentes de IA lean tu sitio", "Revisa tu robots.txt: si bloqueas a GPTBot, ClaudeBot o PerplexityBot, los compradores que investigan con IA no te van a encontrar."],
    },

    // U · Ubicar
    {
      id: "u-meta",
      letra: "u",
      nombre: "Título y descripción claros para buscadores",
      pts: 2,
      test: (c) => {
        const okT = c.title.length >= 10;
        const okD = c.metaDesc.length >= 50;
        const ev = (c.title ? "Título: «" + clip(c.title, 70) + "»." : "Sin título.") + (okD ? "" : " Sin una descripción útil.");
        return okT && okD ? pass(ev) : fail(ev);
      },
      fix: ["Escribe un título y una descripción que digan qué haces", "Es lo primero que ve alguien en Google y lo que leen los asistentes de IA. Título de hasta 60 caracteres y descripción de unos 150, con el resultado que entregas."],
    },
    {
      id: "u-h1",
      letra: "u",
      nombre: "Un titular principal (H1) que dice qué haces",
      pts: 2,
      test: (c) => {
        const h = c.h1s[0] || "";
        const words = h.split(/\s+/).filter(Boolean).length;
        if (!h) return fail("La página de inicio no tiene un H1.");
        return words >= 3 && words <= 16 ? pass("H1: «" + clip(h, 80) + "».") : fail("Tu H1 («" + clip(h, 60) + "») no alcanza a decir qué haces.");
      },
      fix: ["Haz que tu titular diga el resultado que entregas", "Un solo H1, de 6 a 12 palabras, con el beneficio para tu cliente. No el nombre de la empresa ni «Bienvenido»."],
    },
    {
      id: "u-quien",
      letra: "u",
      nombre: "Dice para quién es",
      pts: 2,
      test: (c) => {
        const m = c.text.match(
          /\bpara (empresas|pymes|equipos|dueños|negocios|marcas|startups|compañías|companias|líderes|lideres|ceos?|directores|gerentes|emprendedores|clínicas|clinicas|colegios|hoteles|restaurantes|tiendas|profesionales|médicos|abogados|agencias|fundadores|organizaciones|distribuidores|fabricantes|instituciones|familias|pacientes)\b[^.]{0,50}|\bfor (teams|businesses|companies|startups|enterprises|founders|agencies|marketers|sales teams|small business(?:es)?|developers|creators|every business)\b[^.]{0,40}|\bb2b\b/
        );
        return m ? pass("«…" + clip(m[0], 70) + "…»") : fail("No encontramos una frase que diga para quién es.");
      },
      fix: ["Di para quién es, con nombre propio", "Una línea arriba del pliegue: «para dueños de empresas de servicios que…». Quien no se reconoce en los primeros cinco segundos, se va."],
    },
    {
      id: "u-schema",
      letra: "u",
      nombre: "Describe la empresa con datos estructurados",
      pts: 1,
      test: (c) => {
        const m = c.jsonld.match(/"@type"\s*:\s*\[?\s*"(organization|corporation|localbusiness|professionalservice|onlinebusiness|educationalorganization|medicalorganization|store|ngo)"/);
        return m ? pass("JSON-LD de tipo " + m[1] + ".") : fail("No hay JSON-LD de organización.");
      },
      fix: ["Describe tu empresa con datos estructurados", "Un bloque JSON-LD de tipo Organization con nombre, logo, redes y contacto. Ayuda a Google y a las IA a entender quién eres."],
    },

    // L · Lanzar demanda
    {
      id: "ld-blog",
      letra: "ld",
      nombre: "Publica contenido: blog, recursos o podcast",
      pts: 2,
      test: (c) => {
        const l = c.links.find(
          (a) =>
            /\/(blog|blogs|recursos|resources|articulos|artículos|noticias|news|insights|podcast|webinars?|guias|guides|aprende|learn|academy|academia|newsletter)(\/|$|\?|#)/.test(a.href) ||
            /^https?:\/\/blog\./.test(a.href) ||
            /^(blog|recursos|resources|podcast|noticias|artículos|insights|webinars?|newsletter)$/.test(a.text)
        );
        return l ? pass("Enlace a «" + clip(l.text || l.href, 50) + "».") : fail("No vimos un blog ni una sección de recursos.");
      },
      fix: ["Publica contenido que responda lo que buscan tus compradores", "Un blog, una sección de recursos o un podcast con las preguntas que te hacen en cada llamada. Es lo que trabaja por ti mientras duermes."],
    },
    {
      id: "ld-redes",
      letra: "ld",
      nombre: "Enlaza a sus redes",
      pts: 1,
      test: (c) => {
        const f = SOCIAL.filter(([, re]) => c.links.some((a) => re.test(a.href))).map(([n]) => n);
        return f.length ? pass("Enlaza a " + f.join(", ") + ".") : fail("No encontramos enlaces a redes.");
      },
      fix: ["Conecta tu sitio con tus redes", "Enlaza tu LinkedIn y los canales donde publicas. Quien llega a tu sitio quiere ver que estás activo."],
    },
    {
      id: "ld-iman",
      letra: "ld",
      nombre: "Ofrece algo a cambio del contacto",
      pts: 2,
      test: (c) => {
        const m = c.text.match(
          /(descarga|descargar|ebook|e-book|guía gratis|guia gratis|plantilla|webinar|suscr[ií]bete|newsletter|bolet[ií]n|diagn[oó]stico gratis|calculadora|checklist|free trial|prueba gratis|start free|get started free|sign up free|reg[ií]strate gratis|masterclass|lead magnet|subscribe)/
        );
        return m ? pass("Encontramos «" + m[0] + "».") : fail("No vimos guía, webinar, prueba gratis ni suscripción.");
      },
      fix: ["Ofrece algo a cambio del contacto", "Una guía, una plantilla, un diagnóstico o un webinar. El 95 % de tus compradores no está listo hoy: dale una razón para dejarte su correo."],
    },
    {
      id: "ld-sitemap",
      letra: "ld",
      nombre: "Tiene mapa del sitio (sitemap)",
      pts: 1,
      test: (c) => (c.sitemap ? pass("Mapa del sitio encontrado.") : fail("No encontramos sitemap.xml ni uno declarado en robots.txt.")),
      fix: ["Publica un mapa del sitio", "Un sitemap.xml declarado en tu robots.txt para que buscadores y asistentes encuentren todas tus páginas."],
    },

    // T · Tesis de valor
    {
      id: "t-prueba",
      letra: "t",
      nombre: "Muestra prueba social: clientes o testimonios",
      pts: 2,
      test: (c) => {
        const m = c.text.match(/(testimoni\w*|casos? de [ée]xito|case stud\w*|customer stor\w*|nuestros clientes|clientes que|conf[ií]an en|trusted by|lo que dicen|rese[nñ]as|reviews|they trust|used by|empresas que (ya )?(conf|trabaj|usan))/);
        return m ? pass("Encontramos «" + m[0] + "».") : fail("No vimos testimonios, logos ni casos.");
      },
      fix: ["Muestra a tus clientes y lo que dicen", "Logos, testimonios con nombre y cargo, o un caso corto. La prueba social responde la pregunta que nadie te hace en voz alta: «¿a quién más le funcionó?»."],
    },
    {
      id: "t-cifras",
      letra: "t",
      nombre: "Respalda la promesa con cifras",
      pts: 2,
      test: (c) => {
        const re = /(\+\s?\d[\d.,]*\s?(%|x|k|mil|millones)?|\d[\d.,]*\s?(%|x\b|veces|millones|mil\b|k\b|horas|días|dias|semanas|meses)|(usd|us\$|\$)\s?\d[\d.,]*)/g;
        const found = Array.from(new Set((c.text.match(re) || []).map((x) => x.trim()))).filter((x) => !/^\d{4}$/.test(x));
        return found.length >= 3 ? pass("Cifras como " + found.slice(0, 3).map((x) => "«" + x + "»").join(", ") + ".") : fail("Casi no hay cifras que respalden lo que prometes.");
      },
      fix: ["Respalda tu promesa con cifras", "Un resultado concreto vale más que tres adjetivos: «+32 % de reuniones en 60 días» le gana a «soluciones innovadoras»."],
    },
    {
      id: "t-precio",
      letra: "t",
      nombre: "Deja ver el precio o cómo cobra",
      pts: 2,
      test: (c) => {
        const l = c.links.find((a) => /\/(precios|pricing|planes|plans|tarifas)(\/|$|\?|#)/.test(a.href) || /^(precios|pricing|planes|plans|tarifas)$/.test(a.text));
        if (l) return pass("Enlace a «" + clip(l.text || l.href, 40) + "».");
        const m = c.text.match(/(precios|pricing|planes desde|desde \$|desde usd|from \$|\/mes|per month|al mes|por mes|\/month|cotizaci[oó]n)/);
        return m ? pass("Encontramos «" + m[0] + "».") : fail("No vimos precio, planes ni modelo de cobro.");
      },
      fix: ["Deja ver cómo cobras", "No hace falta la lista completa: un «desde», el modelo de cobro o un rango. El comprador que no encuentra precio asume que es caro, o se va con quien sí lo publica."],
    },
    {
      id: "t-como",
      letra: "t",
      nombre: "Explica cómo funciona",
      pts: 1,
      test: (c) => {
        const m = c.text.match(/(c[oó]mo funciona|how it works|metodolog[ií]a|nuestro proceso|paso a paso|paso 1|step 1|as[ií] funciona|c[oó]mo trabajamos)/);
        return m ? pass("Encontramos «" + m[0] + "».") : fail("No vimos una explicación de cómo funciona.");
      },
      fix: ["Explica cómo funciona en tres pasos", "Qué pasa desde que te escriben hasta que tienen el resultado. Quita miedo y acorta la primera llamada."],
    },

    // I · Integrar
    {
      id: "i-crm",
      letra: "i",
      nombre: "El sitio está conectado a un CRM o automatización",
      pts: 3,
      test: (c) => {
        const f = detectAll(CRM, c.lower);
        return f.length ? pass("Detectamos " + f.join(", ") + ".") : fail("No detectamos un CRM ni una herramienta de automatización.");
      },
      fix: ["Conecta tu sitio a un CRM", "Cada formulario, chat y reunión debería caer solo en tu CRM, con su fuente. Si hoy llega a un correo o a un WhatsApp, se pierde."],
    },
    {
      id: "i-forms",
      letra: "i",
      nombre: "Tiene un formulario que captura datos",
      pts: 2,
      test: (c) => {
        if (FORMS.test(c.lower)) return pass("Formulario integrado con una herramienta.");
        const f = Array.from(c.doc.querySelectorAll("form")).find((el) => el.querySelector('input[type="email"], input[name*="mail" i], input[type="tel"], textarea'));
        return f ? pass("Hay un formulario de contacto en la página de inicio.") : fail("No hay formulario en la página de inicio.");
      },
      fix: ["Pon un formulario corto y conectado", "Nombre, correo de trabajo y una pregunta que califique. Conectado a tu CRM, no a una bandeja de entrada."],
    },
    {
      id: "i-tag",
      letra: "i",
      nombre: "Un gestor de etiquetas centraliza las conexiones",
      pts: 1,
      test: (c) => (TAGS.test(c.lower) ? pass("Detectamos un gestor de etiquetas.") : fail("No detectamos Google Tag Manager ni similar.")),
      fix: ["Centraliza tus etiquetas en un gestor", "Google Tag Manager o similar: una sola puerta para conectar analítica, píxeles y CRM sin tocar el código cada vez."],
    },

    // P · Pipeline
    {
      id: "p-ruta",
      letra: "p",
      nombre: "Una ruta clara para hablar con ventas",
      pts: 3,
      test: (c) => {
        const re = /(agend|reserv|demo|reuni[oó]n|cont[aá]ct|habla con|hablemos|cotiza|solicit|asesor|book|schedule|talk to|contact|get a demo|let'?s talk|empieza|comienza|get started|escr[ií]benos)/;
        const b = c.ctas.find((t) => re.test(t));
        return b ? pass("Botón o enlace: «" + clip(b, 40) + "».") : fail("No vimos un botón claro para agendar o hablar con ventas.");
      },
      fix: ["Pon una ruta clara para hablar con ventas", "Un botón visible en la página de inicio con un verbo concreto: «Agenda una llamada», no «Enviar». Arriba y al final."],
    },
    {
      id: "p-agenda",
      letra: "p",
      nombre: "Agenda en línea a un clic",
      pts: 2,
      test: (c) => {
        const m = c.lower.match(
          /(calendly\.com|meetings\.hubspot|hubspot\.com\/meetings|cal\.com\/|savvycal|tidycal|calendar\.app\.google|calendar\.google\.com\/calendar\/appointments|acuityscheduling|zcal\.co|youcanbook\.me|chilipiper|oncehub|bookings\.zoho|zoho\.com\/bookings|outlook\.office365\.com\/owa\/calendar|leadconnectorhq\.com\/widget\/booking)/
        );
        return m ? pass("Agenda con " + m[1].split(/[./]/)[0] + ".") : fail("No vimos un calendario para agendar en línea.");
      },
      fix: ["Deja que agenden solos", "Un calendario en línea (HubSpot Meetings, Calendly o el de tu CRM) recorta días de ida y vuelta. Quien contesta en menos de una hora tiene 7 veces más probabilidad de calificar al cliente."],
    },
    {
      id: "p-wa",
      letra: "p",
      nombre: "WhatsApp o teléfono a un toque",
      pts: 1,
      test: (c) => {
        if (/wa\.me\/|api\.whatsapp\.com|web\.whatsapp\.com\/send|whatsapp:\/\//.test(c.lower)) return pass("Enlace directo a WhatsApp.");
        return c.links.some((a) => a.href.startsWith("tel:")) ? pass("Teléfono con enlace directo.") : fail("No hay WhatsApp ni teléfono a un toque.");
      },
      fix: ["Pon WhatsApp o teléfono a un toque", "En LATAM mucha gente prefiere escribir antes que llenar un formulario. Que el mensaje llegue a tu CRM, no a un celular personal."],
    },

    // L · Lealtad
    {
      id: "le-casos",
      letra: "le",
      nombre: "Cuenta historias de clientes",
      pts: 2,
      test: (c) => {
        const l = c.links.find((a) => /\/(casos|caso-de-exito|casos-de-exito|clientes|customers|case-studies|case-study|historias|success-stories|testimonios|stories)(\/|$|\?|#|-)/.test(a.href));
        if (l) return pass("Enlace a «" + clip(l.text || l.href, 40) + "».");
        const m = c.text.match(/(casos? de [ée]xito|case stud\w*|customer stor\w*|historias de clientes)/);
        return m ? pass("Encontramos «" + m[0] + "».") : fail("No vimos una sección de casos o historias de clientes.");
      },
      fix: ["Cuenta historias de clientes", "Una página de casos con antes, después y cifras. Sirve para vender y para que tus clientes actuales se sientan parte de algo."],
    },
    {
      id: "le-clientes",
      letra: "le",
      nombre: "Un canal para quien ya es cliente",
      pts: 1,
      test: (c) => {
        const l = c.links.find(
          (a) =>
            /(iniciar sesi[oó]n|inicia sesi[oó]n|ingresar|^ingresa$|log ?in|sign in|mi cuenta|portal|[áa]rea de clientes|acceso|soporte|support|centro de ayuda|help center|^ayuda$)/.test(a.text) ||
            /\/(login|signin|sign-in|portal|support|soporte|help|ayuda)(\/|$|\?)|\/\/(app|portal|help|support|soporte|ayuda)\./.test(a.href)
        );
        return l ? pass("Enlace a «" + clip(l.text || l.href, 40) + "».") : fail("No vimos acceso de clientes, soporte ni centro de ayuda.");
      },
      fix: ["Abre un canal para quien ya te compró", "Un acceso, un centro de ayuda o un contacto de soporte visible. Cuidar al que ya compró es más barato que conseguir uno nuevo."],
    },
    {
      id: "le-comunidad",
      letra: "le",
      nombre: "Comunidad, referidos o aliados",
      pts: 1,
      test: (c) => {
        const m = c.text.match(/(comunidad|community|referid\w*|referral|embajador\w*|ambassador|partners?\b|aliados|programa de socios|afiliados|affiliate)/);
        return m ? pass("Encontramos «" + m[0] + "».") : fail("No vimos comunidad, referidos ni programa de aliados.");
      },
      fix: ["Dale a tus clientes una forma de recomendarte", "Un programa de referidos, aliados o una comunidad. Los clientes que te recomiendan traen clientes que cierran más rápido."],
    },

    // Y · Yield
    {
      id: "y-analitica",
      letra: "y",
      nombre: "Mide las visitas con analítica",
      pts: 2,
      test: (c) => {
        const f = detectAll(ANALYTICS, c.lower);
        return f.length ? pass("Detectamos " + f.join(", ") + ".") : fail("No detectamos analítica web.");
      },
      fix: ["Mide tus visitas", "GA4 u otra analítica conectada a tus formularios: sin eso no sabes qué canal te trae clientes ni dónde reinvertir."],
    },
    {
      id: "y-pixel",
      letra: "y",
      nombre: "Mide la pauta con píxeles",
      pts: 1,
      test: (c) => {
        const f = detectAll(PIXELS, c.lower);
        return f.length ? pass("Píxel de " + f.join(", ") + ".") : fail("No detectamos píxeles de Meta, LinkedIn ni Google Ads.");
      },
      fix: ["Instala los píxeles de tus canales", "Meta, LinkedIn o Google Ads. Aunque hoy no pautes, empiezan a construir audiencias para cuando lo hagas."],
    },
    {
      id: "y-comport",
      letra: "y",
      nombre: "Entiende qué hace la gente en la página",
      pts: 1,
      test: (c) => {
        const f = detectAll(BEHAVIOR, c.lower);
        return f.length ? pass("Detectamos " + f.join(", ") + ".") : fail("No detectamos mapas de calor ni grabaciones de sesión.");
      },
      fix: ["Mira qué hace la gente en tu página", "Microsoft Clarity es gratis: mapas de calor y grabaciones para ver dónde se atasca quien llega."],
    },
  ];

  const CHECK_INDEX = Object.fromEntries(CHECKS.map((c, i) => [c.id, i]));
  const checksOf = (id) => CHECKS.filter((c) => c.letra === id);
  const webMax = Object.fromEntries(LETTERS.map((x) => [x.id, checksOf(x.id).reduce((s, c) => s + c.pts, 0)]));

  /* ------------------------------------------------------------------------
     Utilidades
     ------------------------------------------------------------------------ */

  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
  const icon = (id) => `<svg aria-hidden="true"><use href="#i-${id}" /></svg>`;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function normalizeDomain(raw) {
    let d = String(raw || "").trim().toLowerCase();
    d = d.replace(/^[a-z]+:\/\//, "").split(/[/?#]/)[0].replace(/:\d+$/, "").replace(/\.$/, "");
    return d;
  }

  const isDomain = (d) => /^(?=.{4,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(xn--[a-z0-9-]{2,}|[a-z]{2,24})$/.test(d);

  function blockedBots(robots) {
    const groups = [];
    let cur = null;
    let lastWasAgent = false;
    robots.split(/\r?\n/).forEach((line) => {
      const clean = line.replace(/#.*/, "").trim();
      const m = clean.match(/^([a-z-]+)\s*:\s*(.*)$/i);
      if (!m) return;
      const key = m[1].toLowerCase();
      const val = m[2].trim().toLowerCase();
      if (key === "user-agent") {
        if (!lastWasAgent || !cur) {
          cur = { agents: [], all: false };
          groups.push(cur);
        }
        cur.agents.push(val);
        lastWasAgent = true;
      } else {
        lastWasAgent = false;
        if (cur && key === "disallow" && val === "/") cur.all = true;
      }
    });
    const star = groups.find((g) => g.agents.includes("*"));
    return AI_BOTS.filter((bot) => {
      const own = groups.find((g) => g.agents.includes(bot));
      return own ? own.all : !!(star && star.all);
    }).map((b) => ({ gptbot: "GPTBot", "chatgpt-user": "ChatGPT-User", "oai-searchbot": "OAI-SearchBot", claudebot: "ClaudeBot", "claude-web": "Claude-Web", "anthropic-ai": "anthropic-ai", perplexitybot: "PerplexityBot", "google-extended": "Google-Extended" })[b]);
  }

  // Codificación del reporte en el enlace (UTF-8 → base64url)
  function encodeReport(obj) {
    const bytes = new TextEncoder().encode(JSON.stringify(obj));
    let bin = "";
    bytes.forEach((b) => (bin += String.fromCharCode(b)));
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function decodeReport(str) {
    const b64 = str.replace(/-/g, "+").replace(/_/g, "/");
    const bin = atob(b64 + "===".slice((b64.length + 3) % 4));
    const bytes = Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  function shortId(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(36).toUpperCase().padStart(7, "0");
  }

  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("is-on");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("is-on"), 2400);
  }

  /* ------------------------------------------------------------------------
     Anillo (un ensō abierto arriba)
     ------------------------------------------------------------------------ */

  const GAP = 0.04;

  function ringSVG(size, stroke) {
    const r = (size - stroke) / 2;
    const C = 2 * Math.PI * r;
    const arc = C * (1 - GAP);
    const rot = -90 + (GAP / 2) * 360;
    return `<svg viewBox="0 0 ${size} ${size}" style="transform: rotate(${rot}deg)" aria-hidden="true">
      <circle class="ring-track" cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${arc} ${C}" />
      <circle class="ring-fill" cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke-width="${stroke}" stroke-dasharray="${arc} ${C}" stroke-dashoffset="${arc}" data-arc="${arc}" />
    </svg>`;
  }

  function mountRing(el, value, size, stroke) {
    el.insertAdjacentHTML("afterbegin", ringSVG(size, stroke));
    const fill = el.querySelector(".ring-fill");
    const arc = parseFloat(fill.dataset.arc);
    const target = arc * (1 - Math.max(0, Math.min(100, value)) / 100);
    requestAnimationFrame(() => requestAnimationFrame(() => fill.setAttribute("stroke-dashoffset", String(target))));
  }

  /* ------------------------------------------------------------------------
     Lectura del sitio
     ------------------------------------------------------------------------ */

  async function readUrl(url, format) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), CONFIG.timeoutMs);
    try {
      const res = await fetch(CONFIG.reader + url, {
        signal: ctrl.signal,
        headers: { "X-Return-Format": format, "X-Timeout": "25" },
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      return await res.text();
    } finally {
      clearTimeout(timer);
    }
  }

  const unwrapPre = (s) => {
    // El lector devuelve los .txt envueltos en <pre> cuando pide HTML; con "text" vienen planos.
    const m = s.match(/<pre[^>]*>([\s\S]*?)<\/pre>/i);
    return m ? new DOMParser().parseFromString(m[1], "text/html").documentElement.textContent : s;
  };

  function validRobots(s) {
    if (!s) return null;
    const t = unwrapPre(s);
    return /^\s*(user-agent|sitemap|disallow|allow)\s*:/im.test(t) && !/<html/i.test(t.slice(0, 200)) ? t : null;
  }

  function validLlms(s) {
    if (!s) return null;
    const t = unwrapPre(s).trim();
    const first = t.split("\n").find((x) => x.trim()) || "";
    if (!/^#\s+\S/.test(first)) return null;
    if (/<html|404|not found|no encontrad/i.test(t.slice(0, 300))) return null;
    return t;
  }

  function validSitemap(s) {
    return !!s && /<urlset|<sitemapindex|<loc>|urlset|sitemapindex/i.test(s) && !/404|not found/i.test(s.slice(0, 200));
  }

  function buildContext(domain, html, robots, llms, sitemap) {
    const doc = new DOMParser().parseFromString(html, "text/html");
    const lower = html.toLowerCase();
    const title = (doc.querySelector("title")?.textContent || "").trim();
    const metaDesc = (doc.querySelector('meta[name="description" i]')?.getAttribute("content") || doc.querySelector('meta[property="og:description"]')?.getAttribute("content") || "").trim();
    const jsonld = Array.from(doc.querySelectorAll('script[type="application/ld+json"]'))
      .map((s) => s.textContent)
      .join("\n")
      .toLowerCase();
    const h1s = Array.from(doc.querySelectorAll("h1"))
      .map((h) => h.textContent.replace(/\s+/g, " ").trim())
      .filter(Boolean);
    const links = Array.from(doc.querySelectorAll("a[href]")).map((a) => ({
      href: (a.getAttribute("href") || "").trim().toLowerCase(),
      text: a.textContent.replace(/\s+/g, " ").trim().toLowerCase(),
    }));
    const ctas = Array.from(doc.querySelectorAll("a, button, [role=button], input[type=submit]"))
      .map((el) => (el.textContent || el.getAttribute("value") || el.getAttribute("aria-label") || "").replace(/\s+/g, " ").trim().toLowerCase())
      .filter((t) => t && t.length <= 60);
    doc.querySelectorAll("script, style, noscript, template, svg").forEach((n) => n.remove());
    const text = (doc.body ? doc.body.textContent : "").replace(/\s+/g, " ").trim().toLowerCase();
    const sitemapFromRobots = !!robots && /^\s*sitemap\s*:/im.test(robots);
    return { domain, doc, lower, title, metaDesc, jsonld, h1s, links, ctas, text, robots, llms, sitemap: sitemap || sitemapFromRobots };
  }

  function looksBlocked(ctx) {
    const t = (ctx.title + " " + ctx.text.slice(0, 400)).toLowerCase();
    if (/security checkpoint|just a moment|attention required|access denied|verify you are human|checking your browser|captcha|cf-chl|ddos protection/.test(t)) return "anti-bots";
    if (ctx.text.length < 120) return "vacio";
    return null;
  }

  /* ------------------------------------------------------------------------
     Estado y puntajes
     ------------------------------------------------------------------------ */

  // R = { v, d, t, w (1 si se leyó el sitio), wr (motivo si no), c ("1"/"0" por señal), e (evidencias), a ("0"-"3" o "-" por letra) }
  let R = null;
  let quizIndex = 0;

  function letterScore(rep, id, override) {
    const li = LETTERS.findIndex((x) => x.id === id);
    const a = rep.a[li];
    const ans = a !== "-" ? (Number(a) / 3) * 100 : null;
    let web = null;
    if (rep.w) {
      const got = checksOf(id).reduce((s, c) => {
        const passed = rep.c[CHECK_INDEX[c.id]] === "1" || (override && override.has(c.id));
        return s + (passed ? c.pts : 0);
      }, 0);
      web = (got / webMax[id]) * 100;
    }
    if (web != null && ans != null) return { score: (web + ans) / 2, web, ans };
    if (web != null) return { score: web, web, ans };
    if (ans != null) return { score: ans, web, ans };
    return { score: 0, web, ans };
  }

  function allScores(rep, override) {
    const per = Object.fromEntries(LETTERS.map((x) => [x.id, letterScore(rep, x.id, override)]));
    const global = Math.round(LETTERS.reduce((s, x) => s + per[x.id].score, 0) / LETTERS.length);
    return { per, global };
  }

  function levelOf(g) {
    if (g >= 80) return { name: "Multiplicando", cls: "is-ok", txt: "Tu sistema funciona. Ahora toca escalarlo sin que dependa de ti." };
    if (g >= 60) return { name: "Sistema en marcha", cls: "is-accent", txt: "La base está. Un cuello de botella frena el resto." };
    if (g >= 40) return { name: "En construcción", cls: "is-warn", txt: "Hay piezas, falta que se hablen entre sí." };
    return { name: "Depende del dueño", cls: "is-bad", txt: "Las ventas dependen de ti. Es el punto de partida más común, y el que más rápido se mueve." };
  }

  const barClass = (s) => (s >= 70 ? "is-ok" : s >= 40 ? "is-warn" : "is-bad");

  function bottleneckOf(per) {
    return FRENTES.reduce((min, id) => (per[id].score < per[min].score ? id : min), FRENTES[0]);
  }

  function rankedFixes(rep) {
    if (!rep.w) return [];
    const base = allScores(rep).global;
    return CHECKS.filter((c, i) => rep.c[i] === "0")
      .map((c) => {
        const after = allScores(rep, new Set([c.id])).global;
        const exact = (() => {
          const li = LETTERS.findIndex((x) => x.id === c.letra);
          const weight = rep.a[li] !== "-" ? 0.5 : 1;
          return ((c.pts / webMax[c.letra]) * 100 * weight) / LETTERS.length;
        })();
        return { c, gain: Math.max(1, Math.round(exact)), exact, after: after - base };
      })
      .sort((a, b) => b.exact - a.exact || b.c.pts - a.c.pts)
      .slice(0, 5);
  }

  /* ------------------------------------------------------------------------
     Vistas del diagnóstico
     ------------------------------------------------------------------------ */

  const diag = $("#diagnostico");
  const root = $("#diag-root");

  function showDiag() {
    diag.hidden = false;
  }

  function scrollToDiag() {
    const y = diag.getBoundingClientRect().top + window.scrollY - 68;
    window.scrollTo({ top: y, behavior: reduceMotion ? "auto" : "smooth" });
  }

  const STEPS = [
    { id: "home", txt: "Abriendo la página de inicio" },
    { id: "robots", txt: "Revisando robots.txt" },
    { id: "llms", txt: "Buscando llms.txt" },
    { id: "sitemap", txt: "Buscando el mapa del sitio" },
    { id: "eval", txt: `Evaluando ${CHECKS.length} señales en las ocho letras` },
  ];

  function renderScan(domain) {
    root.innerHTML = `
      <div class="panel">
        <div class="scan-head">
          <span class="eyebrow">Paso 1 de 3 · Leyendo tu sitio</span>
          <h2>Calificando <span class="mono">${esc(domain)}</span></h2>
          <p>Abrimos tu sitio como lo haría un navegador. Suele tardar entre 10 y 30 segundos.</p>
        </div>
        <div class="track scan-progress" role="progressbar" aria-label="Avance de la lectura" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i style="width: 4%"></i></div>
        <ol class="scan-log">
          ${STEPS.map((s) => `<li data-step="${s.id}"><span class="st"><span class="dot"></span></span><span>${esc(s.txt)}</span><span class="meta"></span></li>`).join("")}
        </ol>
      </div>`;
  }

  function setStep(id, state, meta) {
    const li = root.querySelector(`[data-step="${id}"]`);
    if (!li) return;
    li.classList.remove("is-active", "is-done", "is-fail");
    li.classList.add("is-" + state);
    const st = li.querySelector(".st");
    if (state === "done") st.innerHTML = '<svg style="color: var(--ok)" aria-hidden="true"><use href="#i-check" /></svg>';
    else if (state === "fail") st.innerHTML = '<svg style="color: var(--warn)" aria-hidden="true"><use href="#i-minus" /></svg>';
    else st.innerHTML = '<span class="dot"></span>';
    if (meta != null) li.querySelector(".meta").textContent = meta;
    const done = root.querySelectorAll(".scan-log li.is-done, .scan-log li.is-fail").length;
    const pct = Math.max(4, Math.round((done / STEPS.length) * 100));
    const bar = root.querySelector(".scan-progress");
    bar.querySelector("i").style.width = pct + "%";
    bar.setAttribute("aria-valuenow", String(pct));
  }

  async function runScan(domain) {
    showDiag();
    renderScan(domain);
    scrollToDiag();

    const origin = "https://" + domain;
    STEPS.slice(0, 4).forEach((s) => setStep(s.id, "active"));

    const tasks = {
      home: readUrl(origin, "html")
        .then((h) => (setStep("home", "done", Math.round(h.length / 1024) + " KB"), h))
        .catch(() => (setStep("home", "fail", "No se dejó leer"), null)),
      robots: readUrl(origin + "/robots.txt", "text")
        .then((t) => {
          const v = validRobots(t);
          setStep("robots", v ? "done" : "fail", v ? "Encontrado" : "No está");
          return v;
        })
        .catch(() => (setStep("robots", "fail", "No está"), null)),
      llms: readUrl(origin + "/llms.txt", "text")
        .then((t) => {
          const v = validLlms(t);
          setStep("llms", v ? "done" : "fail", v ? "Encontrado" : "No está");
          return v;
        })
        .catch(() => (setStep("llms", "fail", "No está"), null)),
      sitemap: readUrl(origin + "/sitemap.xml", "html")
        .then((t) => {
          const v = validSitemap(t);
          setStep("sitemap", v ? "done" : "fail", v ? "Encontrado" : "No está");
          return v;
        })
        .catch(() => (setStep("sitemap", "fail", "No está"), false)),
    };

    const [html, robots, llms, sitemap] = await Promise.all([tasks.home, tasks.robots, tasks.llms, tasks.sitemap]);

    setStep("eval", "active");
    const rep = { v: 1, d: domain, t: Date.now(), w: 0, wr: "", c: "", e: [], a: "--------" };

    if (html) {
      const ctx = buildContext(domain, html, robots, llms, sitemap);
      const blocked = looksBlocked(ctx);
      if (blocked) {
        rep.wr = blocked;
      } else {
        rep.w = 1;
        let marks = "";
        CHECKS.forEach((c) => {
          let res;
          try {
            res = c.test(ctx);
          } catch (err) {
            res = fail("No pudimos evaluar esta señal.");
          }
          marks += res.ok ? "1" : "0";
          rep.e.push(clip(res.ev, 140));
        });
        rep.c = marks;
      }
    } else {
      rep.wr = "error";
    }

    await wait(reduceMotion ? 0 : 700);
    if (rep.w) {
      const passed = rep.c.split("").filter((x) => x === "1").length;
      setStep("eval", "done", `${passed} de ${CHECKS.length} presentes`);
    } else {
      setStep("eval", "fail", "Sin datos del sitio");
    }
    await wait(reduceMotion ? 0 : 600);

    R = rep;
    quizIndex = 0;
    renderQuiz();
  }

  function renderQuiz() {
    const L = LETTERS[quizIndex];
    const answered = R.a[quizIndex] !== "-" ? Number(R.a[quizIndex]) : null;
    const isLast = quizIndex === LETTERS.length - 1;
    const pct = Math.round((quizIndex / LETTERS.length) * 100);
    const blockedMsg =
      R.wr === "anti-bots"
        ? "Tu sitio tiene un control anti-bots que no deja leerlo. La nota saldrá de tus respuestas."
        : "No pudimos leer tu sitio. La nota saldrá de tus respuestas.";

    root.innerHTML = `
      <div class="panel">
        ${
          quizIndex === 0
            ? `<div class="quiz-intro">
                <span class="eyebrow">Paso 2 de 3 · Afina tu nota</span>
                <h2>Tu sitio cuenta la mitad de la historia.</h2>
                <p>Ocho preguntas, una por letra de Multiply. Un minuto. ${R.w ? "Pesan la mitad de la nota." : ""}</p>
              </div>
              ${R.w ? "" : `<div class="notice" style="margin-bottom: 32px">${icon("alert")}<div><p>${esc(blockedMsg)}</p><p>Si tu sitio bloquea lectores, probablemente también bloquea a los asistentes de IA con los que tus compradores investigan.</p></div></div>`}`
            : ""
        }
        <div class="quiz-head">
          <span class="count">Pregunta ${quizIndex + 1} de ${LETTERS.length}</span>
          ${R.w ? `<button type="button" class="btn btn-ghost btn-sm" data-skip>Saltar y ver el reporte</button>` : ""}
        </div>
        <div class="track quiz-progress" role="progressbar" aria-label="Avance de las preguntas" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width: ${Math.max(3, pct)}%"></i></div>
        <form class="q-card" id="quiz-form">
          <fieldset>
            <legend>
              <span class="q-letter" aria-hidden="true">${L.l}</span>
              <span class="q-name">${esc(L.nombre)}</span>
              <span class="q-text">${esc(L.pregunta)}</span>
            </legend>
            <div class="options">
              ${L.opciones
                .map(
                  (o, i) => `<div class="option">
                    <input type="radio" name="q" id="q-${i}" value="${i}" ${answered === i ? "checked" : ""} />
                    <label for="q-${i}"><span class="key" aria-hidden="true">${"ABCD"[i]}</span><span>${esc(o)}</span></label>
                  </div>`
                )
                .join("")}
            </div>
          </fieldset>
          <div class="quiz-nav">
            ${quizIndex > 0 ? `<button type="button" class="btn btn-secondary" data-prev>Atrás</button>` : "<span></span>"}
            <div class="right">
              <button type="submit" class="btn btn-primary" ${answered == null ? "disabled" : ""}>
                ${isLast ? "Ver mi reporte" : "Siguiente"} ${icon("arrow")}
              </button>
            </div>
          </div>
        </form>
      </div>`;

    const form = $("#quiz-form", root);
    const submit = form.querySelector('button[type="submit"]');
    let pointer = false;

    form.addEventListener("pointerdown", () => (pointer = true));
    form.addEventListener("keydown", () => (pointer = false));
    form.addEventListener("change", (e) => {
      if (e.target.name !== "q") return;
      R.a = R.a.slice(0, quizIndex) + e.target.value + R.a.slice(quizIndex + 1);
      submit.disabled = false;
      if (pointer && !isLast) setTimeout(next, reduceMotion ? 0 : 260);
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (R.a[quizIndex] === "-") return;
      next();
    });
    root.querySelector("[data-prev]")?.addEventListener("click", () => {
      quizIndex -= 1;
      renderQuiz();
      focusQuiz();
    });
    root.querySelector("[data-skip]")?.addEventListener("click", finish);

    function next() {
      if (quizIndex < LETTERS.length - 1) {
        quizIndex += 1;
        renderQuiz();
        focusQuiz();
      } else {
        finish();
      }
    }
  }

  function focusQuiz() {
    const first = root.querySelector('input[name="q"]:checked') || root.querySelector('input[name="q"]');
    first?.focus({ preventScroll: true });
  }

  function finish() {
    const code = encodeReport(R);
    history.replaceState(null, "", "#r=" + code);
    renderReport(R);
    scrollToDiag();
    root.querySelector("h2")?.focus({ preventScroll: true });
  }

  /* ------------------------------------------------------------------------
     Reporte
     ------------------------------------------------------------------------ */

  function reportUrl() {
    return location.href.split("#")[0] + "#r=" + encodeReport(R);
  }

  function renderReport(rep) {
    const { per, global } = allScores(rep);
    const level = levelOf(global);
    const bnId = bottleneckOf(per);
    const bn = LETTER[bnId];
    const best = LETTERS.reduce((b, x) => (per[x.id].score > per[b.id].score ? x : b), LETTERS[0]);
    const answeredCount = rep.a.split("").filter((x) => x !== "-").length;
    const fixes = rankedFixes(rep);
    const date = new Date(rep.t || Date.now()).toLocaleDateString("es", { day: "numeric", month: "short", year: "numeric" });
    const id = shortId(encodeReport(rep));
    const s = (x) => Math.round(per[x].score);

    const notices = [];
    if (!rep.w) {
      notices.push(
        `<div class="notice">${icon("alert")}<div><p><strong>Nota sin datos del sitio.</strong> ${
          rep.wr === "anti-bots" ? "Tu sitio tiene un control anti-bots que no deja leerlo" : "No pudimos leer tu sitio"
        }, así que la nota sale solo de tus respuestas.</p><p>Si tu sitio bloquea lectores, probablemente también bloquea a los asistentes de IA con los que tus compradores investigan.</p></div></div>`
      );
    } else if (answeredCount === 0) {
      notices.push(
        `<div class="notice">${icon("alert")}<div><p><strong>Nota parcial: solo con lo que vimos en tu sitio.</strong> Responde las ocho preguntas para ver tu proceso completo.</p><button type="button" class="btn btn-secondary btn-sm" data-answer>Responder las preguntas</button></div></div>`
      );
    }

    const fixesHtml = rep.w
      ? fixes.length
        ? `<div class="projection" aria-live="polite">
            <div class="projection-nums">
              <div><span>Hoy</span><b data-now>${global}</b></div>
              <span class="arrow" aria-hidden="true">→</span>
              <div class="after"><span>Con estos ajustes</span><b data-after>${global}</b></div>
            </div>
            <div class="track" aria-hidden="true"><i class="is-accent" style="width: ${global}%"></i><i class="gain" data-gainbar style="left: ${global}%; width: 0%"></i></div>
          </div>
          <ol class="fixes">
            ${fixes
              .map(
                (f, i) => `<li class="fix is-on">
                  <input type="checkbox" id="fx-${f.c.id}" data-fix="${f.c.id}" checked />
                  <label for="fx-${f.c.id}">
                    <span class="fix-title">${esc(f.c.fix[0])}</span>
                    <span class="fix-meta">
                      ${i === 0 ? '<span class="tag start">Empieza aquí</span>' : ""}
                      <span class="tag">${LETTER[f.c.letra].l} · ${esc(LETTER[f.c.letra].nombre)}</span>
                    </span>
                  </label>
                  <span class="gain-pts">+${f.gain}</span>
                  <p>${esc(f.c.fix[1])}</p>
                </li>`
              )
              .join("")}
          </ol>`
        : `<div class="empty">Tu sitio tiene todas las señales que revisamos. El trabajo ahora está adentro: en el proceso, no en la página.</div>`
      : `<ol class="fixes">${LETTERS.filter((x) => per[x.id].score < 60)
          .sort((a, b) => per[a.id].score - per[b.id].score)
          .slice(0, 5)
          .map(
            (x, i) => `<li class="fix is-on" style="grid-template-columns: 1fr auto">
              <div style="display: grid; gap: 8px">
                <span class="fix-title">Trabaja ${esc(x.nombre)}</span>
                <span class="fix-meta">${i === 0 ? '<span class="tag start">Empieza aquí</span>' : ""}<span class="tag">${x.l} · ${esc(x.tag)}</span></span>
              </div>
              <span class="gain-pts">${s(x.id)}</span>
              <p style="grid-column: 1 / -1">${esc(x.enso)}</p>
            </li>`
          )
          .join("") || '<li class="empty">Ninguna letra quedó por debajo de 60. Buen punto de partida.</li>'}</ol>`;

    const detailHtml = LETTERS.map((x) => {
      const ps = per[x.id];
      const li = LETTERS.indexOf(x);
      const a = rep.a[li];
      const checks = checksOf(x.id)
        .map((c) => {
          const i = CHECK_INDEX[c.id];
          const st = !rep.w ? "na" : rep.c[i] === "1" ? "pass" : "fail";
          const ic = st === "pass" ? "check" : st === "fail" ? "x" : "minus";
          const got = st === "pass" ? c.pts : 0;
          return `<li class="check is-${st}">
            ${icon(ic)}
            <span class="name">${esc(c.nombre)}</span>
            <span class="pts">${st === "na" ? "sin verificar" : got + "/" + c.pts}</span>
            ${rep.w && rep.e[i] ? `<span class="ev">${esc(rep.e[i])}</span>` : ""}
          </li>`;
        })
        .join("");
      return `<article class="detail-row ${x.id === bnId ? "is-focus" : ""}" id="letra-${x.id}">
        <span class="glyph" aria-hidden="true">${x.l}</span>
        <div class="detail-head">
          <h4>${esc(x.nombre)} <span class="tag ${x.id === bnId ? "is-accent" : ""}">${x.id === bnId ? "Cuello de botella" : esc(x.tag)}</span></h4>
          <div class="detail-score">
            <div class="track"><i class="${x.id === bnId ? "is-accent" : barClass(ps.score)}" style="width: ${Math.round(ps.score)}%"></i></div>
            <b>${Math.round(ps.score)}</b>
          </div>
          <p class="q">${esc(x.pregunta)}</p>
          <p class="answer"><span>${a !== "-" ? "Nos dijiste" : "Sin responder"}</span>${a !== "-" ? esc(x.opciones[Number(a)]) : "—"}</p>
        </div>
        <ul class="checks">
          <li class="mini-label">Lo que vimos en tu sitio</li>
          ${checks}
        </ul>
        ${ps.score < 60 ? `<p class="enso-does"><strong>Cómo lo trabaja ENSŌ:</strong> ${esc(x.enso)}</p>` : ""}
      </article>`;
    }).join("");

    const mailBody = `Hola, Camilo.\n\nCalifiqué ${rep.d} con el calificador Multiply: ${global}/100 (${level.name}). Mi cuello de botella es ${bn.nombre}.\n\nEste es el reporte: ${location.href.split("#")[0]}#r=${encodeReport(rep)}\n\nMe gustaría conversar sobre cómo resolverlo.`;
    const mailto = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Reporte Multiply · " + rep.d + " (" + global + "/100)")}&body=${encodeURIComponent(mailBody)}`;

    root.innerHTML = `
      <div class="report">
        <div class="panel-wide">
          <div class="report-bar">
            <span class="meta">Reporte Multiply · ${esc(date)}</span>
            <div class="report-actions">
              <button type="button" class="btn btn-secondary btn-sm" data-copy>${icon("link")}Copiar enlace</button>
              <button type="button" class="btn btn-secondary btn-sm" data-print>${icon("download")}Descargar PDF</button>
              <button type="button" class="btn btn-ghost btn-sm" data-again>${icon("refresh")}Calificar otro dominio</button>
            </div>
          </div>

          <div class="grade">
            <div class="ring" id="grade-ring" role="img" aria-label="Nota ${global} de 100">
              <div class="ring-value"><strong>${global}</strong><small>/ 100</small></div>
            </div>
            <div class="grade-copy">
              <span class="eyebrow">Paso 3 de 3 · Tu reporte</span>
              <h2 tabindex="-1">Así vende <span class="mono">${esc(rep.d)}</span></h2>
              <span class="level ${level.cls}">${esc(level.name)}</span>
              <p class="summary">${esc(level.txt)} Tu letra más fuerte es <strong>${esc(best.nombre)} (${s(best.id)})</strong>. Tu cuello de botella está en <strong>${esc(bn.nombre)} (${s(bnId)})</strong>: ${esc(bn.dolor)}.</p>
              <nav class="pills" aria-label="Notas por letra">
                ${LETTERS.map((x) => `<a class="pill ${x.id === bnId ? "is-focus" : ""}" href="#letra-${x.id}"><b>${x.l}</b>${esc(x.nombre)} · ${s(x.id)}</a>`).join("")}
              </nav>
            </div>
          </div>
        </div>

        ${notices.length ? `<div class="panel-wide">${notices.join("")}</div>` : ""}

        <div class="panel-wide">
          <section class="bottleneck" aria-labelledby="bn-title">
            <span class="bn-letter" aria-hidden="true">${bn.l}</span>
            <div class="bn-body">
              <span class="bn-label">Tu cuello de botella</span>
              <h3 id="bn-title">${esc(bn.nombre)} · ${s(bnId)}/100</h3>
              <p><strong>${esc(bn.pregunta)}</strong> Hoy la respuesta es floja, y eso frena todo lo demás: ${esc(bn.dolor)}.</p>
              <p>${esc(bn.enso)}</p>
            </div>
            <aside class="bn-stat" aria-label="Dato del mercado">
              <span class="num">${esc(bn.bench.num)}</span>
              <p>${esc(bn.bench.txt)}</p>
              <cite>${esc(bn.bench.src)}</cite>
            </aside>
          </section>
        </div>

        <div class="panel-wide">
          <div class="block-head">
            <h3>${rep.w ? "Qué arreglar primero" : "Qué trabajar primero"}</h3>
            <p>${
              rep.w
                ? "Cinco ajustes en tu sitio, ordenados por los puntos que suman. Marca o desmarca para ver cómo cambia tu nota."
                : "Las letras más bajas según tus respuestas, de la más urgente a la menos."
            }</p>
          </div>
          ${fixesHtml}
        </div>

        <div class="panel-wide">
          <div class="block-head">
            <h3>Letra por letra</h3>
            <p>${rep.w ? `Cada letra suma lo que vimos en tu sitio${answeredCount ? " y lo que nos contaste, mitad y mitad" : ""}.` : "Cada letra sale de tu respuesta."}</p>
          </div>
          <div class="detail">${detailHtml}</div>
        </div>

        <div class="panel-wide">
          <section class="report-cta" aria-labelledby="cta-title">
            <div>
              <h3 id="cta-title">Tu sistema empieza por ${esc(bn.nombre)}.</h3>
              <p>Agenda una conversación con Camilo y Mateo. Revisamos tu reporte, te decimos qué haríamos en los primeros 30 días y si tiene sentido trabajar juntos.</p>
            </div>
            <div class="actions">
              <a class="btn btn-primary" href="${esc(CONFIG.agendaUrl)}" target="_blank" rel="noopener">Agenda tu diagnóstico ${icon("arrow")}</a>
              <a class="btn btn-secondary" href="${esc(mailto)}">${icon("mail")}Envíanos este reporte</a>
            </div>
          </section>
        </div>

        <div class="panel-wide">
          <section class="method" aria-labelledby="method-title">
            <div>
              <h3 id="method-title">Cómo leímos tu sitio</h3>
              <p>Abrimos tu página de inicio, tu robots.txt, tu llms.txt y tu mapa del sitio con Jina Reader, un lector público. Nunca enviamos formularios ni iniciamos sesión.</p>
              <p>Es una lectura rápida y automática: puede pasar por alto algo que está en otra página. El diagnóstico completo de ENSŌ entrevista a tu equipo y revisa tus datos.</p>
            </div>
            <ul>
              <li><span>Señales revisadas</span><span>${rep.w ? CHECKS.length : 0}</span></li>
              <li><span>Preguntas respondidas</span><span>${answeredCount} de 8</span></li>
              <li><span>Peso de cada letra</span><span>1/8 de la nota</span></li>
              <li><span>Sitio · respuestas</span><span>${rep.w && answeredCount ? "50 % · 50 %" : rep.w ? "100 % · 0 %" : "0 % · 100 %"}</span></li>
              <li><span>Niveles</span><span>80 · 60 · 40</span></li>
              <li><span>Reporte</span><span>${esc(id)}</span></li>
            </ul>
          </section>
        </div>
      </div>`;

    mountRing($("#grade-ring", root), global, 200, 12);

    // Interacciones del reporte
    root.querySelector("[data-copy]").addEventListener("click", copyLink);
    root.querySelector("[data-print]").addEventListener("click", () => window.print());
    root.querySelector("[data-again]").addEventListener("click", resetToHero);
    root.querySelector("[data-answer]")?.addEventListener("click", () => {
      quizIndex = 0;
      renderQuiz();
      scrollToDiag();
      focusQuiz();
    });

    const boxes = Array.from(root.querySelectorAll("[data-fix]"));
    const updateProjection = () => {
      const on = new Set(boxes.filter((b) => b.checked).map((b) => b.dataset.fix));
      boxes.forEach((b) => b.closest(".fix").classList.toggle("is-on", b.checked));
      const after = allScores(rep, on).global;
      const a = root.querySelector("[data-after]");
      const bar = root.querySelector("[data-gainbar]");
      if (a) a.textContent = String(after);
      if (bar) bar.style.width = Math.max(0, after - global) + "%";
    };
    boxes.forEach((b) => b.addEventListener("change", updateProjection));
    if (boxes.length) updateProjection();
  }

  async function copyLink() {
    const url = reportUrl();
    try {
      await navigator.clipboard.writeText(url);
      toast("Enlace copiado");
    } catch {
      window.prompt("Copia este enlace:", url);
    }
  }

  function resetToHero() {
    R = null;
    history.replaceState(null, "", location.pathname + location.search);
    diag.hidden = true;
    root.innerHTML = "";
    const input = $("#domain");
    input.value = "";
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    setTimeout(() => input.focus({ preventScroll: true }), reduceMotion ? 0 : 400);
  }

  /* ------------------------------------------------------------------------
     Metodología (la lista de letras y lo que se revisa)
     ------------------------------------------------------------------------ */

  function renderMethodology() {
    const list = $("#letters-list");
    if (!list) return;
    list.innerHTML = LETTERS.map(
      (x) => `<article class="letter-row reveal ${x.base ? "is-base" : ""}">
        <span class="letter-glyph" aria-hidden="true">${x.l}</span>
        <div class="letter-main">
          <h3>${esc(x.nombre)} <span class="tag ${x.base ? "is-accent" : ""}">${esc(x.tag)}</span></h3>
          <p class="letter-q">${esc(x.pregunta)}</p>
          <p class="letter-d">${esc(x.desc)}</p>
        </div>
        <ul class="letter-checks">
          <li class="mini-label">En tu sitio revisamos</li>
          ${checksOf(x.id)
            .map((c) => `<li><span>${esc(c.nombre)}</span><span class="pts">${c.pts} pts</span></li>`)
            .join("")}
        </ul>
      </article>`
    ).join("");
  }

  /* ------------------------------------------------------------------------
     Arranque
     ------------------------------------------------------------------------ */

  function init() {
    // Logo oficial si existe en assets/logo.png
    const brand = $(".brand");
    const logo = $(".brand-logo");
    if (logo) {
      const ok = () => logo.naturalWidth > 0 && brand.classList.add("has-logo");
      if (logo.complete) ok();
      else logo.addEventListener("load", ok);
    }

    document.querySelectorAll("[data-agenda]").forEach((a) => (a.href = CONFIG.agendaUrl));
    const year = $("#year");
    if (year) year.textContent = String(new Date().getFullYear());

    renderMethodology();
    document.querySelectorAll("[data-ring]").forEach((el) => mountRing(el, Number(el.dataset.ring), Number(el.dataset.size) || 112, 9));

    // Formulario del héroe
    const form = $("#grade-form");
    const input = $("#domain");
    const error = $("#domain-error");
    const submit = $("#grade-submit");
    let busy = false;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (busy) return;
      const d = normalizeDomain(input.value);
      if (!isDomain(d)) {
        error.textContent = "Escribe un dominio válido, por ejemplo tuempresa.com.";
        input.setAttribute("aria-invalid", "true");
        input.focus();
        return;
      }
      error.textContent = "";
      input.removeAttribute("aria-invalid");
      input.value = d;
      busy = true;
      submit.classList.add("is-loading");
      submit.setAttribute("aria-busy", "true");
      try {
        await runScan(d);
      } finally {
        busy = false;
        submit.classList.remove("is-loading");
        submit.removeAttribute("aria-busy");
      }
    });

    input.addEventListener("input", () => {
      if (error.textContent) {
        error.textContent = "";
        input.removeAttribute("aria-invalid");
      }
    });

    document.querySelectorAll("[data-try]").forEach((b) =>
      b.addEventListener("click", () => {
        input.value = b.dataset.try;
        form.requestSubmit();
      })
    );

    document.querySelectorAll("[data-focus-domain]").forEach((a) =>
      a.addEventListener("click", (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
        setTimeout(() => input.focus({ preventScroll: true }), reduceMotion ? 0 : 400);
      })
    );

    // Entradas al hacer scroll
    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && !reduceMotion) {
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add("is-in");
              io.unobserve(en.target);
            }
          }),
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("is-in"));
    }

    // Reporte compartido: #r=…
    const m = location.hash.match(/^#r=([A-Za-z0-9_-]+)/);
    if (m) {
      try {
        const rep = decodeReport(m[1]);
        if (!rep || !rep.d || typeof rep.a !== "string") throw new Error("reporte inválido");
        R = rep;
        showDiag();
        renderReport(R);
        requestAnimationFrame(scrollToDiag);
      } catch {
        toast("No pudimos abrir ese reporte. Califica el dominio de nuevo.");
      }
    }
  }

  init();
})();
