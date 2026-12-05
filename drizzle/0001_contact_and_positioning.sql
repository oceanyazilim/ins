-- İletişim numarası +90 532 766 06 83 olarak güncellenir (telefon ve WhatsApp).
-- Yalnızca eski varsayılan numara hâlâ kayıtlıysa değiştirilir; panelden girilmiş farklı bir değer korunur.
UPDATE "site_settings"
SET "value" = jsonb_set(jsonb_set("value", '{phone}', '"+905327660683"'), '{whatsapp}', '"905327660683"'),
    "updated_at" = now()
WHERE "key" = 'contact' AND "value"->>'phone' = '+905330392221';
--> statement-breakpoint
-- Duyuru çubuğu müteahhitlik konumlandırmasına geçirilir (yalnızca eski varsayılan metin duruyorsa).
UPDATE "site_settings"
SET "value" = '"Sancaktepe merkezli müteahhitlik · Kat karşılığı ve anahtar teslim inşaat"'::jsonb,
    "updated_at" = now()
WHERE "key" = 'announcement' AND "value" = '"Sancaktepe ve yakın çevresinde profesyonel ev boyama"'::jsonb;

--> statement-breakpoint
-- Ev boyama yayından kaldırıldı: şirket açıklaması müteahhitlik odaklı metne geçirilir (açıklamada boya geçiyorsa).
UPDATE "site_settings"
SET "value" = jsonb_set("value", '{description}', to_jsonb('Ocean İnşaat; Sancaktepe merkezli bir müteahhitlik firmasıdır. Kat karşılığı inşaat, anahtar teslim konut ve villa, kentsel dönüşüm ve ticari yapı projelerinin yanı sıra tadilat, dış cephe ve yalıtım hizmetleri sunar.'::text)), "updated_at" = now()
WHERE "key" = 'company' AND "value"->>'description' ILIKE '%boya%';
--> statement-breakpoint
UPDATE "service_categories" SET "name" = 'Alçı ve Sıva İşleri', "description" = 'Kaba sıva, saten alçı, alçıpan bölme ve dekoratif alçı uygulamaları.'
WHERE "slug" = 'boya-yuzey' AND "name" = 'Boya ve Yüzey İşlemleri';
--> statement-breakpoint
UPDATE "service_categories" SET "description" = 'Cephe kaplama ve yenileme, mantolama, ısı ve su yalıtımı ile çatı işleri.'
WHERE "slug" = 'dis-cephe' AND "description" = 'Dış cephe boya, cephe yenileme, mantolama, yalıtım ve çatı işleri.';
--> statement-breakpoint
UPDATE "faqs" SET "answer" = 'Hayır, isteğe bağlıdır. Ancak arsanın veya yapının durumunu gösteren birkaç fotoğraf, değerlendirmenin daha hızlı ve isabetli yapılmasını sağlar.' WHERE "answer" = 'Hayır, isteğe bağlıdır. Ancak duvarların durumunu gösteren birkaç fotoğraf, değerlendirmenin daha hızlı ve isabetli yapılmasını sağlar.';
