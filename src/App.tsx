import { useState } from 'react';
import {
  ArrowRight,
  Clock,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Quote,
  Star,
  X,
} from 'lucide-react';
import { Button, whatsappUrl } from './components/Button';
import { Section } from './components/Section';
import portraitImage from './assets/images/dra-claudia.jpeg';
import {
  articles,
  brand,
  navItems,
  services,
  testimonials,
  trustIcons,
} from './data/site';

const officeImage =
  'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=85';
const consultationImage =
  'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=85';
const mapsQuery = encodeURIComponent(brand.address);
const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
const googleMapsEmbedUrl = `https://www.google.com/maps?q=${mapsQuery}&output=embed`;
const trustLabels = [
  'Sigilo profissional',
  'Atendimento nacional',
  'Parceria estratégica',
  'Experiência multidisciplinar',
  'Atuação preventiva',
  'Segurança jurídica',
];

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-navy-950/88 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#home"
          className="font-display text-2xl font-bold leading-none text-white"
          aria-label="Ir para o início"
        >
          {brand.name}
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegacao principal">
          {navItems.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-sm font-semibold text-slate-300 transition hover:text-white"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button href={whatsappUrl()} target="_blank" rel="noreferrer" className="min-h-11 px-5">
            Agendar uma Consultoria
          </Button>
        </div>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-full border border-white/15 text-white lg:hidden"
          onClick={() => setIsOpen((value) => !value)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label="Abrir menu"
        >
          {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {isOpen ? (
        <div id="mobile-menu" className="border-t border-white/10 bg-navy-950 px-5 pb-6 lg:hidden">
          <nav className="mx-auto grid max-w-7xl gap-1 py-4" aria-label="Navegacao mobile">
            {navItems.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setIsOpen(false)}
                className="rounded-xl px-3 py-3 text-sm font-semibold text-slate-200 hover:bg-white/8"
              >
                {label}
              </a>
            ))}
          </nav>
          <Button href={whatsappUrl()} target="_blank" rel="noreferrer" className="w-full">
            Agendar uma Consultoria
          </Button>
        </div>
      ) : null}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative isolate min-h-screen overflow-hidden bg-navy-950 pt-20 text-white">
      <img
        src={officeImage}
        alt=""
        className="absolute inset-0 -z-20 size-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(15,23,42,0.96)_0%,rgba(15,23,42,0.82)_50%,rgba(15,23,42,0.42)_100%)]" />
      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_0.86fr] lg:py-20">
        <div className="max-w-3xl">
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <span className="h-px w-12 bg-gold" />
            <span className="text-xs font-extrabold uppercase tracking-[0.35em] text-gold">
              Estratégia jurídica para lideranças
            </span>
          </div>
          <h1 className="max-w-[680px] font-display text-5xl font-bold leading-[0.98] tracking-[-0.01em] text-white sm:text-6xl lg:text-[4.25rem]">
            <span className="lg:block lg:whitespace-nowrap">Decisões jurídicas com</span>{' '}
            <span className="lg:block lg:whitespace-nowrap">precisão executiva</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
            Consultoria preventiva para empresas, sócios e executivos que precisam
            transformar risco jurídico em estrutura, previsibilidade e vantagem estratégica.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button href={whatsappUrl()} target="_blank" rel="noreferrer">
              Agendar uma Consultoria
            </Button>
            <Button href="#services" variant="secondary">
              Conhecer Serviços
            </Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[480px] lg:ml-auto">
          <img
            src={portraitImage}
            alt="Retrato profissional de Claudia Antunes"
            className="aspect-[4/5] w-full rounded-[1.75rem] object-cover object-center"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <Section
      id="about"
      eyebrow="Sobre"
      title="Uma atuação jurídica desenhada para a mesa de decisão."
      align="left"
      headerClassName="lg:max-w-5xl"
      className="bg-white"
    >
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div className="relative">
          <img
            src={consultationImage}
            alt="Mesa executiva com documentos de consultoria"
            loading="lazy"
            className="aspect-[4/5] w-full rounded-brand object-cover shadow-premium"
          />
        </div>
        <div className="lg:pl-8">
          <p className="text-[1.375rem] leading-9 text-slate-700">
            A consultoria é conduzida para empresários, sócios e lideranças que
            precisam de respostas jurídicas contextualizadas: não apenas o que a lei
            permite, mas como cada escolha afeta reputação, patrimônio, governança e crescimento.
          </p>
          <p className="mt-8 text-lg leading-8 text-slate-600">
            Sua trajetória reúne consultoria jurídica para empresas nacionais e
            multinacionais, formação em Direito, Psicologia e Sociologia,
            especializações voltadas a negócios, risco e tomada de decisão, além de
            uma abordagem preventiva para reduzir exposições jurídicas e proteger o
            patrimônio.
          </p>
        </div>
      </div>
    </Section>
  );
}

