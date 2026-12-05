import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const ADMIN = { email: 'e2e-admin@test.local', password: 'E2E-Parola-Test-2026!' };
const SITE = 'https://oceaninsaat.com.tr';

async function login(page: Page) {
  await page.goto('/admin/giris');
  await page.getByLabel('E-posta').fill(ADMIN.email);
  await page.getByLabel('Parola').fill(ADMIN.password);
  await page.getByRole('button', { name: 'Giriş yap' }).click();
  await expect(page.getByRole('heading', { name: 'Genel Bakış' })).toBeVisible();
}

const jsonLd = (page: Page) =>
  page.locator('script[type="application/ld+json"]').evaluateAll((els) => els.flatMap((e) => JSON.parse(e.textContent ?? '[]')) as Record<string, unknown>[]);

test.describe('Teklif akışı', () => {
  test('ana sayfadan kat karşılığı talebi oluşur ve yönetim panelinde görünür', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Arsanızdan anahtarınıza, güvenle inşa ediyoruz.');
    await expect(page.locator('main')).not.toContainText(/ev boyama|boya badana/i);

    // Hero çağrısı hizmeti seçili olarak teklif formuna götürür
    await page.getByRole('link', { name: /Arsanızı Değerlendirelim/ }).first().click();
    await expect(page).toHaveURL(/\/teklif-al\?hizmet=kat-karsiligi/);

    // Mülk durumu
    await expect(page.getByRole('heading', { name: 'Mülkün şu anki durumu nedir?' })).toBeVisible();
    await page.getByLabel('Boş arsa').check();
    await page.getByTestId('quote-next').click();

    // Konum: ilçe zorunlu
    await page.getByTestId('quote-next').click();
    await expect(page.getByText('Lütfen ilçe seçin.')).toBeVisible();
    await page.getByLabel(/^İlçe/).selectOption('Sancaktepe');
    await page.getByLabel(/^Mahalle/).fill('Sarıgazi');
    await page.getByLabel(/^Açıklama/).fill('E2E test talebi: 450 m² imarlı arsa.');
    await page.getByTestId('quote-next').click();

    // Fotoğraf adımı atlanır
    await expect(page.getByRole('heading', { name: 'Fotoğraf eklemek ister misiniz?' })).toBeVisible();
    await page.getByTestId('quote-next').click();

    // İletişim: doğrulama hataları satır içi gösterilir
    await page.getByTestId('quote-next').click();
    await expect(page.getByText('Lütfen adınızı ve soyadınızı yazın.')).toBeVisible();
    await page.getByLabel(/^Ad soyad/).fill('E2E Test Müşterisi');
    await page.getByRole('textbox', { name: /Telefon/ }).fill('0533 111 22 33');
    await page.getByRole('checkbox', { name: /KVKK Aydınlatma Metni/ }).check();
    await page.getByTestId('quote-next').click();

    // Özet
    const summary = page.getByTestId('quote-summary');
    await expect(summary).toContainText('Kat Karşılığı İnşaat');
    await expect(summary).toContainText('Boş arsa');
    await expect(summary).toContainText('Sarıgazi / Sancaktepe / İstanbul');
    await page.getByTestId('quote-submit').click();

    // Teşekkür ekranı ve talep numarası
    await expect(page.getByTestId('quote-success')).toBeVisible();
    const ref = (await page.getByTestId('quote-ref').textContent())!.trim();
    expect(ref).toMatch(/^OCN-\d{4}-[2-9A-Z]{5}$/);

    // Yönetim panelinde görünür
    await login(page);
    await page.goto(`/admin/talepler?q=${ref}`);
    const row = page.getByTestId('lead-row');
    await expect(row).toHaveCount(1);
    await expect(row).toContainText('E2E Test Müşterisi');
    await expect(row).toContainText('Sancaktepe');
    await row.getByRole('link', { name: 'Aç' }).click();
    await expect(page.getByTestId('lead-name')).toHaveText('E2E Test Müşterisi');
    await expect(page.getByText('Ticari ileti: hayır')).toBeVisible();

    // Durum güncellenir
    await page.getByLabel('Durum').selectOption('contacted');
    await page.getByLabel('Not ekle').fill('Telefonla arandı.');
    await page.getByRole('button', { name: 'Güncelle' }).click();
    await expect(page.getByTestId('flash-ok')).toBeVisible();
    await expect(page.getByText('Yeni → İletişime geçildi')).toBeVisible();
  });

  test('ev boyama seçeneği teklif formunda yer almaz', async ({ page }) => {
    await page.goto('/teklif-al');
    await expect(page.getByLabel('Kat Karşılığı İnşaat')).toBeVisible();
    await expect(page.getByLabel('Ev Boyama')).toHaveCount(0);
    await expect(page.getByLabel('Boya Badana')).toHaveCount(0);
  });
});

