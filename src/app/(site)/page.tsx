import {
  ArrowRight,
  Building2,
  Check,
  ClipboardList,
  Factory,
  FileCheck,
  HardHat,
  House,
  KeyRound,
  Landmark,
  MapPin,
  Phone,
  Ruler,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import legacy from '@content/legacy/legacy.json';
import { about, katKarsiligi } from '@content/corporate';
import { CtaSection, FaqSection, ProcessSection } from '@/components/sections/blocks';
import { BlogCard, ProjectCard } from '@/components/sections/cards';
import { ButtonAnchor, ButtonLink } from '@/components/ui/button';
import { Container, Section, SectionHeader } from '@/components/ui/primitives';
import { formatPhone } from '@/lib/format';
import { pageMetadata } from '@/seo';
import { getPostsByCategories, getProjects, getServicesBySlugs, getSettings } from '@/server/data';

export const generateMetadata = (): Promise<Metadata> =>
  pageMetadata({
    path: '/',
    title: 'Ocean İnşaat | Müteahhitlik, Kat Karşılığı ve Anahtar Teslim İnşaat',
    absoluteTitle: true,
    description:
      'Ocean İnşaat; Sancaktepe merkezli müteahhitlik firması. Kat karşılığı inşaat, anahtar teslim konut ve villa, kentsel dönüşüm ve ticari yapı projelerinde arsadan anahtara güvenilir çözüm ortağınız.',
  });

const idx = (i: number) => ({ '--reveal-index': i }) as CSSProperties;

/** Uzmanlık alanları: metinler veritabanındaki hizmet kaydından gelir; kayıt yoksa buradaki yedek metin kullanılır. */
const EXPERTISE = [
  { slug: 'anahtar-teslim-insaat', icon: KeyRound, label: 'Anahtar Teslim İnşaat', fallback: 'Projelendirmeden iskâna kadar tüm süreç tek sözleşme ve tek muhatapla yönetilir.' },
  { slug: 'kentsel-donusum', icon: Landmark, label: 'Kentsel Dönüşüm', fallback: 'Riskli yapı tespiti, yıkım, projelendirme ve yeniden inşa süreçleri arsa sahipleri adına yürütülür.' },
  { slug: 'konut-insaati', icon: Building2, label: 'Konut ve Apartman', fallback: 'Deprem yönetmeliğine uygun, enerji verimli ve uzun ömürlü konut projeleri.' },
  { slug: 'villa-insaati', icon: House, label: 'Villa İnşaatı', fallback: 'Arazinize ve yaşam biçiminize göre tasarlanan özgün villa projeleri.' },
  { slug: 'ticari-yapi-insaati', icon: Factory, label: 'Ticari ve Endüstriyel Yapılar', fallback: 'Ofis, mağaza, karma kullanım ve üretim tesislerinde projelendirme ve uygulama.' },
  { slug: 'bina-guclendirme', icon: ShieldCheck, label: 'Bina Güçlendirme', fallback: 'Performans analizi ve deprem yönetmeliğine uygun statik güçlendirme uygulamaları.' },
];

const GUARANTEES = [
  { icon: FileCheck, title: 'Noter onaylı sözleşme', text: 'Pay oranı, teslim süresi ve teknik şartname sözleşmede yazılı olarak güvence altına alınır.' },
  { icon: ShieldCheck, title: 'Deprem yönetmeliğine uygun yapı', text: 'Zemin etüdünden statik projeye kadar her karar güncel yönetmelik ve mühendislik hesaplarıyla verilir.' },
  { icon: HardHat, title: 'Mühendis kontrolünde şantiye', text: 'Şantiye organizasyonu inşaat mühendislerince yürütülür; iş güvenliği her aşamada denetlenir.' },
  { icon: ClipboardList, title: 'Şeffaf raporlama', text: 'Haftalık ilerleme raporu ve fotoğraflı takip ile inşaatın hangi aşamada olduğunu her zaman bilirsiniz.' },
  { icon: Ruler, title: 'Kalite kontrol', text: 'Malzeme ve uygulama her fazda kontrol edilir; sonuçlar tutanak ve raporlarla belgelenir.' },
  { icon: Wrench, title: 'Teslim sonrası destek', text: 'Anahtar tesliminden sonra da teknik ve idari süreçlerde yanınızda olmaya devam ederiz.' },
];

const CONSTRUCTION_STEPS = [
  { title: 'Arsa ve İmar Analizi', text: 'İmar durumu, TAKS/KAKS ve çekme mesafeleri incelenir; arsanın potansiyeli ortaya konur.' },
  { title: 'Fizibilite ve Sözleşme', text: 'Pay dağılımı ve maliyet-değer analizi hazırlanır; şartlar noter onaylı sözleşmeye bağlanır.' },
  { title: 'Proje, Ruhsat ve Yapım', text: 'Mimari ve mühendislik projeleri üretilir, ruhsat alınır; kaba yapı ve ince işler programa göre ilerler.' },
  { title: 'İskân ve Anahtar Teslim', text: 'İskân belgesi alınır, tapu devirleri tamamlanır ve daireler eksiksiz teslim edilir.' },
];

const HOME_FAQS = [
  ...katKarsiligi.faqs,
  {
    q: 'Kat karşılığı inşaatta arsa sahibinden ödeme talep edilir mi?',
    a: 'Hayır. Kat karşılığı modelde inşaatın maliyeti müteahhit tarafından karşılanır; arsa sahibinin payı, sözleşmede belirlenen oranlarda daire olarak teslim edilir.',
  },
  {
    q: 'Anahtar teslim inşaat neleri kapsar?',
    a: 'Projelendirme, ruhsat, kaba yapı, tesisat, ince işler, iskân ve teslim süreçlerinin tamamı tek sözleşme altında yürütülür. Kapsam ve malzeme standardı teknik şartnamede yazılı olarak belirlenir.',
  },
  {
    q: 'Kentsel dönüşüm sürecinde nasıl destek veriyorsunuz?',
    a: 'Riskli yapı tespiti başvurusundan kat malikleriyle uzlaşmaya, yıkım, projelendirme ve yeniden inşa aşamalarına kadar süreci arsa sahipleri adına koordine ediyoruz.',
  },
  {
    q: 'Hangi bölgelerde inşaat projesi üstleniyorsunuz?',
    a: 'Merkezimiz Sancaktepe’dedir. Başta İstanbul Anadolu Yakası olmak üzere İstanbul, Kocaeli ve Gebze’de konut, ticari ve endüstriyel projeler üstleniyoruz.',
  },
];

const RENOVATION = [
  { href: '/hizmetler/ev-tadilati', title: 'Komple Tadilat', text: 'Daire ve müstakil yapılarda tesisattan zemine kapsamlı yenileme.' },
  { href: '/hizmetler/dis-cephe-yenileme', title: 'Dış Cephe Yenileme', text: 'Apartman cephelerinde kaplama, onarım ve yenileme uygulamaları.' },
  { href: '/hizmetler/mantolama', title: 'Mantolama ve Yalıtım', text: 'Isı yalıtımıyla enerji tüketimini düşüren cephe sistemleri.' },
  { href: '/hizmetler/restorasyon', title: 'Restorasyon', text: 'Tarihi ve eski yapılarda aslına uygun yenileme ve güçlendirme.' },
];

export default async function HomePage() {
  const [settings, services, projects, posts] = await Promise.all([
    getSettings(),
    getServicesBySlugs(EXPERTISE.map((e) => e.slug)),
    getProjects(),
    getPostsByCategories(['insaat-ve-yapi', 'ev-tadilati'], 3),
  ]);
  const phone = settings.contact.phone;
  const overview = (slug: string) => services.find((s) => s.slug === slug)?.overview;
  const withImages = projects.filter((p) => p.images.length > 0);
  const featured = [...withImages.filter((p) => p.featured), ...withImages.filter((p) => !p.featured)].slice(0, 4);
  const sectors = [...new Set(projects.flatMap((p) => p.category.split('·').map((c) => c.trim())).filter(Boolean))];
  const foundingYear = settings.company.foundingYear;

  const stats = [
    foundingYear ? { value: String(foundingYear), label: 'Kuruluş yılı' } : null,
    projects.length > 0 ? { value: String(projects.length), label: 'Referans proje' } : null,
    sectors.length > 0 ? { value: String(sectors.length), label: 'Farklı sektörde deneyim' } : null,
    { value: 'Sancaktepe', label: 'Merkez ofis · İstanbul' },
  ].filter((s): s is { value: string; label: string } => Boolean(s));

  return (
    <>
      {/* Hero: solda müteahhitlik mesajı, sağda tamamlanmış proje fotoğrafı (mobilde arka plan).
          Tek görsel öğesi kullanılır; metin ilk HTML'dedir, LCP görseli önceliklidir. */}
      <section aria-labelledby="hero-baslik" className="on-dark relative isolate overflow-hidden bg-navy-950 text-white">
        <div aria-hidden className="absolute inset-0 -z-10 hidden bg-[radial-gradient(70%_60%_at_85%_20%,rgb(37_133_213/0.18),transparent_70%)] lg:block" />
        <Container className="grid min-h-[clamp(34rem,calc(100dvh-7.5rem),52rem)] content-center gap-x-16 pb-10 pt-16 lg:grid-cols-[1.2fr_0.8fr] lg:pb-14 lg:pt-16">
          <div className="lg:self-center">
            <p className="eyebrow animate-(--animate-hero-in)">Müteahhitlik · Kat Karşılığı · Anahtar Teslim</p>
            <h1
              id="hero-baslik"
              className="mt-5 max-w-[16ch] text-display font-extrabold text-white animate-(--animate-hero-in) [animation-delay:60ms]"
            >
              Arsanızdan anahtarınıza, güvenle inşa ediyoruz.
            </h1>
            <p className="mt-6 max-w-2xl text-lead text-white/80 animate-(--animate-hero-in) [animation-delay:140ms]">
              Ocean İnşaat; kat karşılığı, anahtar teslim konut ve kentsel dönüşüm projelerinde arsa analizinden iskân ve tapu teslimine kadar her aşamayı
              mühendis kontrolünde, yazılı ve şeffaf biçimde yürütür.
            </p>
            <div className="mt-9 flex flex-wrap gap-3 animate-(--animate-hero-in) [animation-delay:220ms]">
              <ButtonLink href="/teklif-al?hizmet=kat-karsiligi" variant="light" size="lg" data-event="start_quote" data-event-location="hero">
                Arsanızı Değerlendirelim <ArrowRight aria-hidden className="size-4" />
              </ButtonLink>
              <ButtonLink href="/projeler" variant="outline-light" size="lg">
                Projelerimiz
              </ButtonLink>
              <ButtonAnchor href={`tel:${phone}`} variant="outline-light" size="lg" className="sm:hidden" data-event="click_phone" data-event-location="hero">
                <Phone aria-hidden className="size-4" /> Hemen Ara
              </ButtonAnchor>
            </div>
          </div>

          {/* Mobilde tam genişlik arka plan, masaüstünde sağ sütunda çerçeveli fotoğraf */}
          <figure className="absolute inset-0 -z-20 m-0 lg:relative lg:inset-auto lg:z-auto lg:row-span-2 lg:aspect-[3/4] lg:max-h-[min(44rem,calc(100dvh-12rem))] lg:self-center lg:justify-self-end lg:w-full">
            <div className="relative h-full overflow-hidden lg:rounded-(--radius-xl) lg:shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)] lg:ring-1 lg:ring-white/10">
              <Image
                src="/images/projects/kadikoy-merdivenkoy-okay-apartmani/kadikoy-merdivenkoy-okay-apartmani-hero.avif"
                alt="Ocean İnşaat’ın görev aldığı, Kadıköy Merdivenköy’de tamamlanmış çok katlı konut binası"
                fill
                priority
                fetchPriority="high"
                sizes="(min-width: 1024px) 36vw, 100vw"
                className="object-cover object-[50%_30%]"
              />
              <div aria-hidden className="absolute inset-0 bg-linear-to-b from-navy-950/80 via-navy-950/85 to-navy-950 lg:hidden" />
            </div>
            <figcaption className="absolute bottom-4 left-4 hidden rounded-full bg-navy-950/75 px-4 py-2 text-sm font-medium text-white backdrop-blur lg:block">
              Karma kullanım konut projesi · Kadıköy
            </figcaption>
          </figure>

          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-(--radius-lg) border border-white/15 bg-white/15 animate-(--animate-hero-in) [animation-delay:300ms] lg:col-start-1 lg:mt-12 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-navy-950/80 px-5 py-5">
                <dt className="text-sm text-white/65">{s.label}</dt>
                <dd className="mt-1 font-display text-2xl font-extrabold tracking-[-0.02em] text-white">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Marka anlatımı */}
      <Section labelledBy="giris-baslik">
        <Container className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <h2 id="giris-baslik" data-reveal className="text-h1 font-extrabold">
            Sağlam yapılar, <span className="text-ocean-600">yazılı güvenceler</span> ve zamanında teslim.
          </h2>
          <div data-reveal style={idx(1)} className="self-end text-lead text-muted">
            <p>{about.paragraphs[0]}</p>
            <p className="mt-4">{about.paragraphs[1]}</p>
            <Link href="/kurumsal" className="link-arrow mt-6 inline-flex items-center gap-1.5 text-base font-semibold text-navy-900 underline-offset-4 hover:underline">
              Ocean İnşaat hakkında <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </Container>
      </Section>

      {/* Uzmanlık alanları: kat karşılığı büyük kart, diğer alanlar ızgara */}
      <Section tone="soft" labelledBy="uzmanlik-baslik">
        <Container>
          <SectionHeader
            id="uzmanlik-baslik"
            eyebrow="Uzmanlık alanlarımız"
            title="Her ölçekte yapı için tek sorumlu yüklenici"
            action={
              <Link href="/hizmetler" className="link-arrow inline-flex items-center gap-1.5 font-semibold text-navy-900 underline-offset-4 hover:underline">
                Tüm hizmetler <ArrowRight aria-hidden className="size-4" />
              </Link>
            }
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Link
              href="/kat-karsiligi"
              data-reveal
              className="group relative isolate flex min-h-[28rem] flex-col justify-end overflow-hidden rounded-(--radius-xl) bg-navy-900 p-8 text-white md:col-span-2 lg:row-span-2 lg:p-10"
            >
              <div className="zoom-media absolute inset-0 -z-10">
                <Image
                  src="/images/projects/sancaktepe-atak-apartmani-1/sancaktepe-atak-apartmani-1-01.jpeg"
                  alt="Ocean İnşaat’ın Sancaktepe’de tamamladığı, dış cephesi bitmiş apartman"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-navy-950 via-navy-950/60 to-navy-950/10" />
              </div>
              <p className="font-display text-sm font-bold uppercase tracking-[0.14em] text-[#8cc4f0]">Öne çıkan hizmet</p>
              <h3 className="mt-2 font-display text-4xl font-extrabold tracking-[-0.03em] text-white md:text-5xl">Kat Karşılığı İnşaat</h3>
              <p className="mt-3 max-w-md text-white/85">
                Arsa sahibinden nakit talep etmeden; şeffaf pay dağılımı, noter onaylı sözleşme ve tapulu daire teslimiyle arsanızı değerli bir yatırıma
                dönüştürüyoruz.
              </p>
              <span className="link-arrow mt-6 inline-flex items-center gap-2 font-display font-semibold">
                Süreci incele <ArrowRight aria-hidden className="size-4" />
              </span>
            </Link>

            {EXPERTISE.map((e, i) => (
              <Link
                key={e.slug}
                href={`/hizmetler/${e.slug}`}
                data-reveal
                style={idx((i % 4) + 1)}
                className={`group flex flex-col rounded-(--radius-lg) border border-line bg-white p-6 transition-[border-color,box-shadow] duration-(--duration-card) hover:border-navy-900/30 hover:shadow-(--shadow-card) ${i >= 4 ? 'lg:col-span-2' : ''}`}
              >
                <span className="grid size-11 place-items-center rounded-full bg-ocean-50 text-ocean-700">
                  <e.icon aria-hidden className="size-5" strokeWidth={1.75} />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold tracking-[-0.015em] text-navy-900 transition-colors duration-(--duration-hover) group-hover:text-ocean-700">
                  {e.label}
                </h3>
                <p className="mt-2 line-clamp-3 flex-1 text-[0.9375rem] text-muted">{overview(e.slug) ?? e.fallback}</p>
                <span className="link-arrow mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900">
                  İncele <ArrowRight aria-hidden className="size-4" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* Kat karşılığı: arsa sahiplerine yönelik ana dönüşüm bölümü */}
      <Section tone="navy" labelledBy="kat-karsiligi-baslik">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div data-reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow mb-4">Arsa sahipleri için</p>
            <h2 id="kat-karsiligi-baslik" className="text-h2 font-bold">
              {katKarsiligi.heading}
            </h2>
            <p className="mt-5 text-lead text-white/80">{katKarsiligi.intro}</p>
            <ul className="mt-8 grid gap-3">
              {katKarsiligi.reasons.map((r) => (
                <li key={r} className="flex items-start gap-3 text-white/90">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-ocean-500/20 text-[#8cc4f0]">
                    <Check aria-hidden className="size-3.5" strokeWidth={2.5} />
                  </span>
                  {r}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/teklif-al?hizmet=kat-karsiligi" variant="light" size="lg">
                Ücretsiz ön değerlendirme <ArrowRight aria-hidden className="size-4" />
              </ButtonLink>
              <ButtonLink href="/kat-karsiligi" variant="outline-light" size="lg">
                Kat karşılığı süreci
              </ButtonLink>
            </div>
          </div>
          <ol className="grid gap-px overflow-hidden rounded-(--radius-xl) border border-white/10 bg-white/10 sm:grid-cols-2">
            {katKarsiligi.steps.map(([title, text], i) => (
              <li key={title} data-reveal style={idx(i % 4)} className="bg-navy-900 p-7">
                <span className="font-display text-sm font-bold tracking-[0.14em] text-[#8cc4f0]">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 font-display text-lg font-bold text-white">{title}</h3>
                <p className="mt-2 text-[0.9375rem] text-white/70">{text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Seçili projeler */}
      {featured.length > 0 && (
        <Section labelledBy="projeler-baslik">
          <Container>
            <SectionHeader
              id="projeler-baslik"
              eyebrow="Referanslarımız"
              title="Sahada kanıtlanmış deneyim"
              lead={`${sectors.join(', ')} başlıklarında Ocean İnşaat’ın yüklenici, uygulama ve koordinasyon kapsamında yer aldığı projelerden seçmeler.`}
              action={
                <Link href="/projeler" className="link-arrow inline-flex items-center gap-1.5 font-semibold text-navy-900 underline-offset-4 hover:underline">
                  Tüm projeler <ArrowRight aria-hidden className="size-4" />
                </Link>
              }
            />
            <div className="grid gap-x-6 gap-y-12 md:grid-cols-3">
              {featured.map((p, i) => (
                <ProjectCard key={p.slug} project={p} index={i % 3} wide={i === 0 || i === 3} />
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* Güvenceler */}
      <Section tone="soft" labelledBy="neden-baslik">
        <Container>
          <SectionHeader
            id="neden-baslik"
            eyebrow="Neden Ocean İnşaat"
            title="Yatırımınızı güvence altına alan çalışma düzeni"
            lead="Bir inşaatta en büyük risk belirsizliktir. Her aşamanın ne zaman, nasıl ve hangi çıktıyla tamamlanacağını baştan yazılı hâle getiriyoruz."
          />
          <ul className="grid gap-px overflow-hidden rounded-(--radius-xl) border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {GUARANTEES.map((g, i) => (
              <li key={g.title} data-reveal style={idx(i % 3)} className="bg-white p-8">
                <g.icon aria-hidden className="size-7 text-ocean-600" strokeWidth={1.5} />
                <h3 className="mt-5 font-display text-xl font-bold text-navy-900">{g.title}</h3>
                <p className="mt-2 text-muted">{g.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Süreç */}
      <ProcessSection tone="paper" steps={CONSTRUCTION_STEPS} title="Arsadan anahtara dört ana aşama" />

      {/* Ekip ve disiplinler */}
      <Section tone="navy" labelledBy="ekip-baslik">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div data-reveal="image" className="relative aspect-[4/3] overflow-hidden rounded-(--radius-xl) bg-navy-800">
            <Image
              src="/images/projects/quattro-istanbul-serifali/quattro-istanbul-serifali-01.jpeg"
              alt="Kule vinçlerle kaba inşaatı süren çok katlı karma kullanım projesi"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div data-reveal style={idx(1)}>
            <p className="eyebrow mb-4">Tek çatı altında</p>
            <h2 id="ekip-baslik" className="text-h2 font-bold">
              Projenizin arkasında tam bir mühendislik ekibi.
            </h2>
            <p className="mt-5 text-lead text-white/80">
              Mimari, statik, mekanik ve elektrik disiplinleri aynı masada çalışır; böylece projeniz sahaya hatasız ve eksiksiz iner.
            </p>
            <ul className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {about.team.map(([role, desc]) => (
                <li key={role} className="border-t border-white/15 pt-4">
                  <span className="block font-display font-semibold text-white">{role}</span>
                  <span className="text-sm text-white/65">{desc}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      {/* Mevcut yapılar: tadilat, cephe ve yenileme */}
      <Section labelledBy="tadilat-baslik">
        <Container>
          <SectionHeader
            id="tadilat-baslik"
            eyebrow="Mevcut yapınız için"
            title="Tadilat, cephe ve yenileme işlerinde de yanınızdayız"
            lead="Yeni yapıların yanında mevcut bina ve dairelerde yenileme işlerini aynı mühendislik disipliniyle yürütüyoruz."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RENOVATION.map((r, i) => (
              <Link
                key={r.href}
                href={r.href}
                data-reveal
                style={idx(i)}
                className="group flex flex-col rounded-(--radius-lg) border border-line bg-white p-6 transition-[border-color,box-shadow] duration-(--duration-card) hover:border-navy-900/30 hover:shadow-(--shadow-card)"
              >
                <h3 className="font-display text-lg font-bold text-navy-900 transition-colors group-hover:text-ocean-700">{r.title}</h3>
                <p className="mt-2 flex-1 text-[0.9375rem] text-muted">{r.text}</p>
                <span className="link-arrow mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900">
                  İncele <ArrowRight aria-hidden className="size-4" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* İnşaat hizmet bölgeleri */}
      <Section tone="soft" labelledBy="bolgeler-baslik">
        <Container>
          <SectionHeader
            id="bolgeler-baslik"
            eyebrow="Faaliyet bölgeleri"
            title="İstanbul ve Kocaeli’de inşaat projeleri"
            lead="Merkezimiz Sancaktepe’de. Anadolu Yakası’ndan Gebze ve Kocaeli’ye uzanan bölgede konut, ticari ve endüstriyel projeler üstleniyoruz."
          />
          <ul className="grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
            {[...legacy.konum].sort((a, b) => Number(b.slug.startsWith('sancaktepe')) - Number(a.slug.startsWith('sancaktepe'))).map((k, i) => (
              <li key={k.slug} data-reveal style={idx(i % 3)} className="border-b border-r border-line bg-white">
                <Link href={`/konum/${k.slug}`} className="group block h-full p-7 transition-colors duration-(--duration-hover) hover:bg-ocean-50/50 md:p-8">
                  <span className="flex items-center gap-2 text-sm font-semibold text-ocean-700">
                    <MapPin aria-hidden className="size-4" />
                    {k.slug.startsWith('sancaktepe') ? 'Merkez' : 'Faaliyet bölgesi'}
                  </span>
                  <span className="mt-3 block font-display text-xl font-bold tracking-[-0.02em] text-navy-900 group-hover:text-ocean-700">{k.title}</span>
                  <span className="mt-2 block text-[0.9375rem] text-muted">{k.metaDescription}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* SSS */}
      <FaqSection items={HOME_FAQS} />

      {/* Rehber */}
      {posts.length > 0 && (
        <Section tone="soft" labelledBy="blog-baslik">
          <Container>
            <SectionHeader
              id="blog-baslik"
              eyebrow="Rehber"
              title="İnşaat ve kat karşılığı hakkında bilmeniz gerekenler"
              action={
                <Link href="/blog/kategori/insaat-ve-yapi" className="link-arrow inline-flex items-center gap-1.5 font-semibold text-navy-900 underline-offset-4 hover:underline">
                  Tüm yazılar <ArrowRight aria-hidden className="size-4" />
                </Link>
              }
            />
            <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((p, i) => (
                <BlogCard key={p.slug} post={p} index={i} />
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* Kapanış */}
      <CtaSection
        title="Arsanız veya projeniz için ilk görüşmeyi planlayalım."
        text={`Arsanızın konumunu ve imar durumunu paylaşın; ön değerlendirmeyi yapıp size yazılı olarak dönelim. Dilerseniz ${formatPhone(phone)} numarasından doğrudan arayabilirsiniz.`}
        quoteHref="/teklif-al?hizmet=kat-karsiligi"
        whatsappMessage="Merhaba Ocean İnşaat, kat karşılığı / inşaat projesi hakkında bilgi almak istiyorum."
      />
    </>
  );
}