function Services() {
  return (
    <Section
      id="services"
      eyebrow="Serviços"
      title={
        <>
          <span className="lg:block">Consultoria para os pontos onde direito,</span>{' '}
          <span className="lg:block">patrimônio e negócio se encontram.</span>
        </>
      }
      description="Serviços organizados para empresas que buscam clareza jurídica sem perder velocidade na tomada de decisão."
      align="center"
      headerClassName="lg:max-w-6xl"
      titleClassName="lg:max-w-6xl lg:text-[3.35rem]"
      tone="navy"
      className="bg-[#0A0E1A] lg:!pb-36"
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <article
              key={service.title}
              className="group flex min-h-[248px] flex-col rounded-brand border border-gold/30 bg-navy-950/70 p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-gold/60"
            >
              <div className="grid size-11 place-items-center rounded-2xl border border-gold/30 bg-gold/10 text-gold">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h3 className="mt-6 min-h-14 text-lg font-bold leading-tight text-white">{service.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{service.description}</p>
              <span className="mt-auto pt-6 text-gold opacity-0 transition duration-300 group-hover:opacity-100">
                <ArrowRight className="size-5" aria-hidden="true" />
              </span>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

function Testimonials() {
  return (
    <Section
      id="testimonials"
      eyebrow="Depoimentos"
      title={
        <>
          <span className="lg:block">Estratégia jurídica</span>{' '}
          <span className="lg:block">que gera confiança</span>
        </>
      }
      description="Relatos de lideranças que buscaram mais do que respostas jurídicas: buscaram critério, previsibilidade e leitura de negócio."
      align="center"
      titleClassName="!max-w-[600px]"
      className="lg:!pt-28"
    >
      <div className="grid gap-6 md:grid-cols-[0.85fr_1.3fr_0.85fr] lg:items-start">
        {testimonials.map((item, index) => {
          const isFeatured = index === 1;

          return (
            <article
              key={item.name}
              className={`rounded-brand border border-slate-200 bg-white transition duration-300 ${
                isFeatured
                  ? 'p-8 shadow-premium md:-mt-4 md:min-h-[370px] lg:p-9'
                  : 'p-5 shadow-card md:min-h-[310px] lg:p-6'
              }`}
            >
              <Quote className={`${isFeatured ? 'size-9' : 'size-7'} text-gold`} aria-hidden="true" />
              <p
                className={`mt-6 leading-8 text-slate-700 ${
                  isFeatured ? 'min-h-40 text-lg' : 'min-h-32 text-base'
                }`}
              >
                "{item.text}"
              </p>
              <div className="mt-6 flex gap-1 text-gold" aria-label={`${item.rating} de 5 estrelas`}>
                {Array.from({ length: item.rating }).map((_, index) => (
                  <Star key={index} className="size-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <div className="mt-6 border-t border-slate-200 pt-5">
                <h3 className="font-bold text-navy-950">{item.name}</h3>
                <p className="mt-1 text-sm font-medium text-slate-500">{item.position}</p>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

function Articles() {
  return (
    <Section
      id="articles"
      className="bg-porcelain"
      eyebrow="Artigos"
      title={
        <>
          <span className="lg:block">Inteligência jurídica para</span>{' '}
          <span className="lg:block">decisões mais maduras.</span>
        </>
      }
      description="Conteúdos desenhados para ampliar repertório, antecipar riscos e fortalecer a autoridade da marca."
      align="center"
    >
      <div>
        {articles.map((article) => (
          <article
            key={article.title}
            className="grid gap-6 border-b border-navy-950/12 py-9 md:grid-cols-[0.85fr_1.55fr_auto] md:items-start"
          >
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-gold">{article.category}</p>
              <time className="mt-3 block text-xs font-semibold text-slate-500">{article.date}</time>
            </div>

            <div>
              <h3 className="text-2xl font-bold leading-tight text-navy-950">{article.title}</h3>
              <p className="mt-4 leading-7 text-slate-600">{article.excerpt}</p>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-sm font-bold text-navy-950 transition hover:text-gold md:justify-self-end"
            >
              Ler análise
              <ArrowRight className="size-4 transition" aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Location() {
  return (
    <Section
      id="location"
      eyebrow="Localização"
      align="left"
      tone="navy"
      className="bg-[#0A0E1A] !py-16 md:!py-20 lg:!py-24"
    >
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative min-h-[300px] overflow-hidden rounded-brand border border-slate-200 bg-white shadow-card md:min-h-[340px]">
          <iframe
            title="Mapa do escritório de Claudia Antunes"
            src={googleMapsEmbedUrl}
            className="absolute inset-0 size-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <div id="contact" className="grid gap-3">
          {[
            { icon: MapPin, label: 'Endereço', value: brand.address },
            { icon: Clock, label: 'Horário', value: 'Segunda a sexta, das 9h às 18h' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex flex-col items-center justify-center gap-4 rounded-brand border border-gold/30 bg-navy-950/70 p-5 text-center shadow-card"
              >
                <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-gold/10 text-gold">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <div className="text-center">
                  <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-gold">{item.label}</p>
                  <p className="mt-2 leading-7 text-slate-300">{item.value}</p>
                </div>
              </div>
            );
          })}
          <Button
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="ghost"
            className="w-fit !min-h-7 !rounded-lg !border-gold/30 !bg-white/10 !px-2.5 !py-1 !text-[0.7rem] !text-white hover:scale-[1.02] hover:!bg-gold hover:!text-navy-950"
          >
            Ver no Google Maps
          </Button>
        </div>
      </div>
    </Section>
  );
}

function FinalCta() {
  return (
    <section className="bg-porcelain px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-navy-radial text-white shadow-premium lg:grid-cols-[1.25fr_0.55fr]">
        <div className="p-8 sm:p-12 lg:p-16">
          <p className="eyebrow">Consulta estratégica</p>
          <h2 className="mt-5 max-w-4xl font-display text-4xl font-bold leading-tight sm:text-5xl">
            Proteja sua empresa com decisões jurídicas estratégicas.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Uma conversa estruturada para entender o contexto, mapear riscos e indicar
            o próximo movimento com critério.
          </p>
          <div className="mt-9">
            <Button href={whatsappUrl()} target="_blank" rel="noreferrer">
              Agendar uma Consultoria
            </Button>
          </div>
        </div>
        <div className="hidden border-l border-white/10 p-10 lg:grid lg:grid-cols-2 lg:gap-4">
          {trustIcons.map((Icon, index) => (
            <div
              key={trustLabels[index]}
              className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/[0.055] px-4 py-5 text-center"
            >
              <Icon className="size-7 text-gold" aria-hidden="true" />
              <p className="text-xs font-semibold leading-5 text-slate-300">{trustLabels[index]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const socialLinks = [
    { label: 'LinkedIn', href: '#home', icon: Linkedin },
    { label: 'Instagram', href: '#home', icon: Instagram },
    { label: 'WhatsApp', href: `https://wa.me/${brand.phone.replace(/\D/g, '')}`, icon: MessageCircle },
    { label: 'E-mail', href: `mailto:${brand.email}`, icon: Mail },
  ];

  return (
    <footer className="bg-navy-950 px-5 py-12 text-white sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 border-t border-white/10 pt-10 md:grid-cols-[1.1fr_0.9fr_0.8fr]">
        <div>
          <p className="font-display text-2xl font-bold">{brand.name}</p>
          <p className="mt-3 max-w-sm leading-7 text-slate-400">{brand.title}</p>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-gold">Contato</p>
          <div className="mt-4 space-y-2 text-sm text-slate-300">
            <p>{brand.email}</p>
            <p>+55 11 99999-9999</p>
            <p>{brand.address}</p>
          </div>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-gold">Social</p>
          <div className="mt-4 flex gap-3">
            {socialLinks.map((item) => {
              const Icon = item.icon;

              return (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/[0.045] text-gold transition hover:-translate-y-0.5 hover:border-gold/60 hover:bg-white/[0.08]"
                >
                  <Icon className="size-5" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-7xl text-center text-sm text-slate-500">
        <p>© 2026 Claudia Antunes. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}

export function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Testimonials />
        <Articles />
        <Location />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
