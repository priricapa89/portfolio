// Text of the legal pages. Each pair is [English, Spanish].
// Links are written as [label](address).
// When you change a policy, change its "updated" date too.

export type Pair = [en: string, es: string];

export type Block =
  | { p: Pair }
  | { list: Pair[] }
  | { table: { caption: Pair; head: Pair[]; rows: Pair[][] } }
  | { cookieButton: true };

export interface LegalDoc {
  slug: "privacy" | "terms" | "cookies" | "refunds" | "image-copyright";
  title: Pair;
  description: string;
  updated: Pair;
  intro: Pair;
  sections: { heading: Pair; blocks: Block[] }[];
}

export const CONTACT_EMAIL = "pricilla.ricapa@pricapa.com";

const EFFECTIVE: Pair = ["December 8, 2026", "8 de diciembre de 2026"];
// Privacy and terms changed on this date (added "Who is behind Pricapa").
const NAME_UPDATE: Pair = ["December 9, 2026", "9 de diciembre de 2026"];
const MAIL = `[${CONTACT_EMAIL}](mailto:${CONTACT_EMAIL})`;

// Shared by the privacy policy and the terms, so the two always say the same thing.
const WHO_IS_BEHIND: { heading: Pair; blocks: Block[] } = {
  heading: ["Who is behind Pricapa", "Quién está detrás de Pricapa"],
  blocks: [
    {
      p: [
        "Pricapa is a short form of the name I go by, Pricilla Ricapa: the first letter of Pricilla and my surname, P and Ricapa. It is not a corporation, a limited liability company or any other separate legal entity.",
        "Pricapa es una forma corta del nombre con el que me presento, Pricilla Ricapa: la primera letra de Pricilla y mi apellido, P y Ricapa. No es una corporación, una sociedad de responsabilidad limitada ni otra entidad legal separada.",
      ],
    },
    {
      p: [
        "I am an individual and the sole owner of this independent advisory practice. Anyone who deals with Pricapa, on this site, in a proposal or on an invoice, is dealing with me, Pricilla Ricapa. I sign agreements and send invoices with my full legal name.",
        "Soy una persona natural y la única dueña de esta práctica independiente de asesoría. Quien trate con Pricapa, en este sitio, en una propuesta o en una factura, trata conmigo, Pricilla Ricapa. Firmo los acuerdos y envío las facturas con mi nombre legal completo.",
      ],
    },
    {
      p: [
        "If this changes, for example if I set up a company, I will update this page first.",
        "Si esto cambia, por ejemplo si creo una empresa, actualizaré esta página antes.",
      ],
    },
  ],
};

