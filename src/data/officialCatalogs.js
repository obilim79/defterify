// Resmi SGK İşkolu (NACE Rev.2) ve İŞKUR Meslek Kodları Katalogları + CSV/Canlı Senkronizasyon Yardımcıları

export const OFFICIAL_PORTAL_URLS = {
  GIB_DIJITAL: 'https://dijital.gib.gov.tr/',
  GIB_ETEBLIGAT: 'https://dijital.gib.gov.tr/',
  SGK_EVIZITE: 'https://uyg.sgk.gov.tr/vizite/welcome.do',
  ISKUR_MESLEK: 'https://esube.iskur.gov.tr/Meslek/MeslekArama.aspx',
  SGK_NACE: 'https://www.sgk.gov.tr/',
};

export const DEFAULT_SGK_ISKOLU_LIST = [
  { code: '01.11', title: 'Tahılların (pirinç hariç), baklagillerin ve yağlı tohumların yetiştirilmesi', hazard: 'Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '10.11', title: 'Etin işlenmesi ve saklanması', hazard: 'Tehlikeli', isManufacturing: true, kvskRate: 2.25 },
  { code: '10.51', title: 'Süthane işletmeciliği ve peynir imalatı', hazard: 'Tehlikeli', isManufacturing: true, kvskRate: 2.25 },
  { code: '10.71', title: 'Ekmek, taze pastane ürünleri ve taze kek imalatı', hazard: 'Tehlikeli', isManufacturing: true, kvskRate: 2.25 },
  { code: '10.83', title: 'Kahve ve çayın işlenmesi (İmalat)', hazard: 'Tehlikeli', isManufacturing: true, kvskRate: 2.25 },
  { code: '13.20', title: 'Dokuma (Tekstil imalatı)', hazard: 'Tehlikeli', isManufacturing: true, kvskRate: 2.25 },
  { code: '14.13', title: 'Diğer dış giyim eşyaları imalatı (Tekstil)', hazard: 'Tehlikeli', isManufacturing: true, kvskRate: 2.25 },
  { code: '16.23', title: 'Diğer inşaat doğrama ve marangozluk ürünleri imalatı', hazard: 'Tehlikeli', isManufacturing: true, kvskRate: 2.25 },
  { code: '18.12', title: 'Diğer basım (Matbaa ve baskı işleri)', hazard: 'Tehlikeli', isManufacturing: true, kvskRate: 2.25 },
  { code: '22.22', title: 'Plastik ambalaj malzemeleri imalatı', hazard: 'Tehlikeli', isManufacturing: true, kvskRate: 2.25 },
  { code: '23.61', title: 'İnşaat amaçlı beton ürünleri imalatı', hazard: 'Çok Tehlikeli', isManufacturing: true, kvskRate: 2.25 },
  { code: '25.11', title: 'Metal yapı ve yapı parçaları imalatı', hazard: 'Çok Tehlikeli', isManufacturing: true, kvskRate: 2.25 },
  { code: '25.62', title: 'Metallerin makinede işlenmesi ve şekillendirilmesi (Torna/CNC)', hazard: 'Tehlikeli', isManufacturing: true, kvskRate: 2.25 },
  { code: '28.29', title: 'Genel amaçlı makine ve ekipman imalatı', hazard: 'Çok Tehlikeli', isManufacturing: true, kvskRate: 2.25 },
  { code: '29.32', title: 'Motorlu kara taşıtları için diğer parça ve aksesuarların imalatı', hazard: 'Tehlikeli', isManufacturing: true, kvskRate: 2.25 },
  { code: '31.09', title: 'Mobilya ve ahşap ürün imalatı', hazard: 'Tehlikeli', isManufacturing: true, kvskRate: 2.25 },
  { code: '41.20', title: 'İkamet ve ikamet amaçlı olmayan binaların inşaatı', hazard: 'Çok Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '43.21', title: 'Elektrik tesisatı kurulumu', hazard: 'Çok Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '43.22', title: 'Sıhhi tesisat, ısıtma ve iklimlendirme tesisatı', hazard: 'Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '45.20', title: 'Motorlu kara taşıtlarının bakım ve onarımı', hazard: 'Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '46.39', title: 'Gıda, içecek ve tütün ürünlerinin toptan ticareti', hazard: 'Az Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '46.73', title: 'Ağaç, inşaat malzemesi ve sıhhi teçhizat toptan ticareti', hazard: 'Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '46.90', title: 'Belirli bir mala tahsis edilmemiş toptan ticaret', hazard: 'Az Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '47.11', title: 'Gıda, içecek ve market perakende ticareti', hazard: 'Az Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '47.52', title: 'Hırdavat, boya ve cam perakende ticareti', hazard: 'Az Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '47.71', title: 'Giyim eşyası perakende ticareti (Butik / Mağaza)', hazard: 'Az Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '47.73', title: 'Eczanelerde eczacılık ürünlerinin perakende ticareti', hazard: 'Az Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '47.91', title: 'Posta yoluyla veya internet üzerinden (e-Ticaret) perakende ticaret', hazard: 'Az Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '49.39', title: 'Diğer kara yolu yolcu taşımacılığı (Servis / Turizm)', hazard: 'Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '49.41', title: 'Karayolu ile yük taşımacılığı ve lojistik', hazard: 'Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '52.10', title: 'Depolama ve ambarlama', hazard: 'Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '55.10', title: 'Oteller ve benzeri konaklama yerleri', hazard: 'Az Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '56.10', title: 'Lokanta ve seyyar yemek hizmeti faaliyetleri', hazard: 'Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '56.30', title: 'İçecek sunum hizmetleri (Kafe / Kıraathane)', hazard: 'Az Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '62.01', title: 'Bilgisayar programlama ve yazılım geliştirme', hazard: 'Az Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '62.02', title: 'Bilgisayar danışmanlık faaliyetleri', hazard: 'Az Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '66.22', title: 'Sigorta acenteleri ve aracılarının faaliyetleri', hazard: 'Az Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '68.31', title: 'Gayrimenkul acenteleri (Emlak danışmanlığı)', hazard: 'Az Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '68.32', title: 'Apartman / Site yönetimi ve gayrimenkul işletmeciliği', hazard: 'Az Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '69.10', title: 'Hukuk faaliyetleri (Avukatlık büroları)', hazard: 'Az Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '69.20', title: 'Muhasebe, defter tutma ve mali müşavirlik', hazard: 'Az Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '70.22', title: 'İşletme ve diğer idari danışmanlık faaliyetleri', hazard: 'Az Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '71.11', title: 'Mimarlık faaliyetleri', hazard: 'Az Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '71.12', title: 'Mühendislik faaliyetleri ve ilgili teknik danışmanlık', hazard: 'Az Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '73.11', title: 'Reklam ajansları ve dijital pazarlama', hazard: 'Az Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '80.10', title: 'Özel güvenlik faaliyetleri', hazard: 'Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '81.10', title: 'Tesis bünyesindeki destek hizmetleri (Apartman/Site görevlileri)', hazard: 'Az Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '81.21', title: 'Binaların genel temizliği', hazard: 'Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '85.59', title: 'Diğer eğitim faaliyetleri (Kurs / Özel eğitim)', hazard: 'Az Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '86.21', title: 'Genel hekimlik ve sağlık kliniği faaliyetleri', hazard: 'Çok Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '86.23', title: 'Dişçilik ile ilgili uygulama faaliyetleri', hazard: 'Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
  { code: '96.02', title: 'Kuaförlük ve diğer güzellik salonlarının faaliyetleri', hazard: 'Az Tehlikeli', isManufacturing: false, kvskRate: 2.25 },
];

export const DEFAULT_ISKUR_PROFESSION_CODES = [
  { code: '1211.01', title: 'Finans / Muhasebe Müdürü' },
  { code: '1221.02', title: 'Satış ve Pazarlama Müdürü' },
  { code: '1321.02', title: 'Üretim / Fabrika Müdürü' },
  { code: '2141.01', title: 'Endüstri / Üretim Mühendisi' },
  { code: '2142.04', title: 'İnşaat Mühendisi' },
  { code: '2144.01', title: 'Makine Mühendisi' },
  { code: '2151.03', title: 'Elektrik-Elektronik Mühendisi' },
  { code: '2161.01', title: 'Mimar' },
  { code: '2211.01', title: 'Pratisyen Hekim / Doktor' },
  { code: '2221.05', title: 'Hemşire' },
  { code: '2262.01', title: 'Eczacı' },
  { code: '2411.06', title: 'Serbest Muhasebeci Mali Müşavir' },
  { code: '2411.07', title: 'Muhasebe Uzmanı' },
  { code: '2423.03', title: 'İnsan Kaynakları Uzmanı' },
  { code: '2512.01', title: 'Yazılım Geliştirici / Mühendisi' },
  { code: '2513.02', title: 'Web ve Mobil Uygulama Geliştirici' },
  { code: '2611.02', title: 'Avukat' },
  { code: '3213.01', title: 'Eczacı Kalfası / Teknisyeni' },
  { code: '3313.01', title: 'Muhasebe Yardımcısı / Stajyeri' },
  { code: '3322.01', title: 'Pazarlama ve Saha Satış Temsilcisi' },
  { code: '3343.02', title: 'Yönetici Asistanı / Sekreter' },
  { code: '4110.03', title: 'Büro Memuru / İdari İşler' },
  { code: '4222.02', title: 'Çağrı Merkezi Müşteri Temsilcisi' },
  { code: '4311.01', title: 'Muhasebe Meslek Elemanı / Ön Muhasebe' },
  { code: '4321.01', title: 'Depo ve Stok Görevlisi' },
  { code: '4323.02', title: 'Lojistik Operasyon Elemanı' },
  { code: '5120.10', title: 'Aşçı / Mutfak Personeli' },
  { code: '5131.01', title: 'Garson / Servis Elemanı' },
  { code: '5132.02', title: 'Barista / Kahve Hazırlama Görevlisi' },
  { code: '5141.01', title: 'Kuaför / Berber' },
  { code: '5153.01', title: 'Apartman Görevlisi / Kapıcı' },
  { code: '5223.01', title: 'Satış Danışmanı / Mağaza Personeli' },
  { code: '5230.04', title: 'Kasiyer' },
  { code: '5414.01', title: 'Özel Güvenlik Görevlisi' },
  { code: '7112.01', title: 'İnşaat Ustası / Kalfası' },
  { code: '7126.01', title: 'Sıhhi Tesisatçı' },
  { code: '7212.01', title: 'Kaynakçı / Metal İşleri Operatörü' },
  { code: '7223.16', title: 'CNC Torna / Freze Operatörü' },
  { code: '7231.01', title: 'Otomotiv Bakım ve Onarım Teknisyeni' },
  { code: '7411.01', title: 'Elektrikçi / Elektrik Teknisyeni' },
  { code: '7512.01', title: 'Fırıncı / Pastacı' },
  { code: '7522.03', title: 'Mobilya İmalat ve Montaj Ustası' },
  { code: '7533.04', title: 'Konfeksiyon / Dikiş Makinesi Operatörü' },
  { code: '8189.02', title: 'Üretim / İmalat İşçisi (Genel)' },
  { code: '8321.01', title: 'Kurye / Motokurye' },
  { code: '8322.05', title: 'Şoför (Yük / Dağıtım)' },
  { code: '8332.01', title: 'Tır / Ağır Vasıta Şoförü' },
  { code: '8344.01', title: 'Forklift Operatörü' },
  { code: '9112.01', title: 'Temizlik Görevlisi' },
  { code: '9321.01', title: 'Paketleme ve Ambalaj İşçisi' },
  { code: '9329.01', title: 'Beden İşçisi (Genel)' },
  { code: '9412.01', title: 'Mutfak Görevlisi / Bulaşıkçı' },
];

export function mergeCatalogItems(existingList, incomingList) {
  const map = new Map();
  (existingList || []).forEach((item) => {
    if (item?.code) map.set(String(item.code).trim(), item);
  });
  (incomingList || []).forEach((item) => {
    if (item?.code && item?.title) {
      map.set(String(item.code).trim(), { ...item, code: String(item.code).trim(), title: String(item.title).trim() });
    }
  });
  return Array.from(map.values()).sort((a, b) => a.code.localeCompare(b.code, 'tr'));
}

export function parseIskurCatalogText(rawText) {
  const trimmed = String(rawText || '').trim();
  if (!trimmed) return [];
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
    try {
      const parsed = JSON.parse(trimmed);
      const arr = Array.isArray(parsed) ? parsed : parsed.items || [];
      return arr
        .map((x) => ({
          code: String(x.code || x.kod || x.MeslekKodu || '').trim(),
          title: String(x.title || x.ad || x.MeslekAdi || '').trim(),
        }))
        .filter((x) => x.code && x.title);
    } catch {
      return [];
    }
  }
  const items = [];
  trimmed.split(/\r?\n/).forEach((line) => {
    const parts = line.split(/[;\t,]/).map((s) => s.replace(/^"|"$/g, '').trim());
    if (parts.length >= 2 && /^\d{3,4}(\.\d{1,3})?$/.test(parts[0])) {
      items.push({ code: parts[0], title: parts.slice(1).join(' ').trim() });
    }
  });
  return items;
}

export function parseNaceCatalogText(rawText) {
  const trimmed = String(rawText || '').trim();
  if (!trimmed) return [];
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
    try {
      const parsed = JSON.parse(trimmed);
      const arr = Array.isArray(parsed) ? parsed : parsed.items || [];
      return arr
        .map((x) => ({
          code: String(x.code || x.nace || x.kod || '').trim(),
          title: String(x.title || x.ad || x.tanim || '').trim(),
          hazard: String(x.hazard || x.tehlike || 'Tehlikeli').trim(),
          isManufacturing:
            typeof x.isManufacturing === 'boolean'
              ? x.isManufacturing
              : Number(String(x.code || x.nace || '0').slice(0, 2)) >= 10 &&
                Number(String(x.code || x.nace || '0').slice(0, 2)) <= 33,
          kvskRate: Number(x.kvskRate) || 2.25,
        }))
        .filter((x) => x.code && x.title);
    } catch {
      return [];
    }
  }
  const items = [];
  trimmed.split(/\r?\n/).forEach((line) => {
    const parts = line.split(/[;\t]/).map((s) => s.replace(/^"|"$/g, '').trim());
    if (parts.length >= 2 && /^\d{2}\.\d{2}/.test(parts[0])) {
      const code = parts[0];
      const title = parts[1];
      const hazardRaw = (parts[2] || '').toLowerCase();
      const hazard = hazardRaw.includes('çok')
        ? 'Çok Tehlikeli'
        : hazardRaw.includes('az')
        ? 'Az Tehlikeli'
        : 'Tehlikeli';
      const prefix = Number(code.slice(0, 2));
      items.push({
        code,
        title,
        hazard,
        isManufacturing: prefix >= 10 && prefix <= 33,
        kvskRate: 2.25,
      });
    }
  });
  return items;
}
