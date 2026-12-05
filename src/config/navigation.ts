import type { NavItem } from '@/components/site/header';

/** Üst menü: müteahhitlik hizmetleri öne çıkar. */
export function buildNavigation(): NavItem[] {
  return [
    {
      label: 'Müteahhitlik',
      href: '/hizmetler/anahtar-teslim-insaat',
      children: [
        { label: 'Kat Karşılığı İnşaat', href: '/kat-karsiligi', note: 'Arsa sahipleri için pay esaslı model' },
        { label: 'Anahtar Teslim İnşaat', href: '/hizmetler/anahtar-teslim-insaat' },
        { label: 'Kentsel Dönüşüm', href: '/hizmetler/kentsel-donusum' },
        { label: 'Konut ve Apartman İnşaatı', href: '/hizmetler/konut-insaati' },
        { label: 'Villa İnşaatı', href: '/hizmetler/villa-insaati' },
        { label: 'Ticari Yapı İnşaatı', href: '/hizmetler/ticari-yapi-insaati' },
        { label: 'Bina Güçlendirme', href: '/hizmetler/bina-guclendirme' },
      ],
    },
    {
      label: 'Tadilat & Yenileme',
      href: '/hizmetler',
      children: [
        { label: 'Tüm Hizmetler', href: '/hizmetler' },
        { label: 'Komple Tadilat', href: '/hizmetler/ev-tadilati' },
        { label: 'Ofis ve Mağaza Tadilatı', href: '/hizmetler/ofis-tadilati' },
        { label: 'Dış Cephe Yenileme', href: '/hizmetler/dis-cephe-yenileme' },
        { label: 'Mantolama ve Yalıtım', href: '/hizmetler/mantolama' },
        { label: 'Mimari Projelendirme', href: '/hizmetler/mimari-projelendirme' },
        { label: 'İnşaat Danışmanlığı', href: '/hizmetler/insaat-danismanligi' },
      ],
    },
    { label: 'Projelerimiz', href: '/projeler' },
    {
      label: 'Kurumsal',
      href: '/kurumsal',
      children: [
        { label: 'Hakkımızda', href: '/kurumsal' },
        { label: 'Çalışma Süreci', href: '/surec' },
        { label: 'Faaliyet Bölgeleri', href: '/konum/istanbul-insaat-firmasi', note: 'İstanbul, Kocaeli, Gebze' },
      ],
    },
    { label: 'Blog', href: '/blog' },
    { label: 'İletişim', href: '/iletisim' },
  ];
}

export const footerServiceLinks = [
  { label: 'Kat Karşılığı İnşaat', href: '/kat-karsiligi' },
  { label: 'Anahtar Teslim İnşaat', href: '/hizmetler/anahtar-teslim-insaat' },
  { label: 'Kentsel Dönüşüm', href: '/hizmetler/kentsel-donusum' },
  { label: 'Konut ve Villa İnşaatı', href: '/hizmetler/konut-insaati' },
  { label: 'Komple Tadilat', href: '/hizmetler/ev-tadilati' },
  { label: 'Tüm Hizmetler', href: '/hizmetler' },
];