export const PRIVACY: LegalDoc = {
  slug: "privacy",
  title: ["Privacy policy", "Política de privacidad"],
  description: "What pricapa.com collects, why, who handles it and how to have it deleted.",
  updated: NAME_UPDATE,
  intro: [
    `Pricapa is the short form of my name, Pricilla Ricapa. I run this independent advisory practice from Boston, Massachusetts, United States. This policy covers pricapa.com, including the PriFit and Claude Community Boston pages. I am responsible for the information described here. You can reach me at ${MAIL}.`,
    `Pricapa es la forma corta de mi nombre, Pricilla Ricapa. Dirijo esta práctica independiente de asesoría desde Boston, Massachusetts, Estados Unidos. Esta política cubre pricapa.com, incluidas las páginas de PriFit y Claude Community Boston. Soy responsable de la información descrita aquí. Puedes escribirme a ${MAIL}.`,
  ],
  sections: [
    WHO_IS_BEHIND,
    {
      heading: ["What I collect", "Qué recojo"],
      blocks: [
        {
          list: [
            [
              "Contact form: your name, email address and message, plus the topic if you pick one.",
              "Formulario de contacto: tu nombre, correo y mensaje, además del tema si eliges uno.",
            ],
            [
              "PriFit waitlist: your email address, your name if you give it, and the interests you tick.",
              "Lista de espera de PriFit: tu correo, tu nombre si lo das y los intereses que marques.",
            ],
            [
              "Claude Community Boston form: your name and email address. Every other question is optional.",
              "Formulario de Claude Community Boston: tu nombre y correo. Las demás preguntas son opcionales.",
            ],
            ["Email: whatever you write to me.", "Correo: lo que me escribas."],
            [
              "Analytics, only if you accept it: pages viewed, approximate location, device and browser type, how you arrived, and a random identifier stored in a cookie.",
              "Analítica, solo si la aceptas: páginas vistas, ubicación aproximada, tipo de dispositivo y navegador, cómo llegaste y un identificador aleatorio guardado en una cookie.",
            ],
            [
              "Server logs: my hosting company records standard technical data, such as IP address and browser type, to deliver and protect the site.",
              "Registros del servidor: mi proveedor de alojamiento guarda datos técnicos habituales, como la dirección IP y el tipo de navegador, para mostrar y proteger el sitio.",
            ],
            [
              "Settings kept in your own browser: your language and your cookie choice.",
              "Ajustes guardados en tu propio navegador: tu idioma y tu elección sobre cookies.",
            ],
          ],
        },
        {
          p: [
            "Please do not send health details, financial account numbers, government ID numbers or confidential business information through these forms.",
            "No envíes por estos formularios datos de salud, números de cuentas financieras, números de identificación oficial ni información comercial confidencial.",
          ],
        },
      ],
    },
    {
      heading: ["Why I use it", "Para qué lo uso"],
      blocks: [
        {
          list: [
            ["To answer you and discuss working together.", "Para responderte y conversar sobre trabajar juntos."],
            [
              "To run the PriFit waitlist and send you news about the app, its plans and prices, and Daily Foundation.",
              "Para gestionar la lista de espera de PriFit y enviarte novedades sobre la app, sus planes y precios y Daily Foundation.",
            ],
            [
              "To plan Claude Community Boston events, and to send updates only if you ask for them.",
              "Para planear los eventos de Claude Community Boston y enviar novedades solo si las pides.",
            ],
            [
              "To see which pages people read, only if you accept analytics.",
              "Para ver qué páginas se leen, solo si aceptas la analítica.",
            ],
            ["To keep the site working and secure.", "Para mantener el sitio en funcionamiento y seguro."],
          ],
        },
        {
          p: [
            "Where the law asks for a legal basis, it is your consent for the forms and analytics, steps you ask me to take before a contract when you inquire about services, and my legitimate interest in keeping the site secure. You can withdraw consent at any time.",
            "Cuando la ley exige una base legal, es tu consentimiento para los formularios y la analítica, los pasos previos a un contrato que me pides cuando consultas por servicios y mi interés legítimo en mantener el sitio seguro. Puedes retirar tu consentimiento en cualquier momento.",
          ],
        },
      ],
    },
    {
      heading: ["Who else handles it", "Quién más lo maneja"],
      blocks: [
        {
          p: [
            "I do not sell your information or share it for advertising. These companies process it so the site can work:",
            "No vendo tu información ni la comparto con fines publicitarios. Estas empresas la procesan para que el sitio funcione:",
          ],
        },
        {
          list: [
            ["Netlify hosts the site.", "Netlify aloja el sitio."],
            ["Resend delivers form messages to my inbox.", "Resend entrega los mensajes de los formularios en mi correo."],
            [
              "Google provides the inbox those messages arrive in, the spreadsheet that keeps community form answers, and Analytics if you accept it.",
              "Google provee el correo donde llegan esos mensajes, la hoja de cálculo donde se guardan las respuestas del formulario de la comunidad y Analytics si la aceptas.",
            ],
            ["My email providers carry the messages we exchange.", "Mis proveedores de correo transportan los mensajes que intercambiamos."],
          ],
        },
        {
          p: [
            "I may also disclose information when the law requires it. The community form is mine. It is not an Anthropic form and it does not register you for an event. Event registration happens on a separate event platform with its own privacy policy.",
            "También puedo revelar información cuando la ley lo exija. El formulario de la comunidad es mío. No es un formulario de Anthropic y no te inscribe en un evento. La inscripción se hace en una plataforma de eventos aparte, con su propia política de privacidad.",
          ],
        },
        {
          p: [
            "I am in the United States, and these companies process information there and may do so in other countries.",
            "Estoy en Estados Unidos, y estas empresas procesan la información allí y pueden hacerlo en otros países.",
          ],
        },
      ],
    },
    {
      heading: ["How long I keep it", "Cuánto tiempo lo guardo"],
      blocks: [
        {
          list: [
            [
              "Contact messages and email: up to 24 months after our last exchange. Longer if we work together and I need the records.",
              "Mensajes de contacto y correos: hasta 24 meses después de nuestro último intercambio. Más tiempo si trabajamos juntos y necesito los registros.",
            ],
            [
              "PriFit waitlist: until you ask to be removed, and no longer than 24 months without a launch or an update.",
              "Lista de espera de PriFit: hasta que pidas salir, y no más de 24 meses sin un lanzamiento o una novedad.",
            ],
            [
              "Community form answers: until you ask me to remove them, or 24 months after your last contact.",
              "Respuestas del formulario de la comunidad: hasta que pidas borrarlas, o 24 meses después de tu último contacto.",
            ],
            ["Analytics data: up to 14 months.", "Datos de analítica: hasta 14 meses."],
          ],
        },
      ],
    },
    {
      heading: ["Your choices and rights", "Tus opciones y derechos"],
      blocks: [
        {
          p: [
            `You can ask for a copy of your information, ask me to correct or delete it, or withdraw your consent. Write to ${MAIL}. I will reply within 30 days.`,
            `Puedes pedir una copia de tu información, pedirme que la corrija o la borre, o retirar tu consentimiento. Escribe a ${MAIL}. Responderé en un plazo de 30 días.`,
          ],
        },
        {
          p: [
            "Depending on where you live, for example the European Union, the United Kingdom, California or Peru, you may have further rights, including the right to complain to your data protection authority.",
            "Según dónde vivas, por ejemplo la Unión Europea, el Reino Unido, California o Perú, puedes tener más derechos, incluido el de reclamar ante tu autoridad de protección de datos.",
          ],
        },
        {
          p: [
            "You can change your cookie choice on the [cookie policy](/cookies) page.",
            "Puedes cambiar tu elección sobre cookies en la página de la [política de cookies](/cookies).",
          ],
        },
        { cookieButton: true },
      ],
    },
    {
      heading: ["Do Not Track and Global Privacy Control", "Do Not Track y Global Privacy Control"],
      blocks: [
        {
          p: [
            "If your browser sends a Global Privacy Control or Do Not Track signal and you have not made a choice here, analytics stays off and the banner does not appear. This site has no advertising cookies, Google's advertising features are switched off for analytics, and no advertising network collects information about you here to follow you across other websites.",
            "Si tu navegador envía la señal Global Privacy Control o Do Not Track y no has elegido nada aquí, la analítica queda desactivada y el aviso no aparece. Este sitio no tiene cookies publicitarias, las funciones publicitarias de Google están desactivadas para la analítica y ninguna red publicitaria recoge aquí información para seguirte en otros sitios.",
          ],
        },
      ],
    },
    {
      heading: ["Security, children and other websites", "Seguridad, menores y otros sitios"],
      blocks: [
        {
          p: [
            "I use reasonable measures to protect your information, including an encrypted connection. No method is completely secure.",
            "Uso medidas razonables para proteger tu información, incluida una conexión cifrada. Ningún método es completamente seguro.",
          ],
        },
        {
          p: [
            "This site is not directed to children under 16, and I do not knowingly collect their information.",
            "Este sitio no está dirigido a menores de 16 años y no recojo su información a sabiendas.",
          ],
        },
        {
          p: [
            "Links to LinkedIn, Substack, Luma and other websites lead to services with their own privacy policies.",
            "Los enlaces a LinkedIn, Substack, Luma y otros sitios llevan a servicios con sus propias políticas de privacidad.",
          ],
        },
      ],
    },
    {
      heading: ["Changes", "Cambios"],
      blocks: [
        {
          p: [
            "If I change this policy, I will update the date at the top. If a change is significant, I will say so on this page before it applies to you.",
            "Si cambio esta política, actualizaré la fecha de arriba. Si el cambio es importante, lo indicaré en esta página antes de que se te aplique.",
          ],
        },
      ],
    },
  ],
};

