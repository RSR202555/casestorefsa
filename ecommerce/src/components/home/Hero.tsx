import Link from 'next/link'
import { getImageProps } from 'next/image'

const HERO_DESKTOP_SRC = '/images/Natal Luxuoso em Vermelho e Dourado.png'
const HERO_MOBILE_SRC = '/images/natal-hero-mobile.png'

export default function Hero() {
  const {
    props: { src: optimizedDesktopSrc },
  } = getImageProps({
    src: HERO_DESKTOP_SRC,
    alt: 'Case Store — Coleção especial de Natal com perfumes importados e presentes luxuosos',
    width: 1774,
    height: 887,
    quality: 92,
    priority: true,
  })

  const {
    props: { src: optimizedMobileSrc },
  } = getImageProps({
    src: HERO_MOBILE_SRC,
    alt: 'Case Store — Coleção especial de Natal para dispositivos móveis',
    width: 1080,
    height: 1620,
    quality: 92,
    priority: true,
  })

  return (
    <section className="relative mt-[91px] sm:mt-[99px] overflow-hidden bg-[#8b0205]">
      {/* Preload viewport-appropriate optimized hero image */}
      <link rel="preload" as="image" href={optimizedMobileSrc} media="(max-width: 767px)" />
      <link rel="preload" as="image" href={optimizedDesktopSrc} media="(min-width: 768px)" />

      {/* Full-width Hero container (single unified image+text banner across mobile, tablet & desktop) */}
      <div className="relative w-full min-h-[580px] min-[400px]:min-h-[615px] sm:min-h-[680px] md:min-h-[560px] lg:min-h-[600px] xl:min-h-[min(50vw,820px)] flex items-start md:items-center">
        {/* Mobile background image (full-bleed cover, text sits in the open upper & left red space) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-no-repeat bg-bottom md:hidden"
          style={{ backgroundImage: `url("${optimizedMobileSrc}")` }}
        />

        {/* Tablet & Desktop background image (full-bleed cover, woman & gifts on right, text space on left) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden md:block bg-cover bg-no-repeat md:bg-[90%_center] lg:bg-[80%_center] xl:bg-center"
          style={{ backgroundImage: `url("${optimizedDesktopSrc}")` }}
        />

        {/* Subtle left-edge legibility scrim on tablet only without altering image colors or sharpness */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden md:block lg:hidden bg-gradient-to-r from-[#5e0002]/45 via-[#5e0002]/15 to-transparent"
        />

        <div className="container-custom relative z-10 w-full">
          <div className="pt-9 pb-[145px] min-[400px]:pt-10 min-[400px]:pb-[160px] sm:pt-12 sm:pb-[210px] md:py-14 lg:py-16 md:max-w-[380px] lg:max-w-[520px] xl:max-w-[560px] text-white">
            {/* Tagline */}
            <span className="mb-2 sm:mb-3.5 block text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#f5d58a] [text-shadow:0_1px_8px_rgba(40,0,0,0.45)]">
              Natural • Luxuoso • Único
            </span>

            {/* Title - Playfair Display */}
            <h1 className="font-display font-medium leading-[1.06] text-white text-[2rem] sm:text-5xl md:text-[3.15rem] lg:text-[3.85rem] xl:text-[4.25rem] tracking-tight [text-shadow:0_2px_14px_rgba(40,0,0,0.4)]">
              Case Store
              <span className="block mt-1 sm:mt-2 font-normal italic text-[#fde7b0]">
                Por Mayana Lais
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-2.5 sm:mt-5 max-w-[460px] text-[0.82rem] leading-snug sm:text-base sm:leading-relaxed text-white/95 [text-shadow:0_1px_10px_rgba(40,0,0,0.45)]">
              Neste Natal, desperte emoções, surpreenda sentidos e eternize momentos com a fragrância perfeita.
            </p>

            {/* Buttons Row */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-row sm:items-center sm:gap-4">
              <Link
                href="/products"
                className="inline-flex w-full items-center justify-center rounded-none bg-[#ebd083] px-3 py-3 sm:px-8 sm:py-4 text-[11px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-widest text-[#4a0305] transition-colors hover:bg-[#f6df9b] active:scale-[0.98] sm:w-auto shadow-[0_10px_28px_rgba(0,0,0,0.28)]"
              >
                Comprar Agora
              </Link>

              <Link
                href="/#contato"
                className="inline-flex w-full items-center justify-center rounded-none border border-[#f0c975]/75 bg-[#0e4a2b]/75 px-3 py-3 sm:px-8 sm:py-4 text-[11px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-widest text-white transition-colors hover:bg-[#135c36] hover:border-[#f6df9b] active:scale-[0.98] sm:w-auto shadow-[0_8px_24px_rgba(0,0,0,0.22)]"
              >
                Falar com a loja
              </Link>
            </div>

            {/* Benefits Row (on mobile, constrained to the open left space beside the woman and above the gifts) */}
            <div className="mt-4 max-w-[49%] sm:mt-8 sm:max-w-[54%] md:mt-10 md:max-w-none grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3.5 lg:grid-cols-4 lg:gap-4 border-t border-[#f0c975]/30 pt-3 sm:pt-5 lg:pt-7 text-xs text-white/95 [text-shadow:0_1px_8px_rgba(40,0,0,0.45)]">
              <div className="flex items-center gap-2">
                <span className="text-sm sm:text-lg flex-shrink-0">🌟</span>
                <div>
                  <p className="font-bold uppercase tracking-wider text-[10px] sm:text-[11px] leading-tight">100% Originais</p>
                  <p className="text-[9.5px] sm:text-[10px] text-[#fce8b2]/85 leading-tight">Com procedência</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm sm:text-lg flex-shrink-0">🚚</span>
                <div>
                  <p className="font-bold uppercase tracking-wider text-[10px] sm:text-[11px] leading-tight">Envio Ágil</p>
                  <p className="text-[9.5px] sm:text-[10px] text-[#fce8b2]/85 leading-tight">Despacho imediato</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm sm:text-lg flex-shrink-0">🛡️</span>
                <div>
                  <p className="font-bold uppercase tracking-wider text-[10px] sm:text-[11px] leading-tight">Compra Segura</p>
                  <p className="text-[9.5px] sm:text-[10px] text-[#fce8b2]/85 leading-tight">Pagamento protegido</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm sm:text-lg flex-shrink-0">💬</span>
                <div>
                  <p className="font-bold uppercase tracking-wider text-[10px] sm:text-[11px] leading-tight">Suporte VIP</p>
                  <p className="text-[9.5px] sm:text-[10px] text-[#fce8b2]/85 leading-tight">Chat via WhatsApp</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
