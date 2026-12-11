import express from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DEFAULT_ISKUR_PROFESSION_CODES,
  DEFAULT_SGK_ISKOLU_LIST,
  OFFICIAL_PORTAL_URLS,
  mergeCatalogItems,
  parseIskurCatalogText,
  parseNaceCatalogText,
} from '../src/data/officialCatalogs.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');

const PORT = Number(process.env.PORT || 4141);
const HOST = '127.0.0.1'; // Güvenlik: Yalnızca yerel makineden erişim

const app = express();
app.use(cors());
app.use(express.json({ limit: '5mb' }));

// Firma bazlı aktif (kullanıcı tarafından doğrulama kodu girilmiş) tarayıcı oturumları
const activeGibSessions = new Map();
const activeSgkSessions = new Map();

let playwrightModule = null;
async function getPlaywright() {
  if (playwrightModule) return playwrightModule;
  const mod = await import('playwright');
  playwrightModule = mod;
  return mod;
}

function readLocalCatalogFile(fileName, parser) {
  try {
    const filePath = path.join(DATA_DIR, fileName);
    if (!fs.existsSync(filePath)) return [];
    const content = fs.readFileSync(filePath, 'utf-8');
    return parser(content);
  } catch {
    return [];
  }
}

async function fetchIskurFromOfficialSite(query = '') {
  const q = String(query || '').trim();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(OFFICIAL_PORTAL_URLS.ISKUR_MESLEK, {
      headers: { 'User-Agent': 'Mozilla/5.0 DefterifyBridge/1.0' },
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) return [];
    const html = await res.text();
    // İŞKUR sayfasındaki 4 hane + 2 hane meslek kodlarını (örn: 4311.01) ayıkla
    const matches = [];
    const rx = /(\d{4}\.\d{2})\s*[-–:<\/td>\s]+([A-ZÇĞİÖŞÜa-zçğıöşü0-9\s/().,-]{3,100})/g;
    let m;
    while ((m = rx.exec(html)) !== null && matches.length < 500) {
      const code = m[1].trim();
      const title = m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
      if (title.length >= 3 && (!q || code.includes(q) || title.toLowerCase().includes(q.toLowerCase()))) {
        matches.push({ code, title });
      }
    }
    return matches;
  } catch {
    clearTimeout(timer);
    return [];
  }
}

// ============================================================================
// 1. SAĞLIK KONTROLÜ
// ============================================================================
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'defterify-local-bridge',
    version: '1.0.0',
    host: `http://${HOST}:${PORT}`,
    activeGibSessions: activeGibSessions.size,
    activeSgkSessions: activeSgkSessions.size,
  });
});

// ============================================================================
// 2. İŞKUR MESLEK KODLARI & SGK NACE İŞKOLU KATALOG SENKRONİZASYONU
// ============================================================================
app.get('/api/catalog/iskur', async (req, res) => {
  const q = String(req.query.q || '').trim().toLowerCase();
  const localCsv = readLocalCatalogFile('iskur.csv', parseIskurCatalogText);
  const localJson = readLocalCatalogFile('iskur.json', parseIskurCatalogText);
  const liveWeb = await fetchIskurFromOfficialSite(q);

  let merged = mergeCatalogItems(DEFAULT_ISKUR_PROFESSION_CODES, [...localCsv, ...localJson, ...liveWeb]);
  if (q) {
    merged = merged.filter(
      (item) => item.code.toLowerCase().includes(q) || item.title.toLowerCase().includes(q)
    );
  }
  res.json({
    ok: true,
    source: liveWeb.length > 0 ? 'iskur-web+local' : localCsv.length + localJson.length > 0 ? 'local-file' : 'builtin',
    count: merged.length,
    items: merged,
  });
});

app.get('/api/catalog/nace', (req, res) => {
  const q = String(req.query.q || '').trim().toLowerCase();
  const localCsv = readLocalCatalogFile('nace.csv', parseNaceCatalogText);
  const localJson = readLocalCatalogFile('nace.json', parseNaceCatalogText);
  let merged = mergeCatalogItems(DEFAULT_SGK_ISKOLU_LIST, [...localCsv, ...localJson]);
  if (q) {
    merged = merged.filter(
      (item) =>
        item.code.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        (item.hazard || '').toLowerCase().includes(q)
    );
  }
  res.json({
    ok: true,
    source: localCsv.length + localJson.length > 0 ? 'local-file' : 'builtin',
    count: merged.length,
    items: merged,
  });
});