export const COOKIES: LegalDoc = {
  slug: "cookies",
  title: ["Cookie policy", "Política de cookies"],
  description: "The cookies and browser storage pricapa.com uses, and how to change your choice.",
  updated: EFFECTIVE,
  intro: [
    "Cookies and browser storage are small pieces of information a website keeps on your device. Analytics cookies stay off here unless you accept them. Refusing them changes nothing about what you can see or do.",
    "Las cookies y el almacenamiento del navegador son pequeños datos que un sitio guarda en tu dispositivo. Aquí las cookies de analítica quedan desactivadas si no las aceptas. Rechazarlas no cambia nada de lo que puedes ver o hacer.",
  ],
  sections: [
    {
      heading: ["What is stored", "Qué se guarda"],
      blocks: [
        {
          table: {
            caption: ["Cookies and storage used by this site", "Cookies y almacenamiento que usa este sitio"],
            head: [
              ["Name", "Nombre"],
              ["What it does", "Para qué sirve"],
              ["How long", "Cuánto dura"],
              ["Needs your consent", "Requiere tu consentimiento"],
            ],
            rows: [
              [
                ["pricapa-consent (browser storage)", "pricapa-consent (almacenamiento)"],
                ["Remembers your cookie choice", "Recuerda tu elección sobre cookies"],
                ["Until you clear it", "Hasta que lo borres"],
                ["No", "No"],
              ],
              [
                ["pricapa-lang, prifit-lang (browser storage)", "pricapa-lang, prifit-lang (almacenamiento)"],
                ["Remembers English or Spanish", "Recuerda inglés o español"],
                ["Until you clear it", "Hasta que lo borres"],
                ["No", "No"],
              ],
              [
                ["_ga (cookie, Google Analytics)", "_ga (cookie, Google Analytics)"],
                ["Tells visitors apart in visit statistics", "Distingue visitantes en las estadísticas"],
                ["Up to 2 years", "Hasta 2 años"],
                ["Yes", "Sí"],
              ],
              [
                ["_ga_L42XYYXSN9 (cookie, Google Analytics)", "_ga_L42XYYXSN9 (cookie, Google Analytics)"],
                ["Keeps track of a visit", "Registra una visita"],
                ["Up to 2 years", "Hasta 2 años"],
                ["Yes", "Sí"],
              ],
            ],
          },
        },
        {
          p: [
            "The site uses no advertising cookies. Fonts are served from this site, and there are no embedded videos, maps or social media widgets.",
            "El sitio no usa cookies publicitarias. Las fuentes se sirven desde este mismo sitio y no hay videos, mapas ni complementos de redes sociales incrustados.",
          ],
        },
      ],
    },
    {
      heading: ["Change your choice", "Cambiar tu elección"],
      blocks: [
        {
          p: [
            "Use the button below, or the Cookie settings link at the bottom of most pages. If you switch analytics off, the Analytics cookies are deleted and no further visits are counted. You can also block or delete cookies in your browser settings.",
            "Usa el botón de abajo o el enlace Configurar cookies al final de la mayoría de las páginas. Si desactivas la analítica, se borran sus cookies y no se cuentan más visitas. También puedes bloquear o borrar cookies en los ajustes de tu navegador.",
          ],
        },
        { cookieButton: true },
        {
          p: [
            "More about how information is handled is in the [privacy policy](/privacy).",
            "Más sobre el manejo de la información en la [política de privacidad](/privacy).",
          ],
        },
      ],
    },
  ],
};

