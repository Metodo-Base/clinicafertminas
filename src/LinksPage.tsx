import { useEffect } from 'react';
import { Facebook, Globe, Instagram, MapPin, MessageCircle, Star, Youtube } from 'lucide-react';

// Página de links da bio do Instagram (substitui o Beacons) em /links.

const WHATSAPP_MESSAGE = 'Olá! Vim pelo Instagram da FertMinas e gostaria de agendar uma consulta.';
const WHATSAPP_URL = `https://wa.me/553237219594?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

type LinkItem = {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  icon: typeof Globe;
  whatsapp?: boolean;
  sameTab?: boolean;
};

const LINKS: LinkItem[] = [
  { id: 'whatsapp', title: 'WhatsApp', subtitle: 'Entre em contato', href: WHATSAPP_URL, icon: MessageCircle, whatsapp: true },
  { id: 'site', title: 'FertMinas', subtitle: 'Acesse nosso site', href: '/', icon: Globe, sameTab: true },
  { id: 'avaliacao', title: 'Avalie sua experiência', subtitle: 'Sua avaliação é importante', href: 'https://g.page/r/Ca82oEo0MIlTEAI/review', icon: Star },
  {
    id: 'localizacao_laboratorio',
    title: 'Localização Laboratório',
    subtitle: 'Casa de Saúde Santa Lúcia',
    href: 'https://www.google.com/maps/place/Casa+de+Sa%C3%BAde+Santa+L%C3%BAcia/@-21.1291136,-42.3668447,17z/data=!4m6!3m5!1s0xbcc644544c6fb1:0xb6b4b55e378d064a!8m2!3d-21.1291136!4d-42.3668447!16s%2Fg%2F11bc7rc2lj',
    icon: MapPin
  },
  {
    id: 'localizacao_consultorio',
    title: 'Localização Consultório',
    subtitle: 'Clínica FertMinas, Barra',
    href: 'https://www.google.com/maps/place/Fertminas+Muria%C3%A9+-+Medicina+Reprodutiva/@-21.1285007,-42.3723269,17z/data=!4m6!3m5!1s0xbcc735b77fdacd:0x538930344aa036af!8m2!3d-21.1285007!4d-42.3723269!16s%2Fg%2F11h5dvrmqj',
    icon: MapPin
  }
];

const SOCIALS = [
  { id: 'instagram', label: 'Instagram', href: 'https://instagram.com/clinicafertminas', icon: Instagram },
  { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@FertminasMuria%C3%A9/shorts', icon: Youtube },
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/fertminas', icon: Facebook }
];

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

// Evento para o Tag Manager: event = "clique_link_bio", link_nome = id do botão.
const trackLinkClick = (id: string) => {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: 'clique_link_bio', link_nome: id });
};

export default function LinksPage() {
  useEffect(() => {
    document.title = 'FertMinas | Links';
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement('meta');
      robots.name = 'robots';
      document.head.appendChild(robots);
    }
    robots.content = 'noindex, follow';
  }, []);

  const handleClick = (item: LinkItem) => {
    trackLinkClick(item.id);
    // Mesma conversão do Google Ads usada nos botões de WhatsApp do site.
    if (item.whatsapp) window.gtag_report_conversion?.();
  };

  return (
    <div className="relative min-h-[100svh] overflow-hidden bg-slate-900">
      <video
        className="fixed inset-0 h-full w-full object-cover"
        src="/links/fundo.mp4"
        poster="/links/fundo.webp"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />
      <div className="fixed inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/55" aria-hidden="true" />

      <main className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-md flex-col items-center px-5 pb-10 pt-12 text-white">
        <div className="flex h-28 w-28 items-center justify-center rounded-full bg-white p-3 shadow-xl ring-4 ring-white/40">
          <img src="/logo.webp" alt="FertMinas Medicina Reprodutiva" className="w-full" width={714} height={213} />
        </div>
        <h1 className="mt-5 font-display text-4xl font-bold tracking-tight drop-shadow-lg">FertMinas</h1>
        <p className="mt-1 flex items-center gap-1 text-base font-medium text-white/90 drop-shadow">
          <MapPin size={16} aria-hidden="true" /> Muriaé | MG
        </p>

        <div className="mt-4 flex items-center gap-5">
          {SOCIALS.map(({ id, label, href, icon: Icon }) => (
            <a
              key={id}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              onClick={() => trackLinkClick(id)}
              className="rounded-full p-1 text-white drop-shadow transition-transform hover:scale-110"
            >
              <Icon size={26} />
            </a>
          ))}
        </div>

        <nav className="mt-8 flex w-full flex-col gap-4" aria-label="Links da FertMinas">
          {LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.id}
                href={item.href}
                {...(item.sameTab ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                onClick={() => handleClick(item)}
                className={`flex items-center gap-4 rounded-2xl px-5 py-4 shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98] ${
                  item.whatsapp ? 'bg-[#25D366] text-white' : 'bg-white/95 text-slate-800'
                }`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                    item.whatsapp ? 'bg-white/20' : 'bg-primary-light text-primary'
                  }`}
                >
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span className="flex flex-col text-left">
                  <span className="text-base font-semibold leading-tight">{item.title}</span>
                  <span className={`text-sm ${item.whatsapp ? 'text-white/90' : 'text-slate-500'}`}>{item.subtitle}</span>
                </span>
              </a>
            );
          })}
        </nav>

        <p className="mt-auto pt-10 text-xs text-white/70">© FertMinas · Medicina Reprodutiva</p>
      </main>
    </div>
  );
}
