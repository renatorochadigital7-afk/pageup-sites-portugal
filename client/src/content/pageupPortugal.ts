export type ProjectImageKind = "website" | "photo";

export type Project = {
  name: string;
  url: string;
  image: string;
  kind: ProjectImageKind;
  category: string;
  localLabel?: string;
};

export type Plan = {
  name: string;
  price: string;
  label: string;
  description: string;
  features: string[];
  message: string;
  featured?: boolean;
};

export const portfolio: Project[] = [
  {
    name: "Smile More Clinic",
    url: "https://www.smilemoreporto.pt/",
    image: "smile-more-20261113.webp",
    kind: "website",
    category: "Medicina dentária · Porto",
    localLabel: "Projecto no Porto",
  },
  {
    name: "Lead Odonto",
    url: "https://www.leadodonto.com.br/",
    image: "lead-odonto-20261113.webp",
    kind: "website",
    category: "Marketing dentário",
  },
  {
    name: "Ponte São João",
    url: "https://www.pontesaojoao.com.br/",
    image: "ponte-sao-joao-20261116.webp",
    kind: "website",
    category: "Medicina dentária · Implantes",
  },
  {
    name: "Vita Sorriso Implantes",
    url: "https://vitaodontoimplantes.com.br/",
    image: "vita-sorriso-20261113.webp",
    kind: "website",
    category: "Medicina dentária · Implantes",
  },
  {
    name: "AME Ar-Condicionado",
    url: "https://www.amearcondicionado.com.br/",
    image: "ame-ar-condicionado-20261218.webp",
    kind: "photo",
    category: "Climatização · Porto Alegre",
  },
  {
    name: "Moov Vídeo",
    url: "https://www.moovvideo.com/",
    image: "moov-video-20261113.webp",
    kind: "website",
    category: "Vídeo · 3D imobiliário",
  },
  {
    name: "M Films",
    url: "https://www.mfilms.com.br/",
    image: "m-films-20261113.webp",
    kind: "website",
    category: "Películas automóveis e para edifícios",
  },
  {
    name: "Agency Ads",
    url: "https://agencyads.com.br/",
    image: "agency-ads-20261113.webp",
    kind: "website",
    category: "Marketing · Publicidade online",
  },
  {
    name: "Marckenna Paraguay",
    url: "https://www.marckennapy.com/",
    image: "marckenna-py-20261113.webp",
    kind: "website",
    category: "Quiosques · Espaços comerciais",
  },
  {
    name: "Workfreela",
    url: "https://www.workfreela.com.br/",
    image: "workfreela-20261113.webp",
    kind: "website",
    category: "Plataforma · Profissionais independentes",
  },
  {
    name: "Agência Digital Rocha",
    url: "https://www.agenciadigitalrocha.com.br/",
    image: "agencia-digital-rocha-20261113.webp",
    kind: "website",
    category: "Agência digital · Publicidade online",
  },
  {
    name: "Hard Metal",
    url: "https://www.hardmetal.com.br/",
    image: "hard-metal-20261219.webp",
    kind: "photo",
    category: "Serralharia · Porto Alegre",
  },
];

export const plans: Plan[] = [
  {
    name: "Landing page",
    price: "200",
    label: "Presença objectiva",
    description: "Uma página única para apresentar a sua oferta com clareza.",
    features: [
      "1 página focada numa oferta",
      "Mensagem clara e directa",
      "Ideal para campanhas e captação",
    ],
    message:
      "Olá! Tenho interesse na landing page da PageUp Sites Portugal, por € 200. Podemos conversar?",
  },
  {
    name: "OnePage",
    price: "300",
    label: "Página única",
    description:
      "Uma página completa para apresentar a sua empresa, organizada em até seis secções.",
    features: [
      "Até 6 secções numa única página",
      "Espaço para apresentar serviços e informações",
      "Design rápido, seguro e responsivo",
    ],
    message:
      "Olá! Tenho interesse no plano OnePage da PageUp Sites Portugal, por € 300. Podemos conversar?",
  },
  {
    name: "Website institucional",
    price: "500",
    label: "Presença completa",
    description:
      "Até seis páginas para apresentar a empresa, os serviços e facilitar o contacto.",
    features: [
      "Até 6 páginas completas",
      "Design responsivo e SEO de base",
      "Alojamento gratuito na Vercel",
    ],
    message:
      "Olá! Tenho interesse no website institucional da PageUp Sites Portugal, por € 500. Podemos conversar?",
    featured: true,
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Escolha a solução",
    description:
      "Indique se procura uma landing page, uma OnePage ou um website institucional.",
  },
  {
    number: "02",
    title: "Partilhe os detalhes",
    description:
      "Conte-nos o que pretende apresentar e quais as funcionalidades de que precisa.",
  },
  {
    number: "03",
    title: "Dê vida ao projecto",
    description:
      "Receba a proposta e avance para uma presença digital profissional.",
  },
];

export const pageupGoogleSearchUrl = "https://share.google/stfsXjhigvcOAX1Qq";
export const whatsappNumber = "+55 77 98818-0629";
const whatsappEndpoint = "https://wa.me/5577988180629";

export function whatsappUrl(message: string): string {
  return `${whatsappEndpoint}?text=${encodeURIComponent(message)}`;
}
