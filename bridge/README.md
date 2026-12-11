# Defterify Yerel Köprü Servisi (GİB / SGK / İŞKUR)

Bu yerel servis, **Defterify** web uygulamasının tarayıcı CORS kısıtlamalarına takılmadan kendi bilgisayarınız üzerinden:
- **İŞKUR Meslek Kodları** ve **SGK NACE İşkolu Kodları** kataloglarını senkronize etmesini,
- Her firma için **GİB Dijital Vergi Dairesi (e-Tebligat)** penceresini açıp kayıtlı kullanıcı bilgilerini ön-doldurarak tebligatları çekmesini,
- Her firma için **SGK e-Vizite Rapor Onaylama** sayfasını açıp raporları okumasını ve onay ekranını hazırlamasını sağlar.

> **Güvenlik Notu:** Servis yalnızca `http://127.0.0.1:4141` (yerel bilgisayarınız) üzerinde dinler. GİB ve SGK şifreleri dış sunuculara gönderilmez. GİB ve SGK güvenlik kodları (CAPTCHA) / SMS doğrulamaları açılan görünür tarayıcı penceresinde kullanıcı tarafından girilir.

## Kurulum ve Çalıştırma

```bash
cd bridge
npm install
npx playwright install chromium
npm start
```

Servis çalıştıktan sonra Defterify içindeki **e-Mükellef → Zirve & Köprü** sekmesinden bağlantıyı test edebilirsiniz (`http://localhost:4141`).

## İsteğe Bağlı Resmi CSV / JSON Katalog Ekleme

İŞKUR veya SGK'dan indirdiğiniz tam meslek/NACE listelerini `bridge/data/iskur.csv` veya `bridge/data/nace.csv` olarak eklerseniz Defterify "İŞKUR'dan Çek" / "SGK/NACE Çek" butonlarıyla otomatik olarak okur.