// ============================================================================
// 3. GİB DİJİTAL VERGİ DAİRESİ — GÖRÜNÜR TARAYICI İLE e-TEBLİGAT ÇEKME
// NOT: Güvenlik kodu (CAPTCHA) / SMS doğrulaması kullanıcı tarafından görünür
// tarayıcı penceresinde elle girilir; kesinlikle atlanmaz veya çözülmez.
// ============================================================================
async function openAndFetchGibTebligat({ companyId, companyName, vkn, credentials = {} }) {
  const { chromium } = await getPlaywright();
  let session = activeGibSessions.get(companyId);

  if (!session || session.page.isClosed()) {
    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext({ viewport: { width: 1280, height: 820 } });
    const page = await context.newPage();
    session = { browser, context, page, companyName, vkn };
    activeGibSessions.set(companyId, session);
    browser.on('disconnected', () => activeGibSessions.delete(companyId));

    await page.goto(OFFICIAL_PORTAL_URLS.GIB_DIJITAL, { waitUntil: 'domcontentloaded', timeout: 30000 });

    // Mevcut kullanıcı giriş alanlarını yalnızca ön-doldur (güvenlik kodu kullanıcıya bırakılır)
    const userCode = credentials.gibUserCode || vkn || '';
    const password = credentials.gibPassword || '';
    if (userCode) {
      await page.locator('input[name*="userid"], input[id*="userid"], input[placeholder*="Kullanıcı"], input[placeholder*="TCKN"]').first().fill(userCode).catch(() => {});
    }
    if (password) {
      await page.locator('input[type="password"]').first().fill(password).catch(() => {});
    }
  } else {
    await session.page.bringToFront();
  }

  const page = session.page;

  // Kullanıcının güvenlik kodunu / SMS doğrulamasını tamamlayıp oturum açmasını bekle (en fazla 90 sn)
  let loggedIn = false;
  const deadline = Date.now() + 90_000;
  while (Date.now() < deadline && !page.isClosed()) {
    const currentUrl = page.url();
    const hasLogout = await page.locator('text=/Çıkış|e-Tebligatlarım|Tebligatlar/i').first().isVisible().catch(() => false);
    if (hasLogout || currentUrl.includes('tebligat') || currentUrl.includes('portal')) {
      loggedIn = true;
      break;
    }
    await page.waitForTimeout(1000);
  }

  if (!loggedIn) {
    return {
      ok: true,
      awaitingLogin: true,
      companyId,
      notifications: [],
      message: `${companyName} için GİB sayfası açıldı. Açılan tarayıcıda güvenlik kodunu girip giriş yaptıktan sonra tekrar "GİB e-Tebligat Çek" tuşuna basın.`,
    };
  }

  // e-Tebligat menüsüne tıkla ve tablodaki tebligatları oku
  await page.locator('text=/e-Tebligat/i').first().click().catch(() => {});
  await page.waitForTimeout(2500);

  const scraped = await page.evaluate(() => {
    const rows = Array.from(document.querySelectorAll('table tbody tr'));
    return rows
      .map((tr, idx) => {
        const cols = Array.from(tr.querySelectorAll('td')).map((td) => td.innerText.trim());
        if (cols.length < 2) return null;
        const textJoin = cols.join(' • ');
        const dateMatch = textJoin.match(/\d{2}\.\d{2}\.\d{4}|\d{4}-\d{2}-\d{2}/);
        const isUnread = /okunmad/i.test(textJoin) || tr.className.toLowerCase().includes('unread');
        return {
          id: `gib-${Date.now()}-${idx}`,
          source: 'GİB e-Tebligat',
          date: dateMatch ? dateMatch[0] : new Date().toISOString().split('T')[0],
          title: cols.slice(0, 3).filter(Boolean).join(' — ').slice(0, 180),
          status: isUnread ? 'okunmadi' : 'okundu',
        };
      })
      .filter(Boolean);
  });

  return {
    ok: true,
    awaitingLogin: false,
    companyId,
    notifications: scraped,
    message: `${companyName} için ${scraped.length} adet GİB e-Tebligat kaydı okundu.`,
  };
}

