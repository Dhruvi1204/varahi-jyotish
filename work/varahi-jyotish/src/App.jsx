import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Languages,
  Menu,
  Phone,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import {
  faqs,
  gallery,
  phone,
  products,
  services,
  tel,
  testimonials,
  whatsappUrl,
  whyChoose,
} from './data/siteData.js';

const sectionLinks = ['about', 'services', 'products', 'gallery', 'faq', 'contact'];

function useLocalized() {
  const { i18n } = useTranslation();
  const lang = i18n.language;
  return {
    lang,
    pick: (item, base = '') => item[`${base}${lang === 'gu' ? 'Gu' : 'En'}`] || item[lang] || item.en,
  };
}

function Reveal({ children, className = '', delay = 0 }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 22 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.55, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

function LanguageSwitcher({ compact = false }) {
  const { i18n } = useTranslation();
  const setLanguage = (lng) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('varahi-language', lng);
    document.documentElement.lang = lng;
  };

  return (
    <div className="inline-flex rounded-full border border-border bg-white/88 p-1 shadow-sm" aria-label="Language switcher">
      {['gu', 'en'].map((lng) => (
        <button
          key={lng}
          onClick={() => setLanguage(lng)}
          className={`min-h-10 rounded-full px-3 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${i18n.language === lng ? 'bg-maroon text-white' : 'text-brown hover:bg-ivory'}`}
          aria-pressed={i18n.language === lng}
        >
          {compact ? lng.toUpperCase() : lng === 'gu' ? 'ગુજરાતી' : 'English'}
        </button>
      ))}
    </div>
  );
}

function Navbar() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/30 bg-ivory/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8" aria-label="Primary">
        <a href="#home" className="flex items-center gap-3 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
          <span className="grid size-11 place-items-center rounded-full bg-maroon text-gold shadow-gold">
            <Sparkles size={21} aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-extrabold text-maroon sm:text-base">શ્રી માં વારાહી</span>
            <span className="block text-xs font-semibold text-muted">Jyotish Karyalay</span>
          </span>
        </a>
        <div className="hidden items-center gap-7 lg:flex">
          {sectionLinks.map((link) => (
            <a key={link} href={`#${link}`} className="text-sm font-bold text-brown transition hover:text-maroon">
              {t(`nav.${link}`)}
            </a>
          ))}
        </div>
        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher compact />
          <a href={`tel:${tel}`} className="btn-primary">
            <Phone size={18} aria-hidden="true" />
            {t('hero.call')}
          </a>
        </div>
        <button
          className="grid size-11 place-items-center rounded-full border border-border bg-white text-brown lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Open menu"
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-border bg-ivory px-4 py-4 shadow-soft lg:hidden">
          <div className="grid gap-2">
            {sectionLinks.map((link) => (
              <a key={link} onClick={() => setOpen(false)} href={`#${link}`} className="rounded-lg px-3 py-3 font-bold text-brown hover:bg-white">
                {t(`nav.${link}`)}
              </a>
            ))}
            <div className="mt-2 flex items-center justify-between gap-3">
              <LanguageSwitcher />
              <a href={`tel:${tel}`} className="btn-primary flex-1 justify-center">
                <Phone size={18} /> {t('hero.call')}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function SectionHeading({ eyebrow, title }) {
  return (
    <Reveal className="mx-auto mb-10 max-w-3xl text-center">
      <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.2em] text-saffron">{eyebrow}</p>
      <h2 className="font-display text-3xl font-extrabold text-brown sm:text-4xl lg:text-5xl">{title}</h2>
    </Reveal>
  );
}