export const TERMS: LegalDoc = {
  slug: "terms",
  title: ["Terms and conditions", "Términos y condiciones"],
  description: "The terms that apply to using pricapa.com.",
  updated: NAME_UPDATE,
  intro: [
    "Pricapa is the short form of my name, Pricilla Ricapa. I run this independent advisory practice from Boston, Massachusetts. These terms apply when you use pricapa.com. If you do not agree with them, please do not use the site.",
    "Pricapa es la forma corta de mi nombre, Pricilla Ricapa. Dirijo esta práctica independiente de asesoría desde Boston, Massachusetts. Estos términos se aplican cuando usas pricapa.com. Si no estás de acuerdo, no uses el sitio.",
  ],
  sections: [
    WHO_IS_BEHIND,
    {
      heading: ["Information, not professional advice", "Información, no asesoría profesional"],
      blocks: [
        {
          p: [
            "Articles, research and other content are general information and my own views at the time of writing. They can be wrong or out of date. They are not legal, financial, investment, tax or medical advice, and nothing here is an offer or recommendation to buy or sell any security. Get advice from a qualified professional before acting.",
            "Los artículos, la investigación y demás contenido son información general y mis propias opiniones al momento de escribirlos. Pueden estar equivocados o desactualizados. No son asesoría legal, financiera, de inversión, tributaria ni médica, y nada aquí es una oferta o recomendación de comprar o vender valores. Consulta a un profesional calificado antes de actuar.",
          ],
        },
      ],
    },
    {
      heading: ["Services and prices", "Servicios y precios"],
      blocks: [
        {
          p: [
            "Service descriptions and prices invite a conversation and are not a binding offer. Prices are in US dollars. A price marked From is a starting point, and taxes and travel may be extra. Paid work happens only under a written proposal or agreement, which applies if it differs from this website. Sending a form or an email does not make you a client.",
            "Las descripciones y los precios de los servicios invitan a conversar y no son una oferta vinculante. Los precios están en dólares estadounidenses. Un precio marcado como Desde es un punto de partida, y los impuestos y viajes pueden ser adicionales. El trabajo pagado se realiza solo con una propuesta o acuerdo por escrito, que prevalece si difiere de este sitio. Enviar un formulario o un correo no te convierte en cliente.",
          ],
        },
        {
          p: [
            "I do not guarantee any particular business or financial result. Cancellations and refunds are covered in the [refund policy](/refunds).",
            "No garantizo ningún resultado comercial o financiero en particular. Las cancelaciones y los reembolsos están en la [política de reembolsos](/refunds).",
          ],
        },
        {
          p: [
            "Please do not send confidential information before we have agreed in writing to keep it confidential.",
            "No envíes información confidencial antes de que hayamos acordado por escrito mantenerla en reserva.",
          ],
        },
      ],
    },
    {
      heading: ["PriFit", "PriFit"],
      blocks: [
        {
          p: [
            "PriFit is in development and nothing is on sale. Its content is general wellness information, not medical advice. Talk to a health professional before you change your exercise, diet or supplements.",
            "PriFit está en desarrollo y nada está a la venta. Su contenido es información general de bienestar, no asesoría médica. Habla con un profesional de la salud antes de cambiar tu ejercicio, dieta o suplementos.",
          ],
        },
      ],
    },
    {
      heading: ["Claude Community Boston", "Claude Community Boston"],
      blocks: [
        {
          p: [
            "I am a Claude Community Ambassador, which is an independent volunteer role. This is my own website. Anthropic does not own, operate or endorse it, and I am not an Anthropic employee or spokesperson. Claude and Anthropic are marks of Anthropic.",
            "Soy Claude Community Ambassador, un rol voluntario e independiente. Este es mi propio sitio web. Anthropic no es su propietaria, no lo opera ni lo respalda, y no soy empleada ni vocera de Anthropic. Claude y Anthropic son marcas de Anthropic.",
          ],
        },
      ],
    },
    {
      heading: ["Ownership, names and logos", "Propiedad, nombres y logotipos"],
      blocks: [
        {
          p: [
            "Text and design on this site are mine unless stated otherwise. Some photographs belong to their photographers: see [Image copyright](/image-copyright). Please do not copy or republish material without permission. Short quotes with credit and a link are welcome.",
            "El texto y el diseño de este sitio son míos salvo que se indique otra cosa. Algunas fotografías pertenecen a sus autores: mira [Créditos de imágenes](/image-copyright). No copies ni republiques el material sin permiso. Se permiten citas breves con crédito y enlace.",
          ],
        },
        {
          p: [
            "Names and logos of other organizations belong to their owners. They show where I have worked, studied or taken part. They do not mean that those organizations sponsor or endorse me or this site. The views here are my own, not those of any current or former employer.",
            "Los nombres y logotipos de otras organizaciones pertenecen a sus titulares. Muestran dónde he trabajado, estudiado o participado. No significan que esas organizaciones me patrocinen o respalden, ni a este sitio. Las opiniones son mías, no de ningún empleador actual o anterior.",
          ],
        },
        {
          p: [
            `If you believe something here uses your work, name or image without permission, write to ${MAIL} and I will look into it promptly.`,
            `Si crees que algo aquí usa tu trabajo, nombre o imagen sin permiso, escribe a ${MAIL} y lo revisaré pronto.`,
          ],
        },
      ],
    },
    {
      heading: ["Liability", "Responsabilidad"],
      blocks: [
        {
          p: [
            "The site is provided as it is, without promises that it will always be available or free of errors. Other websites I link to are not under my control. To the extent the law allows, I am not liable for indirect or consequential losses from using the site or relying on its content. Nothing in these terms limits a right or a liability that the law does not allow to be limited.",
            "El sitio se ofrece tal como está, sin promesas de que siempre estará disponible o libre de errores. Los sitios que enlazo no están bajo mi control. En la medida en que la ley lo permita, no respondo por pérdidas indirectas o consecuentes derivadas de usar el sitio o confiar en su contenido. Nada en estos términos limita un derecho o una responsabilidad que la ley no permita limitar.",
          ],
        },
      ],
    },
    {
      heading: ["Governing law and changes", "Ley aplicable y cambios"],
      blocks: [
        {
          p: [
            "Massachusetts law governs these terms. This does not take away consumer protections you have where you live that cannot be waived. If I change these terms, I will update the date at the top.",
            "Estos términos se rigen por la ley de Massachusetts. Esto no elimina las protecciones al consumidor de tu lugar de residencia que no se puedan renunciar. Si cambio estos términos, actualizaré la fecha de arriba.",
          ],
        },
        {
          p: [`Questions: ${MAIL}.`, `Consultas: ${MAIL}.`],
        },
      ],
    },
  ],
};