app.post('/api/gib/fetch-tebligat', async (req, res) => {
  try {
    const result = await openAndFetchGibTebligat(req.body || {});
    res.json(result);
  } catch (err) {
    res.status(500).json({ ok: false, error: err?.message || 'GİB bağlantısı başlatılamadı.' });
  }
});

// ============================================================================
// 4. SGK e-VİZİTE — RAPOR ONAYLAMA SAYFASINI AÇMA, ÇEKME VE ONAYLAMA
// NOT: SGK güvenlik kodu kullanıcı tarafından görünür pencerede elle girilir.
// ============================================================================
async function openAndFetchSgkVizite({ companyId, companyName, credentials = {} }) {
  const { chromium } = await getPlaywright();
  let session = activeSgkSessions.get(companyId);

  if (!session || session.page.isClosed()) {
    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext({ viewport: { width: 1280, height: 820 } });
    const page = await context.newPage();
    session = { browser, context, page, companyName };
    activeSgkSessions.set(companyId, session);
    browser.on('disconnected', () => activeSgkSessions.delete(companyId));

    await page.goto(OFFICIAL_PORTAL_URLS.SGK_EVIZITE, { waitUntil: 'domcontentloaded', timeout: 30000 });

    // SGK e-Vizite giriş alanlarını ön-doldur (güvenlik kodu elle girilir)
    if (credentials.sgkUser) {
      await page.locator('input[name="username"], input[id*="kullanici"]').first().fill(credentials.sgkUser).catch(() => {});
    }
    if (credentials.sgkWorkplaceCode) {
      await page.locator('input[name="isyeriKodu"], input[id*="isyeriKodu"]').first().fill(credentials.sgkWorkplaceCode).catch(() => {});
    }
    if (credentials.sgkSystemPass) {
      await page.locator('input[name="sistemSifresi"], input[id*="sistemSifre"]').first().fill(credentials.sgkSystemPass).catch(() => {});
    }
    if (credentials.sgkWorkplacePass) {
      await page.locator('input[name="isyeriSifresi"], input[id*="isyeriSifre"]').first().fill(credentials.sgkWorkplacePass).catch(() => {});
    }
  } else {
    await session.page.bringToFront();
  }

  const page = session.page;

  // Kullanıcının güvenlik kodunu girip SGK e-Vizite oturumunu açmasını bekle (en fazla 90 sn)
  let loggedIn = false;
  const deadline = Date.now() + 90_000;
  while (Date.now() < deadline && !page.isClosed()) {
    const hasMenu = await page.locator('text=/Rapor Arama|Çalışılmadığına Dair|Onaylanmamış|Çıkış/i').first().isVisible().catch(() => false);
    if (hasMenu) {
      loggedIn = true;
      break;
    }
    await page.waitForTimeout(1000);
  }

  if (!loggedIn) {
    return {
      ok: true,
      awaitingLogin: true,
      companyId,
      reports: [],
      message: `${companyName} için SGK e-Vizite sayfası açıldı. Güvenlik kodunu girip oturum açtıktan sonra "SGK Rapor Çek" veya doğrudan açık pencereden onay yapabilirsiniz.`,
    };
  }

  // Rapor onaylama listesine yönlendir
  await page.locator('text=/Tarihe Göre Rapor Arama|Rapor Arama|Onaylanmamış/i').first().click().catch(() => {});
  await page.waitForTimeout(2000);

  const reports = await page.evaluate(() => {
    const rows = Array.from(document.querySelectorAll('table tbody tr'));
    return rows
      .map((tr, idx) => {
        const cols = Array.from(tr.querySelectorAll('td')).map((td) => td.innerText.trim());
        if (cols.length < 4) return null;
        const allText = cols.join(' ');
        const dates = allText.match(/\d{2}\.\d{2}\.\d{4}/g) || [];
        return {
          id: `sgk-${Date.now()}-${idx}`,
          sgkRowIndex: idx,
          employeeName: cols[1] || cols[0] || `Sigortalı #${idx + 1}`,
          type: cols[2] || 'SGK İstirahat Raporu',
          startDate: dates[0] || '-',
          endDate: dates[1] || dates[0] || '-',
          days: Number((allText.match(/(\d+)\s*gün/i) || [])[1]) || 1,
          status: /onaylandı/i.test(allText) ? 'onaylandi' : 'onay_bekliyor',
        };
      })
      .filter(Boolean);
  });

  return {
    ok: true,
    awaitingLogin: false,
    companyId,
    reports,
    message: `${companyName} için SGK e-Vizite açıldı ve ${reports.length} rapor listelendi.`,
  };
}

