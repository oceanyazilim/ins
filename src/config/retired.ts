/**
 * Ocean İnşaat müteahhitlik ve inşaata odaklandı; ev boyama hizmeti sitede sunulmuyor.
 * Aşağıdaki içerikler veritabanında dursa bile sitede listelenmez, site haritasına girmez ve
 * eski adresleri src/config/redirects.ts içindeki kalıcı yönlendirmelerle ilgili inşaat sayfalarına gider.
 * Ev boyamayı geri açmak için bu listeleri boşaltmak ve ilgili yönlendirmeleri kaldırmak yeterlidir.
 */
export const RETIRED_SERVICE_SLUGS: readonly string[] = ['ic-cephe-boyama', 'boya-badana', 'dekoratif-boya', 'duvar-onarimi', 'dis-cephe-boyama'];

/** Yalnızca boya içeriği barındıran blog kategorileri. */
export const RETIRED_POST_CATEGORIES: readonly string[] = ['ev-boyama', 'boya-badana', 'boya-fiyatlari', 'ic-cephe', 'renk-rehberi', 'ev-dekorasyonu'];

/** İlçe bazlı ev boyama sayfaları (/{ilce}-ev-boyama) yayından kaldırıldı. */
export const AREA_PAGES_RETIRED = true;

/** Ev boyama paketleri sitede gösterilmez. */
export const PAINTING_RETIRED = true;