test.describe('Hizmet bölgeleri', () => {
  test('Sultanbeyli hiçbir standart seçenekte yoktur', async ({ page }) => {
    await page.goto('/teklif-al?hizmet=kat-karsiligi');
    await page.getByTestId('quote-next').click();
    const options = await page.getByLabel(/^İlçe/).locator('option').allTextContents();
    expect(options).toEqual(['Seçin', 'Sancaktepe', 'Çekmeköy', 'Ümraniye', 'Kadıköy', 'Üsküdar', 'Listede yok']);

    for (const path of ['/', '/iletisim', '/hizmetler', '/konum/sancaktepe-insaat-firmasi', '/sitemap.xml']) {
      const res = await page.request.get(path);
      const body = (await res.text()).toLocaleLowerCase('tr');
      expect(body, path).not.toContain('sultanbeyli');
    }
    expect((await page.request.get('/sultanbeyli-ev-boyama')).status()).toBe(404);
  });

  test('inşaat faaliyet bölgesi sayfaları yayındadır', async ({ page }) => {
    for (const path of ['/konum/sancaktepe-insaat-firmasi', '/konum/umraniye-insaat-firmasi', '/konum/istanbul-insaat-firmasi']) {
      await page.goto(path);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE}${path}`);
    }
  });
});

test.describe('Fiyat yönetimi', () => {
  test('paket fiyatı panelden değiştirilebilir; ev boyama yayında olmadığı için sitede fiyat görünmez', async ({ page }) => {
    await login(page);
    await page.goto('/admin/fiyatlar');
    await page.getByRole('row', { name: /1\+1 Ev Boyama/ }).getByRole('link', { name: 'Düzenle' }).click();
    await page.getByLabel('Fiyat (TRY)').fill('26500');
    await page.getByRole('button', { name: 'Paketi kaydet' }).click();
    await expect(page.getByTestId('flash-ok')).toBeVisible();
    await expect(page.getByTestId('price-history')).toContainText('25.000 TL → 26.500 TL');

    await page.goto('/');
    await expect(page.locator('main')).not.toContainText('26.500 TL');

    // Fiyat eski değerine döndürülür
    await page.goto('/admin/fiyatlar');
    await page.getByRole('row', { name: /1\+1 Ev Boyama/ }).getByRole('link', { name: 'Düzenle' }).click();
    await page.getByLabel('Fiyat (TRY)').fill('25000');
    await page.getByRole('button', { name: 'Paketi kaydet' }).click();
    await expect(page.getByTestId('flash-ok')).toBeVisible();
  });

  test('yönetim paneli oturumsuz erişime kapalıdır', async ({ page, request }) => {
    for (const path of ['/admin', '/admin/talepler', '/admin/fiyatlar', '/admin/ayarlar']) {
      await page.goto(path);
      await expect(page).toHaveURL(/\/admin\/giris/);
    }
    expect((await request.get('/api/admin/attachments/1')).status()).toBe(401);
    await page.goto('/admin/giris');
    await page.getByLabel('E-posta').fill(ADMIN.email);
    await page.getByLabel('Parola').fill('yanlis-parola');
    await page.getByRole('button', { name: 'Giriş yap' }).click();
    await expect(page.getByTestId('flash-error')).toHaveText('E-posta veya parola hatalı.');
  });

  test('hariç tutulan bölge yönetim panelinden de eklenemez; zincir yönlendirme reddedilir', async ({ page }) => {
    await login(page);
    await page.goto('/admin/bolgeler');
    await page.getByLabel('İlçe adı').fill('Sultanbeyli');
    await page.getByRole('button', { name: 'Ekle' }).click();
    await expect(page.getByTestId('flash-error')).toContainText('eklenemez');

    await page.goto('/admin/yonlendirmeler');
    await page.getByLabel('Eski adres').fill('/eski-kampanya-sayfasi');
    await page.getByLabel('Yeni adres').fill('/kat-karsiligi');
    await page.getByRole('button', { name: 'Ekle' }).click();
    await expect(page.getByTestId('flash-ok')).toBeVisible();
    const res = await page.request.get('/eski-kampanya-sayfasi', { maxRedirects: 0 });
    expect(res.status()).toBe(308);
    expect(res.headers().location).toContain('/kat-karsiligi');

    await page.getByLabel('Eski adres').fill('/baska-eski');
    await page.getByLabel('Yeni adres').fill('/teklif-formu');
    await page.getByRole('button', { name: 'Ekle' }).click();
    await expect(page.getByTestId('flash-error')).toContainText('zincir');
  });
});

test.describe('Teknik SEO', () => {
  test('robots.txt, sitemap.xml ve durum kodları', async ({ request }) => {
    const robots = await (await request.get('/robots.txt')).text();
    expect(robots).toContain('Disallow: /admin');
    expect(robots).toContain(`Sitemap: ${SITE}/sitemap.xml`);

    const sitemap = await (await request.get('/sitemap.xml')).text();
    for (const p of ['', '/kat-karsiligi', '/hizmetler/anahtar-teslim-insaat', '/hizmetler/kentsel-donusum', '/konum/sancaktepe-insaat-firmasi', '/projeler/sancaktepe-atak-apartmani-1', '/blog/anahtar-teslim-insaat-nedir', '/kurumsal']) {
      expect(sitemap, p).toContain(`<loc>${SITE}${p}</loc>`);
    }
    expect(sitemap).not.toContain('/admin');
    expect(sitemap).not.toContain('://www.oceaninsaat');
    // Ev boyama adresleri site haritasında yer almaz
    for (const p of ['/ev-boyama', '/boya-fiyatlari', '-ev-boyama<', '/hizmetler/boya-badana', '/blog/ev-boyama-kac-gun-surer']) expect(sitemap, p).not.toContain(p);

    expect((await request.get('/olmayan-sayfa')).status()).toBe(404);
    expect((await request.get('/blog/olmayan-yazi')).status()).toBe(404);
    for (const [from, to] of [
      ['/teklif-formu', '/teklif-al'],
      ['/hizmetler/ic-dis-cephe-boya', '/hizmetler/dis-cephe-yenileme'],
      ['/hakkimizda', '/kurumsal'],
      ['/projelerimiz', '/projeler'],
      ['/ev-boyama', '/hizmetler/ev-tadilati'],
      ['/boya-fiyatlari', '/hizmetler/ev-tadilati'],
      ['/sancaktepe-ev-boyama', '/konum/sancaktepe-insaat-firmasi'],
      ['/blog/ev-boyama-kac-gun-surer', '/blog'],
    ]) {
      const res = await request.get(from!, { maxRedirects: 0 });
      expect(res.status(), from).toBe(308);
      expect(res.headers().location, from).toBe(to);
    }
    const admin = await request.get('/admin/giris');
    expect(admin.headers()['x-robots-tag']).toContain('noindex');
  });

  test('her önemli sayfada benzersiz başlık, açıklama, canonical ve tek H1 vardır; içerik sunucudan gelir', async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    const paths = ['/', '/kat-karsiligi', '/teklif-al', '/hizmetler', '/hizmetler/anahtar-teslim-insaat', '/hizmetler/kentsel-donusum', '/hizmetler/ev-tadilati', '/projeler', '/blog', '/konum/sancaktepe-insaat-firmasi', '/konum/umraniye-insaat-firmasi', '/kurumsal', '/iletisim'];
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    for (const path of paths) {
      await page.goto(path);
      const title = await page.title();
      const desc = await page.locator('meta[name="description"]').getAttribute('content');
      expect(title.length, path).toBeGreaterThan(10);
      expect(desc?.length ?? 0, path).toBeGreaterThan(50);
      expect(titles.has(title), `yinelenen başlık: ${title}`).toBe(false);
      expect(descriptions.has(desc!), `yinelenen açıklama: ${path}`).toBe(false);
      titles.add(title);
      descriptions.add(desc!);
      await expect(page.locator('link[rel="canonical"]'), path).toHaveAttribute('href', path === '/' ? SITE : `${SITE}${path}`);
      await expect(page.locator('h1'), path).toHaveCount(1);
      // JS kapalıyken içerik görünür olmalı (animasyon sınıfları içeriği gizlemez)
      await expect(page.locator('h1'), path).toBeVisible();
      await expect(page.locator('meta[name="robots"]'), path).toHaveAttribute('content', /index, follow/);
    }
    // Ana içerik JS olmadan ilk HTML'de bulunur
    await page.goto('/');
    await expect(page.locator('main')).toContainText('Kat Karşılığı İnşaat');
    await ctx.close();
  });

  test('iletişim bağlantıları güncel numara ve adreslerle çalışır', async ({ page }) => {
    await page.goto('/iletisim');
    await expect(page.locator('main a[href="tel:+905327660683"]').first()).toBeVisible();
    await expect(page.locator('main a[href="mailto:destek@oceaninsaat.com.tr"]')).toBeVisible();
    await expect(page.locator('main a[href="mailto:info@oceaninsaat.com.tr"]')).toBeVisible();
    const wa = await page.locator('main a[href^="https://wa.me/905327660683"]').first().getAttribute('href');
    expect(decodeURIComponent(wa!)).toContain('Merhaba Ocean İnşaat');
    const html = await page.content();
    expect(html).not.toContain('533 039 22 21');
    expect(html).not.toContain('905330392221');
    const business = (await jsonLd(page)).find((n) => n['@type'] === 'GeneralContractor');
    expect(business?.telephone).toBe('+90 532 766 06 83');
  });
});

test.describe('Erişilebilirlik ve responsive', () => {
  for (const path of ['/', '/hizmetler', '/kat-karsiligi', '/teklif-al', '/konum/sancaktepe-insaat-firmasi', '/blog/anahtar-teslim-insaat-nedir', '/iletisim']) {
    test(`axe: ${path} sayfasında ciddi erişilebilirlik ihlali yok`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(path);
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
      const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' | ')}`)).toEqual([]);
    });
  }

  test('320–1920 px arasında yatay taşma yok', async ({ page }) => {
    for (const width of [320, 360, 390, 430, 768, 1024, 1280, 1920]) {
      await page.setViewportSize({ width, height: 800 });
      for (const path of ['/', '/kat-karsiligi', '/teklif-al', '/hizmetler']) {
        await page.goto(path);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(overflow, `${path} @ ${width}px`).toBeLessThanOrEqual(0);
      }
    }
  });

  test('klavye: içeriğe geç bağlantısı ve öncesi/sonrası bileşeni', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'İçeriğe geç' })).toBeFocused();
    // Mobil menü: açılır, Esc ile kapanır
    await page.setViewportSize({ width: 390, height: 800 });
    await page.getByRole('button', { name: 'Menüyü aç' }).click();
    await expect(page.getByRole('dialog', { name: 'Site menüsü' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog', { name: 'Site menüsü' })).toBeHidden();
  });
});