app.post('/api/sgk/open-vizite', async (req, res) => {
  try {
    const result = await openAndFetchSgkVizite(req.body || {});
    res.json(result);
  } catch (err) {
    res.status(500).json({ ok: false, error: err?.message || 'SGK e-Vizite açılamadı.' });
  }
});

app.post('/api/sgk/approve-report', async (req, res) => {
  try {
    const { companyId, employeeName, approvalType = 'calismadi' } = req.body || {};
    const session = activeSgkSessions.get(companyId);
    if (!session || session.page.isClosed()) {
      return res.status(409).json({
        ok: false,
        needsLogin: true,
        error: 'Bu firma için açık SGK e-Vizite oturumu bulunamadı. Önce "SGK Rapor Sayfasını Aç" butonuna tıklayıp giriş yapın.',
      });
    }

    const page = session.page;
    await page.bringToFront();

    // Kullanıcı oturumu açık olan SGK tablosunda ilgili personelin satırını bul ve onay butonunu tetikle
    const targetRow = employeeName
      ? page.locator('table tbody tr', { hasText: employeeName }).first()
      : page.locator('table tbody tr').first();

    const rowVisible = await targetRow.isVisible().catch(() => false);
    if (!rowVisible) {
      return res.json({
        ok: true,
        manualConfirmNeeded: true,
        message: 'SGK e-Vizite penceresi öne getirildi; ilgili raporu tablodan seçip onaylayabilirsiniz.',
      });
    }

    // İlgili satırdaki "Çalışmadı" / "Onayla" kontrolünü işaretle ve pencereyi öne getir
    const radioText = approvalType === 'calisti' ? /Çalıştı/i : /Çalışmadı/i;
    await targetRow.locator('input[type="checkbox"]').first().check().catch(() => {});
    await targetRow.locator(`text=${radioText}`).first().click().catch(() => {});
    await page.locator('button:has-text("Onayla"), input[value*="Onayla"]').first().scrollIntoViewIfNeeded().catch(() => {});

    res.json({
      ok: true,
      approvedInUi: true,
      message: `${employeeName || 'Rapor'} için SGK e-Vizite ekranında "${approvalType === 'calisti' ? 'Çalıştı' : 'Çalışmadı'}" seçimi hazırlandı; açık SGK penceresinde son onayı tamamlayabilirsiniz.`,
    });
  } catch (err) {
    res.status(500).json({ ok: false, error: err?.message || 'SGK rapor onaylama sırasında hata oluştu.' });
  }
});

// ============================================================================
// 5. TOPLU e-MÜKELLEF TARAMA (SEÇİLİ FİRMALAR)
// ============================================================================
app.post('/api/emukellef/scan', async (req, res) => {
  try {
    const companies = Array.isArray(req.body?.companies) ? req.body.companies : [];
    const results = [];
    for (const comp of companies) {
      const gibRes = activeGibSessions.has(comp.id)
        ? await openAndFetchGibTebligat({
            companyId: comp.id,
            companyName: comp.name,
            vkn: comp.vkn,
            credentials: comp.credentials,
          })
        : { notifications: [], awaitingLogin: true };

      const sgkRes = activeSgkSessions.has(comp.id)
        ? await openAndFetchSgkVizite({
            companyId: comp.id,
            companyName: comp.name,
            credentials: comp.credentials,
          })
        : { reports: [], awaitingLogin: true };

      results.push({
        companyId: comp.id,
        notifications: gibRes.notifications || [],
        reports: sgkRes.reports || [],
        gibConnected: !gibRes.awaitingLogin,
        sgkConnected: !sgkRes.awaitingLogin,
      });
    }
    res.json({ ok: true, results });
  } catch (err) {
    res.status(500).json({ ok: false, error: err?.message || 'Toplu tarama başarısız.' });
  }
});

app.listen(PORT, HOST, () => {
  console.log(`Defterify Yerel Köprü Servisi çalışıyor: http://${HOST}:${PORT}`);
  console.log('GİB ve SGK güvenlik kodları (CAPTCHA) açılan görünür tarayıcıda kullanıcı tarafından girilir.');
});
