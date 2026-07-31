/** Conteúdo editável da landing — atualiza aqui nomes, contactos e textos. */
const whatsappBase = "https://wa.me/351900000000";
const whatsappMessage =
  "Olá Rui, gostava de marcar uma consulta de fisioterapia.";

export const site = {
  brand: "Rui",
  brandMark: "RF",
  role: "Fisioterapeuta",
  location: "Porto",
  email: "rui@exemplo.pt",
  phone: "+351 900 000 000",
  phoneHref: "tel:+351900000000",
  whatsapp: whatsappBase,
  whatsappHref: `${whatsappBase}?text=${encodeURIComponent(whatsappMessage)}`,
  whatsappMessage,
  instagram: "https://instagram.com/",
};


export const hero = {
  place: `${site.location} · consultas presenciais`,
  name: site.brand,
  headline: "Movimento sem dor, no teu ritmo",
  pitch:
    "Avaliação cuidadosa e tratamento personalizado para recuperares com confiança.",
  cta: "Marcar consulta",
  ctaSecondary: "Saber mais",
  /** Substitui por uma foto real do Rui / clínica quando tiveres. */
  image:
    "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=2400&q=80",
  imageAlt: "Sessão de movimento e reabilitação",
};

export const about = {
  eyebrow: "Abordagem",
  title: "Ouvir, avaliar, tratar com precisão",
  body: [
    "Cada pessoa chega com uma história diferente. O meu trabalho começa por perceber o que te limita no dia a dia — e construir um plano claro a partir daí.",
    "Combino avaliação clínica, terapêutica manual e exercício terapêutico para recuperares movimento de forma sustentável.",
  ],
  photo:
    "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1000&q=80",
  photoAlt: "Exercício terapêutico e recuperação",
};

export const services = {
  eyebrow: "Serviços",
  title: "Para o que te trouxe aqui",
  intro: "Tratamento focado no teu objetivo — do alívio da dor ao regresso ao desporto.",
  items: [
    {
      title: "Dor musculoesquelética",
      text: "Cervical, lombar, ombro, joelho e outras queixas que limitam o teu dia a dia.",
    },
    {
      title: "Reabilitação pós-lesão",
      text: "Planos progressivos para voltares a treinar, trabalhar ou simplesmente viver sem medo.",
    },
    {
      title: "Fisioterapia desportiva",
      text: "Prevenção, recuperação e retorno à performance com critérios claros.",
    },
    {
      title: "Exercício terapêutico",
      text: "Movimento guiado para força, mobilidade e autonomia a longo prazo.",
    },
  ],
};

export const process = {
  eyebrow: "Como funciona",
  title: "Um percurso simples",
  steps: [
    {
      n: "01",
      title: "Avaliação",
      text: "Conversamos sobre a tua história e avaliamos movimento, dor e objetivos.",
    },
    {
      n: "02",
      title: "Plano",
      text: "Definimos prioridades e um plano de tratamento adaptado a ti.",
    },
    {
      n: "03",
      title: "Evolução",
      text: "Ajustamos sessão a sessão até recuperares confiança no movimento.",
    },
  ],
};

export const contact = {
  eyebrow: "Contacto",
  title: "Vamos começar a tua recuperação",
  text: "Envia uma mensagem com o que te preocupa — respondo com disponibilidade e próximos passos.",
  ctaEmail: "Enviar email",
  ctaWhatsApp: "WhatsApp",
};