export const REFUNDS: LegalDoc = {
  slug: "refunds",
  title: ["Refunds and cancellations", "Reembolsos y cancelaciones"],
  description: "Pricapa fees are non-refundable, with limited exceptions when agreed work is not delivered or the law requires it.",
  updated: EFFECTIVE,
  intro: [
    "Fees for Pricapa work are non-refundable, except in the cases listed below. Nothing is paid for on this website. Paid work is arranged by written proposal, and you accept these terms in writing before you pay. If your proposal or agreement says something different from this page, the proposal applies.",
    "Los pagos por el trabajo de Pricapa no son reembolsables, salvo en los casos indicados abajo. En este sitio no se paga nada. El trabajo pagado se acuerda con una propuesta escrita y aceptas estas condiciones por escrito antes de pagar. Si tu propuesta o acuerdo dice algo distinto de esta página, se aplica la propuesta.",
  ],
  sections: [
    {
      heading: ["No refunds", "Sin reembolsos"],
      blocks: [
        {
          p: [
            "This covers single sessions, workshops, projects, programs, pilots and monthly engagements. Changing your mind, cancelling, not attending or not using what was delivered does not entitle you to a refund. A fee that can be credited toward later work is a discount, not cash.",
            "Esto incluye sesiones individuales, talleres, proyectos, programas, pilotos y acuerdos mensuales. Cambiar de opinión, cancelar, no asistir o no usar lo entregado no da derecho a un reembolso. Un pago que se puede descontar de un trabajo posterior es un descuento, no dinero.",
          ],
        },
      ],
    },
    {
      heading: ["When a refund applies", "Cuándo sí hay reembolso"],
      blocks: [
        {
          list: [
            [
              "I cancel and we do not agree on a new date. You are refunded what you paid for work I have not delivered.",
              "Yo cancelo y no acordamos una nueva fecha. Se te devuelve lo pagado por trabajo que no he entregado.",
            ],
            [
              "I do not deliver what the written proposal says. Tell me in writing within 14 days of the delivery date, so I can fix it. If I cannot fix it, you are refunded the part that was not delivered.",
              "No entrego lo que dice la propuesta escrita. Avísame por escrito dentro de los 14 días desde la fecha de entrega, para que pueda corregirlo. Si no puedo corregirlo, se te devuelve la parte no entregada.",
            ],
            [
              "The law that protects you requires it.",
              "La ley que te protege lo exige.",
            ],
          ],
        },
      ],
    },
    {
      heading: ["Rescheduling and monthly engagements", "Reprogramación y acuerdos mensuales"],
      blocks: [
        {
          p: [
            "You can move a session once, at no cost, if you tell me at least 48 hours before it. Monthly engagements run for the minimum term shown in your proposal. After that, either of us can end them with 30 days of written notice. Amounts already paid are not refunded.",
            "Puedes cambiar una sesión una vez, sin costo, si me avisas al menos 48 horas antes. Los acuerdos mensuales duran el plazo mínimo indicado en tu propuesta. Después, cualquiera de las dos partes puede terminarlos con 30 días de aviso por escrito. Lo ya pagado no se reembolsa.",
          ],
        },
      ],
    },
    {
      heading: ["Consumers in the European Union and the United Kingdom", "Consumidores en la Unión Europea y el Reino Unido"],
      blocks: [
        {
          p: [
            "If you buy as an individual, not for a business, you may have 14 days after the contract is agreed to cancel. If you ask me to start during those 14 days, you pay for what has been done, and once the service is fully delivered the right to cancel ends.",
            "Si contratas como persona, no para un negocio, puedes tener 14 días desde que se acuerda el contrato para cancelar. Si me pides empezar durante esos 14 días, pagas lo ya realizado, y cuando el servicio está completamente entregado el derecho a cancelar termina.",
          ],
        },
      ],
    },
    {
      heading: ["How to ask", "Cómo solicitarlo"],
      blocks: [
        {
          p: [
            `Write to ${MAIL} with your name, the date and what you paid for. Approved refunds are sent within 14 days to the original payment method.`,
            `Escribe a ${MAIL} con tu nombre, la fecha y lo que pagaste. Los reembolsos aprobados se envían en un plazo de 14 días al medio de pago original.`,
          ],
        },
      ],
    },
    {
      heading: ["Speaking, community events and PriFit", "Conferencias, eventos comunitarios y PriFit"],
      blocks: [
        {
          p: [
            "Speaking engagements follow their written agreement. Claude Community Boston events are free, so there is nothing to refund. PriFit is not on sale. Its refund terms will be published before anything is sold.",
            "Las conferencias siguen su acuerdo escrito. Los eventos de Claude Community Boston son gratuitos, así que no hay nada que reembolsar. PriFit no está a la venta. Sus condiciones de reembolso se publicarán antes de vender cualquier cosa.",
          ],
        },
      ],
    },
  ],
};