function Hero() {
  const { t } = useTranslation();
  return (
    <section id="home" className="relative min-h-[92vh] overflow-hidden pt-24">
      <img src="/assets/hero-ritual.png" alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#3D160F]/95 via-[#7B1E1E]/76 to-[#3D160F]/20" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ivory to-transparent" />
      <div className="relative mx-auto grid min-h-[calc(92vh-6rem)] max-w-7xl content-center px-4 py-14 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl text-white">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/10 px-4 py-2 text-sm font-bold text-gold backdrop-blur">
            <Sparkles size={17} /> {t('hero.eyebrow')}
          </p>
          <h1 className="font-display text-4xl font-extrabold leading-tight sm:text-5xl lg:text-7xl">{t('hero.title')}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#FFF8F0] sm:text-xl">{t('hero.tagline')}</p>
          <p className="mt-4 text-base font-bold text-gold">{t('hero.pandit')}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="btn-primary justify-center px-6 py-4 text-base">
              {t('hero.book')} <ArrowRight size={19} />
            </a>
            <a href={`tel:${tel}`} className="btn-ghost justify-center px-6 py-4 text-base">
              <Phone size={19} /> {t('hero.call')}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  const { t } = useTranslation();
  const stats = [t('about.statYears'), t('about.statFamilies'), t('about.statServices')];
  return (
    <section id="about" className="section bg-ivory">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <Reveal className="relative min-h-80 overflow-hidden rounded-[8px] border border-border bg-white shadow-soft">
          <div className="absolute inset-0 motif opacity-60" />
          <div className="relative grid h-full place-items-center p-8 text-center">
            <div>
              <div className="mx-auto mb-6 grid size-28 place-items-center rounded-full bg-maroon text-gold shadow-gold">
                <Sparkles size={44} />
              </div>
              <h3 className="font-display text-3xl font-extrabold text-maroon">{t('hero.pandit')}</h3>
              <p className="mt-3 font-semibold text-muted">SHRI MAA VARAHI JYOTISH KARYALAY</p>
            </div>
          </div>
        </Reveal>
        <Reveal className="self-center">
          <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.2em] text-saffron">{t('about.eyebrow')}</p>
          <h2 className="font-display text-3xl font-extrabold text-brown sm:text-5xl">{t('about.title')}</h2>
          <p className="mt-6 text-lg leading-9 text-muted">{t('about.body')}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {stats.map((stat, index) => (
              <div key={stat} className="rounded-[8px] border border-border bg-white p-5 text-center shadow-sm">
                <div className="text-3xl font-extrabold text-maroon">{index === 0 ? '108+' : index === 1 ? '500+' : '25+'}</div>
                <div className="mt-2 text-sm font-bold text-muted">{stat}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function CardGrid({ id, heading, items, product = false }) {
  const { t } = useTranslation();
  const { lang } = useLocalized();
  return (
    <section id={id} className={`section ${product ? 'bg-white' : 'bg-ivory'}`}>
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading eyebrow={t(`${id}.eyebrow`)} title={t(`${id}.title`)} />
        <div className={`grid gap-5 ${product ? 'md:grid-cols-2 lg:grid-cols-5' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.en} delay={Math.min(index * 0.03, 0.18)} className="group h-full">
                <article className="flex h-full flex-col rounded-[8px] border border-border bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-soft">
                  <div className="mb-5 grid size-12 place-items-center rounded-full bg-ivory text-maroon ring-1 ring-border transition group-hover:bg-maroon group-hover:text-gold">
                    <Icon size={24} aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-extrabold text-brown">{lang === 'gu' ? item.gu : item.en}</h3>
                  <p className="mt-3 flex-1 leading-7 text-muted">{lang === 'gu' ? item.descGu : item.descEn}</p>
                  <a href={product ? whatsappUrl : '#contact'} className="mt-5 inline-flex items-center gap-2 font-extrabold text-saffron hover:text-maroon">
                    {product ? t('products.cta') : t('services.learn')} <ArrowRight size={17} />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function WhyChoose() {
  const { t } = useTranslation();
  const { lang } = useLocalized();
  return (
    <section className="section bg-maroon text-white">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading eyebrow={t('why.eyebrow')} title={t('why.title')} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {whyChoose.map((item) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.en}>
                <div className="flex min-h-24 items-center gap-4 rounded-[8px] border border-white/15 bg-white/8 p-5 backdrop-blur">
                  <Icon className="shrink-0 text-gold" size={26} />
                  <span className="font-bold">{lang === 'gu' ? item.gu : item.en}</span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const { t } = useTranslation();
  const { lang } = useLocalized();
  const [active, setActive] = useState(null);
  return (
    <section id="gallery" className="section bg-ivory">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading eyebrow={t('gallery.eyebrow')} title={t('gallery.title')} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item, index) => (
            <Reveal key={item.titleEn}>
              <button
                onClick={() => setActive(item)}
                className={`group relative h-64 w-full overflow-hidden rounded-[8px] shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${index % 3 === 1 ? 'lg:mt-8' : ''
                  }`}
              >
                <img
                  src={item.image}
                  alt={item.titleEn}
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-black/45" />

                <div className="relative flex h-full flex-col justify-end p-6">
                  <Sparkles className="mb-4 text-gold" size={30} />

                  <h3 className="font-display text-2xl font-extrabold text-white">
                    {lang === 'gu' ? item.titleGu : item.titleEn}
                  </h3>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      {active && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-black/70 p-4" role="dialog" aria-modal="true">
          <button className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-white text-brown" onClick={() => setActive(null)} aria-label="Close gallery preview">
            <X />
          </button>
          <div className="relative h-[70vh] w-full max-w-4xl overflow-hidden rounded-[8px] shadow-soft">
            <img
              src={active.image}
              alt={active.titleEn}
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-black/55" />

            <div className="relative grid h-full place-items-center p-8 text-center text-white">
              <div>
                <Sparkles className="mx-auto mb-5 text-gold" size={54} />

                <h3 className="font-display text-4xl font-extrabold">
                  {lang === 'gu' ? active.titleGu : active.titleEn}
                </h3>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function Testimonials() {
  const { t } = useTranslation();
  const { lang } = useLocalized();
  const [index, setIndex] = useState(0);
  const item = testimonials[index];
  useEffect(() => {
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % testimonials.length), 5200);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <section className="section bg-white">
      <div className="mx-auto max-w-5xl px-4 text-center lg:px-8">
        <SectionHeading eyebrow={t('testimonials.eyebrow')} title={t('testimonials.title')} />
        <Reveal>
          <figure className="rounded-[8px] border border-border bg-ivory p-7 shadow-soft sm:p-10">
            <blockquote className="font-display text-2xl font-bold leading-relaxed text-brown sm:text-3xl">“{lang === 'gu' ? item.gu : item.en}”</blockquote>
            <figcaption className="mt-6 font-bold text-maroon">{item.name}</figcaption>
            <p className="text-sm font-semibold text-muted">{item.city}</p>
            <div className="mt-6 flex justify-center gap-2">
              {testimonials.map((dot, dotIndex) => (
                <button key={dot.name} onClick={() => setIndex(dotIndex)} className={`size-3 rounded-full ${index === dotIndex ? 'bg-maroon' : 'bg-border'}`} aria-label={`Show testimonial ${dotIndex + 1}`} />
              ))}
            </div>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

function FAQ() {
  const { t } = useTranslation();
  const { lang } = useLocalized();
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="section bg-ivory">
      <div className="mx-auto max-w-4xl px-4 lg:px-8">
        <SectionHeading eyebrow={t('faq.eyebrow')} title={t('faq.title')} />
        <div className="grid gap-3">
          {faqs.map((faq, index) => (
            <Reveal key={faq.qEn}>
              <div className="rounded-[8px] border border-border bg-white shadow-sm">
                <button onClick={() => setOpen(open === index ? -1 : index)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-extrabold text-brown">
                  <span>{lang === 'gu' ? faq.qGu : faq.qEn}</span>
                  <ChevronDown className={`shrink-0 text-saffron transition ${open === index ? 'rotate-180' : ''}`} />
                </button>
                {open === index && <p className="px-5 pb-5 leading-7 text-muted">{lang === 'gu' ? faq.aGu : faq.aEn}</p>}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const { t } = useTranslation();
  const message = useMemo(() => encodeURIComponent('Namaste, I would like to book a consultation or pooja.'), []);
  return (
    <section id="contact" className="section bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <Reveal className="rounded-[8px] bg-maroon p-7 text-white shadow-soft sm:p-10">
          <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.2em] text-gold">{t('contact.eyebrow')}</p>
          <h2 className="font-display text-3xl font-extrabold sm:text-5xl">{t('contact.title')}</h2>
          <p className="mt-5 leading-8 text-ivory">{t('contact.body')}</p>
          <div className="mt-8 grid gap-4">
            <a href={`tel:${tel}`} className="btn-ghost justify-center border-white/30 bg-white/12">
              <Phone size={20} /> {t('contact.phone')}: {phone}
            </a>
            <a href={`${whatsappUrl}?text=${message}`} className="btn-primary justify-center">
              <Send size={19} /> {t('contact.whatsapp')}
            </a>
            <p className="rounded-[8px] border border-white/15 bg-white/8 p-4 font-semibold text-ivory">{t('contact.address')}</p>
          </div>
        </Reveal>
        <Reveal>
          <form className="rounded-[8px] border border-border bg-ivory p-6 shadow-soft sm:p-8" onSubmit={(event) => {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            const text = encodeURIComponent(`${form.get('name') || ''}: ${form.get('message') || ''}`);
            window.location.href = `${whatsappUrl}?text=${text}`;
          }}>
            <label className="block font-bold text-brown" htmlFor="name">{t('contact.name')}</label>
            <input id="name" name="name" className="field mt-2" autoComplete="name" />
            <label className="mt-5 block font-bold text-brown" htmlFor="message">{t('contact.message')}</label>
            <textarea id="message" name="message" rows="7" className="field mt-2" required />
            <button className="btn-primary mt-6 w-full justify-center py-4 text-base" type="submit">
              {t('contact.submit')} <Send size={18} />
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="bg-brown px-4 pb-24 pt-10 text-white lg:px-8 lg:pb-10">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-gold">{t('hero.title')}</h2>
          <p className="mt-3 text-sm leading-6 text-ivory">{t('hero.pandit')}</p>
        </div>
        <div>
          <h3 className="font-bold text-gold">{t('footer.quick')}</h3>
          <div className="mt-3 grid gap-2">
            {sectionLinks.map((link) => <a key={link} href={`#${link}`} className="text-ivory hover:text-gold">{t(`nav.${link}`)}</a>)}
          </div>
        </div>
        <div>
          <h3 className="font-bold text-gold">{t('footer.contact')}</h3>
          <p className="mt-3 text-ivory">{phone}</p>
          <div className="mt-5"><LanguageSwitcher /></div>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-7xl border-t border-white/10 pt-6 text-sm text-ivory">© {new Date().getFullYear()} SHRI MAA VARAHI JYOTISH KARYALAY. {t('footer.rights')}</p>
    </footer>
  );
}

function StickyActions() {
  const { t } = useTranslation();
  return (
    <div className="fixed inset-x-3 bottom-3 z-50 grid grid-cols-2 gap-3 lg:hidden">
      <a href={`tel:${tel}`} className="btn-primary justify-center py-3 shadow-soft"><Phone size={18} /> {t('hero.call')}</a>
      <a href={whatsappUrl} className="btn-primary justify-center bg-[#128C7E] py-3 shadow-soft"><Send size={18} /> {t('hero.whatsapp')}</a>
    </div>
  );
}

export default function App() {
  const { i18n } = useTranslation();
  useEffect(() => {
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    <>
      <a href="#home" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-md focus:bg-white focus:p-3 focus:text-maroon">Skip to content</a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <CardGrid id="services" heading="services" items={services} />
        <CardGrid id="products" heading="products" items={products} product />
        <WhyChoose />
        <Gallery />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <StickyActions />
    </>
  );
}
