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
  description:
    "What pricapa.com collects, why, the legal basis, who handles it, how long it is kept, and how to use your rights.",
  updated: ["December 24, 2026", "24 de diciembre de 2026"],
  intro: [
    `Pricapa is the short form of my name, Pricilla Ricapa. I run this independent advisory practice from Boston, Massachusetts, United States. This policy explains what information pricapa.com collects about you, why, who else handles it, how long I keep it and what you can do about it. I am responsible for the information described here. You can reach me at ${MAIL}.`,
    `Pricapa es la forma corta de mi nombre, Pricilla Ricapa. Dirijo esta práctica independiente de asesoría desde Boston, Massachusetts, Estados Unidos. Esta política explica qué información recoge pricapa.com sobre ti, para qué, quién más la maneja, cuánto tiempo la guardo y qué puedes hacer al respecto. Soy responsable de la información descrita aquí. Puedes escribirme a ${MAIL}.`,
  ],
  sections: [
    WHO_IS_BEHIND,
    {
      heading: ["In short", "En resumen"],
      blocks: [
        {
          list: [
            [
              "I collect what you type into my forms or send me by email, plus basic technical data when you visit.",
              "Recojo lo que escribes en mis formularios o me envías por correo, además de datos técnicos básicos cuando visitas el sitio.",
            ],
            [
              "Analytics stays off unless you accept it.",
              "La analítica queda desactivada a menos que la aceptes.",
            ],
            [
              "I do not sell your information, and I do not share it for advertising.",
              "No vendo tu información ni la comparto con fines publicitarios.",
            ],
            [
              "A few service providers handle it for me, and they are listed in section 9.",
              "Algunos proveedores de servicios la manejan por mí, y están en la sección 9.",
            ],
            [
              "You can ask me for a copy, a correction or a deletion at any time, by email.",
              "Puedes pedirme una copia, una corrección o un borrado en cualquier momento, por correo.",
            ],
          ],
        },
        {
          p: [
            "The rest of this page gives the detail, because some readers need it.",
            "El resto de esta página da el detalle, porque algunas personas lo necesitan.",
          ],
        },
      ],
    },
    {
      heading: ["What this policy covers", "Qué cubre esta política"],
      blocks: [
        {
          p: [
            "This policy covers pricapa.com, including the PriFit pages, the Claude Community Boston pages and the Pricapa Capital research pages, the forms on them and the email address listed on this page. The site has no user accounts and no sign-in.",
            "Esta política cubre pricapa.com, incluidas las páginas de PriFit, las de Claude Community Boston y las de investigación de Pricapa Capital, los formularios que tienen y la dirección de correo que aparece en esta página. El sitio no tiene cuentas de usuario ni inicio de sesión.",
          ],
        },
        {
          p: [
            "It does not cover other websites that this site links to, such as LinkedIn, Substack or Luma. It does not cover a PriFit app or a product store either, because neither exists yet. If I launch one, I will publish its own privacy policy first.",
            "No cubre otros sitios a los que este sitio enlaza, como LinkedIn, Substack o Luma. Tampoco cubre una app de PriFit ni una tienda de productos, porque todavía no existen. Si lanzo alguna, publicaré antes su propia política de privacidad.",
          ],
        },
      ],
    },
    {
      heading: ["Who is responsible for your information", "Quién es responsable de tu información"],
      blocks: [
        {
          p: [
            `I am. I am the person who decides why and how your information is used. In European and British law that role is called the controller, and in California law it is the business. I am an individual based in Boston, Massachusetts, United States. The way to reach me for anything in this policy is ${MAIL}.`,
            `Yo lo soy. Soy quien decide para qué y cómo se usa tu información. En la ley europea y británica ese papel se llama responsable del tratamiento, y en la ley de California se llama business. Soy una persona natural con base en Boston, Massachusetts, Estados Unidos. La forma de contactarme para cualquier asunto de esta política es ${MAIL}.`,
          ],
        },
      ],
    },
    {
      heading: ["Information you give me", "Información que me das"],
      blocks: [
        {
          list: [
            [
              "Contact form: your name, email address and message, plus the topic if you pick one. I need the three required fields to be able to answer you. You tick a consent box before you send it.",
              "Formulario de contacto: tu nombre, correo y mensaje, además del tema si eliges uno. Necesito los tres campos obligatorios para poder responderte. Marcas una casilla de consentimiento antes de enviarlo.",
            ],
            [
              "PriFit waitlist: your email address, your name if you give it, and the interests you tick.",
              "Lista de espera de PriFit: tu correo, tu nombre si lo das y los intereses que marques.",
            ],
            [
              "Claude Community Boston form: your name and email address. Every other question is optional.",
              "Formulario de Claude Community Boston: tu nombre y correo. Las demás preguntas son opcionales.",
            ],
            [
              "Email and conversations: whatever you write to me or tell me when we talk.",
              "Correo y conversaciones: lo que me escribas o me cuentes cuando hablemos.",
            ],
            [
              "If you become a client: your business contact details, the billing details I need to invoice you, and the material you share so I can do the work. Our written agreement adds to this policy and can add rules for that material.",
              "Si te conviertes en cliente: tus datos de contacto profesionales, los datos de facturación que necesito para facturarte y el material que compartas para que yo pueda hacer el trabajo. Nuestro acuerdo escrito complementa esta política y puede añadir reglas para ese material.",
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
      heading: ["Information collected automatically", "Información que se recoge automáticamente"],
      blocks: [
        {
          list: [
            [
              "Server logs: my hosting company records standard technical data, such as IP address, browser type, the page requested and the time, to deliver and protect the site.",
              "Registros del servidor: mi proveedor de alojamiento guarda datos técnicos habituales, como la dirección IP, el tipo de navegador, la página pedida y la hora, para mostrar y proteger el sitio.",
            ],
            [
              "Analytics, only if you accept it: pages viewed, approximate location, device and browser type, how you arrived, and a random identifier stored in a cookie.",
              "Analítica, solo si la aceptas: páginas vistas, ubicación aproximada, tipo de dispositivo y navegador, cómo llegaste y un identificador aleatorio guardado en una cookie.",
            ],
            [
              "Settings kept in your own browser: your language and your cookie choice. They stay on your device and are not sent to me.",
              "Ajustes guardados en tu propio navegador: tu idioma y tu elección sobre cookies. Se quedan en tu dispositivo y no me los envían.",
            ],
          ],
        },
        {
          p: [
            "I do not buy information about you from other companies. The site has no advertising pixels, no session recordings and no tools that follow you across other websites.",
            "No compro información sobre ti a otras empresas. El sitio no tiene píxeles publicitarios, grabaciones de sesión ni herramientas que te sigan por otros sitios.",
          ],
        },
      ],
    },
    {
      heading: ["Why I use your information and my legal basis", "Para qué uso tu información y mi base legal"],
      blocks: [
        {
          p: [
            "Some laws, such as the European Union and United Kingdom data protection laws, ask me to name the legal basis for each use. This table does that. If you live somewhere else, the purposes are the same.",
            "Algunas leyes, como las de protección de datos de la Unión Europea y del Reino Unido, me piden indicar la base legal de cada uso. Esta tabla lo hace. Si vives en otro lugar, los fines son los mismos.",
          ],
        },
        {
          table: {
            caption: ["Purposes and legal basis", "Fines y base legal"],
            head: [
              ["Information", "Información"],
              ["What I use it for", "Para qué la uso"],
              ["Legal basis", "Base legal"],
            ],
            rows: [
              [
                ["Contact form and email", "Formulario de contacto y correo"],
                [
                  "To read your message, answer you and discuss working together.",
                  "Para leer tu mensaje, responderte y conversar sobre trabajar juntos.",
                ],
                [
                  "Your consent when you send the form. Steps you ask me to take before a contract. My legitimate interest in answering the people who write to me.",
                  "Tu consentimiento al enviar el formulario. Pasos previos a un contrato que me pides. Mi interés legítimo en responder a quienes me escriben.",
                ],
              ],
              [
                ["PriFit waitlist", "Lista de espera de PriFit"],
                [
                  "To keep your place and send you news about the app, its plans and prices, and Daily Foundation.",
                  "Para guardar tu lugar y enviarte novedades sobre la app, sus planes y precios y Daily Foundation.",
                ],
                ["Your consent.", "Tu consentimiento."],
              ],
              [
                ["Claude Community Boston form", "Formulario de Claude Community Boston"],
                [
                  "To plan community events and, only if you ask for them, to send updates.",
                  "Para planear los eventos de la comunidad y, solo si los pides, enviar novedades.",
                ],
                ["Your consent.", "Tu consentimiento."],
              ],
              [
                ["Analytics", "Analítica"],
                [
                  "To see which pages people read and to improve the site.",
                  "Para ver qué páginas se leen y mejorar el sitio.",
                ],
                ["Your consent, which you give by accepting analytics.", "Tu consentimiento, que das al aceptar la analítica."],
              ],
              [
                ["Server logs", "Registros del servidor"],
                [
                  "To deliver the site, keep it secure, stop abuse and fix faults.",
                  "Para mostrar el sitio, mantenerlo seguro, frenar abusos y corregir fallos.",
                ],
                [
                  "My legitimate interest in keeping the site secure and working.",
                  "Mi interés legítimo en mantener el sitio seguro y en funcionamiento.",
                ],
              ],
              [
                ["Client records", "Registros de clientes"],
                [
                  "To deliver services, invoice, keep accounts and meet tax and other legal duties.",
                  "Para prestar los servicios, facturar, llevar la contabilidad y cumplir obligaciones tributarias y legales.",
                ],
                ["Contract and legal obligation.", "Contrato y obligación legal."],
              ],
            ],
          },
        },
        {
          p: [
            "When I rely on legitimate interest, I weigh it against your rights and expectations. You can ask me how I did that. You can object to it at any time, and you can withdraw a consent at any time. Withdrawing does not undo what I did while the consent was valid.",
            "Cuando me baso en el interés legítimo, lo comparo con tus derechos y expectativas. Puedes preguntarme cómo lo hice. Puedes oponerte en cualquier momento y puedes retirar un consentimiento cuando quieras. Retirarlo no deshace lo que hice mientras era válido.",
          ],
        },
        {
          p: [
            "I do not use your information for anything unrelated to these purposes without asking you first, when the law requires it.",
            "No uso tu información para nada ajeno a estos fines sin preguntarte antes, cuando la ley lo exija.",
          ],
        },
      ],
    },
    {
      heading: ["Cookies and similar technologies", "Cookies y tecnologías similares"],
      blocks: [
        {
          p: [
            "Google Analytics cookies are set only after you accept analytics. Without your choice, or if you refuse, they are not set. The site also keeps your language and your cookie choice in your browser's storage. The names, purposes and durations are in the [cookie policy](/cookies), where you can also change your choice.",
            "Las cookies de Google Analytics solo se instalan después de que aceptes la analítica. Sin tu elección, o si la rechazas, no se instalan. El sitio también guarda tu idioma y tu elección sobre cookies en el almacenamiento de tu navegador. Los nombres, fines y duraciones están en la [política de cookies](/cookies), donde también puedes cambiar tu elección.",
          ],
        },
        { cookieButton: true },
      ],
    },
    {
      heading: ["Who receives your information", "Quién recibe tu información"],
      blocks: [
        {
          p: [
            "I do not sell your information or share it for advertising. These companies process it for me so the site can work:",
            "No vendo tu información ni la comparto con fines publicitarios. Estas empresas la procesan por mí para que el sitio funcione:",
          ],
        },
        {
          list: [
            ["Netlify hosts the site and keeps its server logs.", "Netlify aloja el sitio y guarda sus registros del servidor."],
            ["Resend delivers form messages to my inbox.", "Resend entrega los mensajes de los formularios en mi correo."],
            [
              "Cloudflare Turnstile checks that the contact and waitlist forms are sent by a person, not a bot. It runs only on pages with those forms.",
              "Cloudflare Turnstile comprueba que los formularios de contacto y de lista de espera los envía una persona y no un bot. Solo funciona en las páginas con esos formularios.",
            ],
            [
              "Google provides the inbox those messages arrive in, the spreadsheet that keeps community form answers, and Google Analytics if you accept it.",
              "Google provee el correo donde llegan esos mensajes, la hoja de cálculo donde se guardan las respuestas del formulario de la comunidad y Google Analytics si la aceptas.",
            ],
            [
              "My email providers carry the messages we exchange.",
              "Mis proveedores de correo transportan los mensajes que intercambiamos.",
            ],
          ],
        },
        {
          p: [
            "These providers may use your information only to provide their service to me, under their own terms and privacy policies. I do not give them more than they need to do that.",
            "Estos proveedores solo pueden usar tu información para prestarme su servicio, según sus propios términos y políticas de privacidad. No les doy más de lo que necesitan para eso.",
          ],
        },
        {
          p: [
            "I may also disclose information when the law, a court or a public authority requires it, or to protect my rights or the safety of others. If I ever transfer this practice to a company or to another person, your information may go with it, and I will tell you before that happens and give you the chance to ask for deletion.",
            "También puedo revelar información cuando la ley, un tribunal o una autoridad pública lo exijan, o para proteger mis derechos o la seguridad de otras personas. Si algún día traspaso esta práctica a una empresa o a otra persona, tu información podría pasar con ella, y te avisaré antes y te daré la posibilidad de pedir el borrado.",
          ],
        },
      ],
    },
    {
      heading: ["Transfers outside your country", "Transferencias fuera de tu país"],
      blocks: [
        {
          p: [
            "I am in the United States, and these companies process information there and may do so in other countries, including countries whose data protection laws differ from yours. Where the law requires a safeguard for such a transfer, I rely on the ones my providers make available, such as standard contractual clauses. You can write to me to ask how a transfer is protected.",
            "Estoy en Estados Unidos, y estas empresas procesan la información allí y pueden hacerlo en otros países, incluidos países cuyas leyes de protección de datos difieren de las tuyas. Cuando la ley exige una garantía para esa transferencia, me apoyo en las que ofrecen mis proveedores, como las cláusulas contractuales tipo. Puedes escribirme para preguntar cómo se protege una transferencia.",
          ],
        },
      ],
    },
    {
      heading: ["How long I keep it", "Cuánto tiempo la guardo"],
      blocks: [
        {
          table: {
            caption: ["Retention periods", "Plazos de conservación"],
            head: [
              ["Information", "Información"],
              ["How long", "Cuánto tiempo"],
            ],
            rows: [
              [
                ["Contact messages and email", "Mensajes de contacto y correos"],
                [
                  "Up to 24 months after our last exchange. Longer if we work together and I need the records, for as long as tax, accounting or other law requires.",
                  "Hasta 24 meses después de nuestro último intercambio. Más tiempo si trabajamos juntos y necesito los registros, durante el plazo que exijan las normas tributarias, contables u otras.",
                ],
              ],
              [
                ["PriFit waitlist", "Lista de espera de PriFit"],
                [
                  "Until you ask to be removed, and no longer than 24 months without a launch or an update.",
                  "Hasta que pidas salir, y no más de 24 meses sin un lanzamiento o una novedad.",
                ],
              ],
              [
                ["Community form answers", "Respuestas del formulario de la comunidad"],
                [
                  "Until you ask me to remove them, or 24 months after your last contact.",
                  "Hasta que pidas borrarlas, o 24 meses después de tu último contacto.",
                ],
              ],
              [
                ["Analytics data", "Datos de analítica"],
                [
                  "Up to 14 months. The analytics cookies last up to 2 years on your device unless you delete them sooner.",
                  "Hasta 14 meses. Las cookies de analítica duran hasta 2 años en tu dispositivo, salvo que las borres antes.",
                ],
              ],
              [
                ["Server logs", "Registros del servidor"],
                [
                  "Kept by my hosting company under its own schedule.",
                  "Los guarda mi proveedor de alojamiento según su propio calendario.",
                ],
              ],
              [
                ["Settings in your browser", "Ajustes en tu navegador"],
                [
                  "Until you clear them. I cannot delete them for you.",
                  "Hasta que los borres. Yo no puedo borrarlos por ti.",
                ],
              ],
            ],
          },
        },
        {
          p: [
            "When a period ends, I delete the information or make it anonymous. A deleted copy can remain in a provider's backups for a short time before it is overwritten.",
            "Cuando termina un plazo, borro la información o la hago anónima. Una copia borrada puede permanecer un tiempo breve en las copias de seguridad de un proveedor antes de sobrescribirse.",
          ],
        },
      ],
    },
    {
      heading: ["How I protect it", "Cómo la protejo"],
      blocks: [
        {
          p: [
            "The site uses an encrypted connection, and what you send through the forms travels over it. I use providers that run their own security programs, and I do not give anyone else access to form messages beyond the providers listed above. No method of sending or storing information is completely secure, so I cannot promise absolute security.",
            "El sitio usa una conexión cifrada, y lo que envías por los formularios viaja por ella. Uso proveedores que tienen sus propios programas de seguridad, y no doy acceso a los mensajes de los formularios a nadie más que a los proveedores indicados arriba. Ningún método de envío o almacenamiento es completamente seguro, así que no puedo prometer una seguridad absoluta.",
          ],
        },
        {
          p: [
            "If a security incident affects your information, I will tell you and the authorities in the way and within the time the law requires.",
            "Si un incidente de seguridad afecta tu información, te lo diré a ti y a las autoridades de la forma y en el plazo que exija la ley.",
          ],
        },
      ],
    },
    {
      heading: ["Your rights", "Tus derechos"],
      blocks: [
        {
          p: [
            "Whoever you are and wherever you live, you can ask me to:",
            "Seas quien seas y vivas donde vivas, puedes pedirme que:",
          ],
        },
        {
          list: [
            ["tell you whether I hold information about you, and give you a copy;", "te diga si tengo información sobre ti y te dé una copia;"],
            ["correct information that is wrong or incomplete;", "corrija la información que sea errónea o esté incompleta;"],
            ["delete your information;", "borre tu información;"],
            [
              "stop using your information, where you have withdrawn your consent;",
              "deje de usar tu información, cuando hayas retirado tu consentimiento;",
            ],
            [
              "stop sending you messages. Each marketing email also has its own way to unsubscribe.",
              "deje de enviarte mensajes. Cada correo promocional tiene además su propia forma de darte de baja.",
            ],
          ],
        },
        {
          p: [
            "If you are in the European Union or the United Kingdom, you also have the right to ask me to restrict how I use your information, to receive the information you gave me in a common format and send it to someone else, and to object to uses based on my legitimate interest.",
            "Si estás en la Unión Europea o en el Reino Unido, también tienes derecho a pedirme que limite el uso de tu información, a recibir la información que me diste en un formato común y enviarla a otra persona, y a oponerte a los usos basados en mi interés legítimo.",
          ],
        },
        {
          p: [
            "If you are in Peru, Law 29733 on the protection of personal data gives you the rights of access, rectification, cancellation and opposition. I treat a request that names any of them in the same way.",
            "Si estás en Perú, la Ley 29733 de protección de datos personales te da los derechos de acceso, rectificación, cancelación y oposición. Trato de la misma forma una solicitud que nombre cualquiera de ellos.",
          ],
        },
        {
          p: [
            "If you are in California or another US state with a privacy law, you may have the right to know what I collect, to have it deleted or corrected, and to opt out of the sale or sharing of your information. I do not sell it or share it. Section 15 gives the California detail.",
            "Si estás en California o en otro estado de EE. UU. con una ley de privacidad, puedes tener derecho a saber qué recojo, a que lo borre o lo corrija y a excluirte de la venta o el uso compartido de tu información. No la vendo ni la comparto. La sección 15 da el detalle para California.",
          ],
        },
        {
          p: [
            "I will not treat you worse for using any of these rights.",
            "No te trataré peor por usar cualquiera de estos derechos.",
          ],
        },
      ],
    },
    {
      heading: ["How to use your rights", "Cómo usar tus derechos"],
      blocks: [
        {
          p: [
            `Write to ${MAIL} and say what you want. Please write from the address I hold for you, or tell me enough for me to find your information. If I cannot tell that the request comes from you, I may ask for a little more to confirm it, and I will not ask for more than I need. Someone acting for you can write on your behalf if you tell me so.`,
            `Escribe a ${MAIL} y dime qué quieres. Por favor escribe desde la dirección que tengo registrada de ti, o dame lo suficiente para que pueda encontrar tu información. Si no puedo saber que la solicitud viene de ti, puedo pedirte un poco más para confirmarlo, y no pediré más de lo necesario. Quien actúe en tu nombre puede escribirme si me lo indicas.`,
          ],
        },
        {
          p: [
            "I reply within 30 days. If a request is complicated and I need longer, I will tell you why within that time. It costs you nothing. I can refuse a request that is clearly baseless or repeated without reason, or that the law does not let me grant, and if I do I will explain why.",
            "Respondo en un plazo de 30 días. Si una solicitud es complicada y necesito más tiempo, te explicaré por qué dentro de ese plazo. No te cuesta nada. Puedo rechazar una solicitud claramente infundada o repetida sin motivo, o que la ley no me permita atender, y si lo hago te explicaré por qué.",
          ],
        },
      ],
    },
    {
      heading: ["Notice for California residents", "Aviso para residentes de California"],
      blocks: [
        {
          p: [
            "In the last 12 months I collected identifiers (your name, email address and IP address), internet activity (the pages you viewed, if you accepted analytics) and whatever you wrote in a message or form. I collected them from you and from your browser, for the purposes in section 7, and I disclosed them to the providers in section 9.",
            "En los últimos 12 meses recogí identificadores (tu nombre, correo y dirección IP), actividad en internet (las páginas que viste, si aceptaste la analítica) y lo que escribiste en un mensaje o formulario. Los recogí de ti y de tu navegador, para los fines de la sección 7, y los comuniqué a los proveedores de la sección 9.",
          ],
        },
        {
          p: [
            "I did not sell personal information or share it for advertising across other websites, and I do not knowingly do either for anyone under 16. I do not use sensitive personal information to infer characteristics about you.",
            "No vendí información personal ni la compartí con fines publicitarios en otros sitios, y no lo hago a sabiendas con menores de 16 años. No uso información personal sensible para inferir características sobre ti.",
          ],
        },
      ],
    },
    {
      heading: ["Complaints", "Reclamaciones"],
      blocks: [
        {
          p: [
            "I would like the chance to fix a problem first, so please write to me. You are not required to do that before going to an authority. If you are in the European Union, you can complain to your national data protection authority. In the United Kingdom, it is the Information Commissioner's Office. In Peru, it is the Autoridad Nacional de Protección de Datos Personales. In the United States, you can contact the Federal Trade Commission or your state attorney general.",
            "Me gustaría tener primero la oportunidad de resolver el problema, así que escríbeme. No es obligatorio hacerlo antes de acudir a una autoridad. Si estás en la Unión Europea, puedes reclamar ante la autoridad nacional de protección de datos. En el Reino Unido es la Information Commissioner's Office. En Perú es la Autoridad Nacional de Protección de Datos Personales. En Estados Unidos puedes acudir a la Federal Trade Commission o a la fiscalía general de tu estado.",
          ],
        },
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
      heading: ["Automated decisions", "Decisiones automatizadas"],
      blocks: [
        {
          p: [
            "This site does not make decisions about you by automated means, and it does not build a profile of you.",
            "Este sitio no toma decisiones sobre ti de forma automatizada y no elabora un perfil tuyo.",
          ],
        },
      ],
    },
    {
      heading: ["Children", "Menores"],
      blocks: [
        {
          p: [
            "This site is not directed to children under 16, and I do not knowingly collect their information. If you think a child has sent me information, write to me and I will delete it.",
            "Este sitio no está dirigido a menores de 16 años y no recojo su información a sabiendas. Si crees que un menor me ha enviado información, escríbeme y la borraré.",
          ],
        },
      ],
    },
    {
      heading: ["Other websites and events", "Otros sitios y eventos"],
      blocks: [
        {
          p: [
            "Links to LinkedIn, Substack, Luma and other websites lead to services with their own privacy policies, and I am not responsible for how they handle your information.",
            "Los enlaces a LinkedIn, Substack, Luma y otros sitios llevan a servicios con sus propias políticas de privacidad, y no soy responsable de cómo manejan tu información.",
          ],
        },
        {
          p: [
            "The community form is mine. It is not an Anthropic form and it does not register you for an event. Event registration happens on a separate event platform with its own privacy policy.",
            "El formulario de la comunidad es mío. No es un formulario de Anthropic y no te inscribe en un evento. La inscripción se hace en una plataforma de eventos aparte, con su propia política de privacidad.",
          ],
        },
      ],
    },
    {
      heading: ["Language", "Idioma"],
      blocks: [
        {
          p: [
            "I publish this policy in English and in Spanish. I wrote both with care. If they seem to say different things, tell me and I will correct them.",
            "Publico esta política en inglés y en español. Escribí las dos con cuidado. Si parecen decir cosas distintas, avísame y las corregiré.",
          ],
        },
      ],
    },
    {
      heading: ["Changes", "Cambios"],
      blocks: [
        {
          p: [
            "If I change this policy, I will update the date at the top. If a change is significant, I will say so on this page before it applies to you. If I change how I use information you already gave me, I will ask for your consent again when the law requires it.",
            "Si cambio esta política, actualizaré la fecha de arriba. Si el cambio es importante, lo indicaré en esta página antes de que se te aplique. Si cambio cómo uso la información que ya me diste, volveré a pedir tu consentimiento cuando la ley lo exija.",
          ],
        },
      ],
    },
    {
      heading: ["Contact", "Contacto"],
      blocks: [
        {
          p: [
            `Questions about this policy, or a request about your information: ${MAIL}. You can write in English, Spanish or Portuguese.`,
            `Preguntas sobre esta política, o una solicitud sobre tu información: ${MAIL}. Puedes escribir en inglés, español o portugués.`,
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
              "Davos, en una pasarela (inicio y Acerca de): tomada con un celular.",
            ],
            [
              "Davos, \"Architects of the Global Future\" backdrop (home, About and link previews): taken at the event, January 2025.",
              "Davos, panel \"Architects of the Global Future\" (inicio, Acerca de y vistas previas de enlaces): tomada en el evento, enero de 2025.",
            ],
            [
              "Studio portrait on a grey background (home, AI Infrastructure and About): taken by a professional photographer at an event, April 2025.",
              "Retrato de estudio con fondo gris (inicio, Infraestructura de IA y Acerca de): tomado por un fotógrafo profesional en un evento, abril de 2025.",
            ],
            [
              "Imagination in Action, on stage (home): taken with a phone.",
              "Imagination in Action, en el escenario (inicio): tomada con un celular.",
            ],
            [
              "Imagination in Action, seated beside a screen (About): taken at the event.",
              "Imagination in Action, sentada junto a una pantalla (Acerca de): tomada en el evento.",
            ],
            [
              "Beside a large handmade globe (home and About): taken with a camera at TEDxBoston, November 2025.",
              "Junto a un gran globo hecho a mano (inicio y Acerca de): tomada con una cámara en TEDxBoston, noviembre de 2025.",
            ],
            [
              "Claude Community Boston workshop (services and About): taken at the workshop, 2026.",
              "Taller de Claude Community Boston (servicios y Acerca de): tomadas en el taller, 2026.",
            ],
            [
              "Seated at an event, wearing a name tag (services): taken at the event.",
              "Sentada en un evento, con una etiqueta de nombre (servicios): tomada en el evento.",
            ],
            [
              "By the river in Boston (home, \"All the events\" card, and the moving photos at the top): taken in Boston.",
              "Junto al río en Boston (inicio, tarjeta \"Todos los eventos\", y las fotos en movimiento de arriba): tomada en Boston.",
            ],
            [
              "More from the room (home): taken at MIT Future Fest and MassRobotics, and on a Boston rooftop.",
              "Más desde la sala (inicio): tomadas en MIT Future Fest y MassRobotics, y en una azotea de Boston.",
            ],
            [
              "Home page (the moving photos at the top): taken on stage at the Imagination in Action AI Summit in Davos, at an event at MIT Kresge Auditorium, on a panel, at MIT Imagination in Action, on a Boston rooftop, and at the Claude Community Boston workshop, with the attendees' agreement. Names on badges are blurred. To ask for a photo to be removed, write to pricilla.ricapa@pricapa.com.",
              "Página de inicio (las fotos en movimiento de arriba): tomadas en el escenario del AI Summit de Imagination in Action en Davos, en un evento en el MIT Kresge Auditorium, en un panel, en MIT Imagination in Action, en una azotea de Boston y en el taller de Claude Community Boston, con el acuerdo de las personas asistentes. Los nombres de las credenciales están difuminados. Para pedir que se retire una foto, escribe a pricilla.ricapa@pricapa.com.",
            ],
            [
              "Claude Community Boston page (the moving photos at the top): taken at the Boston workshop, at a Claude Community banner and with an ambassador welcome kit.",
              "Página de Claude Community Boston (las fotos en movimiento de arriba): tomadas en el taller de Boston, junto a un banner de Claude Community y con un kit de bienvenida de embajadora.",
            ],
            [
              "Claude Community Boston page (the photo gallery and the photos beside the text): taken at Claude Community Boston events, with the attendees' agreement. Names on badges are blurred. To ask for a photo to be removed, write to pricilla.ricapa@pricapa.com.",
              "Página de Claude Community Boston (la galería y las fotos junto al texto): tomadas en eventos de Claude Community Boston, con el acuerdo de las personas asistentes. Los nombres de las credenciales están difuminados. Para pedir que se retire una foto, escribe a pricilla.ricapa@pricapa.com.",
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
              "Cielo, pueblo de montaña y mapa del mundo (Acerca de): ilustraciones digitales hechas con herramientas de diseño e IA.",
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