export const IMAGE_COPYRIGHT: LegalDoc = {
  slug: "image-copyright",
  title: ["Image copyright", "Créditos y derechos de las imágenes"],
  description: "Where the pictures on pricapa.com appear, how they were made and how to ask about one.",
  updated: EFFECTIVE,
  intro: [
    "This page describes the pictures on pricapa.com: where they appear and how they were made, as far as I know.",
    "Esta página describe las imágenes de pricapa.com: dónde aparecen y cómo se hicieron, hasta donde yo sé.",
  ],
  sections: [
    {
      heading: ["Photographs", "Fotografías"],
      blocks: [
        {
          list: [
            [
              "Davos, on a walkway (home and About pages): taken with a phone.",
              "Davos, en una pasarela (inicio y Sobre mí): tomada con un celular.",
            ],
            [
              "Davos, \"Architects of the Global Future\" backdrop (home, About and link previews): taken at the event, January 2025.",
              "Davos, panel \"Architects of the Global Future\" (inicio, Sobre mí y vistas previas de enlaces): tomada en el evento, enero de 2025.",
            ],
            [
              "Studio portrait on a grey background (home, AI Infrastructure and About): taken by a professional photographer at an event, April 2025.",
              "Retrato de estudio con fondo gris (inicio, Infraestructura de IA y Sobre mí): tomado por un fotógrafo profesional en un evento, abril de 2025.",
            ],
            [
              "Imagination in Action, on stage (home): taken with a phone.",
              "Imagination in Action, en el escenario (inicio): tomada con un celular.",
            ],
            [
              "Imagination in Action, seated beside a screen (About): taken at the event.",
              "Imagination in Action, sentada junto a una pantalla (Sobre mí): tomada en el evento.",
            ],
            [
              "Beside a large handmade globe (home and About): taken with a camera at TEDxBoston, November 2025.",
              "Junto a un gran globo hecho a mano (inicio y Sobre mí): tomada con una cámara en TEDxBoston, noviembre de 2025.",
            ],
            [
              "Claude Community Boston workshop (services and About): taken at the workshop, 2026.",
              "Taller de Claude Community Boston (servicios y Sobre mí): tomadas en el taller, 2026.",
            ],
            [
              "Seated at an event, wearing a name tag (services): taken at the event.",
              "Sentada en un evento, con una etiqueta de nombre (servicios): tomada en el evento.",
            ],
          ],
        },
      ],
    },
    {
      heading: ["Illustrations and artwork", "Ilustraciones y arte"],
      blocks: [
        {
          list: [
            [
              "Capital, Intelligence and Infrastructure images (home): edited artwork prepared for this site.",
              "Imágenes de Capital, Intelligence e Infrastructure (inicio): arte editado y preparado para este sitio.",
            ],
            [
              "Sky, mountain town and world map (About): digital illustrations made with design and AI tools.",
              "Cielo, pueblo de montaña y mapa del mundo (Sobre mí): ilustraciones digitales hechas con herramientas de diseño e IA.",
            ],
            [
              "PriFit page: some images were created with AI.",
              "Página de PriFit: algunas imágenes fueron creadas con IA.",
            ],
            [
              "Satellites and orbits (AI Infrastructure): concept illustrations made for this site. They do not show real hardware.",
              "Satélites y órbitas (Infraestructura de IA): ilustraciones conceptuales hechas para este sitio. No muestran equipos reales.",
            ],
          ],
        },
      ],
    },
    {
      heading: ["NASA imagery and logos", "Imágenes de la NASA y logotipos"],
      blocks: [
        {
          list: [
            [
              "Earth imagery (AI Infrastructure): NASA Blue Marble and Black Marble, public domain. NASA does not endorse this site.",
              "Imágenes de la Tierra (Infraestructura de IA): NASA Blue Marble y Black Marble, dominio público. La NASA no respalda este sitio.",
            ],
            [
              "Company, school and organization logos: they belong to their owners.",
              "Logotipos de empresas, universidades y organizaciones: pertenecen a sus titulares.",
            ],
          ],
        },
      ],
    },
    {
      heading: ["Rights", "Derechos"],
      blocks: [
        {
          p: [
            "Rights in a photo taken by someone else stay with that person unless they have passed them on. Please do not copy or reuse any picture from this site without written permission from its owner.",
            "Los derechos de una foto tomada por otra persona siguen siendo de esa persona, salvo que los haya cedido. No copies ni reutilices ninguna imagen de este sitio sin permiso escrito de su titular.",
          ],
        },
        {
          p: [
            "Names and logos of other organizations do not mean that they sponsor or endorse me or this site.",
            "Los nombres y logotipos de otras organizaciones no significan que me patrocinen o respalden, ni a este sitio.",
          ],
        },
      ],
    },
    {
      heading: ["Your picture or your photo", "Si la foto es tuya o sales en ella"],
      blocks: [
        {
          p: [
            `If you took a picture shown here, or you appear in one, write to ${MAIL} to ask for a credit, a change or its removal. I will look into it promptly.`,
            `Si tomaste una imagen que aparece aquí, o sales en ella, escribe a ${MAIL} para pedir un crédito, un cambio o que la retire. Lo revisaré pronto.`,
          ],
        },
      ],
    },
  ],
};
