import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Home,
  BookOpen,
  PlusCircle,
  BarChart3,
  Settings,
  Camera,
  Upload,
  Download,
  Trash2,
  Edit3,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  ChevronDown,
  Search,
  FileText,
  Scale,
  TrendingUp,
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  X,
  Plus,
  RefreshCw,
  Sparkles,
  FolderTree,
  Check,
  ArrowLeft,
  Calendar,
  Users,
  Clock,
  Percent,
  FileCheck,
  Lightbulb,
  Building2,
  PieChart as PieChartIcon,
  BarChart2,
  Activity,
  Package,
  Factory,
  Layers,
  Moon,
  Sun,
  ArrowRightLeft,
  Lock,
  Unlock,
  AlertTriangle,
  Printer,
  FileSpreadsheet
} from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid
} from 'recharts';

// ============================================================================
// HATA YAKALAMA BİLEŞENİ (BEYAZ EKRAN KORUMASI)
// ============================================================================
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, errorMessage: error?.message || 'Beklenmeyen bir hata oluştu.' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 font-sans">
          <div className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-xl border border-rose-200 space-y-3 text-center">
            <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h2 className="text-base font-bold text-slate-900">Bir Hata Oluştu</h2>
            <p className="text-xs text-slate-600 leading-relaxed">{this.state.errorMessage}</p>
            <button
              onClick={() => window.location.reload()}
              className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold"
            >
              Uygulamayı Yenile
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// ============================================================================
// VARSAYILAN TEK DÜZEN HESAP PLANI (TDHP)
// ============================================================================
const DEFAULT_ACCOUNTS = [
  // 1 - DÖNEN VARLIKLAR
  { code: '100', name: 'Kasa', type: 'aktif', isMain: true },
  { code: '100.01', name: 'TL Nakit Kasa', type: 'aktif', isMain: false },
  { code: '101', name: 'Alınan Çekler', type: 'aktif', isMain: true },
  { code: '101.01', name: 'Portföydeki Çekler', type: 'aktif', isMain: false },
  { code: '102', name: 'Bankalar', type: 'aktif', isMain: true },
  { code: '102.01', name: 'Vadesiz Banka Hesabı', type: 'aktif', isMain: false },
  { code: '102.02', name: 'Vadeli / Birikim Hesabı', type: 'aktif', isMain: false },
  { code: '103', name: 'Verilen Çekler ve Ödeme Emirleri (-)', type: 'aktif', isMain: true },
  { code: '103.01', name: 'Verilen Çekler', type: 'aktif', isMain: false },
  { code: '110', name: 'Hisse Senetleri ve Fonlar', type: 'aktif', isMain: true },
  { code: '110.01', name: 'Yatırım Fonları & Altın', type: 'aktif', isMain: false },
  { code: '120', name: 'Alıcılar', type: 'aktif', isMain: true },
  { code: '120.01', name: 'Müşteri A (Cari)', type: 'aktif', isMain: false },
  { code: '120.02', name: 'Müşteri B (Cari)', type: 'aktif', isMain: false },
  { code: '136', name: 'Diğer Çeşitli Alacaklar', type: 'aktif', isMain: true },
  { code: '136.01', name: 'Kişisel Verilen Borçlar', type: 'aktif', isMain: false },
  { code: '150', name: 'İlk Madde ve Malzeme', type: 'aktif', isMain: true },
  { code: '150.01', name: 'Hammadde Stoğu', type: 'aktif', isMain: false },
  { code: '152', name: 'Mamuller', type: 'aktif', isMain: true },
  { code: '152.01', name: 'Üretilen Mamuller', type: 'aktif', isMain: false },
  { code: '153', name: 'Ticari Mallar', type: 'aktif', isMain: true },
  { code: '153.01', name: 'Ticari Mal Stoğu', type: 'aktif', isMain: false },
  { code: '190', name: 'Devreden KDV', type: 'aktif', isMain: true },
  { code: '190.01', name: 'Devreden KDV', type: 'aktif', isMain: false },
  { code: '191', name: 'İndirilecek KDV', type: 'aktif', isMain: true },
  { code: '191.01', name: 'İndirilecek KDV', type: 'aktif', isMain: false },

  // 2 - DURAN VARLIKLAR
  { code: '254', name: 'Taşıtlar', type: 'aktif', isMain: true },
  { code: '254.01', name: 'Binek Otomobil / Araç', type: 'aktif', isMain: false },
  { code: '255', name: 'Demirbaşlar', type: 'aktif', isMain: true },
  { code: '255.01', name: 'Bilgisayar ve Elektronik Eşya', type: 'aktif', isMain: false },

  // 3 - KISA VADELİ YABANCI KAYNAKLAR
  { code: '300', name: 'Banka Kredileri', type: 'pasif', isMain: true },
  { code: '300.01', name: 'İhtiyaç Kredisi (Kısa Vadeli)', type: 'pasif', isMain: false },
  { code: '309', name: 'Diğer Mali Borçlar (Kredi Kartları)', type: 'pasif', isMain: true },
  { code: '309.01', name: 'Ana Kredi Kartı', type: 'pasif', isMain: false },
  { code: '309.02', name: 'Yedek Kredi Kartı', type: 'pasif', isMain: false },
  { code: '320', name: 'Satıcılar', type: 'pasif', isMain: true },
  { code: '320.01', name: 'Tedarikçi A (Cari)', type: 'pasif', isMain: false },
  { code: '320.02', name: 'Tedarikçi B (Cari)', type: 'pasif', isMain: false },
  { code: '360', name: 'Ödenecek Vergi ve Fonlar', type: 'pasif', isMain: true },
  { code: '360.01', name: 'Ödenecek KDV', type: 'pasif', isMain: false },
  { code: '391', name: 'Hesaplanan KDV', type: 'pasif', isMain: true },
  { code: '391.01', name: 'Hesaplanan KDV', type: 'pasif', isMain: false },

  // 4 - UZUN VADELİ YABANCI KAYNAKLAR
  { code: '400', name: 'Banka Kredileri (Uzun Vadeli)', type: 'pasif', isMain: true },
  { code: '400.01', name: 'Konut / Taşıt Kredisi (U.V.)', type: 'pasif', isMain: false },

  // 5 - ÖZ KAYNAKLAR
  { code: '500', name: 'Sermaye / Net Varlık', type: 'pasif', isMain: true },
  { code: '500.01', name: 'Başlangıç Öz Sermayesi', type: 'pasif', isMain: false },
  { code: '590', name: 'Dönem Net Kârı', type: 'pasif', isMain: true },
  { code: '590.01', name: 'Dönem Net Kârı', type: 'pasif', isMain: false },
  { code: '591', name: 'Dönem Net Zararı (-)', type: 'pasif', isMain: true },
  { code: '591.01', name: 'Dönem Net Zararı', type: 'pasif', isMain: false },

  // 6 - GELİR TABLOSU HESAPLARI
  { code: '600', name: 'Yurtiçi Satışlar / Gelirler', type: 'gelir', isMain: true },
  { code: '600.01', name: 'Maaş ve Ücret Gelirleri', type: 'gelir', isMain: false },
  { code: '600.02', name: 'Danışmanlık ve Hizmet Gelirleri', type: 'gelir', isMain: false },
  { code: '620', name: 'Satılan Mamuller Maliyeti (-)', type: 'gider', isMain: true },
  { code: '620.01', name: 'Satılan Mamul Maliyeti (SMM)', type: 'gider', isMain: false },
  { code: '621', name: 'Satılan Ticari Mallar Maliyeti (-)', type: 'gider', isMain: true },
  { code: '621.01', name: 'Satılan Ticari Mal Maliyeti (SMM)', type: 'gider', isMain: false },
  { code: '632', name: 'Genel Yönetim Giderleri (-)', type: 'gider', isMain: true },
  { code: '632.01', name: 'Genel Yönetim Giderleri (Yansıtma)', type: 'gider', isMain: false },
  { code: '642', name: 'Faiz ve Yatırım Gelirleri', type: 'gelir', isMain: true },
  { code: '642.01', name: 'Fon / Mevduat Getirileri', type: 'gelir', isMain: false },
  { code: '649', name: 'Diğer Olağan Gelirler', type: 'gelir', isMain: true },
  { code: '649.01', name: 'Kira ve Ek Gelirler', type: 'gelir', isMain: false },
  { code: '660', name: 'Kısa Vadeli Borçlanma Giderleri (-)', type: 'gider', isMain: true },
  { code: '660.01', name: 'Finansman Giderleri (Yansıtma)', type: 'gider', isMain: false },
  { code: '690', name: 'Dönem Kârı veya Zararı', type: 'gelir', isMain: true },
  { code: '690.01', name: 'Dönem Kârı veya Zararı', type: 'gelir', isMain: false },

  // 7 - MALİYET / GİDER HESAPLARI
  { code: '710', name: 'Direkt İlk Madde ve Malzeme Giderleri', type: 'gider', isMain: true },
  { code: '710.01', name: 'Üretim Hammadde Giderleri', type: 'gider', isMain: false },
  { code: '770', name: 'Genel Yönetim ve Yaşam Giderleri', type: 'gider', isMain: true },
  { code: '770.01', name: 'Market ve Gıda Giderleri', type: 'gider', isMain: false },
  { code: '770.02', name: 'Kira ve Aidat Giderleri', type: 'gider', isMain: false },
  { code: '770.03', name: 'Elektrik, Su, Doğalgaz, İnternet', type: 'gider', isMain: false },
  { code: '770.04', name: 'Ulaşım ve Akaryakıt Giderleri', type: 'gider', isMain: false },
  { code: '770.05', name: 'Yeme-İçme ve Sosyal Yaşam', type: 'gider', isMain: false },
  { code: '770.06', name: 'Sağlık ve Giyim Giderleri', type: 'gider', isMain: false },
  { code: '770.07', name: 'Eğitim, Yazılım ve Abonelikler', type: 'gider', isMain: false },
  { code: '771', name: 'Genel Yönetim Giderleri Yansıtma Hesabı', type: 'gider', isMain: true },
  { code: '771.01', name: 'GYG Yansıtma Hesabı', type: 'gider', isMain: false },
  { code: '780', name: 'Finansman Giderleri', type: 'gider', isMain: true },
  { code: '780.01', name: 'Kredi ve Kart Faiz / Masrafları', type: 'gider', isMain: false },
  { code: '781', name: 'Finansman Giderleri Yansıtma Hesabı', type: 'gider', isMain: true },
  { code: '781.01', name: 'Finansman Giderleri Yansıtma', type: 'gider', isMain: false },
];

// ============================================================================
// SAYFA BAZLI İNTERAKTİF İPUCU VE TDHP REHBERİ VERİLERİ
// ============================================================================
const PAGE_HINTS = {
  dashboard: {
    title: 'Özet (Ana Ekran)',
    summary: 'Finansal durumunuzun tek bakışta fotoğrafıdır.',
    steps: [
      'Net Varlık (Öz Kaynaklar): Tüm varlıklarınızdan (nakit, banka, yatırım, alacak) tüm borçlarınızı çıkardığınızda elinizde kalan gerçek servetinizdir.',
      'Tahmini Ödenecek KDV: Kestiğiniz faturalardaki 391 Hesaplanan KDV ile harcamalarınızdaki 191 İndirilecek KDV arasındaki farkı gösterir.',
      'Alt kısımdaki kısayollara dokunarak Mizan, Bilanço, Cari, Vade ve Çek raporlarına tek tıkla geçebilirsiniz.',
    ],
  },
  vouchers: {
    title: 'Yevmiye Defteri (Fiş Listesi)',
    summary: 'Yaptığınız tüm gelir, gider, tahsilat ve borç kayıtlarının kronolojik listesidir.',
    steps: [
      'Herhangi bir fiş kartına dokunarak içindeki borç/alacak satırlarını, vade ve çek detaylarını açabilirsiniz.',
      'Fiş içindeki bir hesap satırına tıklarsanız doğrudan o hesabın Muavin (ekstre) dökümüne gidersiniz.',
      'Açılan fişin altındaki Düzenle veya Sil butonlarıyla kaydı güncelleyebilirsiniz.',
    ],
  },
  entry: {
    title: 'Yeni Yevmiye Fişi',
    summary: 'Muhasebenin temel kuralı: Her işlemde Toplam Borç, Toplam Alacağa eşit olmalıdır.',
    steps: [
      'Hızlı Şablonlar: Market, Maaş, Kart Ödeme, Satış (120+391) veya Alış (320+191) şablonlarıyla doğru hesapları tek tıkla getirebilirsiniz.',
      'Vade ve Çek: 1, 2, 3 veya 4 ile başlayan bir hesap seçtiğinizde vade tarihi; 101 veya 103 seçtiğinizde çek no ve banka alanları otomatik açılır.',
      'Farkı Kapat: Borç ve alacak tutmazsa alttaki sarı "Farkı Kapat" tuşu eksik kalan tutarı karşı tarafa otomatik tamamlar.',
    ],
  },
  'reports:mizan': {
    title: 'Mizan Raporu',
    summary: 'Seçili tarih aralığında hareket gören tüm hesapların toplam borç, alacak ve kalan bakiye özetidir.',
    steps: [
      'Muavin Detay (ör. 102.01) veya 3 Haneli Ana Hesap (ör. 102) görünümü arasında geçiş yapabilirsiniz.',
      'En altta "DENK ✓" yazması, tüm defter kayıtlarınızın matematiksel olarak hatasız olduğunu doğrular.',
      'Herhangi bir hesap satırına dokunarak o hesabın tek tek hareketlerini (Muavin) inceleyebilirsiniz.',
    ],
  },
  'reports:muavin': {
    title: 'Muavin Defter (Hesap Ekstresi)',
    summary: 'Seçtiğiniz tek bir hesabın tarih sırasına göre tüm giriş-çıkışları ve yürüyen bakiyesidir.',
    steps: [
      'Üstteki listeden banka, kasa, müşteri (120), satıcı (320) veya herhangi bir gider hesabını seçin.',
      'Her işlemden sonra hesabın bakiyesinin nasıl değiştiğini satır satır görebilirsiniz.',
      'Sağ üstteki CSV butonuna basarak ekstreyi Excel uyumlu dosya olarak indirebilirsiniz.',
    ],
  },
  'reports:bilanco': {
    title: 'Bilanço (Varlık ve Kaynak Tablosu)',
    summary: 'Belirli bir tarihteki tüm varlıklarınızı (Aktif) ve bu varlıkların kaynağını (Borçlar + Öz Kaynaklar / Pasif) gösterir.',
    steps: [
      'Aktif (1 ve 2 grupları) sahip olduklarınızı; Pasif (3, 4 ve 5 grupları) borçlarınızı ve net sermayenizi listeler.',
      'Dönem içindeki kâr veya zararınız 590/591 satırına otomatik eklenir, böylece Aktif = Pasif dengesi her an tutar.',
    ],
  },
  'reports:gelir': {
    title: 'Gelir Tablosu',
    summary: 'Seçili dönemde ne kadar gelir elde ettiğinizi, ne kadar gider yaptığınızı ve net kâr/tasarrufunuzu gösterir.',
    steps: [
      '6xx hesapları gelirlerinizi, 7xx hesapları yaşam/faaliyet ve finansman giderlerinizi toplar.',
      'Sistem 7xx giderlerini otomatik yansıtarak dönem sonu kapanışı beklemeden anlık Net Kâr ve Tasarruf Oranını hesaplar.',
    ],
  },
  'reports:nakit': {
    title: 'Nakit Akış Tablosu',
    summary: 'Kâğıt üzerindeki kâr yerine, 100 Kasa ve 102 Banka hesaplarınıza gerçekten giren ve çıkan nakit parayı gösterir.',
    steps: [
      'Kredi kartı harcamaları nakit çıkışı sayılmaz; ancak kart borcunu bankadan ödediğinizde nakit çıkışı olarak yansır.',
      'Akışlar 3 gruba ayrılır: Günlük Yaşam (İşletme), Yatırım (Fon/Altın/Araç) ve Finansman (Kredi/Sermaye).',
    ],
  },
  'reports:cari': {
    title: 'Cari Hesaplar Takibi (120 & 320)',
    summary: 'Müşterilerden olan alacaklarınızı (120 Alıcılar) ve tedarikçilere olan borçlarınızı (320 Satıcılar) tek ekranda toplar.',
    steps: [
      'Her bir cari kartın üzerine dokunarak o müşteri veya satıcının tüm fatura ve tahsilat/ödeme ekstresini (Muavin) açabilirsiniz.',
      'Yeni müşteri veya tedarikçi eklemek için Hesaplar sekmesinden 120.03 veya 320.03 gibi alt hesap açmanız yeterlidir.',
    ],
  },
  'reports:vade': {
    title: 'Vade Takibi',
    summary: '1, 2, 3 ve 4 ile başlayan hesaplarda vade tarihi girilmiş tüm alacak ve borçların zaman çizelgesidir.',
    steps: [
      'Geciken, 7 gün içinde vadesi dolacak (Yaklaşan) ve İleri vadeli kayıtları üstteki filtrelerle ayırabilirsiniz.',
      'Yeşil tutarlar alacak/varlık (1-2), kırmızı tutarlar ise borç/ödeme (3-4) kalemlerini temsil eder.',
    ],
  },
  'reports:cek': {
    title: 'Çek Takibi (101 & 103)',
    summary: 'Portföyünüzdeki alınan çekleri (101) ve keşide ettiğiniz verilen çekleri (103) seri no, banka ve vade gününe göre listeler.',
    steps: [
      'Fiş girerken 101 veya 103 hesabı seçtiğinizde açılan Çek Seri No, Banka ve Vade alanlarını doldurmanız yeterlidir.',
      'Vadesi yaklaşan veya geçen çekler renkli etiketlerle otomatik vurgulanır.',
    ],
  },
  'reports:grafik': {
    title: 'Grafik Raporlar (Pasta & Çubuk)',
    summary: 'Seçtiğiniz tarih aralığındaki gelir, gider ve hesap hareketlerini görsel grafiklerle analiz etmenizi sağlar.',
    steps: [
      'Gelir, Gider, Gelir vs Gider veya Özel Hesap Aralığı (örn. 770.01 - 770.07) filtrelerini kullanabilirsiniz.',
      'İstediğiniz hesapları tek tek işaretleyip Pasta Grafik veya Çubuk Grafik görünümünde karşılaştırabilirsiniz.',
    ],
  },
  'reports:analiz': {
    title: 'Mali Tablo & Oran Analizi',
    summary: 'Bilanço ve Gelir Tablosu verilerinizden profesyonel finansal oranları (Likidite, Kaldıraç, Kârlılık) hesaplar ve işletmeye özel tavsiyeler üretir.',
    steps: [
      'Cari Oran ve Nakit Oran kısa vadeli borç ödeme gücünüzü ölçer.',
      'En alttaki Akıllı Tavsiyeler bölümü verilerinizdeki riskleri ve fırsatları sade Türkçe ile özetler.',
    ],
  },
  'reports:stok': {
    title: 'Stok Takibi, Envanter & Üretim (BOM)',
    summary: 'Hammadde (150), Ticari Mal (153) ve Mamul (152) stoklarınızı FIFO, LIFO veya Ağırlıklı Ortalama yöntemleriyle takip eder.',
    steps: [
      'Stok alış/satış işlemlerinde Satılan Malın Maliyeti (620/621 SMM) otomatik hesaplanır ve istenirse yevmiyeye işlenir.',
      'Üretim & Reçete (Ürün Ağacı) bölümünde bir mamulün hammadde reçetesini yazıp üretim yaptığınızda hammaddeler otomatik düşer, birim maliyet ve birim kâr hesaplanır.',
    ],
  },
  'reports:donem': {
    title: 'Dönem Sonu & KDV Tahakkuku',
    summary: 'Ay sonu KDV tahakkuku, gelir/gider hesaplarının 690 üzerinden bilançoya virmanı, kapanış fişi ve yeni yıl açılış fişini tek tıkla oluşturur.',
    steps: [
      'Ay Sonu KDV Tahakkuku: 391, 191 ve 190 hesaplarını mahsuplaştırıp 360.01 Ödenecek KDV veya 190 Devreden KDV kaydını keser.',
      'Dönem Sonu Virman → Kapanış Fişi → Açılış Fişi sırasıyla tüm yıl sonu muhasebe kapanışını otomatik tamamlayabilirsiniz.',
    ],
  },
  settings: {
    title: 'Hesap Planı, Firma & Yedekleme',
    summary: 'Birden fazla firma yönetebilir, yeni TDHP hesap kodları açabilir ve verilerinizi JSON olarak yedekleyebilirsiniz.',
    steps: [
      'Firma Yönetimi: Kişisel bütçeniz, şahıs şirketiniz veya farklı işletmeleriniz için ayrı defterler açıp aralarında anında geçiş yapabilirsiniz.',
      'Hesap Ekle: 770.08, 120.03, 320.03 gibi kendi alt hesaplarınızı dilediğiniz gibi tanımlayabilirsiniz.',
      'Kaydet / Yükle (JSON): Aktif firmanızın tüm hesap ve fişlerini dosya olarak indirip başka bir telefonda yükleyebilirsiniz.',
    ],
  },
};

const TDHP_GUIDE_ITEMS = [
  { group: '1 - Dönen Varlıklar', rule: 'Artınca BORÇ, azalınca ALACAK yazılır.', examples: '100 Kasa, 101 Alınan Çek, 102 Banka, 103 Verilen Çek (-), 120 Alıcılar, 191 İndirilecek KDV' },
  { group: '2 - Duran Varlıklar', rule: 'Artınca BORÇ, azalınca ALACAK yazılır.', examples: '254 Taşıtlar, 255 Demirbaşlar (Bilgisayar, telefon, ekipman)' },
  { group: '3 & 4 - Borçlar (Kaynaklar)', rule: 'Borç artınca ALACAK, ödenince BORÇ yazılır.', examples: '300 Krediler, 309 Kredi Kartları, 320 Satıcılar, 391 Hesaplanan KDV, 400 U.V. Krediler' },
  { group: '5 - Öz Kaynaklar', rule: 'Artınca ALACAK yazılır (Net Varlık).', examples: '500 Sermaye (Açılış net varlığınız), 590 Dönem Net Kârı' },
  { group: '6 - Gelir Hesapları', rule: 'Gelir doğduğunda daima ALACAK yazılır.', examples: '600 Maaş / Satış Gelirleri, 642 Faiz ve Fon Getirileri, 649 Kira Geliri' },
  { group: '7 - Gider Hesapları', rule: 'Harcama yapıldığında daima BORÇ yazılır.', examples: '770 Market, Kira, Fatura, Ulaşım Giderleri, 780 Kredi/Kart Faiz Giderleri' },
];

// ============================================================================
// ÖRNEK BAŞLANGIÇ YEVMİYE FİŞLERİ (UYGULAMA AÇILDIĞINDA RAPORLARI GÖSTERMEK İÇİN)
// ============================================================================
const getCurrentMonthPrefix = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  return `${y}-${m}`;
};

const createSampleVouchers = () => {
  const ym = getCurrentMonthPrefix();
  return [
    {
      id: 'v-1',
      voucherNo: 1,
      date: `${ym}-01`,
      type: 'Açılış',
      description: 'Dönem başı varlık ve borç açılış kaydı',
      lines: [
        { id: 'l-1', accountCode: '100.01', description: 'Nakit başlangıç', debit: 4500, credit: 0 },
        { id: 'l-2', accountCode: '102.01', description: 'Vadesiz banka bakiyesi', debit: 48500, credit: 0 },
        { id: 'l-3', accountCode: '110.01', description: 'Mevcut yatırım fonları', debit: 65000, credit: 0 },
        { id: 'l-4', accountCode: '255.01', description: 'Dizüstü bilgisayar', debit: 32000, credit: 0 },
        { id: 'l-5', accountCode: '309.01', description: 'Devreden kredi kartı borcu', debit: 0, credit: 12000 },
        { id: 'l-6', accountCode: '500.01', description: 'Net başlangıç öz sermayesi', debit: 0, credit: 138000 },
      ],
    },
    {
      id: 'v-2',
      voucherNo: 2,
      date: `${ym}-02`,
      type: 'Tahsil',
      description: 'Aylık maaş ödemesi tahsilatı',
      lines: [
        { id: 'l-7', accountCode: '102.01', description: 'Bankaya yatan net maaş', debit: 72000, credit: 0 },
        { id: 'l-8', accountCode: '600.01', description: 'Aylık maaş geliri', debit: 0, credit: 72000 },
      ],
    },
    {
      id: 'v-3',
      voucherNo: 3,
      date: `${ym}-03`,
      type: 'Tediye',
      description: 'Ev kirası ve site aidatı ödemesi',
      lines: [
        { id: 'l-9', accountCode: '770.02', description: 'Aylık kira ve aidat', debit: 22500, credit: 0 },
        { id: 'l-10', accountCode: '102.01', description: 'EFT ile kira ödemesi', debit: 0, credit: 22500 },
      ],
    },
    {
      id: 'v-4',
      voucherNo: 4,
      date: `${ym}-05`,
      type: 'Mahsup',
      description: 'Haftalık market alışverişi (Kredi Kartı)',
      lines: [
        { id: 'l-11', accountCode: '770.01', description: 'Migros gıda ve temizlik', debit: 3450, credit: 0 },
        { id: 'l-12', accountCode: '309.01', description: 'Ana kredi kartı harcaması', debit: 0, credit: 3450 },
      ],
    },
    {
      id: 'v-5',
      voucherNo: 5,
      date: `${ym}-07`,
      type: 'Tediye',
      description: 'Kredi kartı ekstre ödemesi',
      lines: [
        { id: 'l-13', accountCode: '309.01', description: 'Geçen dönem ekstre kapatma', debit: 12000, credit: 0 },
        { id: 'l-14', accountCode: '102.01', description: 'Bankadan kart ödemesi', debit: 0, credit: 12000 },
      ],
    },
    {
      id: 'v-6',
      voucherNo: 6,
      date: `${ym}-08`,
      type: 'Tediye',
      description: 'Elektrik, doğalgaz ve internet faturaları',
      lines: [
        { id: 'l-15', accountCode: '770.03', description: 'Aylık ev faturaları', debit: 2850, credit: 0 },
        { id: 'l-16', accountCode: '102.01', description: 'Otomatik fatura ödemesi', debit: 0, credit: 2850 },
      ],
    },
    {
      id: 'v-7',
      voucherNo: 7,
      date: `${ym}-09`,
      type: 'Mahsup',
      description: 'Yatırım fonu alımı',
      lines: [
        { id: 'l-17', accountCode: '110.01', description: 'Aylık düzenli fon alımı', debit: 15000, credit: 0 },
        { id: 'l-18', accountCode: '102.01', description: 'Bankadan fon alımı', debit: 0, credit: 15000 },
      ],
    },
    {
      id: 'v-8',
      voucherNo: 8,
      date: `${ym}-09`,
      type: 'Mahsup',
      description: 'Danışmanlık hizmet satışı (Vadeli + KDV)',
      lines: [
        { id: 'l-19', accountCode: '120.01', description: 'Müşteri A fatura alacağı', debit: 24000, credit: 0, dueDate: `${ym}-25` },
        { id: 'l-20', accountCode: '600.02', description: 'Danışmanlık geliri', debit: 0, credit: 20000 },
        { id: 'l-21', accountCode: '391.01', description: '%20 Hesaplanan KDV', debit: 0, credit: 4000 },
      ],
    },
    {
      id: 'v-9',
      voucherNo: 9,
      date: `${ym}-10`,
      type: 'Mahsup',
      description: 'Tedarikçi ofis/malzeme alımı (Vadeli + KDV)',
      lines: [
        { id: 'l-22', accountCode: '770.07', description: 'Yazılım ve eğitim alımı', debit: 10000, credit: 0 },
        { id: 'l-23', accountCode: '191.01', description: '%20 İndirilecek KDV', debit: 2000, credit: 0 },
        { id: 'l-24', accountCode: '320.01', description: 'Tedarikçi A vadeli borç', debit: 0, credit: 12000, dueDate: `${ym}-28` },
      ],
    },
    {
      id: 'v-10',
      voucherNo: 10,
      date: `${ym}-10`,
      type: 'Mahsup',
      description: 'Müşteri A alacağına karşılık çek tahsilatı',
      lines: [
        { id: 'l-25', accountCode: '101.01', description: 'Müşteri A çeki', debit: 10000, credit: 0, dueDate: `${ym}-30`, checkNo: 'CK-2026-001', checkBank: 'Garanti BBVA' },
        { id: 'l-26', accountCode: '120.01', description: 'Müşteri A cari mahsup', debit: 0, credit: 10000 },
      ],
    },
    {
      id: 'v-11',
      voucherNo: 11,
      date: `${ym}-10`,
      type: 'Mahsup',
      description: 'Tedarikçi A borcuna karşılık çek keşidesi',
      lines: [
        { id: 'l-27', accountCode: '320.01', description: 'Tedarikçi A cari mahsup', debit: 6000, credit: 0 },
        { id: 'l-28', accountCode: '103.01', description: 'Tedarikçi A verilen çek', debit: 0, credit: 6000, dueDate: `${ym}-22`, checkNo: 'VC-2026-014', checkBank: 'İş Bankası' },
      ],
    },
  ];
};

// ============================================================================
// YARDIMCI FONKSİYONLAR
// ============================================================================
const formatCurrency = (val) => {
  const num = Number(val) || 0;
  return new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num);
};

const inferAccountType = (code) => {
  if (!code) return 'aktif';
  const first = code.trim()[0];
  if (first === '1' || first === '2') return 'aktif';
  if (first === '3' || first === '4' || first === '5') return 'pasif';
  if (first === '6') return 'gelir';
  if (first === '7') return 'gider';
  return 'aktif';
};

const getGroupTitle = (digit) => {
  switch (digit) {
    case '1': return '1 - Dönen Varlıklar';
    case '2': return '2 - Duran Varlıklar';
    case '3': return '3 - Kısa Vadeli Yabancı Kaynaklar';
    case '4': return '4 - Uzun Vadeli Yabancı Kaynaklar';
    case '5': return '5 - Öz Kaynaklar';
    case '6': return '6 - Gelir Tablosu Hesapları';
    case '7': return '7 - Maliyet / Gider Hesapları';
    default: return 'Diğer Hesaplar';
  }
};

const STORAGE_KEYS = {
  ACCOUNTS: 'tdhp_personal_accounts_v1',
  VOUCHERS: 'tdhp_personal_vouchers_v1',
  COMPANIES: 'tdhp_personal_companies_v1',
  ACTIVE_COMPANY: 'tdhp_personal_active_company_v1',
  DARK_MODE: 'tdhp_personal_dark_mode_v1',
};

const ensureCoreAccounts = (accList) => {
  if (!Array.isArray(accList) || accList.length === 0) return DEFAULT_ACCOUNTS;
  const existingCodes = new Set(accList.map((a) => a.code));
  const coreCodes = [
    '101', '101.01', '103', '103.01', '120', '120.01',
    '150', '150.01', '152', '152.01', '153', '153.01',
    '190', '190.01', '191', '191.01',
    '320', '320.01', '360', '360.01', '391', '391.01',
    '590', '590.01', '591', '591.01',
    '620', '620.01', '621', '621.01', '632', '632.01', '660', '660.01', '690', '690.01',
    '710', '710.01', '771', '771.01', '781', '781.01',
  ];
  const missingCore = DEFAULT_ACCOUNTS.filter(
    (d) => coreCodes.includes(d.code) && !existingCodes.has(d.code)
  );
  return missingCore.length > 0 ? [...accList, ...missingCore] : accList;
};

// ============================================================================
// STOK, ENVANTER YÖNTEMLERİ (FIFO / LIFO / AVG) VE ÜRETİM (BOM) MOTORU
// ============================================================================
const createSampleInventory = () => {
  const ym = getCurrentMonthPrefix();
  return {
    valuationMethod: 'FIFO', // FIFO | LIFO | AVG
    items: [
      { id: 'st-1', code: 'HM-001', name: 'Çekirdek Kahve (Hammadde)', category: 'hammadde', accountCode: '150.01', unit: 'kg', salePrice: 0, minStock: 10 },
      { id: 'st-2', code: 'HM-002', name: 'Ambalaj Paketi (250g)', category: 'hammadde', accountCode: '150.01', unit: 'adet', salePrice: 0, minStock: 50 },
      { id: 'st-3', code: 'MM-001', name: 'Kavrulmuş Özel Kahve 250g', category: 'mamul', accountCode: '152.01', unit: 'paket', salePrice: 340, minStock: 15 },
      { id: 'st-4', code: 'TM-001', name: 'Seramik Kupa (Ticari Mal)', category: 'ticari', accountCode: '153.01', unit: 'adet', salePrice: 220, minStock: 10 },
    ],
    movements: [
      { id: 'mv-1', itemId: 'st-1', date: `${ym}-01`, type: 'in', qty: 40, unitCost: 380, unitPrice: 0, note: 'İlk parti kahve alımı' },
      { id: 'mv-2', itemId: 'st-1', date: `${ym}-05`, type: 'in', qty: 20, unitCost: 420, unitPrice: 0, note: 'İkinci parti kahve alımı' },
      { id: 'mv-3', itemId: 'st-2', date: `${ym}-01`, type: 'in', qty: 200, unitCost: 14, unitPrice: 0, note: 'Ambalaj stoğu girişi' },
      { id: 'mv-4', itemId: 'st-4', date: `${ym}-02`, type: 'in', qty: 30, unitCost: 110, unitPrice: 0, note: 'Tedarikçiden kupa alımı' },
      { id: 'mv-5', itemId: 'st-4', date: `${ym}-06`, type: 'in', qty: 20, unitCost: 130, unitPrice: 0, note: 'Yeni parti kupa alımı' },
      { id: 'mv-6', itemId: 'st-4', date: `${ym}-08`, type: 'out', qty: 18, unitCost: 0, unitPrice: 220, note: 'Perakende kupa satışı', isSale: true },
    ],
    recipes: [
      {
        id: 'rcp-1',
        productId: 'st-3',
        name: '250g Özel Kahve Reçetesi',
        overheadPerUnit: 25,
        components: [
          { itemId: 'st-1', qtyPerUnit: 0.25 },
          { itemId: 'st-2', qtyPerUnit: 1 },
        ],
      },
    ],
  };
};

const createEmptyInventory = () => ({
  valuationMethod: 'FIFO',
  items: [],
  movements: [],
  recipes: [],
});

function calculateInventoryValuation(inventory) {
  const items = inventory?.items || [];
  const movements = inventory?.movements || [];
  const method = inventory?.valuationMethod || 'FIFO';

  const byItem = {};
  items.forEach((item) => {
    const itemMovs = movements
      .filter((m) => m.itemId === item.id)
      .sort((a, b) => a.date.localeCompare(b.date) || String(a.id).localeCompare(String(b.id)));

    let layers = [];
    let avgQty = 0;
    let avgValue = 0;

    let totalSoldQty = 0;
    let totalSalesRevenue = 0;
    let totalCogs = 0;
    let totalConsumedCost = 0;
    const processedMovements = [];

    itemMovs.forEach((m) => {
      const qty = Number(m.qty) || 0;
      if (m.type === 'in') {
        const cost = Number(m.unitCost) || 0;
        if (method === 'AVG') {
          avgQty += qty;
          avgValue += qty * cost;
        } else {
          layers.push({ qty, unitCost: cost });
        }
        processedMovements.push({ ...m, computedCost: qty * cost });
      } else {
        let outCost = 0;
        if (method === 'AVG') {
          const currentUnit = avgQty > 0 ? avgValue / avgQty : 0;
          outCost = qty * currentUnit;
          avgQty = Math.max(0, avgQty - qty);
          avgValue = Math.max(0, avgValue - outCost);
        } else {
          let remaining = qty;
          while (remaining > 0.0001 && layers.length > 0) {
            const idx = method === 'FIFO' ? 0 : layers.length - 1;
            const take = Math.min(remaining, layers[idx].qty);
            outCost += take * layers[idx].unitCost;
            layers[idx].qty -= take;
            remaining -= take;
            if (layers[idx].qty <= 0.0001) {
              layers.splice(idx, 1);
            }
          }
        }
        if (m.isSale) {
          totalSoldQty += qty;
          totalSalesRevenue += qty * (Number(m.unitPrice) || Number(item.salePrice) || 0);
          totalCogs += outCost;
        } else {
          totalConsumedCost += outCost;
        }
        processedMovements.push({ ...m, computedCost: outCost });
      }
    });

    const currentQty =
      method === 'AVG' ? avgQty : layers.reduce((s, l) => s + l.qty, 0);
    const totalValue =
      method === 'AVG' ? avgValue : layers.reduce((s, l) => s + l.qty * l.unitCost, 0);
    const unitCost = currentQty > 0.0001 ? totalValue / currentQty : 0;
    const grossProfit = totalSalesRevenue - totalCogs;
    const profitMargin = totalSalesRevenue > 0 ? (grossProfit / totalSalesRevenue) * 100 : 0;

    byItem[item.id] = {
      ...item,
      currentQty,
      unitCost,
      totalValue,
      totalSoldQty,
      totalSalesRevenue,
      totalCogs,
      totalConsumedCost,
      grossProfit,
      profitMargin,
      isLowStock: currentQty <= (Number(item.minStock) || 0),
      movements: processedMovements,
    };
  });

  const itemList = Object.values(byItem);
  return {
    method,
    byItem,
    itemList,
    totalInventoryValue: itemList.reduce((s, x) => s + x.totalValue, 0),
    totalCogs: itemList.reduce((s, x) => s + x.totalCogs, 0),
    totalSalesRevenue: itemList.reduce((s, x) => s + x.totalSalesRevenue, 0),
    totalGrossProfit: itemList.reduce((s, x) => s + (x.grossProfit || 0), 0),
    lowStockCount: itemList.filter((x) => x.isLowStock).length,
  };
}

// ============================================================================
// ÇIKTI AL (YAZDIR), PDF OLUŞTUR VE EXCEL (.XLS) DIŞA AKTARIM YARDIMCILARI
// ============================================================================
const escapeHtml = (val) =>
  String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

function buildExportHtmlDocument({
  title,
  companyName,
  periodText,
  summaryCards = [],
  headers = [],
  rows = [],
  footerRow = null,
  isPdfHint = false,
}) {
  const summaryHtml =
    summaryCards.length > 0
      ? `<div class="summary-grid">${summaryCards
          .map(
            (c) =>
              `<div class="summary-card"><div class="s-label">${escapeHtml(
                c.label
              )}</div><div class="s-val">${escapeHtml(c.value)}</div></div>`
          )
          .join('')}</div>`
      : '';

  const theadHtml = `<thead><tr>${headers
    .map(
      (h, idx) =>
        `<th class="${h.align === 'right' ? 'num' : ''}">${escapeHtml(
          typeof h === 'string' ? h : h.label
        )}</th>`
    )
    .join('')}</tr></thead>`;

  const tbodyHtml = `<tbody>${
    rows.length === 0
      ? `<tr><td colspan="${Math.max(1, headers.length)}" style="text-align:center;color:#64748b;padding:16px;">Kayıt bulunmuyor.</td></tr>`
      : rows
          .map(
            (r) =>
              `<tr class="${r._section ? 'section-row' : ''}">${(r._cells || r)
                .map((cell, idx) => {
                  const align = headers[idx]?.align === 'right' ? 'num' : '';
                  return `<td class="${align}">${escapeHtml(cell)}</td>`;
                })
                .join('')}</tr>`
          )
          .join('')
  }</tbody>`;

  const tfootHtml = footerRow
    ? `<tfoot><tr>${footerRow
        .map((cell, idx) => {
          const align = headers[idx]?.align === 'right' ? 'num' : '';
          return `<td class="${align}">${escapeHtml(cell)}</td>`;
        })
        .join('')}</tr></tfoot>`
    : '';

  const printDate = new Date().toLocaleString('tr-TR');

  return `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(title)} - ${escapeHtml(companyName)}</title>
  <style>
    @page { size: A4 portrait; margin: 14mm; }
    * { box-sizing: border-box; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; color: #0f172a; margin: 0; padding: 16px; background: #fff; font-size: 11px; }
    .doc-header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #0f172a; padding-bottom: 10px; margin-bottom: 12px; }
    .doc-title { font-size: 16px; font-weight: 800; margin: 0; color: #0f172a; }
    .doc-company { font-size: 12px; font-weight: 700; color: #059669; margin-top: 2px; }
    .doc-meta { text-align: right; font-size: 10px; color: #475569; line-height: 1.5; }
    .pdf-tip { background: #ecfdf5; border: 1px solid #a7f3d0; color: #065f46; padding: 6px 10px; border-radius: 6px; font-size: 10px; margin-bottom: 10px; }
    .summary-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 8px; margin-bottom: 12px; }
    .summary-card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 8px 10px; }
    .s-label { font-size: 9px; text-transform: uppercase; color: #64748b; font-weight: 700; }
    .s-val { font-size: 13px; font-weight: 800; color: #0f172a; margin-top: 2px; font-variant-numeric: tabular-nums; }
    table { width: 100%; border-collapse: collapse; margin-top: 4px; }
    th, td { border: 1px solid #cbd5e1; padding: 6px 7px; text-align: left; vertical-align: top; }
    th { background: #0f172a; color: #fff; font-weight: 700; font-size: 10px; }
    td.num, th.num { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
    tr:nth-child(even) td { background: #f8fafc; }
    tr.section-row td { background: #e2e8f0 !important; font-weight: 800; color: #0f172a; }
    tfoot td { background: #0f172a !important; color: #fff; font-weight: 800; }
    @media print { .no-print { display: none !important; } body { padding: 0; } }
  </style>
</head>
<body>
  <div class="doc-header">
    <div>
      <h1 class="doc-title">${escapeHtml(title)}</h1>
      <div class="doc-company">${escapeHtml(companyName)}</div>
    </div>
    <div class="doc-meta">
      <div><strong>Dönem:</strong> ${escapeHtml(periodText)}</div>
      <div><strong>Tarih:</strong> ${escapeHtml(printDate)}</div>
    </div>
  </div>
  ${
    isPdfHint
      ? `<div class="pdf-tip no-print">PDF olarak kaydetmek için açılan yazdırma penceresinde hedef yazıcıyı <strong>"PDF olarak kaydet"</strong> seçin.</div>`
      : ''
  }
  ${summaryHtml}
  <table>
    ${theadHtml}
    ${tbodyHtml}
    ${tfootHtml}
  </table>
</body>
</html>`;
}

function printOrSaveAsPdf(payload, isPdf = false, showToast) {
  if (isPdf) {
    generateAndDownloadPdf(payload, 'tdhp-rapor', showToast);
    return;
  }
  try {
    window.print();
    if (showToast) showToast('Yazdırma penceresi başlatıldı.');
  } catch (err) {
    if (showToast) showToast('Yazdırma başlatılamadı, PDF İndir seçeneğini kullanabilirsiniz.', 'error');
  }
}

// Saf JavaScript ile Türkçe Karakter Destekli Gerçek Çok Sayfalı A4 PDF Üreticisi
function base64ToUint8Array(base64) {
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function buildPdfBlobFromJpegs(jpegPages, pageW = 595.28, pageH = 841.89) {
  const enc = new TextEncoder();
  const chunks = [];
  let offset = 0;
  const offsets = [0]; // obj 0

  const pushStr = (str) => {
    const u8 = enc.encode(str);
    chunks.push(u8);
    offset += u8.length;
  };
  const pushBytes = (u8) => {
    chunks.push(u8);
    offset += u8.length;
  };
  const startObj = (num) => {
    offsets[num] = offset;
    pushStr(`${num} 0 obj\n`);
  };

  pushStr('%PDF-1.4\n%\xFF\xFF\xFF\xFF\n');

  const pageCount = jpegPages.length;
  // Obj 1: Catalog, Obj 2: Pages
  // Her sayfa i için: Page = 3 + i*3, Image = 4 + i*3, Content = 5 + i*3
  startObj(1);
  pushStr('<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  const kidsRefs = jpegPages.map((_, i) => `${3 + i * 3} 0 R`).join(' ');
  startObj(2);
  pushStr(`<< /Type /Pages /Kids [ ${kidsRefs} ] /Count ${pageCount} >>\nendobj\n`);

  jpegPages.forEach((page, i) => {
    const pageObjNum = 3 + i * 3;
    const imgObjNum = 4 + i * 3;
    const contentObjNum = 5 + i * 3;

    startObj(pageObjNum);
    pushStr(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW.toFixed(2)} ${pageH.toFixed(
        2
      )}] /Resources << /XObject << /Im0 ${imgObjNum} 0 R >> >> /Contents ${contentObjNum} 0 R >>\nendobj\n`
    );

    const imgBytes = page.bytes;
    startObj(imgObjNum);
    pushStr(
      `<< /Type /XObject /Subtype /Image /Width ${page.width} /Height ${page.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${imgBytes.length} >>\nstream\n`
    );
    pushBytes(imgBytes);
    pushStr('\nendstream\nendobj\n');

    const contentStream = `q\n${pageW.toFixed(2)} 0 0 ${pageH.toFixed(2)} 0 0 cm\n/Im0 Do\nQ\n`;
    const contentBytes = enc.encode(contentStream);
    startObj(contentObjNum);
    pushStr(`<< /Length ${contentBytes.length} >>\nstream\n`);
    pushBytes(contentBytes);
    pushStr('endstream\nendobj\n');
  });

  const xrefOffset = offset;
  const totalObjs = 2 + pageCount * 3;
  pushStr(`xref\n0 ${totalObjs + 1}\n`);
  pushStr('0000000000 65535 f \n');
  for (let n = 1; n <= totalObjs; n++) {
    pushStr(`${String(offsets[n]).padStart(10, '0')} 00000 n \n`);
  }
  pushStr(
    `trailer\n<< /Size ${totalObjs + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`
  );

  return new Blob(chunks, { type: 'application/pdf' });
}

function generateAndDownloadPdf(payload, fileNameBase = 'tdhp-rapor', showToast) {
  try {
    const {
      title = 'Rapor',
      companyName = 'Defterify',
      periodText = '',
      summaryCards = [],
      headers = [],
      rows = [],
      footerRow = null,
    } = payload || {};

    const W = 1240;
    const H = 1754;
    const M = 64;
    const contentW = W - M * 2;
    const bottomLimit = H - 80;
    const printDate = new Date().toLocaleString('tr-TR');

    // Sütun genişliklerini içerik türüne göre dağıt
    const colCount = Math.max(1, headers.length);
    const colWeights = headers.map((h) => {
      const lbl = (typeof h === 'string' ? h : h.label || '').toLowerCase();
      if (lbl.includes('açıklama') || lbl.includes('hesap adı') || lbl.includes('kalem') || lbl.includes('ünvan')) return 2.4;
      if (lbl.includes('fiş') || lbl.includes('tür') || lbl.includes('kod')) return 0.95;
      if (lbl.includes('tarih') || lbl.includes('vade')) return 1.1;
      return 1.3;
    });
    const totalWeight = colWeights.reduce((s, w) => s + w, 0) || colCount;
    const colWidths = colWeights.map((w) => (contentW * w) / totalWeight);

    const pages = [];
    let canvas = null;
    let ctx = null;
    let y = M;
    let pageNum = 0;

    const fitText = (c, text, maxW) => {
      const str = String(text ?? '');
      if (c.measureText(str).width <= maxW) return str;
      let s = str;
      while (s.length > 1 && c.measureText(s + '…').width > maxW) {
        s = s.slice(0, -1);
      }
      return s + '…';
    };

    const drawTableHeader = () => {
      const rowH = 38;
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(M, y, contentW, rowH);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 18px -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif';
      ctx.textBaseline = 'middle';
      let x = M;
      headers.forEach((h, idx) => {
        const label = typeof h === 'string' ? h : h.label;
        const alignRight = h?.align === 'right';
        ctx.textAlign = alignRight ? 'right' : 'left';
        const tx = alignRight ? x + colWidths[idx] - 10 : x + 10;
        ctx.fillText(fitText(ctx, label, colWidths[idx] - 18), tx, y + rowH / 2);
        x += colWidths[idx];
      });
      y += rowH;
    };

    const startNewPage = (isFirst) => {
      if (canvas) {
        pages.push(canvas);
      }
      pageNum += 1;
      canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, W, H);
      y = M;

      // Üst başlık
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 30px -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(fitText(ctx, title, contentW * 0.68), M, y);

      ctx.fillStyle = '#059669';
      ctx.font = 'bold 20px -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif';
      ctx.fillText(fitText(ctx, companyName, contentW * 0.68), M, y + 38);

      ctx.fillStyle = '#475569';
      ctx.font = '16px -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(`Dönem: ${periodText}`, W - M, y + 4);
      ctx.fillText(`Tarih: ${printDate}`, W - M, y + 28);

      y += 72;
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(M, y);
      ctx.lineTo(W - M, y);
      ctx.stroke();
      y += 18;

      // Özet kartları sadece ilk sayfada çiz
      if (isFirst && summaryCards.length > 0) {
        const gap = 14;
        const cardW = (contentW - gap * (summaryCards.length - 1)) / summaryCards.length;
        const cardH = 68;
        summaryCards.forEach((card, idx) => {
          const cx = M + idx * (cardW + gap);
          ctx.fillStyle = '#f8fafc';
          ctx.fillRect(cx, y, cardW, cardH);
          ctx.strokeStyle = '#cbd5e1';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(cx, y, cardW, cardH);

          ctx.fillStyle = '#64748b';
          ctx.font = 'bold 14px -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'top';
          ctx.fillText(fitText(ctx, String(card.label || '').toUpperCase(), cardW - 20), cx + 12, y + 12);

          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 22px -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif';
          ctx.fillText(fitText(ctx, String(card.value ?? ''), cardW - 20), cx + 12, y + 34);
        });
        y += cardH + 20;
      }

      drawTableHeader();
    };

    startNewPage(true);

    const drawDataRow = (cells, { isSection = false, isFooter = false, isStriped = false } = {}) => {
      const rowH = isSection || isFooter ? 38 : 34;
      if (y + rowH > bottomLimit) {
        startNewPage(false);
      }

      if (isFooter) {
        ctx.fillStyle = '#0f172a';
      } else if (isSection) {
        ctx.fillStyle = '#e2e8f0';
      } else if (isStriped) {
        ctx.fillStyle = '#f8fafc';
      } else {
        ctx.fillStyle = '#ffffff';
      }
      ctx.fillRect(M, y, contentW, rowH);

      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.strokeRect(M, y, contentW, rowH);

      ctx.fillStyle = isFooter ? '#ffffff' : '#0f172a';
      ctx.font = `${isSection || isFooter ? 'bold ' : ''}17px -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif`;
      ctx.textBaseline = 'middle';

      let x = M;
      for (let idx = 0; idx < colCount; idx++) {
        const val = cells[idx] ?? '';
        const alignRight = headers[idx]?.align === 'right';
        ctx.textAlign = alignRight ? 'right' : 'left';
        const tx = alignRight ? x + colWidths[idx] - 10 : x + 10;
        ctx.fillText(fitText(ctx, val, colWidths[idx] - 18), tx, y + rowH / 2);

        if (idx > 0) {
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x, y + rowH);
          ctx.stroke();
        }
        x += colWidths[idx];
      }
      y += rowH;
    };

    if (rows.length === 0) {
      drawDataRow(['Kayıt bulunmuyor.', ...Array(Math.max(0, colCount - 1)).fill('')]);
    } else {
      rows.forEach((r, i) => {
        drawDataRow(r._cells || r, { isSection: Boolean(r._section), isStriped: i % 2 === 1 });
      });
    }

    if (footerRow) {
      drawDataRow(footerRow, { isFooter: true });
    }

    if (canvas) {
      pages.push(canvas);
    }

    // Her sayfanın altına sayfa numarası ekle ve JPEG'e çevir
    const totalPages = pages.length;
    const jpegPages = pages.map((pgCanvas, idx) => {
      const pCtx = pgCanvas.getContext('2d');
      pCtx.fillStyle = '#64748b';
      pCtx.font = '15px -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif';
      pCtx.textBaseline = 'bottom';
      pCtx.textAlign = 'left';
      pCtx.fillText('Defterify', M, H - 30);
      pCtx.textAlign = 'right';
      pCtx.fillText(`Sayfa ${idx + 1} / ${totalPages}`, W - M, H - 30);

      const dataUrl = pgCanvas.toDataURL('image/jpeg', 0.92);
      const base64 = dataUrl.split(',')[1];
      return { width: W, height: H, bytes: base64ToUint8Array(base64) };
    });

    const pdfBlob = buildPdfBlobFromJpegs(jpegPages);
    const url = URL.createObjectURL(pdfBlob);
    const a = document.createElement('a');
    const safeName = `${fileNameBase}-${new Date().toISOString().split('T')[0]}.pdf`;
    a.href = url;
    a.download = safeName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 3000);

    if (showToast) showToast(`PDF dosyası (${safeName}) indirildi.`);
  } catch (err) {
    if (showToast) showToast('PDF oluşturulurken hata oluştu.', 'error');
  }
}

function downloadPrintableHtml(payload, fileNameBase = 'tdhp-rapor', showToast) {
  try {
    const html = buildExportHtmlDocument({ ...payload, isPdfHint: false });
    const blob = new Blob(['\uFEFF' + html], { type: 'text/html;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const safeName = `${fileNameBase}-${new Date().toISOString().split('T')[0]}.html`;
    a.href = url;
    a.download = safeName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 3000);
    if (showToast) showToast(`Yazdırılabilir HTML (${safeName}) indirildi.`);
  } catch (err) {
    if (showToast) showToast('HTML çıktısı oluşturulamadı.', 'error');
  }
}

function exportTableToExcel(payload, fileNameBase, showToast) {
  try {
    const { title, companyName, periodText, headers = [], rows = [], footerRow = null } = payload;
    const colCount = Math.max(1, headers.length);

    const excelHtml = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta charset="UTF-8" />
  <style>
    table { border-collapse: collapse; font-family: Arial, sans-serif; font-size: 11px; }
    th, td { border: 1px solid #cbd5e1; padding: 5px 8px; }
    th { background: #0f172a; color: #ffffff; font-weight: bold; }
    .title { font-size: 14px; font-weight: bold; background: #ecfdf5; color: #065f46; }
    .meta { font-size: 11px; background: #f8fafc; color: #334155; }
    .sec td { background: #e2e8f0; font-weight: bold; }
    .foot td { background: #0f172a; color: #ffffff; font-weight: bold; }
    .num { text-align: right; mso-number-format:"\\#\\,\\#\\#0\\.00"; }
    .txt { mso-number-format:"\\@"; }
  </style>
</head>
<body>
  <table>
    <tr><td class="title" colspan="${colCount}">${escapeHtml(title)} - ${escapeHtml(companyName)}</td></tr>
    <tr><td class="meta" colspan="${colCount}">Dönem: ${escapeHtml(periodText)} | Oluşturma: ${escapeHtml(
      new Date().toLocaleString('tr-TR')
    )}</td></tr>
    <tr>${headers
      .map((h) => `<th>${escapeHtml(typeof h === 'string' ? h : h.label)}</th>`)
      .join('')}</tr>
    ${rows
      .map(
        (r) =>
          `<tr class="${r._section ? 'sec' : ''}">${(r._cells || r)
            .map((cell, idx) => {
              const isNum = headers[idx]?.align === 'right';
              return `<td class="${isNum ? 'num' : 'txt'}">${escapeHtml(cell)}</td>`;
            })
            .join('')}</tr>`
      )
      .join('')}
    ${
      footerRow
        ? `<tr class="foot">${footerRow
            .map((cell, idx) => {
              const isNum = headers[idx]?.align === 'right';
              return `<td class="${isNum ? 'num' : 'txt'}">${escapeHtml(cell)}</td>`;
            })
            .join('')}</tr>`
        : ''
    }
  </table>
</body>
</html>`;

    const blob = new Blob(['\uFEFF' + excelHtml], {
      type: 'application/vnd.ms-excel;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const safeName = `${fileNameBase}-${new Date().toISOString().split('T')[0]}.xls`;
    a.download = safeName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    if (showToast) showToast(`Excel dosyası (${safeName}) indirildi.`);
  } catch (err) {
    if (showToast) showToast('Excel dosyası oluşturulamadı.', 'error');
  }
}

// ============================================================================
// ANA UYGULAMA BİLEŞENİ
// ============================================================================
function TDHPMuhasebeApp() {
  // --- Çoklu Firma / Şirket Kalıcı State ---
  const [companies, setCompanies] = useState(() => {
    try {
      const savedCompanies = localStorage.getItem(STORAGE_KEYS.COMPANIES);
      if (savedCompanies) {
        const parsed = JSON.parse(savedCompanies);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((c) => ({
            ...c,
            accounts: ensureCoreAccounts(c.accounts),
            vouchers: Array.isArray(c.vouchers) ? c.vouchers : [],
            inventory: c.inventory || createSampleInventory(),
          }));
        }
      }
      // Eski tekil kayıtlar varsa varsayılan 1. firmaya otomatik aktar
      const legacyAccountsRaw = localStorage.getItem(STORAGE_KEYS.ACCOUNTS);
      const legacyVouchersRaw = localStorage.getItem(STORAGE_KEYS.VOUCHERS);
      const legacyAccounts = legacyAccountsRaw ? ensureCoreAccounts(JSON.parse(legacyAccountsRaw)) : DEFAULT_ACCOUNTS;
      const legacyVouchers = legacyVouchersRaw ? JSON.parse(legacyVouchersRaw) : createSampleVouchers();
      return [
        {
          id: 'comp-default',
          name: 'Kişisel Defterim',
          subtitle: 'Varsayılan TDHP Defteri',
          accounts: legacyAccounts,
          vouchers: Array.isArray(legacyVouchers) ? legacyVouchers : createSampleVouchers(),
          inventory: createSampleInventory(),
        },
      ];
    } catch (e) {
      return [
        {
          id: 'comp-default',
          name: 'Kişisel Defterim',
          subtitle: 'Varsayılan TDHP Defteri',
          accounts: DEFAULT_ACCOUNTS,
          vouchers: createSampleVouchers(),
          inventory: createSampleInventory(),
        },
      ];
    }
  });

  // Gece / Karanlık Mod State
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.DARK_MODE) === 'true';
    } catch (e) {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.DARK_MODE, String(darkMode));
    } catch (e) {
      // yoksay
    }
  }, [darkMode]);

  const [activeCompanyId, setActiveCompanyId] = useState(() => {
    try {
      const savedId = localStorage.getItem(STORAGE_KEYS.ACTIVE_COMPANY);
      if (savedId) return savedId;
    } catch (e) {
      // yoksay
    }
    return 'comp-default';
  });

  const activeCompany = useMemo(() => {
    return companies.find((c) => c.id === activeCompanyId) || companies[0];
  }, [companies, activeCompanyId]);

  const accounts = activeCompany.accounts;
  const vouchers = activeCompany.vouchers;
  const inventory = activeCompany.inventory || createEmptyInventory();

  const setAccounts = (updater) => {
    setCompanies((prev) =>
      prev.map((c) => {
        if (c.id !== activeCompany.id) return c;
        const nextAccounts = typeof updater === 'function' ? updater(c.accounts) : updater;
        return { ...c, accounts: nextAccounts };
      })
    );
  };

  const setVouchers = (updater) => {
    setCompanies((prev) =>
      prev.map((c) => {
        if (c.id !== activeCompany.id) return c;
        const nextVouchers = typeof updater === 'function' ? updater(c.vouchers) : updater;
        return { ...c, vouchers: nextVouchers };
      })
    );
  };

  const setInventory = (updater) => {
    setCompanies((prev) =>
      prev.map((c) => {
        if (c.id !== activeCompany.id) return c;
        const curr = c.inventory || createEmptyInventory();
        const nextInv = typeof updater === 'function' ? updater(curr) : updater;
        return { ...c, inventory: nextInv };
      })
    );
  };

  // --- Navigasyon & UI State ---
  const [activeTab, setActiveTab] = useState('dashboard'); // dashboard | vouchers | entry | reports | settings
  const [reportSubTab, setReportSubTab] = useState('mizan'); // mizan | muavin | bilanco | gelir | nakit | cari | vade | cek
  const [selectedMuavinCode, setSelectedMuavinCode] = useState('102.01');
  const [editingVoucherId, setEditingVoucherId] = useState(null);

  // İnteraktif İpucu (Ampul + 4 Ateş Böceği) ve Firma Modalı State
  const [hintOpen, setHintOpen] = useState(false);
  const [companyModalOpen, setCompanyModalOpen] = useState(false);
  // Baskı / Yazdırma Önizleme Modalı State
  const [printPreview, setPrintPreview] = useState(null);

  // Tarih Filtreleri
  const todayStr = new Date().toISOString().split('T')[0];
  const yearStartStr = `${new Date().getFullYear()}-01-01`;
  const [dateRange, setDateRange] = useState({ start: yearStartStr, end: todayStr });

  // Bildirim (Toast) ve Onay Modalı (alert/confirm yerine)
  const [toast, setToast] = useState(null);
  const [confirmModal, setConfirmModal] = useState(null);

  // Hesap Planı Modalı (Fiş girişinden hızlı hesap eklemek için)
  const [quickAccountModalOpen, setQuickAccountModalOpen] = useState(false);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  // LocalStorage senkronizasyonu (Çoklu firma + aktif firma)
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.COMPANIES, JSON.stringify(companies));
    } catch (e) {
      // Depolama hatası yoksayılır
    }
  }, [companies]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ACTIVE_COMPANY, activeCompany.id);
    } catch (e) {
      // Depolama hatası yoksayılır
    }
  }, [activeCompany.id]);

  // --- Hesap Haritası ve Sıralı Listeler ---
  const sortedAccounts = useMemo(() => {
    return [...accounts].sort((a, b) => a.code.localeCompare(b.code, 'tr'));
  }, [accounts]);

  const accountMap = useMemo(() => {
    const map = {};
    accounts.forEach((acc) => {
      map[acc.code] = acc;
    });
    return map;
  }, [accounts]);

  const postableAccounts = useMemo(() => {
    const leaves = sortedAccounts.filter(
      (acc) =>
        !sortedAccounts.some(
          (other) => other.code !== acc.code && other.code.startsWith(acc.code + '.')
        )
    );
    return leaves.length > 0 ? leaves : sortedAccounts;
  }, [sortedAccounts]);

  // ==========================================================================
  // ÇEKİRDEK MUHASEBE MOTORU (MİZAN, BİLANÇO, GELİR, NAKİT AKIŞ, CARİ, VADE, ÇEK)
  // ==========================================================================
  const accountingEngine = useMemo(() => {
    const rangeVouchers = vouchers.filter(
      (v) => v.date >= dateRange.start && v.date <= dateRange.end
    );
    const asOfVouchers = vouchers.filter((v) => v.date <= dateRange.end);

    const aggregateByAccount = (list) => {
      const totals = {};
      list.forEach((v) => {
        (v.lines || []).forEach((line) => {
          const code = line.accountCode;
          if (!totals[code]) {
            totals[code] = { debit: 0, credit: 0 };
          }
          totals[code].debit += Number(line.debit) || 0;
          totals[code].credit += Number(line.credit) || 0;
        });
      });
      return totals;
    };

    const rangeTotals = aggregateByAccount(rangeVouchers);
    const asOfTotals = aggregateByAccount(asOfVouchers);

    // --- MİZAN (Detaylı ve Ana Hesap) ---
    const mizanDetail = Object.keys(rangeTotals)
      .sort((a, b) => a.localeCompare(b, 'tr'))
      .map((code) => {
        const d = rangeTotals[code].debit;
        const c = rangeTotals[code].credit;
        return {
          code,
          name: accountMap[code]?.name || 'Tanımsız Hesap',
          debit: d,
          credit: c,
          debitBalance: d > c ? d - c : 0,
          creditBalance: c > d ? c - d : 0,
        };
      });

    const mizanMainMap = {};
    mizanDetail.forEach((row) => {
      const mainCode = row.code.split('.')[0];
      if (!mizanMainMap[mainCode]) {
        mizanMainMap[mainCode] = {
          code: mainCode,
          name: accountMap[mainCode]?.name || `${mainCode} Ana Hesabı`,
          debit: 0,
          credit: 0,
        };
      }
      mizanMainMap[mainCode].debit += row.debit;
      mizanMainMap[mainCode].credit += row.credit;
    });

    const mizanMain = Object.values(mizanMainMap)
      .sort((a, b) => a.code.localeCompare(b.code, 'tr'))
      .map((row) => ({
        ...row,
        debitBalance: row.debit > row.credit ? row.debit - row.credit : 0,
        creditBalance: row.credit > row.debit ? row.credit - row.debit : 0,
      }));

    // --- GELİR TABLOSU (Dönem Aralığı) ---
    const calcIncomeStatement = (totalsObj) => {
      const revenues = [];
      const operatingExpenses = [];
      const financeExpenses = [];

      Object.keys(totalsObj)
        .sort((a, b) => a.localeCompare(b, 'tr'))
        .forEach((code) => {
          const { debit, credit } = totalsObj[code];
          const name = accountMap[code]?.name || code;
          if (code.startsWith('690')) {
            return;
          } else if (code.startsWith('62') || code.startsWith('63')) {
            const net = debit - credit;
            if (Math.abs(net) > 0.001) {
              operatingExpenses.push({ code, name, amount: net });
            }
          } else if (code.startsWith('66')) {
            const net = debit - credit;
            if (Math.abs(net) > 0.001) {
              financeExpenses.push({ code, name, amount: net });
            }
          } else if (code.startsWith('6')) {
            const net = credit - debit;
            if (Math.abs(net) > 0.001) {
              revenues.push({ code, name, amount: net });
            }
          } else if (code.startsWith('78')) {
            const net = debit - credit;
            if (Math.abs(net) > 0.001) {
              financeExpenses.push({ code, name, amount: net });
            }
          } else if (code.startsWith('7')) {
            const net = debit - credit;
            if (Math.abs(net) > 0.001) {
              operatingExpenses.push({ code, name, amount: net });
            }
          }
        });

      const totalRevenue = revenues.reduce((s, x) => s + x.amount, 0);
      const totalOperatingExp = operatingExpenses.reduce((s, x) => s + x.amount, 0);
      const totalFinanceExp = financeExpenses.reduce((s, x) => s + x.amount, 0);
      const operatingProfit = totalRevenue - totalOperatingExp;
      const netProfit = operatingProfit - totalFinanceExp;

      return {
        revenues,
        operatingExpenses,
        financeExpenses,
        totalRevenue,
        totalOperatingExp,
        totalFinanceExp,
        operatingProfit,
        netProfit,
      };
    };

    const incomeStatement = calcIncomeStatement(rangeTotals);
    const asOfIncome = calcIncomeStatement(asOfTotals);

    // --- BİLANÇO (Dönem Sonu Kümülatif + Dinamik 590/591) ---
    const groups = { '1': [], '2': [], '3': [], '4': [], '5': [] };
    Object.keys(asOfTotals)
      .sort((a, b) => a.localeCompare(b, 'tr'))
      .forEach((code) => {
        const first = code[0];
        if (!groups[first]) return;
        const { debit, credit } = asOfTotals[code];
        const amount = first === '1' || first === '2' ? debit - credit : credit - debit;
        if (Math.abs(amount) > 0.001) {
          groups[first].push({
            code,
            name: accountMap[code]?.name || code,
            amount,
          });
        }
      });

    // Dinamik Dönem Net Kârı / Zararı (590 / 591) Öz Kaynaklara eklenir
    if (Math.abs(asOfIncome.netProfit) > 0.001) {
      groups['5'].push({
        code: asOfIncome.netProfit >= 0 ? '590' : '591',
        name:
          asOfIncome.netProfit >= 0
            ? 'Dönem Net Kârı (Otomatik)'
            : 'Dönem Net Zararı (Otomatik)',
        amount: asOfIncome.netProfit,
        isDynamic: true,
      });
    }

    const sumGroup = (arr) => arr.reduce((s, x) => s + x.amount, 0);
    const total1 = sumGroup(groups['1']);
    const total2 = sumGroup(groups['2']);
    const total3 = sumGroup(groups['3']);
    const total4 = sumGroup(groups['4']);
    const total5 = sumGroup(groups['5']);

    const balanceSheet = {
      groups,
      totals: {
        '1': total1,
        '2': total2,
        '3': total3,
        '4': total4,
        '5': total5,
      },
      totalAssets: total1 + total2,
      totalLiabilitiesAndEquity: total3 + total4 + total5,
      netWorth: total5,
    };

    // --- NAKİT AKIŞ TABLOSU (Doğrudan Yöntem: 100 ve 102 hareketleri) ---
    const isCashAccount = (code) => code.startsWith('100') || code.startsWith('102');

    // Dönem başı nakit (date < dateRange.start)
    let openingCash = 0;
    vouchers
      .filter((v) => v.date < dateRange.start)
      .forEach((v) => {
        (v.lines || []).forEach((l) => {
          if (isCashAccount(l.accountCode)) {
            openingCash += (Number(l.debit) || 0) - (Number(l.credit) || 0);
          }
        });
      });

    const cashFlowCats = {
      operating: {}, // İşletme / Günlük Yaşam
      investing: {}, // Yatırım (110, 118, 2xx)
      financing: {}, // Finansman (300, 400, 500)
    };

    const classifyCounterAccount = (code) => {
      if (code.startsWith('11') || code.startsWith('2')) return 'investing';
      if (code.startsWith('300') || code.startsWith('4') || code.startsWith('5')) return 'financing';
      return 'operating';
    };

    let periodCashChange = 0;
    rangeVouchers.forEach((v) => {
      let voucherCashNet = 0;
      const nonCashLines = [];
      (v.lines || []).forEach((l) => {
        const netDC = (Number(l.debit) || 0) - (Number(l.credit) || 0);
        if (isCashAccount(l.accountCode)) {
          voucherCashNet += netDC;
        } else {
          nonCashLines.push(l);
        }
      });

      if (Math.abs(voucherCashNet) < 0.001) return; // Kasa-Banka arası virman, net nakit etkisi 0
      periodCashChange += voucherCashNet;

      // Karşı bacakların net (Alacak - Borç) toplamı matematiksel olarak voucherCashNet'e eşittir
      nonCashLines.forEach((l) => {
        const impact = (Number(l.credit) || 0) - (Number(l.debit) || 0);
        if (Math.abs(impact) < 0.001) return;
        const cat = classifyCounterAccount(l.accountCode);
        const key = l.accountCode;
        if (!cashFlowCats[cat][key]) {
          cashFlowCats[cat][key] = {
            code: key,
            name: accountMap[key]?.name || key,
            amount: 0,
          };
        }
        cashFlowCats[cat][key].amount += impact;
      });
    });

    const toSortedArray = (obj) =>
      Object.values(obj)
        .filter((x) => Math.abs(x.amount) > 0.001)
        .sort((a, b) => a.code.localeCompare(b.code, 'tr'));

    const operatingList = toSortedArray(cashFlowCats.operating);
    const investingList = toSortedArray(cashFlowCats.investing);
    const financingList = toSortedArray(cashFlowCats.financing);

    const operatingTotal = operatingList.reduce((s, x) => s + x.amount, 0);
    const investingTotal = investingList.reduce((s, x) => s + x.amount, 0);
    const financingTotal = financingList.reduce((s, x) => s + x.amount, 0);
    const closingCash = openingCash + periodCashChange;

    // Bilançodaki 100 + 102 kontrolü
    let balanceSheetCash = 0;
    Object.keys(asOfTotals).forEach((code) => {
      if (isCashAccount(code)) {
        balanceSheetCash += asOfTotals[code].debit - asOfTotals[code].credit;
      }
    });

    const cashFlow = {
      openingCash,
      operatingList,
      investingList,
      financingList,
      operatingTotal,
      investingTotal,
      financingTotal,
      netCashChange: periodCashChange,
      closingCash,
      balanceSheetCash,
    };

    // Özet kartlar için güncel nakit & kart borcu
    let currentCardDebt = 0;
    Object.keys(asOfTotals).forEach((code) => {
      if (code.startsWith('309')) {
        currentCardDebt += asOfTotals[code].credit - asOfTotals[code].debit;
      }
    });

    // --- KDV ÖZETİ (391 Hesaplanan KDV - 191 İndirilecek KDV) ---
    let hesaplananKdv = 0;
    let indirilecekKdv = 0;
    Object.keys(rangeTotals).forEach((code) => {
      if (code.startsWith('391')) {
        hesaplananKdv += rangeTotals[code].credit - rangeTotals[code].debit;
      } else if (code.startsWith('191')) {
        indirilecekKdv += rangeTotals[code].debit - rangeTotals[code].credit;
      }
    });
    const kdvSummary = {
      hesaplananKdv,
      indirilecekKdv,
      tahminiOdenecekKdv: hesaplananKdv - indirilecekKdv,
    };

    // --- CARİ HESAPLAR TAKİBİ (120 Alıcılar & 320 Satıcılar) ---
    const alicilar = [];
    const saticilar = [];
    Object.keys(asOfTotals)
      .sort((a, b) => a.localeCompare(b, 'tr'))
      .forEach((code) => {
        const { debit, credit } = asOfTotals[code];
        const name = accountMap[code]?.name || code;
        if (code.startsWith('120')) {
          alicilar.push({ code, name, debit, credit, balance: debit - credit });
        } else if (code.startsWith('320')) {
          saticilar.push({ code, name, debit, credit, balance: credit - debit });
        }
      });
    const cariSummary = {
      alicilar,
      saticilar,
      totalAlicilar: alicilar.reduce((s, x) => s + x.balance, 0),
      totalSaticilar: saticilar.reduce((s, x) => s + x.balance, 0),
    };

    // --- VADE TAKİBİ (1, 2, 3, 4 ile başlayan hesaplarda vade girilmiş satırlar) ---
    const nowDay = new Date(todayStr + 'T00:00:00');
    const dueItems = [];
    const checkItems = [];

    vouchers.forEach((v) => {
      (v.lines || []).forEach((l) => {
        const firstDigit = l.accountCode?.[0];
        const amount = (Number(l.debit) || 0) > 0 ? Number(l.debit) : Number(l.credit) || 0;
        const side = (Number(l.debit) || 0) > 0 ? 'borc' : 'alacak';

        let daysLeft = null;
        let status = 'belirsiz';
        if (l.dueDate) {
          const target = new Date(l.dueDate + 'T00:00:00');
          daysLeft = Math.round((target - nowDay) / (1000 * 60 * 60 * 24));
          if (daysLeft < 0) status = 'gecikmis';
          else if (daysLeft === 0) status = 'bugun';
          else if (daysLeft <= 7) status = 'yaklasan';
          else status = 'ileri';
        }

        if (['1', '2', '3', '4'].includes(firstDigit) && l.dueDate) {
          dueItems.push({
            id: `${v.id}-${l.id}`,
            voucherId: v.id,
            voucherNo: v.voucherNo,
            voucherDate: v.date,
            dueDate: l.dueDate,
            daysLeft,
            status,
            accountCode: l.accountCode,
            accountName: accountMap[l.accountCode]?.name || l.accountCode,
            description: l.description || v.description,
            side,
            amount,
            group: firstDigit === '1' || firstDigit === '2' ? 'alacak_varlik' : 'borc_kaynak',
            checkNo: l.checkNo || '',
            checkBank: l.checkBank || '',
          });
        }

        if (l.accountCode.startsWith('101') || l.accountCode.startsWith('103')) {
          checkItems.push({
            id: `${v.id}-${l.id}`,
            voucherId: v.id,
            voucherNo: v.voucherNo,
            voucherDate: v.date,
            dueDate: l.dueDate || '',
            daysLeft,
            status,
            accountCode: l.accountCode,
            accountName: accountMap[l.accountCode]?.name || l.accountCode,
            description: l.description || v.description,
            side,
            amount,
            checkType: l.accountCode.startsWith('101') ? 'alinan' : 'verilen',
            checkNo: l.checkNo || '-',
            checkBank: l.checkBank || '-',
          });
        }
      });
    });

    dueItems.sort((a, b) => a.dueDate.localeCompare(b.dueDate));
    checkItems.sort((a, b) => (a.dueDate || '9999-12-31').localeCompare(b.dueDate || '9999-12-31'));

    let portfoyCekTotal = 0;
    let verilenCekTotal = 0;
    Object.keys(asOfTotals).forEach((code) => {
      if (code.startsWith('101')) {
        portfoyCekTotal += asOfTotals[code].debit - asOfTotals[code].credit;
      } else if (code.startsWith('103')) {
        verilenCekTotal += asOfTotals[code].credit - asOfTotals[code].debit;
      }
    });

    const checkSummary = {
      items: checkItems,
      portfoyCekTotal,
      verilenCekTotal,
    };

    const inventoryValuation = calculateInventoryValuation(inventory);

    return {
      mizanDetail,
      mizanMain,
      incomeStatement,
      balanceSheet,
      cashFlow,
      currentCash: balanceSheetCash,
      currentCardDebt,
      kdvSummary,
      cariSummary,
      dueItems,
      checkSummary,
      inventoryValuation,
    };
  }, [vouchers, dateRange, accountMap, todayStr, inventory]);

  // --- Otomatik Fiş Ekleme Yardımcıları (KDV Tahakkuk, Stok/Üretim, Dönem Sonu) ---
  const appendAutoVoucher = ({ date, type = 'Mahsup', description, lines }) => {
    const cleanLines = lines.filter((l) => (Number(l.debit) || 0) > 0.001 || (Number(l.credit) || 0) > 0.001);
    if (cleanLines.length < 2) {
      showToast('Oluşturulacak bakiye/satır bulunamadı.', 'error');
      return null;
    }
    const maxNo = vouchers.reduce((m, v) => Math.max(m, v.voucherNo || 0), 0);
    const newVoucher = {
      id: `v-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      voucherNo: maxNo + 1,
      date,
      type,
      description,
      lines: cleanLines.map((l, idx) => ({
        id: `al-${Date.now()}-${idx}`,
        accountCode: l.accountCode,
        description: l.description || description,
        debit: Number((Number(l.debit) || 0).toFixed(2)),
        credit: Number((Number(l.credit) || 0).toFixed(2)),
      })),
    };
    setVouchers((prev) => [newVoucher, ...prev]);
    return newVoucher;
  };

  // 1) Ay Sonu Otomatik KDV Tahakkuku
  const handleCreateMonthlyKdvVoucher = (yearMonth) => {
    const [y, m] = yearMonth.split('-').map(Number);
    const lastDay = new Date(y, m, 0).getDate();
    const endDate = `${yearMonth}-${String(lastDay).padStart(2, '0')}`;

    const upToDate = vouchers.filter((v) => v.date <= endDate);
    let b391 = 0; // alacak bakiye
    let b191 = 0; // borç bakiye
    let b190 = 0; // borç bakiye (devreden)

    upToDate.forEach((v) => {
      (v.lines || []).forEach((l) => {
        const d = Number(l.debit) || 0;
        const c = Number(l.credit) || 0;
        if (l.accountCode.startsWith('391')) b391 += c - d;
        else if (l.accountCode.startsWith('191')) b191 += d - c;
        else if (l.accountCode.startsWith('190')) b190 += d - c;
      });
    });

    b391 = Number(Math.max(0, b391).toFixed(2));
    b191 = Number(Math.max(0, b191).toFixed(2));
    b190 = Number(Math.max(0, b190).toFixed(2));

    if (b391 < 0.01 && b191 < 0.01) {
      showToast(`${yearMonth} dönemi için kapatılacak 391 veya 191 KDV bakiyesi yok.`, 'error');
      return;
    }

    const lines = [];
    if (b391 > 0) lines.push({ accountCode: '391.01', description: `${yearMonth} Hesaplanan KDV kapama`, debit: b391, credit: 0 });
    if (b191 > 0) lines.push({ accountCode: '191.01', description: `${yearMonth} İndirilecek KDV kapama`, debit: 0, credit: b191 });

    const totalDeductible = Number((b191 + b190).toFixed(2));
    if (b391 > totalDeductible) {
      if (b190 > 0) {
        lines.push({ accountCode: '190.01', description: 'Önceki dönem Devreden KDV mahsubu', debit: 0, credit: b190 });
      }
      const payable = Number((b391 - totalDeductible).toFixed(2));
      lines.push({ accountCode: '360.01', description: `${yearMonth} Ödenecek KDV tahakkuku`, debit: 0, credit: payable });
    } else if (b391 >= b191) {
      const used190 = Number((b391 - b191).toFixed(2));
      if (used190 > 0) {
        lines.push({ accountCode: '190.01', description: 'Devreden KDV mahsubu', debit: 0, credit: used190 });
      }
    } else {
      const newDevreden = Number((b191 - b391).toFixed(2));
      lines.push({ accountCode: '190.01', description: `${yearMonth} Sonraki döneme Devreden KDV`, debit: newDevreden, credit: 0 });
    }

    const created = appendAutoVoucher({
      date: endDate,
      type: 'Mahsup',
      description: `${yearMonth} Ay Sonu KDV Tahakkuk Fişi`,
      lines,
    });
    if (created) {
      showToast(`#${created.voucherNo} KDV Tahakkuk Fişi (${endDate}) oluşturuldu.`);
    }
  };

  // 2) Dönem Sonu 7xx Yansıtma + 6xx Gelir Tablosu -> 690 -> 590/591 Bilanço Virmanı
  const handleCreatePeriodEndTransferVoucher = (closingDate) => {
    const upToDate = vouchers.filter((v) => v.date <= closingDate);
    const totals = {};
    upToDate.forEach((v) => {
      (v.lines || []).forEach((l) => {
        if (!totals[l.accountCode]) totals[l.accountCode] = { d: 0, c: 0 };
        totals[l.accountCode].d += Number(l.debit) || 0;
        totals[l.accountCode].c += Number(l.credit) || 0;
      });
    });

    const lines = [];
    let netProfit = 0;

    Object.keys(totals)
      .sort((a, b) => a.localeCompare(b, 'tr'))
      .forEach((code) => {
        const diff = Number((totals[code].d - totals[code].c).toFixed(2));
        if (Math.abs(diff) < 0.01) return;
        if (code.startsWith('6') || code.startsWith('7')) {
          if (diff > 0) {
            // Borç bakiyeli gider/maliyet hesabı -> Alacak yazılarak kapatılır, kârı azaltır
            lines.push({
              accountCode: code,
              description: `${code} dönem sonu virman`,
              debit: 0,
              credit: diff,
            });
            netProfit -= diff;
          } else {
            // Alacak bakiyeli gelir hesabı -> Borç yazılarak kapatılır, kârı artırır
            const absVal = Math.abs(diff);
            lines.push({
              accountCode: code,
              description: `${code} dönem sonu virman`,
              debit: absVal,
              credit: 0,
            });
            netProfit += absVal;
          }
        }
      });

    if (lines.length === 0) {
      showToast('Virman yapılacak açık 6xx veya 7xx hesap bakiyesi bulunamadı.', 'error');
      return;
    }

    netProfit = Number(netProfit.toFixed(2));
    if (netProfit > 0) {
      lines.push({
        accountCode: '590.01',
        description: 'Dönem Net Kârının Bilançoya Virmanı (690 → 590)',
        debit: 0,
        credit: netProfit,
      });
    } else if (netProfit < 0) {
      lines.push({
        accountCode: '591.01',
        description: 'Dönem Net Zararının Bilançoya Virmanı (690 → 591)',
        debit: Math.abs(netProfit),
        credit: 0,
      });
    }

    const created = appendAutoVoucher({
      date: closingDate,
      type: 'Mahsup',
      description: `Dönem Sonu Virman ve Bilançoya Aktarım Fişi (${closingDate})`,
      lines,
    });
    if (created) {
      showToast(`#${created.voucherNo} Dönem Sonu Virman Fişi oluşturuldu.`);
    }
  };

  // 3) Resmi Kapanış Fişi (Bilanço Hesaplarını Sıfırlama)
  const handleCreateClosingVoucher = (closingDate) => {
    const upToDate = vouchers.filter((v) => v.date <= closingDate);
    const totals = {};
    upToDate.forEach((v) => {
      (v.lines || []).forEach((l) => {
        if (!totals[l.accountCode]) totals[l.accountCode] = { d: 0, c: 0 };
        totals[l.accountCode].d += Number(l.debit) || 0;
        totals[l.accountCode].c += Number(l.credit) || 0;
      });
    });

    // Önce açık 6xx/7xx var mı kontrol et
    const hasOpenIncomeExp = Object.keys(totals).some(
      (code) => (code.startsWith('6') || code.startsWith('7')) && Math.abs(totals[code].d - totals[code].c) >= 0.01
    );
    if (hasOpenIncomeExp) {
      showToast('Önce Adım 1 (Gelir/Gider Bilançoya Virman) fişini oluşturmalısınız.', 'error');
      return;
    }

    const lines = [];
    Object.keys(totals)
      .sort((a, b) => a.localeCompare(b, 'tr'))
      .forEach((code) => {
        const diff = Number((totals[code].d - totals[code].c).toFixed(2));
        if (Math.abs(diff) < 0.01) return;
        if (diff > 0) {
          lines.push({ accountCode: code, description: 'Dönem sonu hesap kapanışı', debit: 0, credit: diff });
        } else {
          lines.push({ accountCode: code, description: 'Dönem sonu hesap kapanışı', debit: Math.abs(diff), credit: 0 });
        }
      });

    if (lines.length < 2) {
      showToast('Kapatılacak açık bilanço hesabı bulunamadı.', 'error');
      return;
    }

    const created = appendAutoVoucher({
      date: closingDate,
      type: 'Kapanış',
      description: `Dönem Sonu Kapanış Fişi (${closingDate})`,
      lines,
    });
    if (created) {
      showToast(`#${created.voucherNo} Kapanış Fişi oluşturuldu.`);
    }
  };

  // 4) Kapanış Fişinden Yeni Dönem Açılış Fişi Oluşturma
  const handleCreateOpeningFromClosingVoucher = (openingDate) => {
    const closingVoucher = [...vouchers]
      .sort((a, b) => b.date.localeCompare(a.date) || b.voucherNo - a.voucherNo)
      .find((v) => v.type === 'Kapanış');

    if (!closingVoucher) {
      showToast('Önce bir Kapanış Fişi oluşturmalısınız.', 'error');
      return;
    }

    // Kapanış fişindeki borç ve alacakları tam tersine çevir
    const openingLines = closingVoucher.lines.map((l) => ({
      accountCode: l.accountCode,
      description: `Kapanış Fişi #${closingVoucher.voucherNo} devri`,
      debit: Number(l.credit) || 0,
      credit: Number(l.debit) || 0,
    }));

    const created = appendAutoVoucher({
      date: openingDate,
      type: 'Açılış',
      description: `Yeni Dönem Açılış Fişi (Kapanış #${closingVoucher.voucherNo} Devri)`,
      lines: openingLines,
    });
    if (created) {
      showToast(`#${created.voucherNo} Yeni Dönem Açılış Fişi (${openingDate}) oluşturuldu.`);
    }
  };

  // --- Stok ve Üretim (BOM) İşlem Handler'ları ---
  const handleAddInventoryItem = (newItem) => {
    if (!newItem.code.trim() || !newItem.name.trim()) {
      showToast('Stok kodu ve adı zorunludur.', 'error');
      return false;
    }
    const created = {
      id: `st-${Date.now()}`,
      code: newItem.code.trim().toUpperCase(),
      name: newItem.name.trim(),
      category: newItem.category, // hammadde | ticari | mamul
      accountCode:
        newItem.category === 'hammadde'
          ? '150.01'
          : newItem.category === 'mamul'
          ? '152.01'
          : '153.01',
      unit: newItem.unit.trim() || 'adet',
      salePrice: parseFloat(newItem.salePrice) || 0,
      minStock: parseFloat(newItem.minStock) || 0,
    };
    setInventory((prev) => ({ ...prev, items: [...prev.items, created] }));
    showToast(`${created.code} - ${created.name} stok kartı eklendi.`);
    return true;
  };

  const handleStockTransaction = ({ itemId, type, qty, unitCost, unitPrice, date, note, postVoucher, vatRate }) => {
    const item = inventory.items.find((i) => i.id === itemId);
    const numQty = parseFloat(qty) || 0;
    if (!item || numQty <= 0) {
      showToast('Geçerli bir stok ve miktar girin.', 'error');
      return false;
    }

    const val = accountingEngine.inventoryValuation.byItem[itemId];
    if (type === 'out' && (!val || val.currentQty + 0.0001 < numQty)) {
      showToast(`Yetersiz stok! Mevcut: ${val ? val.currentQty.toFixed(2) : 0} ${item.unit}`, 'error');
      return false;
    }

    const mov = {
      id: `mv-${Date.now()}`,
      itemId,
      date: date || todayStr,
      type,
      qty: numQty,
      unitCost: type === 'in' ? parseFloat(unitCost) || 0 : 0,
      unitPrice: type === 'out' ? parseFloat(unitPrice) || item.salePrice || 0 : 0,
      isSale: type === 'out',
      note: note?.trim() || (type === 'in' ? 'Stok Alışı' : 'Stok Satışı'),
    };

    const nextInv = { ...inventory, movements: [...inventory.movements, mov] };
    setInventory(nextInv);

    // İstenirse otomatik TDHP Yevmiye + SMM Fişi oluştur
    if (postVoucher) {
      const rate = (parseFloat(vatRate) || 0) / 100;
      if (type === 'in') {
        const base = Number((numQty * mov.unitCost).toFixed(2));
        const vat = Number((base * rate).toFixed(2));
        const total = Number((base + vat).toFixed(2));
        const lines = [
          { accountCode: item.accountCode, description: `${item.name} (${numQty} ${item.unit} alış)`, debit: base, credit: 0 },
        ];
        if (vat > 0) lines.push({ accountCode: '191.01', description: 'Alış KDV', debit: vat, credit: 0 });
        lines.push({ accountCode: '102.01', description: `${item.name} alış ödemesi`, debit: 0, credit: total });
        appendAutoVoucher({ date: mov.date, type: 'Mahsup', description: `Stok Alışı: ${item.name}`, lines });
      } else {
        // Yeni hareketin hesaplanan SMM maliyetini bul
        const afterCalc = calculateInventoryValuation(nextInv);
        const targetMov = afterCalc.byItem[itemId]?.movements.find((m) => m.id === mov.id);
        const cogsAmount = Number((targetMov?.computedCost || 0).toFixed(2));
        const baseRev = Number((numQty * mov.unitPrice).toFixed(2));
        const vat = Number((baseRev * rate).toFixed(2));
        const totalRec = Number((baseRev + vat).toFixed(2));
        const smmAccount = item.category === 'mamul' ? '620.01' : '621.01';

        const lines = [
          { accountCode: '102.01', description: `${item.name} satış tahsilatı`, debit: totalRec, credit: 0 },
          { accountCode: '600.02', description: `${item.name} (${numQty} ${item.unit} satış)`, debit: 0, credit: baseRev },
        ];
        if (vat > 0) lines.push({ accountCode: '391.01', description: 'Satış KDV', debit: 0, credit: vat });
        if (cogsAmount > 0) {
          lines.push({ accountCode: smmAccount, description: `${item.name} SMM (${inventory.valuationMethod})`, debit: cogsAmount, credit: 0 });
          lines.push({ accountCode: item.accountCode, description: `${item.name} stok çıkışı`, debit: 0, credit: cogsAmount });
        }
        appendAutoVoucher({ date: mov.date, type: 'Mahsup', description: `Stok Satışı & SMM: ${item.name}`, lines });
      }
    }

    showToast(type === 'in' ? 'Stok girişi kaydedildi.' : 'Stok satışı ve SMM hesaplandı.');
    return true;
  };

  const handleAddRecipe = (recipe) => {
    if (!recipe.productId || !recipe.components || recipe.components.length === 0) {
      showToast('Mamul ve en az 1 hammadde bileşeni seçmelisiniz.', 'error');
      return false;
    }
    const created = {
      id: `rcp-${Date.now()}`,
      productId: recipe.productId,
      name: recipe.name.trim() || 'Ürün Reçetesi',
      overheadPerUnit: parseFloat(recipe.overheadPerUnit) || 0,
      components: recipe.components.map((c) => ({
        itemId: c.itemId,
        qtyPerUnit: parseFloat(c.qtyPerUnit) || 0,
      })).filter((c) => c.qtyPerUnit > 0),
    };
    setInventory((prev) => ({ ...prev, recipes: [...(prev.recipes || []), created] }));
    showToast('Ürün ağacı (reçete) kaydedildi.');
    return true;
  };

  const handleExecuteProduction = ({ recipeId, produceQty, date, postVoucher }) => {
    const recipe = (inventory.recipes || []).find((r) => r.id === recipeId);
    const qty = parseFloat(produceQty) || 0;
    if (!recipe || qty <= 0) {
      showToast('Geçerli bir reçete ve üretim miktarı girin.', 'error');
      return false;
    }
    const product = inventory.items.find((i) => i.id === recipe.productId);
    if (!product) return false;

    const valMap = accountingEngine.inventoryValuation.byItem;
    // Hammadde stok yeterlilik kontrolü
    for (const comp of recipe.components) {
      const needed = comp.qtyPerUnit * qty;
      const available = valMap[comp.itemId]?.currentQty || 0;
      const compItem = inventory.items.find((i) => i.id === comp.itemId);
      if (available + 0.0001 < needed) {
        showToast(
          `Yetersiz hammadde: ${compItem?.name || 'Bileşen'} (Gerekli: ${needed.toFixed(2)}, Mevcut: ${available.toFixed(2)})`,
          'error'
        );
        return false;
      }
    }

    // Önce hammadde çıkışlarını ekleyip tam tüketim maliyetini (FIFO/LIFO/AVG) hesapla
    const outMovs = recipe.components.map((comp, idx) => ({
      id: `mv-prod-out-${Date.now()}-${idx}`,
      itemId: comp.itemId,
      date: date || todayStr,
      type: 'out',
      qty: Number((comp.qtyPerUnit * qty).toFixed(4)),
      unitCost: 0,
      unitPrice: 0,
      isSale: false,
      note: `Üretim sarfiyatı: ${product.name} (${qty} ${product.unit})`,
    }));

    const tempInv = { ...inventory, movements: [...inventory.movements, ...outMovs] };
    const afterOutCalc = calculateInventoryValuation(tempInv);

    let totalMaterialCost = 0;
    outMovs.forEach((m) => {
      const found = afterOutCalc.byItem[m.itemId]?.movements.find((x) => x.id === m.id);
      totalMaterialCost += found?.computedCost || 0;
    });

    const totalOverhead = (Number(recipe.overheadPerUnit) || 0) * qty;
    const totalProdCost = Number((totalMaterialCost + totalOverhead).toFixed(2));
    const unitProdCost = Number((totalProdCost / qty).toFixed(2));

    const inMov = {
      id: `mv-prod-in-${Date.now()}`,
      itemId: product.id,
      date: date || todayStr,
      type: 'in',
      qty,
      unitCost: unitProdCost,
      unitPrice: 0,
      note: `Üretim girişi (${recipe.name})`,
    };

    setInventory((prev) => ({
      ...prev,
      movements: [...prev.movements, ...outMovs, inMov],
    }));

    if (postVoucher && totalProdCost > 0) {
      const lines = [
        { accountCode: '152.01', description: `${product.name} üretim girişi (${qty} ${product.unit})`, debit: totalProdCost, credit: 0 },
        { accountCode: '150.01', description: `${product.name} hammadde sarfiyatı`, debit: 0, credit: Number(totalMaterialCost.toFixed(2)) },
      ];
      if (totalOverhead > 0) {
        lines.push({ accountCode: '771.01', description: 'Üretim işçilik / genel gider yansıtması', debit: 0, credit: Number(totalOverhead.toFixed(2)) });
      }
      appendAutoVoucher({
        date: date || todayStr,
        type: 'Mahsup',
        description: `Üretim Kaydı: ${product.name} (${qty} ${product.unit})`,
        lines,
      });
    }

    showToast(`Üretim tamamlandı! Birim maliyet: ₺${formatCurrency(unitProdCost)}`);
    return true;
  };

  // --- Hesap Ekle / Sil İşlemleri ---
  const handleAddAccount = (newAcc) => {
    const trimmedCode = newAcc.code.trim();
    const trimmedName = newAcc.name.trim();
    if (!trimmedCode || !trimmedName) {
      showToast('Hesap kodu ve adı zorunludur.', 'error');
      return false;
    }
    if (accounts.some((a) => a.code === trimmedCode)) {
      showToast(`"${trimmedCode}" hesap kodu zaten mevcut.`, 'error');
      return false;
    }
    const type = inferAccountType(trimmedCode);
    const isMain = !trimmedCode.includes('.');
    setAccounts((prev) => [...prev, { code: trimmedCode, name: trimmedName, type, isMain }]);
    showToast(`${trimmedCode} - ${trimmedName} eklendi.`);
    return true;
  };

  const handleDeleteAccount = (code) => {
    const isUsed = vouchers.some((v) => v.lines.some((l) => l.accountCode === code));
    if (isUsed) {
      showToast('Bu hesap yevmiye fişlerinde kullanıldığı için silinemez.', 'error');
      return;
    }
    const hasChildren = accounts.some((a) => a.code !== code && a.code.startsWith(code + '.'));
    if (hasChildren) {
      showToast('Alt hesapları bulunan ana hesap silinemez.', 'error');
      return;
    }
    setConfirmModal({
      title: 'Hesabı Sil',
      message: `${code} - ${accountMap[code]?.name} hesabını silmek istediğinize emin misiniz?`,
      onConfirm: () => {
        setAccounts((prev) => prev.filter((a) => a.code !== code));
        showToast('Hesap silindi.');
        setConfirmModal(null);
      },
    });
  };

  // --- Fiş Kaydet / Sil İşlemleri ---
  const handleSaveVoucher = (voucherData) => {
    if (editingVoucherId) {
      setVouchers((prev) =>
        prev.map((v) => (v.id === editingVoucherId ? { ...voucherData, id: editingVoucherId } : v))
      );
      showToast(`Fiş #${voucherData.voucherNo} güncellendi.`);
      setEditingVoucherId(null);
    } else {
      const maxNo = vouchers.reduce((m, v) => Math.max(m, v.voucherNo || 0), 0);
      const newVoucher = {
        ...voucherData,
        id: `v-${Date.now()}`,
        voucherNo: maxNo + 1,
      };
      setVouchers((prev) => [newVoucher, ...prev]);
      showToast(`Fiş #${newVoucher.voucherNo} kaydedildi.`);
    }
    setActiveTab('vouchers');
  };

  const handleDeleteVoucher = (voucher) => {
    setConfirmModal({
      title: 'Yevmiye Fişini Sil',
      message: `#${voucher.voucherNo} numaralı (${voucher.date}) fişi kalıcı olarak silmek istiyor musunuz?`,
      onConfirm: () => {
        setVouchers((prev) => prev.filter((v) => v.id !== voucher.id));
        showToast('Fiş silindi.');
        setConfirmModal(null);
      },
    });
  };

  const handleOpenMuavin = (code) => {
    setSelectedMuavinCode(code);
    setReportSubTab('muavin');
    setActiveTab('reports');
  };

  // --- Yedekleme (JSON Dışa / İçe Aktar) ---
  const handleExportJSON = () => {
    try {
      const payload = {
        app: 'Defterify',
        companyName: activeCompany.name,
        version: 2,
        exportedAt: new Date().toISOString(),
        accounts,
        vouchers,
        inventory,
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `tdhp-muhasebe-yedek-${todayStr}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('Yedek dosyası (JSON) indirildi.');
    } catch (err) {
      showToast('Yedek oluşturulurken hata oluştu.', 'error');
    }
  };

  const handleImportJSON = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (!Array.isArray(data.accounts) || !Array.isArray(data.vouchers)) {
          showToast('Geçersiz yedek dosyası formatı.', 'error');
          return;
        }
        setConfirmModal({
          title: 'Yedekten Yükle',
          message: `Yedek dosyasında ${data.accounts.length} hesap ve ${data.vouchers.length} yevmiye fişi bulundu. "${activeCompany.name}" firmasının mevcut verilerinin üzerine yazılsın mı?`,
          onConfirm: () => {
            setAccounts(ensureCoreAccounts(data.accounts));
            setVouchers(data.vouchers);
            if (data.inventory) setInventory(data.inventory);
            showToast('Veriler başarıyla yüklendi.');
            setConfirmModal(null);
          },
        });
      } catch (err) {
        showToast('JSON dosyası okunamadı.', 'error');
      }
    };
    reader.readAsText(file);
  };

  const handleResetData = (withSamples) => {
    setConfirmModal({
      title: withSamples ? 'Örnek Verileri Yükle' : 'Tüm Verileri Sıfırla',
      message: withSamples
        ? `"${activeCompany.name}" firmasının mevcut verileri silinip örnek TDHP kayıtları yüklenecek. Onaylıyor musunuz?`
        : `"${activeCompany.name}" firmasının tüm yevmiye fişleri silinecek ve varsayılan hesap planına dönülecek. Onaylıyor musunuz?`,
      onConfirm: () => {
        setAccounts(DEFAULT_ACCOUNTS);
        setVouchers(withSamples ? createSampleVouchers() : []);
        setInventory(withSamples ? createSampleInventory() : createEmptyInventory());
        showToast(withSamples ? 'Örnek veriler yüklendi.' : 'Defter sıfırlandı.');
        setConfirmModal(null);
      },
    });
  };

  // --- Çoklu Firma / Şirket İşlemleri (Ekle, Değiştir, Kaldır) ---
  const handleSwitchCompany = (id) => {
    const target = companies.find((c) => c.id === id);
    if (!target) return;
    setActiveCompanyId(id);
    setEditingVoucherId(null);
    setSelectedMuavinCode(target.accounts[0]?.code || '102.01');
    showToast(`"${target.name}" firmasına geçildi.`);
  };

  const handleAddCompany = ({ name, subtitle, withSamples }) => {
    const trimmed = name.trim();
    if (!trimmed) {
      showToast('Firma / şirket adı zorunludur.', 'error');
      return false;
    }
    const newComp = {
      id: `comp-${Date.now()}`,
      name: trimmed,
      subtitle: subtitle.trim() || 'Defterify Defteri',
      accounts: DEFAULT_ACCOUNTS,
      vouchers: withSamples ? createSampleVouchers() : [],
      inventory: withSamples ? createSampleInventory() : createEmptyInventory(),
    };
    setCompanies((prev) => [...prev, newComp]);
    setActiveCompanyId(newComp.id);
    setEditingVoucherId(null);
    showToast(`"${trimmed}" eklendi ve aktif edildi.`);
    return true;
  };

  const handleRenameCompany = (id, newName, newSubtitle) => {
    const trimmed = newName.trim();
    if (!trimmed) {
      showToast('Firma adı boş olamaz.', 'error');
      return false;
    }
    setCompanies((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, name: trimmed, subtitle: newSubtitle.trim() || c.subtitle }
          : c
      )
    );
    showToast(`Firma adı "${trimmed}" olarak güncellendi.`);
    return true;
  };

  const handleDeleteCompany = (company) => {
    if (companies.length <= 1) {
      showToast('En az bir firma bulunmalıdır, son firma silinemez.', 'error');
      return;
    }
    setConfirmModal({
      title: 'Firmayı Kaldır',
      message: `"${company.name}" firmasını ve içindeki ${company.vouchers.length} yevmiye fişini kalıcı olarak silmek istiyor musunuz?`,
      onConfirm: () => {
        const remaining = companies.filter((c) => c.id !== company.id);
        setCompanies(remaining);
        if (activeCompany.id === company.id) {
          setActiveCompanyId(remaining[0].id);
          setEditingVoucherId(null);
        }
        showToast(`"${company.name}" kaldırıldı.`);
        setConfirmModal(null);
      },
    });
  };

  // Bulunulan sayfaya göre aktif ipucu anahtarı
  const currentHintKey = activeTab === 'reports' ? `reports:${reportSubTab}` : activeTab;

  // ==========================================================================
  // ANA RENDER (DİKEY MOBİL EKRAN ÇERÇEVESİ)
  // ==========================================================================
  return (
    <div
      className={`min-h-screen flex justify-center items-start sm:py-4 font-sans antialiased selection:bg-emerald-100 ${
        darkMode ? 'dark-theme bg-slate-950 text-slate-100' : 'bg-slate-200 text-slate-900'
      }`}
    >
      {/* Ampul, 4 Ateş Böceği ve Gece/Karanlık Mod Özel Stilleri */}
      <style>{`
        @keyframes fireflyOrbit1 {
          0%, 100% { transform: translate(-11px, -11px) scale(0.8); opacity: 0.45; }
          50% { transform: translate(-16px, -16px) scale(1.25); opacity: 1; }
        }
        @keyframes fireflyOrbit2 {
          0%, 100% { transform: translate(11px, -11px) scale(0.85); opacity: 0.5; }
          50% { transform: translate(16px, -15px) scale(1.2); opacity: 1; }
        }
        @keyframes fireflyOrbit3 {
          0%, 100% { transform: translate(-11px, 11px) scale(0.9); opacity: 0.45; }
          50% { transform: translate(-15px, 15px) scale(1.25); opacity: 1; }
        }
        @keyframes fireflyOrbit4 {
          0%, 100% { transform: translate(11px, 11px) scale(0.8); opacity: 0.5; }
          50% { transform: translate(16px, 15px) scale(1.25); opacity: 1; }
        }
        @keyframes bulbGlowPulse {
          0%, 100% { box-shadow: 0 0 8px rgba(251, 191, 36, 0.55), 0 0 18px rgba(251, 191, 36, 0.25); }
          50% { box-shadow: 0 0 14px rgba(251, 191, 36, 0.9), 0 0 26px rgba(251, 191, 36, 0.45); }
        }
        .firefly-dot-1 { animation: fireflyOrbit1 1.4s ease-in-out infinite; }
        .firefly-dot-2 { animation: fireflyOrbit2 1.6s ease-in-out infinite 0.2s; }
        .firefly-dot-3 { animation: fireflyOrbit3 1.5s ease-in-out infinite 0.4s; }
        .firefly-dot-4 { animation: fireflyOrbit4 1.7s ease-in-out infinite 0.6s; }
        .bulb-active-glow { animation: bulbGlowPulse 1.8s ease-in-out infinite; }

        /* Gece / Karanlık Mod Tema Katmanı */
        .dark-theme .app-shell { background-color: #0b1120 !important; border-color: #1e293b !important; }
        .dark-theme .bg-white { background-color: #111827 !important; }
        .dark-theme .bg-white\\/95 { background-color: rgba(15, 23, 42, 0.96) !important; }
        .dark-theme .bg-slate-50, .dark-theme .bg-slate-50\\/90, .dark-theme .bg-slate-50\\/70 { background-color: #1e293b !important; }
        .dark-theme .bg-slate-100 { background-color: #1e293b !important; }
        .dark-theme .bg-slate-200\\/70 { background-color: #1e293b !important; }
        .dark-theme .text-slate-900, .dark-theme .text-slate-800 { color: #f1f5f9 !important; }
        .dark-theme .text-slate-700 { color: #cbd5e1 !important; }
        .dark-theme .text-slate-600 { color: #94a3b8 !important; }
        .dark-theme .text-slate-500 { color: #94a3b8 !important; }
        .dark-theme .border-slate-200, .dark-theme .border-slate-200\\/80, .dark-theme .border-slate-200\\/90, .dark-theme .border-slate-100, .dark-theme .border-slate-300 { border-color: #334155 !important; }
        .dark-theme .divide-slate-100 > :not([hidden]) ~ :not([hidden]) { border-color: #1e293b !important; }
        .dark-theme input, .dark-theme select, .dark-theme textarea { color: #f8fafc !important; }
        .dark-theme option { background-color: #0f172a; color: #f8fafc; }

        /* Doğrudan Pencere İçi A4 Yazdırma Kuralı */
        @media print {
          body * { visibility: hidden !important; }
          #tdhp-print-sheet, #tdhp-print-sheet * { visibility: visible !important; }
          #tdhp-print-sheet {
            position: fixed !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            max-width: none !important;
            max-height: none !important;
            overflow: visible !important;
            background: #ffffff !important;
            color: #0f172a !important;
            padding: 12mm !important;
            margin: 0 !important;
            box-shadow: none !important;
            border: none !important;
            z-index: 99999 !important;
          }
          .no-print-btn { display: none !important; }
        }
      `}</style>

      {/* Mobil Dikey Ekran Konteyneri */}
      <div className="app-shell w-full max-w-md h-[100dvh] sm:h-[820px] sm:max-h-[92vh] bg-slate-50 sm:rounded-[32px] sm:shadow-2xl sm:border sm:border-slate-300/80 flex flex-col relative overflow-hidden">
        {/* Üst Başlık (Header) */}
        <header className="bg-slate-900 text-white px-4 pt-3.5 pb-3 flex items-center justify-between shrink-0 z-20 shadow-sm">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-400 shrink-0">
              <Scale className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm font-bold tracking-tight leading-tight truncate">
                Defterify
              </h1>
              <button
                onClick={() => setCompanyModalOpen(true)}
                className="flex items-center gap-1 text-[11px] text-emerald-300 hover:text-emerald-200 leading-tight mt-0.5 max-w-[165px]"
                title="Firma Değiştir / Ekle"
              >
                <Building2 className="w-3 h-3 shrink-0" />
                <span className="truncate font-semibold">{activeCompany.name}</span>
                <ChevronDown className="w-3 h-3 shrink-0 opacity-80" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* İnteraktif Ampul + 4 Ateş Böceği İpucu Tuşu */}
            <button
              onClick={() => setHintOpen((prev) => !prev)}
              className={`relative w-8 h-8 rounded-xl flex items-center justify-center transition active:scale-95 border ${
                hintOpen
                  ? 'bg-amber-400/25 border-amber-300 text-amber-300 bulb-active-glow'
                  : 'bg-white/10 border-white/15 text-amber-200 hover:bg-amber-400/20'
              }`}
              title="Sayfa İpucu ve Muhasebe Rehberi"
              aria-label="İnteraktif İpucu"
            >
              <Lightbulb className={`w-4 h-4 ${hintOpen ? 'fill-amber-300 text-amber-300' : ''}`} />
              {hintOpen && (
                <>
                  <span className="firefly-dot-1 pointer-events-none absolute w-1.5 h-1.5 rounded-full bg-amber-300 shadow-[0_0_6px_#fde047]" />
                  <span className="firefly-dot-2 pointer-events-none absolute w-1.5 h-1.5 rounded-full bg-yellow-200 shadow-[0_0_6px_#fef08a]" />
                  <span className="firefly-dot-3 pointer-events-none absolute w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_6px_#fbbf24]" />
                  <span className="firefly-dot-4 pointer-events-none absolute w-1.5 h-1.5 rounded-full bg-lime-200 shadow-[0_0_6px_#d9f99d]" />
                </>
              )}
            </button>

            <button
              onClick={() => {
                setEditingVoucherId(null);
                setActiveTab('entry');
              }}
              className="flex items-center gap-1 bg-emerald-500 hover:bg-emerald-400 active:scale-95 transition text-slate-950 text-xs font-semibold px-2.5 py-1.5 rounded-lg"
              title="Yeni Yevmiye Fişi"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Yeni Fiş</span>
            </button>
          </div>
        </header>

        {/* Ana İçerik Alanı (Kaydırılabilir) */}
        <main className="flex-1 overflow-y-auto pb-24">
          {activeTab === 'dashboard' && (
            <DashboardView
              engine={accountingEngine}
              vouchers={vouchers}
              dateRange={dateRange}
              onNavigate={setActiveTab}
              onOpenReport={(sub) => {
                setReportSubTab(sub);
                setActiveTab('reports');
              }}
              onNewVoucher={() => {
                setEditingVoucherId(null);
                setActiveTab('entry');
              }}
            />
          )}

          {activeTab === 'vouchers' && (
            <VouchersListView
              vouchers={vouchers}
              accountMap={accountMap}
              companyName={activeCompany.name}
              showToast={showToast}
              onOpenPrintPreview={(payload, fileKey) => setPrintPreview({ payload, fileKey })}
              onEdit={(v) => {
                setEditingVoucherId(v.id);
                setActiveTab('entry');
              }}
              onDelete={handleDeleteVoucher}
              onNew={() => {
                setEditingVoucherId(null);
                setActiveTab('entry');
              }}
              onOpenMuavin={handleOpenMuavin}
            />
          )}

          {activeTab === 'entry' && (
            <VoucherEntryView
              accounts={sortedAccounts}
              postableAccounts={postableAccounts}
              accountMap={accountMap}
              initialVoucher={
                editingVoucherId ? vouchers.find((v) => v.id === editingVoucherId) : null
              }
              onSave={handleSaveVoucher}
              onCancel={() => {
                setEditingVoucherId(null);
                setActiveTab('vouchers');
              }}
              onOpenQuickAccount={() => setQuickAccountModalOpen(true)}
              showToast={showToast}
            />
          )}

          {activeTab === 'reports' && (
            <ReportsView
              subTab={reportSubTab}
              setSubTab={setReportSubTab}
              dateRange={dateRange}
              setDateRange={setDateRange}
              engine={accountingEngine}
              vouchers={vouchers}
              accounts={sortedAccounts}
              accountMap={accountMap}
              companyName={activeCompany.name}
              selectedMuavinCode={selectedMuavinCode}
              setSelectedMuavinCode={setSelectedMuavinCode}
              onOpenMuavin={handleOpenMuavin}
              showToast={showToast}
              onOpenPrintPreview={(payload, fileKey) => setPrintPreview({ payload, fileKey })}
              inventory={inventory}
              setInventory={setInventory}
              onAddInventoryItem={handleAddInventoryItem}
              onStockTransaction={handleStockTransaction}
              onAddRecipe={handleAddRecipe}
              onExecuteProduction={handleExecuteProduction}
              onCreateMonthlyKdvVoucher={handleCreateMonthlyKdvVoucher}
              onCreatePeriodEndTransferVoucher={handleCreatePeriodEndTransferVoucher}
              onCreateClosingVoucher={handleCreateClosingVoucher}
              onCreateOpeningFromClosingVoucher={handleCreateOpeningFromClosingVoucher}
              darkMode={darkMode}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsAndAccountsView
              accounts={sortedAccounts}
              vouchers={vouchers}
              companies={companies}
              activeCompany={activeCompany}
              darkMode={darkMode}
              onToggleDarkMode={() => setDarkMode((p) => !p)}
              onOpenCompanyModal={() => setCompanyModalOpen(true)}
              onSwitchCompany={handleSwitchCompany}
              onAddAccount={handleAddAccount}
              onDeleteAccount={handleDeleteAccount}
              onExportJSON={handleExportJSON}
              onImportJSON={handleImportJSON}
              onResetData={handleResetData}
              onOpenMuavin={handleOpenMuavin}
            />
          )}
        </main>

        {/* Alt Navigasyon Barı (Mobil Sayfa Altına Sabitlenmiş Tab Bar) */}
        <nav className="fixed sm:absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white/95 backdrop-blur-md border-t border-slate-200 px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] flex items-center justify-around z-30 shadow-[0_-4px_16px_rgba(15,23,42,0.06)]">
          <NavButton
            icon={Home}
            label="Özet"
            active={activeTab === 'dashboard'}
            onClick={() => setActiveTab('dashboard')}
          />
          <NavButton
            icon={BookOpen}
            label="Yevmiye"
            active={activeTab === 'vouchers'}
            onClick={() => setActiveTab('vouchers')}
          />
          <button
            onClick={() => {
              setEditingVoucherId(null);
              setActiveTab('entry');
            }}
            className={`-mt-6 w-14 h-14 rounded-2xl flex flex-col items-center justify-center shadow-lg transition active:scale-95 ${
              activeTab === 'entry'
                ? 'bg-emerald-600 text-white ring-4 ring-emerald-100'
                : 'bg-slate-900 text-emerald-400 hover:bg-slate-800'
            }`}
            aria-label="Yeni Fiş"
          >
            <Plus className="w-6 h-6" />
          </button>
          <NavButton
            icon={BarChart3}
            label="Raporlar"
            active={activeTab === 'reports'}
            onClick={() => setActiveTab('reports')}
          />
          <NavButton
            icon={Settings}
            label="Hesaplar"
            active={activeTab === 'settings'}
            onClick={() => setActiveTab('settings')}
          />
        </nav>

        {/* Hızlı Hesap Ekleme Modalı */}
        {quickAccountModalOpen && (
          <QuickAccountModal
            onClose={() => setQuickAccountModalOpen(false)}
            onAdd={(acc) => {
              const ok = handleAddAccount(acc);
              if (ok) setQuickAccountModalOpen(false);
            }}
          />
        )}

        {/* İnteraktif İpucu & Muhasebe Rehberi Modalı (Ampul + 4 Ateş Böceği) */}
        {hintOpen && (
          <InteractiveHintModal
            hintKey={currentHintKey}
            onClose={() => setHintOpen(false)}
          />
        )}

        {/* Çoklu Firma / Şirket Yönetimi Modalı */}
        {companyModalOpen && (
          <CompanyManagerModal
            companies={companies}
            activeCompany={activeCompany}
            onClose={() => setCompanyModalOpen(false)}
            onSwitch={(id) => {
              handleSwitchCompany(id);
              setCompanyModalOpen(false);
            }}
            onAdd={handleAddCompany}
            onRename={handleRenameCompany}
            onDelete={handleDeleteCompany}
          />
        )}

        {/* A4 Yazdırma / Baskı Önizleme Modalı */}
        {printPreview && (
          <PrintPreviewModal
            payload={printPreview.payload}
            fileKey={printPreview.fileKey}
            onClose={() => setPrintPreview(null)}
            showToast={showToast}
          />
        )}

        {/* Onay Modalı */}
        {confirmModal && (
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-xs p-5 shadow-xl border border-slate-100">
              <h3 className="text-base font-bold text-slate-900">{confirmModal.title}</h3>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                {confirmModal.message}
              </p>
              <div className="flex gap-2 mt-5">
                <button
                  onClick={() => setConfirmModal(null)}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-slate-100 text-slate-700 text-sm font-semibold hover:bg-slate-200 transition"
                >
                  Vazgeç
                </button>
                <button
                  onClick={confirmModal.onConfirm}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-rose-600 text-white text-sm font-semibold hover:bg-rose-700 transition"
                >
                  Onayla
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Toast Bildirimi */}
        {toast && (
          <div className="absolute top-16 left-4 right-4 z-50 flex justify-center pointer-events-none">
            <div
              className={`px-3.5 py-2.5 rounded-xl shadow-lg text-xs font-semibold flex items-center gap-2 border ${
                toast.type === 'error'
                  ? 'bg-rose-600 text-white border-rose-500'
                  : 'bg-slate-900 text-white border-slate-700'
              }`}
            >
              {toast.type === 'error' ? (
                <AlertCircle className="w-4 h-4 shrink-0" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              )}
              <span>{toast.message}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <TDHPMuhasebeApp />
    </ErrorBoundary>
  );
}

function NavButton({ icon: Icon, label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition ${
        active ? 'text-emerald-600' : 'text-slate-400 hover:text-slate-600'
      }`}
    >
      <Icon className="w-5 h-5" />
      <span className="text-[10px] font-semibold mt-0.5">{label}</span>
    </button>
  );
}

// ============================================================================
// 1. ÖZET (DASHBOARD) EKRANI
// ============================================================================
function DashboardView({ engine, vouchers, onOpenReport, onNewVoucher, onNavigate }) {
  const { balanceSheet, incomeStatement, currentCash, currentCardDebt, kdvSummary, dueItems } = engine;
  const urgentDueCount = dueItems.filter((d) => d.status === 'gecikmis' || d.status === 'bugun' || d.status === 'yaklasan').length;
  const recentVouchers = [...vouchers]
    .sort((a, b) => b.date.localeCompare(a.date) || b.voucherNo - a.voucherNo)
    .slice(0, 4);

  return (
    <div className="p-4 space-y-4">
      {/* Net Varlık (Öz Kaynak) Ana Kartı */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white rounded-2xl p-4 shadow-md relative overflow-hidden">
        <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-emerald-500/10 blur-xl" />
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-300 font-medium">Net Varlık (Öz Kaynaklar)</span>
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/20">
            Bilanço Denk
          </span>
        </div>
        <div className="text-2xl font-extrabold tracking-tight mt-1 tabular-nums">
          ₺{formatCurrency(balanceSheet.netWorth)}
        </div>
        <div className="grid grid-cols-2 gap-2.5 mt-4 pt-3 border-t border-white/10">
          <div>
            <p className="text-[11px] text-slate-400">Nakit & Banka (100+102)</p>
            <p className="text-sm font-bold text-emerald-400 tabular-nums mt-0.5">
              ₺{formatCurrency(currentCash)}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-slate-400">Kredi Kartı Borcu (309)</p>
            <p className="text-sm font-bold text-rose-400 tabular-nums mt-0.5">
              ₺{formatCurrency(currentCardDebt)}
            </p>
          </div>
        </div>
      </div>

      {/* Gelir / Gider / Net Tasarruf Özeti */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-white rounded-xl p-3 border border-slate-200/80 shadow-sm">
          <div className="flex items-center gap-1 text-emerald-600 text-[11px] font-semibold">
            <ArrowDownLeft className="w-3.5 h-3.5" />
            <span>Gelir</span>
          </div>
          <p className="text-xs font-bold text-slate-900 mt-1 tabular-nums truncate">
            ₺{formatCurrency(incomeStatement.totalRevenue)}
          </p>
        </div>
        <div className="bg-white rounded-xl p-3 border border-slate-200/80 shadow-sm">
          <div className="flex items-center gap-1 text-rose-600 text-[11px] font-semibold">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>Gider</span>
          </div>
          <p className="text-xs font-bold text-slate-900 mt-1 tabular-nums truncate">
            ₺{formatCurrency(incomeStatement.totalOperatingExp + incomeStatement.totalFinanceExp)}
          </p>
        </div>
        <div className="bg-white rounded-xl p-3 border border-slate-200/80 shadow-sm">
          <div className="flex items-center gap-1 text-indigo-600 text-[11px] font-semibold">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Net Kâr</span>
          </div>
          <p
            className={`text-xs font-bold mt-1 tabular-nums truncate ${
              incomeStatement.netProfit >= 0 ? 'text-emerald-700' : 'text-rose-700'
            }`}
          >
            ₺{formatCurrency(incomeStatement.netProfit)}
          </p>
        </div>
      </div>

      {/* Tahmini Ödenecek KDV Kartı (391 - 191) */}
      <div
        onClick={() => onOpenReport('mizan')}
        className="bg-white rounded-2xl p-3.5 border border-slate-200/90 shadow-sm cursor-pointer hover:border-emerald-400 transition space-y-2.5"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <Percent className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900">Tahmini Ödenecek KDV</p>
              <p className="text-[10px] text-slate-500">391 Hesaplanan - 191 İndirilecek</p>
            </div>
          </div>
          <div className="text-right">
            <p
              className={`text-sm font-extrabold tabular-nums ${
                kdvSummary.tahminiOdenecekKdv > 0
                  ? 'text-rose-600'
                  : kdvSummary.tahminiOdenecekKdv < 0
                  ? 'text-emerald-600'
                  : 'text-slate-700'
              }`}
            >
              ₺{formatCurrency(Math.abs(kdvSummary.tahminiOdenecekKdv))}
            </p>
            <span
              className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
                kdvSummary.tahminiOdenecekKdv > 0
                  ? 'bg-rose-50 text-rose-700'
                  : kdvSummary.tahminiOdenecekKdv < 0
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-slate-100 text-slate-500'
              }`}
            >
              {kdvSummary.tahminiOdenecekKdv > 0
                ? 'Ödenecek KDV'
                : kdvSummary.tahminiOdenecekKdv < 0
                ? 'Devreden KDV (190)'
                : 'KDV Dengede'}
            </span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-[11px]">
          <div className="flex justify-between">
            <span className="text-slate-400">391 Hesaplanan:</span>
            <span className="font-bold text-slate-800 tabular-nums">
              ₺{formatCurrency(kdvSummary.hesaplananKdv)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">191 İndirilecek:</span>
            <span className="font-bold text-slate-800 tabular-nums">
              ₺{formatCurrency(kdvSummary.indirilecekKdv)}
            </span>
          </div>
        </div>
      </div>

      {/* Hızlı Mali Tablo Kısayolları */}
      <div>
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
          Mali Tablolar & Raporlar
        </h2>
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { id: 'mizan', title: 'Mizan', desc: 'Borç / Alacak dengesi', icon: Scale, color: 'text-indigo-600 bg-indigo-50' },
            { id: 'muavin', title: 'Muavin Defter', desc: 'Hesap hareket ekstresi', icon: FileText, color: 'text-sky-600 bg-sky-50' },
            { id: 'bilanco', title: 'Bilanço', desc: 'Aktif / Pasif tablosu', icon: FolderTree, color: 'text-emerald-600 bg-emerald-50' },
            { id: 'gelir', title: 'Gelir Tablosu', desc: '6xx & 7xx yansıtmalı', icon: TrendingUp, color: 'text-amber-600 bg-amber-50' },
            { id: 'nakit', title: 'Nakit Akış', desc: 'İşletme, yatırım, finans', icon: Wallet, color: 'text-purple-600 bg-purple-50' },
            { id: 'cari', title: 'Cari Hesaplar', desc: '120 Alıcı & 320 Satıcı', icon: Users, color: 'text-teal-600 bg-teal-50' },
            {
              id: 'vade',
              title: 'Vade Takibi',
              desc: urgentDueCount > 0 ? `${urgentDueCount} yaklaşan / geciken` : '1-2-3-4 vade listesi',
              icon: Clock,
              color: urgentDueCount > 0 ? 'text-rose-600 bg-rose-50' : 'text-orange-600 bg-orange-50',
            },
            { id: 'cek', title: 'Çek Takibi', desc: '101 Alınan & 103 Verilen', icon: FileCheck, color: 'text-cyan-600 bg-cyan-50' },
            { id: 'grafik', title: 'Grafik Rapor', desc: 'Pasta & çubuk analiz', icon: PieChartIcon, color: 'text-pink-600 bg-pink-50' },
            { id: 'analiz', title: 'Mali Analiz', desc: 'Oranlar & tavsiyeler', icon: Activity, color: 'text-violet-600 bg-violet-50' },
            { id: 'stok', title: 'Stok & Üretim', desc: 'FIFO/LIFO, SMM & BOM', icon: Package, color: 'text-lime-700 bg-lime-50' },
            { id: 'donem', title: 'Dönem Sonu', desc: 'KDV, virman & kapanış', icon: Lock, color: 'text-slate-700 bg-slate-100' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => onOpenReport(item.id)}
              className="bg-white p-3 rounded-xl border border-slate-200/80 flex items-center gap-2.5 text-left hover:border-emerald-400 active:scale-[0.98] transition shadow-sm"
            >
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${item.color}`}>
                <item.icon className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-800 truncate">{item.title}</p>
                <p className="text-[10px] text-slate-500 truncate">{item.desc}</p>
              </div>
            </button>
          ))}
          <button
            onClick={onNewVoucher}
            className="bg-emerald-50 p-3 rounded-xl border border-emerald-200 flex items-center gap-2.5 text-left hover:bg-emerald-100/70 active:scale-[0.98] transition"
          >
            <div className="w-9 h-9 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <PlusCircle className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-emerald-950 truncate">Yeni Fiş Gir</p>
              <p className="text-[10px] text-emerald-700 truncate">Hızlı yevmiye kaydı</p>
            </div>
          </button>
        </div>
      </div>

      {/* Son Yevmiye Fişleri */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Son Yevmiye Kayıtları
          </h2>
          <button
            onClick={() => onNavigate('vouchers')}
            className="text-xs font-semibold text-emerald-600 hover:underline"
          >
            Tümünü Gör
          </button>
        </div>
        <div className="space-y-2">
          {recentVouchers.length === 0 ? (
            <div className="bg-white rounded-xl p-6 text-center border border-dashed border-slate-300 text-xs text-slate-500">
              Henüz yevmiye fişi bulunmuyor.
            </div>
          ) : (
            recentVouchers.map((v) => {
              const total = v.lines.reduce((s, l) => s + (Number(l.debit) || 0), 0);
              return (
                <div
                  key={v.id}
                  onClick={() => onNavigate('vouchers')}
                  className="bg-white rounded-xl p-3 border border-slate-200/80 flex items-center justify-between cursor-pointer hover:border-slate-300 transition"
                >
                  <div className="min-w-0 pr-2">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                        #{v.voucherNo}
                      </span>
                      <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                        {v.type}
                      </span>
                      <span className="text-[10px] text-slate-400">{v.date}</span>
                    </div>
                    <p className="text-xs font-semibold text-slate-800 truncate mt-1">
                      {v.description || 'Açıklamasız fiş'}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs font-bold text-slate-900 tabular-nums">
                      ₺{formatCurrency(total)}
                    </p>
                    <p className="text-[10px] text-slate-400">{v.lines.length} satır</p>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 2. YEVMİYE DEFTERİ (FİŞ LİSTESİ) EKRANI
// ============================================================================
function VouchersListView({
  vouchers,
  accountMap,
  companyName,
  showToast,
  onOpenPrintPreview,
  onEdit,
  onDelete,
  onNew,
  onOpenMuavin,
}) {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('Tümü');
  const [expandedId, setExpandedId] = useState(null);

  const voucherTypes = ['Tümü', 'Mahsup', 'Tahsil', 'Tediye', 'Açılış', 'Kapanış'];

  const filteredVouchers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return [...vouchers]
      .filter((v) => {
        if (typeFilter !== 'Tümü' && v.type !== typeFilter) return false;
        if (!q) return true;
        const inHeader =
          String(v.voucherNo).includes(q) ||
          (v.date || '').toLowerCase().includes(q) ||
          (v.description || '').toLowerCase().includes(q) ||
          (v.type || '').toLowerCase().includes(q);
        if (inHeader) return true;
        return (v.lines || []).some((l) => {
          const accName = accountMap[l.accountCode]?.name || '';
          return (
            (l.accountCode || '').toLowerCase().includes(q) ||
            accName.toLowerCase().includes(q) ||
            (l.description || '').toLowerCase().includes(q) ||
            (l.checkNo || '').toLowerCase().includes(q)
          );
        });
      })
      .sort((a, b) => b.date.localeCompare(a.date) || (b.voucherNo || 0) - (a.voucherNo || 0));
  }, [vouchers, search, typeFilter, accountMap]);

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const buildYevmiyeExportPayload = () => {
    let totalDebit = 0;
    let totalCredit = 0;
    const rows = [];
    filteredVouchers.forEach((v) => {
      (v.lines || []).forEach((l) => {
        const d = Number(l.debit) || 0;
        const c = Number(l.credit) || 0;
        totalDebit += d;
        totalCredit += c;
        rows.push([
          `#${v.voucherNo}`,
          v.date,
          v.type,
          l.accountCode,
          accountMap[l.accountCode]?.name || 'Tanımsız Hesap',
          l.description || v.description || '',
          d > 0 ? formatCurrency(d) : '',
          c > 0 ? formatCurrency(c) : '',
        ]);
      });
    });

    return {
      title: 'Yevmiye Defteri Dökümü',
      companyName: companyName || 'Defterify',
      periodText: `Filtre: ${typeFilter} (${filteredVouchers.length} Fiş)`,
      summaryCards: [
        { label: 'Toplam Fiş', value: String(filteredVouchers.length) },
        { label: 'Toplam Borç', value: `₺${formatCurrency(totalDebit)}` },
        { label: 'Toplam Alacak', value: `₺${formatCurrency(totalCredit)}` },
      ],
      headers: [
        { label: 'Fiş No' },
        { label: 'Tarih' },
        { label: 'Tür' },
        { label: 'Hesap Kodu' },
        { label: 'Hesap Adı' },
        { label: 'Açıklama' },
        { label: 'Borç (₺)', align: 'right' },
        { label: 'Alacak (₺)', align: 'right' },
      ],
      rows,
      footerRow: [
        'TOPLAM',
        '',
        '',
        '',
        '',
        `${rows.length} Satır`,
        formatCurrency(totalDebit),
        formatCurrency(totalCredit),
      ],
    };
  };

  return (
    <div className="p-4 space-y-3.5">
      {/* Üst Başlık ve Yeni Fiş Butonu */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-slate-900">Yevmiye Defteri</h2>
          <p className="text-[11px] text-slate-500">
            Toplam {filteredVouchers.length} fiş listeleniyor
          </p>
        </div>
        <button
          onClick={onNew}
          className="flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 active:scale-95 transition text-white text-xs font-bold px-3 py-2 rounded-xl shadow-sm"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Yeni Fiş</span>
        </button>
      </div>

      {/* Yazdır / PDF / Excel Çubuğu */}
      <div className="grid grid-cols-3 gap-1.5">
        <button
          onClick={() => onOpenPrintPreview(buildYevmiyeExportPayload(), 'yevmiye-defteri')}
          className="py-2 px-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-slate-400 text-[11px] font-bold flex items-center justify-center gap-1 active:scale-95 transition shadow-sm"
        >
          <Printer className="w-3.5 h-3.5 text-slate-600" />
          <span>Yazdır</span>
        </button>
        <button
          onClick={() => generateAndDownloadPdf(buildYevmiyeExportPayload(), 'yevmiye-defteri', showToast)}
          className="py-2 px-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 hover:bg-rose-100 text-[11px] font-bold flex items-center justify-center gap-1 active:scale-95 transition shadow-sm"
        >
          <FileText className="w-3.5 h-3.5 text-rose-600" />
          <span>PDF Oluştur</span>
        </button>
        <button
          onClick={() => exportTableToExcel(buildYevmiyeExportPayload(), 'yevmiye-defteri', showToast)}
          className="py-2 px-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100 text-[11px] font-bold flex items-center justify-center gap-1 active:scale-95 transition shadow-sm"
        >
          <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
          <span>Excel (.xls)</span>
        </button>
      </div>

      {/* Arama Çubuğu */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Fiş no, tarih, hesap kodu veya açıklama ara..."
          className="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
      </div>

      {/* Fiş Türü Filtreleri */}
      <div className="flex gap-1.5 overflow-x-auto pb-0.5">
        {voucherTypes.map((t) => (
          <button
            key={t}
            onClick={() => setTypeFilter(t)}
            className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border shrink-0 transition ${
              typeFilter === t
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Fiş Kartları Listesi */}
      <div className="space-y-2.5">
        {filteredVouchers.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center border border-dashed border-slate-300 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
              <BookOpen className="w-5 h-5" />
            </div>
            <p className="text-xs font-semibold text-slate-600">
              Kriterlere uygun yevmiye fişi bulunamadı.
            </p>
            <button
              onClick={onNew}
              className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 hover:underline pt-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>İlk fişi oluştur</span>
            </button>
          </div>
        ) : (
          filteredVouchers.map((v) => {
            const isExpanded = expandedId === v.id;
            const totalDebit = (v.lines || []).reduce((s, l) => s + (Number(l.debit) || 0), 0);
            const hasDueOrCheck = (v.lines || []).some((l) => l.dueDate || l.checkNo);

            return (
              <div
                key={v.id}
                className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden transition"
              >
                {/* Fiş Özet Başlığı (Açılır/Kapanır) */}
                <div
                  onClick={() => toggleExpand(v.id)}
                  className="p-3.5 flex items-center justify-between gap-2 cursor-pointer hover:bg-slate-50/80 transition"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700">
                        #{v.voucherNo}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                          v.type === 'Tahsil'
                            ? 'bg-emerald-50 text-emerald-700'
                            : v.type === 'Tediye'
                            ? 'bg-rose-50 text-rose-700'
                            : v.type === 'Açılış' || v.type === 'Kapanış'
                            ? 'bg-indigo-50 text-indigo-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {v.type}
                      </span>
                      <span className="text-[10px] font-medium text-slate-400">{v.date}</span>
                      {hasDueOrCheck && (
                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200/70">
                          Vadeli / Çek
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-bold text-slate-800 truncate mt-1">
                      {v.description || 'Açıklamasız fiş'}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <div className="text-right">
                      <p className="text-xs font-extrabold text-slate-900 tabular-nums">
                        ₺{formatCurrency(totalDebit)}
                      </p>
                      <p className="text-[10px] text-slate-400">{(v.lines || []).length} satır</p>
                    </div>
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                </div>

                {/* Açılan Fiş Satırları ve İşlem Butonları */}
                {isExpanded && (
                  <div className="border-t border-slate-100 bg-slate-50/70">
                    <div className="divide-y divide-slate-100">
                      {(v.lines || []).map((line) => {
                        const accName = accountMap[line.accountCode]?.name || 'Tanımsız Hesap';
                        const debit = Number(line.debit) || 0;
                        const credit = Number(line.credit) || 0;

                        return (
                          <div
                            key={line.id}
                            onClick={() => onOpenMuavin(line.accountCode)}
                            className="px-3.5 py-2.5 hover:bg-white cursor-pointer transition space-y-1"
                            title="Bu hesabın Muavin ekstresini aç"
                          >
                            <div className="flex items-center justify-between gap-2 text-xs">
                              <div className="min-w-0 flex-1 truncate">
                                <span className="font-mono text-[11px] font-bold text-indigo-700 mr-1.5">
                                  {line.accountCode}
                                </span>
                                <span className="font-semibold text-slate-800">{accName}</span>
                              </div>
                              <div className="shrink-0 text-right tabular-nums font-bold">
                                {debit > 0 ? (
                                  <span className="text-indigo-700">
                                    B: ₺{formatCurrency(debit)}
                                  </span>
                                ) : (
                                  <span className="text-emerald-700">
                                    A: ₺{formatCurrency(credit)}
                                  </span>
                                )}
                              </div>
                            </div>

                            {line.description && (
                              <p className="text-[11px] text-slate-500 pl-0.5 truncate">
                                {line.description}
                              </p>
                            )}

                            {(line.dueDate || line.checkNo || line.checkBank) && (
                              <div className="flex flex-wrap gap-1.5 pt-0.5">
                                {line.dueDate && (
                                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold bg-amber-50 text-amber-800 border border-amber-200/70 px-1.5 py-0.5 rounded-md">
                                    <Calendar className="w-3 h-3" />
                                    Vade: {line.dueDate}
                                  </span>
                                )}
                                {line.checkNo && (
                                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold bg-cyan-50 text-cyan-800 border border-cyan-200/70 px-1.5 py-0.5 rounded-md">
                                    <FileCheck className="w-3 h-3" />
                                    Çek: {line.checkNo}
                                    {line.checkBank ? ` (${line.checkBank})` : ''}
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Düzenle & Sil Alt Barı */}
                    <div className="px-3.5 py-2.5 bg-white border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[10px] text-slate-400">
                        Satıra dokun → Muavin Ekstresi
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onEdit(v);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 text-[11px] font-bold hover:bg-indigo-100 transition"
                        >
                          <Edit3 className="w-3 h-3" />
                          <span>Düzenle</span>
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onDelete(v);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-50 text-rose-700 text-[11px] font-bold hover:bg-rose-100 transition"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Sil</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 3. YEVMİYE FİŞİ GİRİŞİ
// ============================================================================
function VoucherEntryView({
  postableAccounts,
  initialVoucher,
  onSave,
  onCancel,
  onOpenQuickAccount,
  showToast,
}) {
  const todayStr = new Date().toISOString().split('T')[0];

  const [date, setDate] = useState(initialVoucher?.date || todayStr);
  const [type, setType] = useState(initialVoucher?.type || 'Mahsup');
  const [description, setDescription] = useState(initialVoucher?.description || '');
  const [lines, setLines] = useState(
    initialVoucher?.lines?.length
      ? initialVoucher.lines.map((l) => ({
          ...l,
          debit: l.debit || '',
          credit: l.credit || '',
          dueDate: l.dueDate || '',
          checkNo: l.checkNo || '',
          checkBank: l.checkBank || '',
        }))
      : [
          { id: `l-${Date.now()}-1`, accountCode: '770.01', description: '', debit: '', credit: '', dueDate: '', checkNo: '', checkBank: '' },
          { id: `l-${Date.now()}-2`, accountCode: '309.01', description: '', debit: '', credit: '', dueDate: '', checkNo: '', checkBank: '' },
        ]
  );

  const totalDebit = lines.reduce((s, l) => s + (parseFloat(l.debit) || 0), 0);
  const totalCredit = lines.reduce((s, l) => s + (parseFloat(l.credit) || 0), 0);
  const diff = Number((totalDebit - totalCredit).toFixed(2));
  const isBalanced = Math.abs(diff) < 0.01 && totalDebit > 0;

  const updateLine = (id, field, value) => {
    setLines((prev) =>
      prev.map((l) => {
        if (l.id !== id) return l;
        const updated = { ...l, [field]: value };
        // Aynı satırda hem borç hem alacak girilmesini engelle
        if (field === 'debit' && parseFloat(value) > 0) updated.credit = '';
        if (field === 'credit' && parseFloat(value) > 0) updated.debit = '';
        return updated;
      })
    );
  };

  const addLine = () => {
    setLines((prev) => [
      ...prev,
      {
        id: `l-${Date.now()}-${Math.random()}`,
        accountCode: postableAccounts[0]?.code || '100.01',
        description: '',
        debit: '',
        credit: '',
        dueDate: '',
        checkNo: '',
        checkBank: '',
      },
    ]);
  };

  const removeLine = (id) => {
    if (lines.length <= 2) {
      showToast('Bir yevmiye fişinde en az 2 satır olmalıdır.', 'error');
      return;
    }
    setLines((prev) => prev.filter((l) => l.id !== id));
  };

  // Farkı tek dokunuşla kapat
  const handleAutoBalance = () => {
    if (Math.abs(diff) < 0.01) return;
    const absDiff = Math.abs(diff).toFixed(2);
    const emptyIdx = lines.findIndex((l) => !parseFloat(l.debit) && !parseFloat(l.credit));
    if (emptyIdx !== -1) {
      setLines((prev) =>
        prev.map((l, idx) => {
          if (idx !== emptyIdx) return l;
          return diff > 0
            ? { ...l, credit: absDiff, debit: '' }
            : { ...l, debit: absDiff, credit: '' };
        })
      );
    } else {
      setLines((prev) => [
        ...prev,
        {
          id: `l-${Date.now()}`,
          accountCode: diff > 0 ? '102.01' : '770.01',
          description: 'Dengeleme satırı',
          debit: diff < 0 ? absDiff : '',
          credit: diff > 0 ? absDiff : '',
          dueDate: '',
          checkNo: '',
          checkBank: '',
        },
      ]);
    }
  };

  // Hızlı Şablonlar
  const applyTemplate = (tpl) => {
    if (tpl === 'market_kk') {
      setType('Mahsup');
      setDescription('Market alışverişi (Kredi Kartı)');
      setLines([
        { id: `t1-${Date.now()}`, accountCode: '770.01', description: 'Market harcaması', debit: '', credit: '', dueDate: '', checkNo: '', checkBank: '' },
        { id: `t2-${Date.now()}`, accountCode: '309.01', description: 'Kredi kartı', debit: '', credit: '', dueDate: '', checkNo: '', checkBank: '' },
      ]);
    } else if (tpl === 'maas') {
      setType('Tahsil');
      setDescription('Aylık maaş tahsilatı');
      setLines([
        { id: `t1-${Date.now()}`, accountCode: '102.01', description: 'Bankaya yatan maaş', debit: '', credit: '', dueDate: '', checkNo: '', checkBank: '' },
        { id: `t2-${Date.now()}`, accountCode: '600.01', description: 'Maaş geliri', debit: '', credit: '', dueDate: '', checkNo: '', checkBank: '' },
      ]);
    } else if (tpl === 'kk_odeme') {
      setType('Tediye');
      setDescription('Kredi kartı borç ödemesi');
      setLines([
        { id: `t1-${Date.now()}`, accountCode: '309.01', description: 'Kart borç kapatma', debit: '', credit: '', dueDate: '', checkNo: '', checkBank: '' },
        { id: `t2-${Date.now()}`, accountCode: '102.01', description: 'Bankadan ödeme', debit: '', credit: '', dueDate: '', checkNo: '', checkBank: '' },
      ]);
    } else if (tpl === 'satis_kdv') {
      setType('Mahsup');
      setDescription('Vadeli hizmet/ürün satışı (KDV dahil)');
      setLines([
        { id: `t1-${Date.now()}`, accountCode: '120.01', description: 'Alıcı cari borç', debit: '', credit: '', dueDate: todayStr, checkNo: '', checkBank: '' },
        { id: `t2-${Date.now()}`, accountCode: '600.02', description: 'Satış matrahı', debit: '', credit: '', dueDate: '', checkNo: '', checkBank: '' },
        { id: `t3-${Date.now()}`, accountCode: '391.01', description: 'Hesaplanan KDV', debit: '', credit: '', dueDate: '', checkNo: '', checkBank: '' },
      ]);
    } else if (tpl === 'alis_kdv') {
      setType('Mahsup');
      setDescription('Satıcıdan vadeli alım (KDV dahil)');
      setLines([
        { id: `t1-${Date.now()}`, accountCode: '770.01', description: 'Alım matrahı', debit: '', credit: '', dueDate: '', checkNo: '', checkBank: '' },
        { id: `t2-${Date.now()}`, accountCode: '191.01', description: 'İndirilecek KDV', debit: '', credit: '', dueDate: '', checkNo: '', checkBank: '' },
        { id: `t3-${Date.now()}`, accountCode: '320.01', description: 'Satıcı cari alacak', debit: '', credit: '', dueDate: todayStr, checkNo: '', checkBank: '' },
      ]);
    }
  };

  const handleSubmit = () => {
    const cleanedLines = lines
      .map((l) => {
        const supportsDue = ['1', '2', '3', '4'].includes(l.accountCode?.[0]);
        const isCheck = l.accountCode?.startsWith('101') || l.accountCode?.startsWith('103');
        return {
          id: l.id,
          accountCode: l.accountCode,
          description: l.description.trim(),
          debit: parseFloat(l.debit) || 0,
          credit: parseFloat(l.credit) || 0,
          ...(supportsDue && l.dueDate ? { dueDate: l.dueDate } : {}),
          ...(isCheck && l.checkNo?.trim() ? { checkNo: l.checkNo.trim() } : {}),
          ...(isCheck && l.checkBank?.trim() ? { checkBank: l.checkBank.trim() } : {}),
        };
      })
      .filter((l) => l.debit > 0 || l.credit > 0);

    if (cleanedLines.length < 2) {
      showToast('En az iki tutarlı yevmiye satırı girmelisiniz.', 'error');
      return;
    }
    if (!isBalanced) {
      showToast('Borç ve Alacak toplamları eşit olmadan fiş kaydedilemez.', 'error');
      return;
    }

    onSave({
      voucherNo: initialVoucher?.voucherNo,
      date,
      type,
      description: description.trim() || 'Yevmiye Fişi',
      lines: cleanedLines,
    });
  };

  return (
    <div className="p-4 space-y-4 pb-32">
      {/* Üst Başlık */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={onCancel}
            className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-base font-bold text-slate-900">
              {initialVoucher ? `Fiş #${initialVoucher.voucherNo} Düzenle` : 'Yeni Yevmiye Fişi'}
            </h2>
            <p className="text-[11px] text-slate-500">Çift taraflı borç / alacak kaydı</p>
          </div>
        </div>
        <button
          onClick={onOpenQuickAccount}
          className="text-[11px] font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-1.5 rounded-lg border border-indigo-100 flex items-center gap-1"
        >
          <Plus className="w-3 h-3" />
          <span>Yeni Hesap</span>
        </button>
      </div>

      {/* Hızlı Şablonlar */}
      {!initialVoucher && (
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {[
            { id: 'market_kk', label: 'Kartla Market' },
            { id: 'maas', label: 'Maaş Girişi' },
            { id: 'kk_odeme', label: 'Kart Borç Ödeme' },
            { id: 'satis_kdv', label: 'Satış (120+391)' },
            { id: 'alis_kdv', label: 'Alış (320+191)' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => applyTemplate(t.id)}
              className="text-[11px] font-semibold px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:border-emerald-400 shrink-0"
            >
              + {t.label}
            </button>
          ))}
        </div>
      )}

      {/* Fiş Üst Bilgileri */}
      <div className="bg-white rounded-2xl p-3.5 border border-slate-200/80 space-y-3">
        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">Tarih</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">Fiş Türü</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="Mahsup">Mahsup Fişi</option>
              <option value="Tahsil">Tahsil Fişi</option>
              <option value="Tediye">Tediye Fişi</option>
              <option value="Açılış">Açılış Fişi</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-slate-500 mb-1">
            Fiş Genel Açıklaması
          </label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Örn: Haftalık market alışverişi"
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
      </div>

      {/* Yevmiye Satırları (Dikey Mobil Kart Yapısı) */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Yevmiye Satırları ({lines.length})
          </h3>
          <button
            onClick={addLine}
            className="text-xs font-semibold text-emerald-600 flex items-center gap-1"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Satır Ekle</span>
          </button>
        </div>

        {lines.map((line, index) => (
          <div
            key={line.id}
            className="bg-white rounded-2xl p-3 border border-slate-200/90 space-y-2.5 shadow-sm"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-bold text-slate-400">SATIR #{index + 1}</span>
              <button
                onClick={() => removeLine(line.id)}
                className="text-slate-400 hover:text-rose-600 p-0.5"
                title="Satırı Sil"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>

            <select
              value={line.accountCode}
              onChange={(e) => updateLine(line.id, 'accountCode', e.target.value)}
              className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              {postableAccounts.map((acc) => (
                <option key={acc.code} value={acc.code}>
                  {acc.code} - {acc.name}
                </option>
              ))}
            </select>

            <input
              type="text"
              value={line.description}
              onChange={(e) => updateLine(line.id, 'description', e.target.value)}
              placeholder="Satır açıklaması (opsiyonel)"
              className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[10px] font-bold text-indigo-600 mb-0.5">
                  BORÇ (₺)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  inputMode="decimal"
                  value={line.debit}
                  onChange={(e) => updateLine(line.id, 'debit', e.target.value)}
                  placeholder="0,00"
                  className="w-full px-2.5 py-2 bg-indigo-50/40 border border-indigo-200/80 rounded-xl text-xs font-bold text-right tabular-nums focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-emerald-700 mb-0.5">
                  ALACAK (₺)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  inputMode="decimal"
                  value={line.credit}
                  onChange={(e) => updateLine(line.id, 'credit', e.target.value)}
                  placeholder="0,00"
                  className="w-full px-2.5 py-2 bg-emerald-50/40 border border-emerald-200/80 rounded-xl text-xs font-bold text-right tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            {/* 1, 2, 3, 4 ile başlayan hesaplar için Vade Tarihi (ve 101/103 için Çek Bilgisi) */}
            {['1', '2', '3', '4'].includes(line.accountCode?.[0]) && (
              <div className="pt-2 border-t border-slate-100 space-y-2">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <label className="text-[10px] font-bold text-amber-700 shrink-0">
                    Vade Tarihi:
                  </label>
                  <input
                    type="date"
                    value={line.dueDate || ''}
                    onChange={(e) => updateLine(line.id, 'dueDate', e.target.value)}
                    className="flex-1 px-2 py-1.5 bg-amber-50/60 border border-amber-200/80 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                {(line.accountCode.startsWith('101') || line.accountCode.startsWith('103')) && (
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={line.checkNo || ''}
                      onChange={(e) => updateLine(line.id, 'checkNo', e.target.value)}
                      placeholder="Çek Seri / No"
                      className="px-2.5 py-1.5 bg-cyan-50/50 border border-cyan-200/80 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                    <input
                      type="text"
                      value={line.checkBank || ''}
                      onChange={(e) => updateLine(line.id, 'checkBank', e.target.value)}
                      placeholder="Banka / Keşideci"
                      className="px-2.5 py-1.5 bg-cyan-50/50 border border-cyan-200/80 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Sabit Canlı Denge ve Kaydet Çubuğu */}
      <div className="bg-slate-900 text-white rounded-2xl p-3.5 shadow-lg space-y-2.5">
        <div className="grid grid-cols-3 gap-2 text-center">
          <div>
            <p className="text-[10px] text-slate-400">Top. Borç</p>
            <p className="text-xs font-bold tabular-nums">₺{formatCurrency(totalDebit)}</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-400">Top. Alacak</p>
            <p className="text-xs font-bold tabular-nums">₺{formatCurrency(totalCredit)}</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-400">Fark</p>
            <p
              className={`text-xs font-bold tabular-nums ${
                Math.abs(diff) < 0.01 ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              ₺{formatCurrency(Math.abs(diff))}
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          {Math.abs(diff) >= 0.01 && (
            <button
              onClick={handleAutoBalance}
              className="flex-1 py-2.5 px-3 rounded-xl bg-amber-400 text-slate-950 text-xs font-bold active:scale-95 transition"
            >
              Farkı Kapat
            </button>
          )}
          <button
            onClick={handleSubmit}
            disabled={!isBalanced}
            className="flex-[2] py-2.5 px-4 rounded-xl bg-emerald-500 disabled:bg-slate-700 disabled:text-slate-400 text-slate-950 text-xs font-bold flex items-center justify-center gap-1.5 active:scale-95 transition"
          >
            <Check className="w-4 h-4" />
            <span>{initialVoucher ? 'Değişiklikleri Kaydet' : 'Yevmiyeye Kaydet'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 4. RAPORLAR (MİZAN, MUAVİN, BİLANÇO, GELİR TABLOSU, NAKİT AKIŞ, CARİ, VADE, ÇEK)
// ============================================================================
function ReportsView({
  subTab,
  setSubTab,
  dateRange,
  setDateRange,
  engine,
  vouchers,
  accounts,
  accountMap,
  companyName,
  selectedMuavinCode,
  setSelectedMuavinCode,
  onOpenMuavin,
  showToast,
  onOpenPrintPreview,
  inventory,
  setInventory,
  onAddInventoryItem,
  onStockTransaction,
  onAddRecipe,
  onExecuteProduction,
  onCreateMonthlyKdvVoucher,
  onCreatePeriodEndTransferVoucher,
  onCreateClosingVoucher,
  onCreateOpeningFromClosingVoucher,
  darkMode,
}) {
  const [mizanMode, setMizanMode] = useState('detail'); // detail | main
  const [bilancoSide, setBilancoSide] = useState('aktif'); // aktif | pasif
  const [cariFilter, setCariFilter] = useState('all'); // all | alici | satici
  const [vadeFilter, setVadeFilter] = useState('all'); // all | gecikmis | yaklasan | ileri
  const [cekFilter, setCekFilter] = useState('all'); // all | alinan | verilen

  const tabs = [
    { id: 'mizan', label: 'Mizan' },
    { id: 'muavin', label: 'Muavin' },
    { id: 'bilanco', label: 'Bilanço' },
    { id: 'gelir', label: 'Gelir Tab.' },
    { id: 'nakit', label: 'Nakit Akış' },
    { id: 'grafik', label: 'Grafikler' },
    { id: 'analiz', label: 'Mali Analiz' },
    { id: 'stok', label: 'Stok & Üretim' },
    { id: 'donem', label: 'Dönem Sonu' },
    { id: 'cari', label: 'Cari Hesap' },
    { id: 'vade', label: 'Vade Takip' },
    { id: 'cek', label: 'Çek Takip' },
  ];

  // Muavin hesap hareketleri hesaplaması
  const muavinData = useMemo(() => {
    const rows = [];
    let running = 0;
    const isDebitNature =
      selectedMuavinCode.startsWith('1') ||
      selectedMuavinCode.startsWith('2') ||
      selectedMuavinCode.startsWith('7');

    // Dönem öncesi devir bakiyesi
    let openingDebit = 0;
    let openingCredit = 0;
    vouchers
      .filter((v) => v.date < dateRange.start)
      .forEach((v) => {
        (v.lines || []).forEach((l) => {
          if (
            l.accountCode === selectedMuavinCode ||
            l.accountCode.startsWith(selectedMuavinCode + '.')
          ) {
            openingDebit += Number(l.debit) || 0;
            openingCredit += Number(l.credit) || 0;
          }
        });
      });

    running = isDebitNature ? openingDebit - openingCredit : openingCredit - openingDebit;

    const sortedInRange = [...vouchers]
      .filter((v) => v.date >= dateRange.start && v.date <= dateRange.end)
      .sort((a, b) => a.date.localeCompare(b.date) || a.voucherNo - b.voucherNo);

    sortedInRange.forEach((v) => {
      (v.lines || []).forEach((l) => {
        if (
          l.accountCode === selectedMuavinCode ||
          l.accountCode.startsWith(selectedMuavinCode + '.')
        ) {
          const d = Number(l.debit) || 0;
          const c = Number(l.credit) || 0;
          running += isDebitNature ? d - c : c - d;
          rows.push({
            id: `${v.id}-${l.id}`,
            date: v.date,
            voucherNo: v.voucherNo,
            accountCode: l.accountCode,
            description: l.description || v.description,
            debit: d,
            credit: c,
            balance: running,
          });
        }
      });
    });

    const totalDebit = openingDebit + rows.reduce((s, r) => s + r.debit, 0);
    const totalCredit = openingCredit + rows.reduce((s, r) => s + r.credit, 0);

    return {
      rows,
      openingBalance: isDebitNature ? openingDebit - openingCredit : openingCredit - openingDebit,
      closingBalance: running,
      totalDebit,
      totalCredit,
      isDebitNature,
    };
  }, [vouchers, selectedMuavinCode, dateRange]);

  // Muavin CSV Dışa Aktarma
  const handleExportMuavinCSV = () => {
    const header = 'Tarih;Fiş No;Hesap Kodu;Açıklama;Borç;Alacak;Bakiye\n';
    const body = muavinData.rows
      .map(
        (r) =>
          `${r.date};${r.voucherNo};${r.accountCode};"${(r.description || '').replace(/"/g, '""')}";${r.debit.toFixed(2)};${r.credit.toFixed(2)};${r.balance.toFixed(2)}`
      )
      .join('\n');
    const blob = new Blob(['\uFEFF' + header + body], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `muavin-${selectedMuavinCode}-${dateRange.end}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Muavin ekstresi CSV olarak indirildi.');
  };

  // Aktif Rapor Sekmesine Göre Yazdır / PDF / Excel Verisi Üretici
  const buildActiveReportExportPayload = () => {
    const comp = companyName || 'Defterify';
    const periodText = `${dateRange.start} - ${dateRange.end}`;

    if (subTab === 'mizan') {
      const list = mizanMode === 'detail' ? engine.mizanDetail : engine.mizanMain;
      const sumD = list.reduce((s, r) => s + r.debit, 0);
      const sumC = list.reduce((s, r) => s + r.credit, 0);
      const sumDB = list.reduce((s, r) => s + r.debitBalance, 0);
      const sumCB = list.reduce((s, r) => s + r.creditBalance, 0);
      return {
        fileKey: 'mizan',
        payload: {
          title: mizanMode === 'detail' ? 'Mizan Raporu (Muavin Detay)' : 'Mizan Raporu (Ana Hesap)',
          companyName: comp,
          periodText,
          summaryCards: [
            { label: 'Toplam Borç', value: `₺${formatCurrency(sumD)}` },
            { label: 'Toplam Alacak', value: `₺${formatCurrency(sumC)}` },
            { label: 'Borç Bakiyesi', value: `₺${formatCurrency(sumDB)}` },
            { label: 'Alacak Bakiyesi', value: `₺${formatCurrency(sumCB)}` },
          ],
          headers: [
            { label: 'Hesap Kodu' },
            { label: 'Hesap Adı' },
            { label: 'Borç Toplamı', align: 'right' },
            { label: 'Alacak Toplamı', align: 'right' },
            { label: 'Borç Bakiyesi', align: 'right' },
            { label: 'Alacak Bakiyesi', align: 'right' },
          ],
          rows: list.map((r) => [
            r.code,
            r.name,
            formatCurrency(r.debit),
            formatCurrency(r.credit),
            r.debitBalance > 0 ? formatCurrency(r.debitBalance) : '-',
            r.creditBalance > 0 ? formatCurrency(r.creditBalance) : '-',
          ]),
          footerRow: [
            'TOPLAM',
            `${list.length} Hesap`,
            formatCurrency(sumD),
            formatCurrency(sumC),
            formatCurrency(sumDB),
            formatCurrency(sumCB),
          ],
        },
      };
    }

    if (subTab === 'muavin') {
      const accName = accountMap[selectedMuavinCode]?.name || selectedMuavinCode;
      return {
        fileKey: `muavin-${selectedMuavinCode}`,
        payload: {
          title: `Muavin Defteri - ${selectedMuavinCode} ${accName}`,
          companyName: comp,
          periodText,
          summaryCards: [
            { label: 'Borç Toplamı', value: `₺${formatCurrency(muavinData.totalDebit)}` },
            { label: 'Alacak Toplamı', value: `₺${formatCurrency(muavinData.totalCredit)}` },
            { label: 'Güncel Bakiye', value: `₺${formatCurrency(muavinData.closingBalance)}` },
          ],
          headers: [
            { label: 'Tarih' },
            { label: 'Fiş No' },
            { label: 'Hesap Kodu' },
            { label: 'Açıklama' },
            { label: 'Borç (₺)', align: 'right' },
            { label: 'Alacak (₺)', align: 'right' },
            { label: 'Bakiye (₺)', align: 'right' },
          ],
          rows: muavinData.rows.map((r) => [
            r.date,
            `#${r.voucherNo}`,
            r.accountCode,
            r.description || '',
            r.debit > 0 ? formatCurrency(r.debit) : '',
            r.credit > 0 ? formatCurrency(r.credit) : '',
            formatCurrency(r.balance),
          ]),
          footerRow: [
            'TOPLAM',
            '',
            selectedMuavinCode,
            `${muavinData.rows.length} Hareket`,
            formatCurrency(muavinData.totalDebit),
            formatCurrency(muavinData.totalCredit),
            formatCurrency(muavinData.closingBalance),
          ],
        },
      };
    }

    if (subTab === 'bilanco') {
      const rows = [];
      ['1', '2', '3', '4', '5'].forEach((g) => {
        rows.push({ _section: true, _cells: [getGroupTitle(g), '', formatCurrency(engine.balanceSheet.totals[g])] });
        (engine.balanceSheet.groups[g] || []).forEach((item) => {
          rows.push([item.code, item.name, formatCurrency(item.amount)]);
        });
      });
      return {
        fileKey: 'bilanco',
        payload: {
          title: 'Bilanço (Varlık ve Kaynak Tablosu)',
          companyName: comp,
          periodText: `Bilanço Tarihi: ${dateRange.end}`,
          summaryCards: [
            { label: 'Toplam Aktif', value: `₺${formatCurrency(engine.balanceSheet.totalAssets)}` },
            { label: 'Toplam Pasif', value: `₺${formatCurrency(engine.balanceSheet.totalLiabilitiesAndEquity)}` },
            { label: 'Öz Kaynaklar (Net Varlık)', value: `₺${formatCurrency(engine.balanceSheet.netWorth)}` },
          ],
          headers: [
            { label: 'Hesap Kodu' },
            { label: 'Hesap Adı' },
            { label: 'Tutar (₺)', align: 'right' },
          ],
          rows,
          footerRow: [
            'DENGE',
            `Aktif: ₺${formatCurrency(engine.balanceSheet.totalAssets)} | Pasif: ₺${formatCurrency(engine.balanceSheet.totalLiabilitiesAndEquity)}`,
            Math.abs(engine.balanceSheet.totalAssets - engine.balanceSheet.totalLiabilitiesAndEquity) < 0.01 ? 'DENK ✓' : 'FARK VAR',
          ],
        },
      };
    }

    if (subTab === 'gelir') {
      const inc = engine.incomeStatement;
      const rows = [
        { _section: true, _cells: ['GELİRLER (6xx)', '', formatCurrency(inc.totalRevenue)] },
        ...inc.revenues.map((x) => [x.code, x.name, formatCurrency(x.amount)]),
        { _section: true, _cells: ['FAALİYET & YAŞAM GİDERLERİ (770 → 632)', '', formatCurrency(-inc.totalOperatingExp)] },
        ...inc.operatingExpenses.map((x) => [x.code, x.name, formatCurrency(-x.amount)]),
        { _section: true, _cells: ['FİNANSMAN GİDERLERİ (780 → 660)', '', formatCurrency(-inc.totalFinanceExp)] },
        ...inc.financeExpenses.map((x) => [x.code, x.name, formatCurrency(-x.amount)]),
      ];
      return {
        fileKey: 'gelir-tablosu',
        payload: {
          title: 'Gelir Tablosu (7xx Yansıtmalı)',
          companyName: comp,
          periodText,
          summaryCards: [
            { label: 'Toplam Gelir', value: `₺${formatCurrency(inc.totalRevenue)}` },
            { label: 'Toplam Gider', value: `₺${formatCurrency(inc.totalOperatingExp + inc.totalFinanceExp)}` },
            { label: 'Dönem Net Kârı / Zararı', value: `₺${formatCurrency(inc.netProfit)}` },
          ],
          headers: [
            { label: 'Hesap Kodu' },
            { label: 'Kalem Adı' },
            { label: 'Tutar (₺)', align: 'right' },
          ],
          rows,
          footerRow: ['NET SONUÇ', 'Dönem Net Kârı / Zararı', formatCurrency(inc.netProfit)],
        },
      };
    }

    if (subTab === 'nakit') {
      const cf = engine.cashFlow;
      const rows = [
        { _section: true, _cells: ['1. İŞLETME / GÜNLÜK YAŞAM NAKİT AKIŞI', '', formatCurrency(cf.operatingTotal)] },
        ...cf.operatingList.map((x) => [x.code, x.name, formatCurrency(x.amount)]),
        { _section: true, _cells: ['2. YATIRIM FAALİYETLERİ NAKİT AKIŞI', '', formatCurrency(cf.investingTotal)] },
        ...cf.investingList.map((x) => [x.code, x.name, formatCurrency(x.amount)]),
        { _section: true, _cells: ['3. FİNANSMAN FAALİYETLERİ NAKİT AKIŞI', '', formatCurrency(cf.financingTotal)] },
        ...cf.financingList.map((x) => [x.code, x.name, formatCurrency(x.amount)]),
      ];
      return {
        fileKey: 'nakit-akis',
        payload: {
          title: 'Nakit Akış Tablosu (100 + 102)',
          companyName: comp,
          periodText,
          summaryCards: [
            { label: 'Dönem Başı Nakit', value: `₺${formatCurrency(cf.openingCash)}` },
            { label: 'Net Nakit Değişimi', value: `₺${formatCurrency(cf.netCashChange)}` },
            { label: 'Dönem Sonu Nakit', value: `₺${formatCurrency(cf.closingCash)}` },
          ],
          headers: [
            { label: 'Karşı Hesap' },
            { label: 'Açıklama / Hesap Adı' },
            { label: 'Nakit Etkisi (₺)', align: 'right' },
          ],
          rows,
          footerRow: ['DÖNEM SONU', 'Kasa + Banka Toplamı', formatCurrency(cf.closingCash)],
        },
      };
    }

    if (subTab === 'cari') {
      const rows = [
        { _section: true, _cells: ['120 ALICILAR (MÜŞTERİLER)', '', '', '', formatCurrency(engine.cariSummary.totalAlicilar)] },
        ...engine.cariSummary.alicilar.map((c) => [c.code, c.name, formatCurrency(c.debit), formatCurrency(c.credit), formatCurrency(c.balance)]),
        { _section: true, _cells: ['320 SATICILAR (TEDARİKÇİLER)', '', '', '', formatCurrency(engine.cariSummary.totalSaticilar)] },
        ...engine.cariSummary.saticilar.map((c) => [c.code, c.name, formatCurrency(c.debit), formatCurrency(c.credit), formatCurrency(c.balance)]),
      ];
      return {
        fileKey: 'cari-hesaplar',
        payload: {
          title: 'Cari Hesaplar Raporu (120 Alıcılar & 320 Satıcılar)',
          companyName: comp,
          periodText: `Bakiye Tarihi: ${dateRange.end}`,
          summaryCards: [
            { label: '120 Alıcılar Toplam', value: `₺${formatCurrency(engine.cariSummary.totalAlicilar)}` },
            { label: '320 Satıcılar Toplam', value: `₺${formatCurrency(engine.cariSummary.totalSaticilar)}` },
          ],
          headers: [
            { label: 'Cari Kodu' },
            { label: 'Ünvan / Hesap Adı' },
            { label: 'Borç (₺)', align: 'right' },
            { label: 'Alacak (₺)', align: 'right' },
            { label: 'Net Bakiye (₺)', align: 'right' },
          ],
          rows,
        },
      };
    }

    if (subTab === 'vade') {
      return {
        fileKey: 'vade-takibi',
        payload: {
          title: 'Vade Takip Raporu (1-2-3-4 Hesapları)',
          companyName: comp,
          periodText,
          summaryCards: [
            { label: 'Toplam Vadeli Kayıt', value: String(engine.dueItems.length) },
            { label: 'Geciken', value: String(engine.dueItems.filter((i) => i.status === 'gecikmis').length) },
          ],
          headers: [
            { label: 'Vade Tarihi' },
            { label: 'Fiş No' },
            { label: 'Hesap Kodu' },
            { label: 'Hesap Adı' },
            { label: 'Açıklama' },
            { label: 'Durum' },
            { label: 'Tutar (₺)', align: 'right' },
          ],
          rows: engine.dueItems.map((i) => [
            i.dueDate,
            `#${i.voucherNo}`,
            i.accountCode,
            i.accountName,
            i.description || '',
            i.daysLeft < 0 ? `${Math.abs(i.daysLeft)} gün gecikti` : i.daysLeft === 0 ? 'Bugün' : `${i.daysLeft} gün kaldı`,
            formatCurrency(i.amount),
          ]),
        },
      };
    }

    if (subTab === 'cek') {
      return {
        fileKey: 'cek-takibi',
        payload: {
          title: 'Çek Portföyü & Verilen Çekler Raporu (101 & 103)',
          companyName: comp,
          periodText,
          summaryCards: [
            { label: '101 Portföydeki Çekler', value: `₺${formatCurrency(engine.checkSummary.portfoyCekTotal)}` },
            { label: '103 Verilen Çekler', value: `₺${formatCurrency(engine.checkSummary.verilenCekTotal)}` },
          ],
          headers: [
            { label: 'Tür' },
            { label: 'Çek Seri/No' },
            { label: 'Banka / Keşideci' },
            { label: 'Vade Tarihi' },
            { label: 'Fiş No' },
            { label: 'Tutar (₺)', align: 'right' },
          ],
          rows: engine.checkSummary.items.map((c) => [
            c.checkType === 'alinan' ? '101 Alınan Çek' : '103 Verilen Çek',
            c.checkNo,
            c.checkBank,
            c.dueDate || '-',
            `#${c.voucherNo}`,
            formatCurrency(c.amount),
          ]),
        },
      };
    }

    if (subTab === 'stok') {
      const val = engine.inventoryValuation;
      return {
        fileKey: 'stok-envanter',
        payload: {
          title: `Stok Envanter & SMM Raporu (${val.method})`,
          companyName: comp,
          periodText,
          summaryCards: [
            { label: 'Envanter Değeri', value: `₺${formatCurrency(val.totalInventoryValue)}` },
            { label: 'Toplam SMM', value: `₺${formatCurrency(val.totalCogs)}` },
            { label: 'Brüt Satış Kârı', value: `₺${formatCurrency(val.totalGrossProfit)}` },
          ],
          headers: [
            { label: 'Stok Kodu' },
            { label: 'Stok Adı' },
            { label: 'Miktar' },
            { label: 'Birim Maliyet (₺)', align: 'right' },
            { label: 'Envanter Değeri (₺)', align: 'right' },
            { label: 'Toplam SMM (₺)', align: 'right' },
          ],
          rows: val.itemList.map((it) => [
            it.code,
            it.name,
            `${it.currentQty.toFixed(2)} ${it.unit}`,
            formatCurrency(it.unitCost),
            formatCurrency(it.totalValue),
            formatCurrency(it.totalCogs),
          ]),
          footerRow: [
            'TOPLAM',
            `${val.itemList.length} Kalem`,
            '',
            '',
            formatCurrency(val.totalInventoryValue),
            formatCurrency(val.totalCogs),
          ],
        },
      };
    }

    if (subTab === 'analiz') {
      const bs = engine.balanceSheet;
      const inc = engine.incomeStatement;
      const donen = bs.totals['1'] || 0;
      const kvb = bs.totals['3'] || 0;
      const uvb = bs.totals['4'] || 0;
      const oz = bs.totals['5'] || 0;
      const aktif = bs.totalAssets || 0;
      const borc = kvb + uvb;
      const cariOran = kvb > 0 ? donen / kvb : donen > 0 ? 9.99 : 0;
      const nakitOran = kvb > 0 ? engine.currentCash / kvb : engine.currentCash > 0 ? 9.99 : 0;
      const kaldirac = aktif > 0 ? (borc / aktif) * 100 : 0;
      const ozOran = aktif > 0 ? (oz / aktif) * 100 : 0;
      const netMarj = inc.totalRevenue > 0 ? (inc.netProfit / inc.totalRevenue) * 100 : 0;

      return {
        fileKey: 'mali-analiz',
        payload: {
          title: 'Mali Tablo & Oran Analizi Raporu',
          companyName: comp,
          periodText,
          summaryCards: [
            { label: 'Cari Oran', value: cariOran.toFixed(2) },
            { label: 'Öz Kaynak Oranı', value: `%${ozOran.toFixed(1)}` },
            { label: 'Net Kâr Marjı', value: `%${netMarj.toFixed(1)}` },
          ],
          headers: [
            { label: 'Oran / Gösterge' },
            { label: 'Değer', align: 'right' },
            { label: 'Referans / Hedef' },
          ],
          rows: [
            ['Cari Oran (Dönen Varlık / K.V. Borç)', cariOran.toFixed(2), 'İdeal ≥ 1.50'],
            ['Nakit Oran (Nakit / K.V. Borç)', nakitOran.toFixed(2), 'İdeal ≥ 0.20'],
            ['Finansal Kaldıraç (Toplam Borç / Aktif)', `%${kaldirac.toFixed(1)}`, 'İdeal ≤ %50'],
            ['Öz Kaynak Oranı (Öz Kaynak / Aktif)', `%${ozOran.toFixed(1)}`, 'İdeal ≥ %50'],
            ['Net Kâr Marjı (Net Kâr / Gelir)', `%${netMarj.toFixed(1)}`, 'Pozitif & Yüksek'],
          ],
        },
      };
    }

    // Grafikler ve Dönem Sonu için özet Mizan/Gelir dökümü
    return {
      fileKey: `rapor-${subTab}`,
      payload: {
        title: subTab === 'grafik' ? 'Grafik Raporları Veri Özeti' : 'Dönem Sonu & KDV Özet Raporu',
        companyName: comp,
        periodText,
        summaryCards: [
          { label: 'Toplam Gelir', value: `₺${formatCurrency(engine.incomeStatement.totalRevenue)}` },
          { label: 'Toplam Gider', value: `₺${formatCurrency(engine.incomeStatement.totalOperatingExp + engine.incomeStatement.totalFinanceExp)}` },
          { label: 'Tahmini KDV', value: `₺${formatCurrency(engine.kdvSummary.tahminiOdenecekKdv)}` },
        ],
        headers: [
          { label: 'Hesap Kodu' },
          { label: 'Hesap Adı' },
          { label: 'Borç Bakiyesi', align: 'right' },
          { label: 'Alacak Bakiyesi', align: 'right' },
        ],
        rows: engine.mizanDetail.map((r) => [
          r.code,
          r.name,
          r.debitBalance > 0 ? formatCurrency(r.debitBalance) : '-',
          r.creditBalance > 0 ? formatCurrency(r.creditBalance) : '-',
        ]),
      },
    };
  };

  return (
    <div className="p-4 space-y-3.5">
      {/* Alt Sekmeler */}
      <div className="flex gap-1 bg-slate-200/70 p-1 rounded-xl overflow-x-auto">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setSubTab(t.id)}
            className={`flex-1 py-1.5 px-2 rounded-lg text-[11px] font-bold whitespace-nowrap transition ${
              subTab === t.id
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tarih Filtresi */}
      <div className="bg-white rounded-xl p-2.5 border border-slate-200/80 grid grid-cols-2 gap-2">
        <div>
          <label className="block text-[10px] font-semibold text-slate-400">
            {subTab === 'bilanco' ? 'Dönem Başlangıcı' : 'Başlangıç'}
          </label>
          <input
            type="date"
            value={dateRange.start}
            disabled={subTab === 'bilanco'}
            onChange={(e) => setDateRange((p) => ({ ...p, start: e.target.value }))}
            className="w-full text-xs font-semibold text-slate-700 bg-transparent focus:outline-none disabled:opacity-40"
          />
        </div>
        <div className="border-l border-slate-100 pl-2">
          <label className="block text-[10px] font-semibold text-slate-400">
            {subTab === 'bilanco' ? 'Bilanço Tarihi' : 'Bitiş'}
          </label>
          <input
            type="date"
            value={dateRange.end}
            onChange={(e) => setDateRange((p) => ({ ...p, end: e.target.value }))}
            className="w-full text-xs font-semibold text-slate-700 bg-transparent focus:outline-none"
          />
        </div>
      </div>

      {/* Ortak Yazdır / PDF Oluştur / Excel (.xls) Çubuğu */}
      <div className="grid grid-cols-3 gap-1.5">
        <button
          onClick={() => {
            const { fileKey, payload } = buildActiveReportExportPayload();
            onOpenPrintPreview(payload, fileKey);
          }}
          className="py-2 px-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-slate-400 text-[11px] font-bold flex items-center justify-center gap-1 active:scale-95 transition shadow-sm"
        >
          <Printer className="w-3.5 h-3.5 text-slate-600" />
          <span>Yazdır</span>
        </button>
        <button
          onClick={() => {
            const { fileKey, payload } = buildActiveReportExportPayload();
            generateAndDownloadPdf(payload, fileKey, showToast);
          }}
          className="py-2 px-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 hover:bg-rose-100 text-[11px] font-bold flex items-center justify-center gap-1 active:scale-95 transition shadow-sm"
        >
          <FileText className="w-3.5 h-3.5 text-rose-600" />
          <span>PDF Oluştur</span>
        </button>
        <button
          onClick={() => {
            const { fileKey, payload } = buildActiveReportExportPayload();
            exportTableToExcel(payload, fileKey, showToast);
          }}
          className="py-2 px-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100 text-[11px] font-bold flex items-center justify-center gap-1 active:scale-95 transition shadow-sm"
        >
          <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
          <span>Excel (.xls)</span>
        </button>
      </div>

      {/* ==================== MİZAN ==================== */}
      {subTab === 'mizan' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex bg-white border border-slate-200 rounded-lg p-0.5">
              <button
                onClick={() => setMizanMode('detail')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold ${
                  mizanMode === 'detail' ? 'bg-slate-900 text-white' : 'text-slate-600'
                }`}
              >
                Muavin Detay
              </button>
              <button
                onClick={() => setMizanMode('main')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold ${
                  mizanMode === 'main' ? 'bg-slate-900 text-white' : 'text-slate-600'
                }`}
              >
                Ana Hesap (3 Hane)
              </button>
            </div>
            <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-lg">
              Satıra tıkla → Muavin
            </span>
          </div>

          {(() => {
            const list = mizanMode === 'detail' ? engine.mizanDetail : engine.mizanMain;
            const sumD = list.reduce((s, r) => s + r.debit, 0);
            const sumC = list.reduce((s, r) => s + r.credit, 0);
            const sumDB = list.reduce((s, r) => s + r.debitBalance, 0);
            const sumCB = list.reduce((s, r) => s + r.creditBalance, 0);

            return (
              <>
                <div className="space-y-2">
                  {list.length === 0 ? (
                    <div className="bg-white rounded-xl p-6 text-center text-xs text-slate-400 border border-dashed border-slate-300">
                      Seçili tarih aralığında hareket yok.
                    </div>
                  ) : (
                    list.map((row) => (
                      <div
                        key={row.code}
                        onClick={() => onOpenMuavin(row.code)}
                        className="bg-white rounded-xl p-3 border border-slate-200/80 hover:border-emerald-400 cursor-pointer transition space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span className="font-mono text-xs font-bold text-indigo-700 bg-indigo-50 px-1.5 py-0.5 rounded">
                              {row.code}
                            </span>
                            <span className="text-xs font-bold text-slate-800 truncate">
                              {row.name}
                            </span>
                          </div>
                          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-[11px] pt-1.5 border-t border-slate-100">
                          <div className="flex justify-between">
                            <span className="text-slate-400">Borç Top:</span>
                            <span className="font-semibold tabular-nums">{formatCurrency(row.debit)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Alacak Top:</span>
                            <span className="font-semibold tabular-nums">{formatCurrency(row.credit)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-indigo-500 font-medium">Borç Bak:</span>
                            <span className="font-bold text-indigo-700 tabular-nums">
                              {row.debitBalance > 0 ? formatCurrency(row.debitBalance) : '-'}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-emerald-600 font-medium">Alacak Bak:</span>
                            <span className="font-bold text-emerald-700 tabular-nums">
                              {row.creditBalance > 0 ? formatCurrency(row.creditBalance) : '-'}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Mizan Genel Toplam */}
                <div className="bg-slate-900 text-white rounded-2xl p-3.5 space-y-1.5 text-xs">
                  <div className="flex justify-between items-center pb-1.5 border-b border-white/10">
                    <span className="font-bold">MİZAN TOPLAMI</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300">
                      {Math.abs(sumD - sumC) < 0.01 ? 'DENK ✓' : 'FARK VAR'}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Top. Borç:</span>
                      <span className="font-bold tabular-nums">{formatCurrency(sumD)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Top. Alacak:</span>
                      <span className="font-bold tabular-nums">{formatCurrency(sumC)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Borç Bak.:</span>
                      <span className="font-bold text-indigo-300 tabular-nums">{formatCurrency(sumDB)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Alacak Bak.:</span>
                      <span className="font-bold text-emerald-300 tabular-nums">{formatCurrency(sumCB)}</span>
                    </div>
                  </div>
                </div>
              </>
            );
          })()}
        </div>
      )}

      {/* ==================== MUAVİN (HESAP EKSTRESİ) ==================== */}
      {subTab === 'muavin' && (
        <div className="space-y-3">
          <div className="flex gap-2">
            <select
              value={selectedMuavinCode}
              onChange={(e) => setSelectedMuavinCode(e.target.value)}
              className="flex-1 px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              {accounts.map((a) => (
                <option key={a.code} value={a.code}>
                  {a.code} - {a.name}
                </option>
              ))}
            </select>
            <button
              onClick={handleExportMuavinCSV}
              className="px-3 py-2 bg-slate-900 text-white rounded-xl text-xs font-semibold flex items-center gap-1 shrink-0"
              title="CSV İndir"
            >
              <Download className="w-3.5 h-3.5" />
              <span>CSV</span>
            </button>
          </div>

          {/* Muavin Özet */}
          <div className="bg-slate-900 text-white rounded-2xl p-3.5 grid grid-cols-3 gap-2 text-center">
            <div>
              <p className="text-[10px] text-slate-400">Borç Top.</p>
              <p className="text-xs font-bold tabular-nums">{formatCurrency(muavinData.totalDebit)}</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-400">Alacak Top.</p>
              <p className="text-xs font-bold tabular-nums">{formatCurrency(muavinData.totalCredit)}</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-400">Güncel Bakiye</p>
              <p className="text-xs font-extrabold text-emerald-400 tabular-nums">
                {formatCurrency(Math.abs(muavinData.closingBalance))}{' '}
                <span className="text-[9px]">
                  {muavinData.closingBalance >= 0
                    ? muavinData.isDebitNature
                      ? '(B)'
                      : '(A)'
                    : muavinData.isDebitNature
                    ? '(A)'
                    : '(B)'}
                </span>
              </p>
            </div>
          </div>

          {Math.abs(muavinData.openingBalance) > 0.001 && (
            <div className="bg-slate-100 rounded-xl px-3 py-2 flex justify-between text-xs font-semibold text-slate-600">
              <span>Dönem Öncesi Devir</span>
              <span className="tabular-nums">₺{formatCurrency(muavinData.openingBalance)}</span>
            </div>
          )}

          {/* Hareket Satırları */}
          <div className="space-y-2">
            {muavinData.rows.length === 0 ? (
              <div className="bg-white rounded-xl p-6 text-center text-xs text-slate-400 border border-dashed border-slate-300">
                Bu hesapta seçili tarih aralığında hareket bulunmuyor.
              </div>
            ) : (
              muavinData.rows.map((r) => (
                <div
                  key={r.id}
                  className="bg-white rounded-xl p-3 border border-slate-200/80 space-y-1.5"
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-slate-700">{r.date}</span>
                      <span className="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-semibold">
                        Fiş #{r.voucherNo}
                      </span>
                    </div>
                    <span className="font-bold text-slate-900 tabular-nums">
                      Bak: ₺{formatCurrency(r.balance)}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700">{r.description}</p>
                  <div className="flex justify-between text-[11px] pt-1 border-t border-slate-100">
                    <span className="text-indigo-600 font-semibold tabular-nums">
                      Borç: {r.debit > 0 ? `₺${formatCurrency(r.debit)}` : '-'}
                    </span>
                    <span className="text-emerald-700 font-semibold tabular-nums">
                      Alacak: {r.credit > 0 ? `₺${formatCurrency(r.credit)}` : '-'}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* ==================== BİLANÇO ==================== */}
      {subTab === 'bilanco' && (
        <div className="space-y-3">
          {/* Üst Denge Şeridi */}
          <div className="bg-slate-900 text-white rounded-2xl p-3.5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold">BİLANÇO DENGESİ</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300">
                {Math.abs(
                  engine.balanceSheet.totalAssets - engine.balanceSheet.totalLiabilitiesAndEquity
                ) < 0.01
                  ? 'AKTİF = PASİF ✓'
                  : 'DENGESİZ'}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="bg-white/5 rounded-xl p-2.5">
                <p className="text-[10px] text-slate-400">Toplam Aktif (Varlıklar)</p>
                <p className="text-sm font-extrabold text-emerald-400 tabular-nums mt-0.5">
                  ₺{formatCurrency(engine.balanceSheet.totalAssets)}
                </p>
              </div>
              <div className="bg-white/5 rounded-xl p-2.5">
                <p className="text-[10px] text-slate-400">Toplam Pasif (Kaynaklar)</p>
                <p className="text-sm font-extrabold text-indigo-300 tabular-nums mt-0.5">
                  ₺{formatCurrency(engine.balanceSheet.totalLiabilitiesAndEquity)}
                </p>
              </div>
            </div>
          </div>

          {/* Aktif / Pasif Geçiş */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setBilancoSide('aktif')}
              className={`py-2 rounded-xl text-xs font-bold border transition ${
                bilancoSide === 'aktif'
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white text-slate-600 border-slate-200'
              }`}
            >
              AKTİF (Varlıklar)
            </button>
            <button
              onClick={() => setBilancoSide('pasif')}
              className={`py-2 rounded-xl text-xs font-bold border transition ${
                bilancoSide === 'pasif'
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white text-slate-600 border-slate-200'
              }`}
            >
              PASİF (Kaynaklar)
            </button>
          </div>

          {/* Grup Kartları */}
          {(bilancoSide === 'aktif' ? ['1', '2'] : ['3', '4', '5']).map((g) => (
            <div key={g} className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
              <div className="bg-slate-50 px-3.5 py-2.5 flex justify-between items-center border-b border-slate-100">
                <span className="text-xs font-bold text-slate-800">{getGroupTitle(g)}</span>
                <span className="text-xs font-extrabold text-slate-900 tabular-nums">
                  ₺{formatCurrency(engine.balanceSheet.totals[g])}
                </span>
              </div>
              <div className="divide-y divide-slate-100">
                {engine.balanceSheet.groups[g].length === 0 ? (
                  <p className="p-3 text-[11px] text-slate-400 text-center">Bakiye bulunmuyor</p>
                ) : (
                  engine.balanceSheet.groups[g].map((item) => (
                    <div
                      key={item.code}
                      onClick={() => !item.isDynamic && onOpenMuavin(item.code)}
                      className={`px-3.5 py-2.5 flex justify-between items-center text-xs ${
                        item.isDynamic
                          ? 'bg-emerald-50/60'
                          : 'cursor-pointer hover:bg-slate-50'
                      }`}
                    >
                      <div className="min-w-0 pr-2">
                        <span className="font-mono text-[11px] font-bold text-indigo-700 mr-1.5">
                          {item.code}
                        </span>
                        <span className="text-slate-700 font-medium">{item.name}</span>
                      </div>
                      <span
                        className={`font-bold tabular-nums shrink-0 ${
                          item.amount < 0 ? 'text-rose-600' : 'text-slate-900'
                        }`}
                      >
                        ₺{formatCurrency(item.amount)}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ==================== GELİR TABLOSU ==================== */}
      {subTab === 'gelir' && (
        <div className="space-y-3">
          {/* Net Kâr / Tasarruf Kartı */}
          <div className="bg-slate-900 text-white rounded-2xl p-4 flex items-center justify-between">
            <div>
              <p className="text-[11px] text-slate-400">Dönem Net Kârı / Tasarruf</p>
              <p
                className={`text-xl font-extrabold tabular-nums mt-0.5 ${
                  engine.incomeStatement.netProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                ₺{formatCurrency(engine.incomeStatement.netProfit)}
              </p>
            </div>
            <div className="text-right text-[11px] text-slate-300">
              <p>7xx Otomatik Yansıtmalı</p>
              <p className="text-emerald-400 font-semibold">
                Tasarruf Oranı:{' '}
                {engine.incomeStatement.totalRevenue > 0
                  ? `%${Math.round(
                      (engine.incomeStatement.netProfit / engine.incomeStatement.totalRevenue) * 100
                    )}`
                  : '%0'}
              </p>
            </div>
          </div>

          {/* Gelirler */}
          <IncomeSection
            title="Brüt / Toplam Gelirler (6xx)"
            total={engine.incomeStatement.totalRevenue}
            items={engine.incomeStatement.revenues}
            positive
            onSelect={onOpenMuavin}
          />

          {/* Faaliyet Giderleri */}
          <IncomeSection
            title="Faaliyet & Yaşam Giderleri (770 → 632)"
            total={engine.incomeStatement.totalOperatingExp}
            items={engine.incomeStatement.operatingExpenses}
            onSelect={onOpenMuavin}
          />

          {/* Finansman Giderleri */}
          <IncomeSection
            title="Finansman Giderleri (780 → 660)"
            total={engine.incomeStatement.totalFinanceExp}
            items={engine.incomeStatement.financeExpenses}
            onSelect={onOpenMuavin}
          />
        </div>
      )}

      {/* ==================== NAKİT AKIŞ TABLOSU ==================== */}
      {subTab === 'nakit' && (
        <div className="space-y-3">
          <div className="bg-slate-900 text-white rounded-2xl p-4 space-y-2.5">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold">NAKİT AKIŞ ÖZETİ (100 + 102)</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300">
                {Math.abs(engine.cashFlow.closingCash - engine.cashFlow.balanceSheetCash) < 0.01
                  ? 'SAĞLAMA OK ✓'
                  : 'KONTROL'}
              </span>
            </div>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-slate-300">
                <span>Dönem Başı Nakit</span>
                <span className="tabular-nums font-semibold">
                  ₺{formatCurrency(engine.cashFlow.openingCash)}
                </span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Dönem İçi Net Nakit Değişimi</span>
                <span
                  className={`tabular-nums font-bold ${
                    engine.cashFlow.netCashChange >= 0 ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {engine.cashFlow.netCashChange >= 0 ? '+' : ''}₺
                  {formatCurrency(engine.cashFlow.netCashChange)}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-white/10 text-sm font-extrabold">
                <span>Dönem Sonu Nakit</span>
                <span className="tabular-nums text-emerald-400">
                  ₺{formatCurrency(engine.cashFlow.closingCash)}
                </span>
              </div>
            </div>
          </div>

          <CashFlowSection
            title="1. İşletme / Günlük Yaşam Nakit Akışı"
            total={engine.cashFlow.operatingTotal}
            items={engine.cashFlow.operatingList}
            onSelect={onOpenMuavin}
          />
          <CashFlowSection
            title="2. Yatırım Faaliyetleri Nakit Akışı"
            total={engine.cashFlow.investingTotal}
            items={engine.cashFlow.investingList}
            onSelect={onOpenMuavin}
          />
          <CashFlowSection
            title="3. Finansman Faaliyetleri Nakit Akışı"
            total={engine.cashFlow.financingTotal}
            items={engine.cashFlow.financingList}
            onSelect={onOpenMuavin}
          />
        </div>
      )}

      {/* ==================== CARİ HESAPLAR TAKİBİ (120 & 320) ==================== */}
      {subTab === 'cari' && (
        <div className="space-y-3">
          <div className="bg-slate-900 text-white rounded-2xl p-4 space-y-2.5">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold">CARİ HESAPLAR ÖZETİ</span>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-300">
                120 & 320
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="bg-white/5 rounded-xl p-2.5">
                <p className="text-[10px] text-slate-400">120 Alıcılar (Alacak)</p>
                <p className="text-sm font-extrabold text-emerald-400 tabular-nums mt-0.5">
                  ₺{formatCurrency(engine.cariSummary.totalAlicilar)}
                </p>
              </div>
              <div className="bg-white/5 rounded-xl p-2.5">
                <p className="text-[10px] text-slate-400">320 Satıcılar (Borç)</p>
                <p className="text-sm font-extrabold text-rose-400 tabular-nums mt-0.5">
                  ₺{formatCurrency(engine.cariSummary.totalSaticilar)}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {[
              { id: 'all', label: 'Tümü' },
              { id: 'alici', label: '120 Alıcılar' },
              { id: 'satici', label: '320 Satıcılar' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setCariFilter(f.id)}
                className={`py-1.5 rounded-xl text-[11px] font-bold border transition ${
                  cariFilter === f.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-600 border-slate-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {(cariFilter === 'all' || cariFilter === 'alici') && (
            <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
              <div className="bg-emerald-50/70 px-3.5 py-2.5 flex justify-between items-center border-b border-emerald-100">
                <span className="text-xs font-bold text-emerald-900">120 Alıcılar (Müşteriler)</span>
                <span className="text-xs font-extrabold text-emerald-700 tabular-nums">
                  ₺{formatCurrency(engine.cariSummary.totalAlicilar)}
                </span>
              </div>
              <div className="divide-y divide-slate-100">
                {engine.cariSummary.alicilar.length === 0 ? (
                  <p className="p-4 text-[11px] text-slate-400 text-center">
                    120 Alıcılar grubunda hareket yok.
                  </p>
                ) : (
                  engine.cariSummary.alicilar.map((c) => (
                    <div
                      key={c.code}
                      onClick={() => onOpenMuavin(c.code)}
                      className="p-3.5 hover:bg-slate-50 cursor-pointer space-y-1.5"
                    >
                      <div className="flex justify-between items-center">
                        <div className="min-w-0 pr-2">
                          <span className="font-mono text-[11px] font-bold text-indigo-700 mr-1.5">
                            {c.code}
                          </span>
                          <span className="text-xs font-bold text-slate-800">{c.name}</span>
                        </div>
                        <span className="text-xs font-extrabold text-emerald-700 tabular-nums shrink-0">
                          ₺{formatCurrency(c.balance)}
                        </span>
                      </div>
                      <div className="flex justify-between text-[10px] text-slate-500">
                        <span>Borç: ₺{formatCurrency(c.debit)}</span>
                        <span>Tahsilat (Alacak): ₺{formatCurrency(c.credit)}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {(cariFilter === 'all' || cariFilter === 'satici') && (
            <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
              <div className="bg-rose-50/70 px-3.5 py-2.5 flex justify-between items-center border-b border-rose-100">
                <span className="text-xs font-bold text-rose-900">320 Satıcılar (Tedarikçiler)</span>
                <span className="text-xs font-extrabold text-rose-700 tabular-nums">
                  ₺{formatCurrency(engine.cariSummary.totalSaticilar)}
                </span>
              </div>
              <div className="divide-y divide-slate-100">
                {engine.cariSummary.saticilar.length === 0 ? (
                  <p className="p-4 text-[11px] text-slate-400 text-center">
                    320 Satıcılar grubunda hareket yok.
                  </p>
                ) : (
                  engine.cariSummary.saticilar.map((c) => (
                    <div
                      key={c.code}
                      onClick={() => onOpenMuavin(c.code)}
                      className="p-3.5 hover:bg-slate-50 cursor-pointer space-y-1.5"
                    >
                      <div className="flex justify-between items-center">
                        <div className="min-w-0 pr-2">
                          <span className="font-mono text-[11px] font-bold text-indigo-700 mr-1.5">
                            {c.code}
                          </span>
                          <span className="text-xs font-bold text-slate-800">{c.name}</span>
                        </div>
                        <span className="text-xs font-extrabold text-rose-600 tabular-nums shrink-0">
                          ₺{formatCurrency(c.balance)}
                        </span>
                      </div>
                      <div className="flex justify-between text-[10px] text-slate-500">
                        <span>Ödeme (Borç): ₺{formatCurrency(c.debit)}</span>
                        <span>Alacak (Fatura): ₺{formatCurrency(c.credit)}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ==================== VADE TAKİBİ (1, 2, 3, 4 HESAPLARI) ==================== */}
      {subTab === 'vade' && (
        <div className="space-y-3">
          {(() => {
            const gecikmisCount = engine.dueItems.filter((i) => i.status === 'gecikmis').length;
            const yaklasanCount = engine.dueItems.filter(
              (i) => i.status === 'bugun' || i.status === 'yaklasan'
            ).length;
            const filteredDue = engine.dueItems.filter((i) => {
              if (vadeFilter === 'all') return true;
              if (vadeFilter === 'gecikmis') return i.status === 'gecikmis';
              if (vadeFilter === 'yaklasan') return i.status === 'bugun' || i.status === 'yaklasan';
              return i.status === 'ileri';
            });

            return (
              <>
                <div className="bg-slate-900 text-white rounded-2xl p-4 grid grid-cols-3 gap-2 text-center">
                  <div>
                    <p className="text-[10px] text-slate-400">Toplam Vadeli</p>
                    <p className="text-sm font-extrabold tabular-nums">{engine.dueItems.length}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-rose-300">Geciken</p>
                    <p className="text-sm font-extrabold text-rose-400 tabular-nums">{gecikmisCount}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-amber-300">7 Gün İçinde</p>
                    <p className="text-sm font-extrabold text-amber-400 tabular-nums">{yaklasanCount}</p>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-1">
                  {[
                    { id: 'all', label: 'Tümü' },
                    { id: 'gecikmis', label: 'Geciken' },
                    { id: 'yaklasan', label: 'Yaklaşan' },
                    { id: 'ileri', label: 'İleri' },
                  ].map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setVadeFilter(f.id)}
                      className={`py-1.5 rounded-xl text-[10px] font-bold border transition ${
                        vadeFilter === f.id
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-600 border-slate-200'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                <div className="space-y-2">
                  {filteredDue.length === 0 ? (
                    <div className="bg-white rounded-2xl p-6 text-center text-xs text-slate-400 border border-dashed border-slate-300">
                      Bu filtrede vade kaydı bulunmuyor. Fiş girerken 1-2-3-4 ile başlayan hesaplara vade tarihi girebilirsiniz.
                    </div>
                  ) : (
                    filteredDue.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => onOpenMuavin(item.accountCode)}
                        className="bg-white rounded-xl p-3 border border-slate-200/80 hover:border-emerald-400 cursor-pointer space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[11px] font-bold text-slate-800">
                              {item.dueDate}
                            </span>
                            <span
                              className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
                                item.status === 'gecikmis'
                                  ? 'bg-rose-100 text-rose-700'
                                  : item.status === 'bugun'
                                  ? 'bg-amber-100 text-amber-800'
                                  : item.status === 'yaklasan'
                                  ? 'bg-amber-50 text-amber-700'
                                  : 'bg-emerald-50 text-emerald-700'
                              }`}
                            >
                              {item.daysLeft < 0
                                ? `${Math.abs(item.daysLeft)} gün gecikti`
                                : item.daysLeft === 0
                                ? 'Bugün'
                                : `${item.daysLeft} gün kaldı`}
                            </span>
                          </div>
                          <span
                            className={`text-xs font-extrabold tabular-nums ${
                              item.group === 'alacak_varlik' ? 'text-emerald-700' : 'text-rose-600'
                            }`}
                          >
                            ₺{formatCurrency(item.amount)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[11px]">
                          <div className="min-w-0 pr-2 truncate">
                            <span className="font-mono font-bold text-indigo-700 mr-1.5">
                              {item.accountCode}
                            </span>
                            <span className="font-semibold text-slate-700">{item.accountName}</span>
                          </div>
                          <span className="text-[10px] text-slate-400 shrink-0">
                            Fiş #{item.voucherNo}
                          </span>
                        </div>
                        {item.description && (
                          <p className="text-[10px] text-slate-500 truncate">{item.description}</p>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </>
            );
          })()}
        </div>
      )}

      {/* ==================== ÇEK TAKİBİ (101 ALINAN & 103 VERİLEN) ==================== */}
      {subTab === 'cek' && (
        <div className="space-y-3">
          <div className="bg-slate-900 text-white rounded-2xl p-4 space-y-2.5">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold">ÇEK PORTFÖYÜ & ÖDEME EMİRLERİ</span>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300">
                101 & 103
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="bg-white/5 rounded-xl p-2.5">
                <p className="text-[10px] text-slate-400">101 Portföydeki Çekler</p>
                <p className="text-sm font-extrabold text-emerald-400 tabular-nums mt-0.5">
                  ₺{formatCurrency(engine.checkSummary.portfoyCekTotal)}
                </p>
              </div>
              <div className="bg-white/5 rounded-xl p-2.5">
                <p className="text-[10px] text-slate-400">103 Verilen Çekler</p>
                <p className="text-sm font-extrabold text-rose-400 tabular-nums mt-0.5">
                  ₺{formatCurrency(engine.checkSummary.verilenCekTotal)}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {[
              { id: 'all', label: 'Tüm Çekler' },
              { id: 'alinan', label: '101 Alınan' },
              { id: 'verilen', label: '103 Verilen' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setCekFilter(f.id)}
                className={`py-1.5 rounded-xl text-[11px] font-bold border transition ${
                  cekFilter === f.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-600 border-slate-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {(() => {
            const list = engine.checkSummary.items.filter(
              (c) => cekFilter === 'all' || c.checkType === cekFilter
            );
            return (
              <div className="space-y-2">
                {list.length === 0 ? (
                  <div className="bg-white rounded-2xl p-6 text-center text-xs text-slate-400 border border-dashed border-slate-300">
                    Henüz 101 Alınan Çekler veya 103 Verilen Çekler kaydı bulunmuyor.
                  </div>
                ) : (
                  list.map((c) => (
                    <div
                      key={c.id}
                      onClick={() => onOpenMuavin(c.accountCode)}
                      className="bg-white rounded-xl p-3.5 border border-slate-200/80 hover:border-cyan-400 cursor-pointer space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                              c.checkType === 'alinan'
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : 'bg-rose-50 text-rose-700 border border-rose-200'
                            }`}
                          >
                            {c.checkType === 'alinan' ? '101 Alınan Çek' : '103 Verilen Çek'}
                          </span>
                          <span className="font-mono text-[11px] font-bold text-slate-700">
                            {c.checkNo}
                          </span>
                        </div>
                        <span
                          className={`text-xs font-extrabold tabular-nums ${
                            c.checkType === 'alinan' ? 'text-emerald-700' : 'text-rose-600'
                          }`}
                        >
                          ₺{formatCurrency(c.amount)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-slate-600">
                        <span className="truncate pr-2">
                          <strong>Banka/Keşideci:</strong> {c.checkBank}
                        </span>
                        <span className="text-[10px] text-slate-400 shrink-0">
                          Fiş #{c.voucherNo}
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-1.5 border-t border-slate-100 text-[11px]">
                        <span className="text-slate-500">
                          Vade:{' '}
                          <strong className="text-slate-800">{c.dueDate || 'Girilmedi'}</strong>
                        </span>
                        {c.daysLeft !== null && (
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              c.daysLeft < 0
                                ? 'bg-rose-100 text-rose-700'
                                : c.daysLeft <= 7
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {c.daysLeft < 0
                              ? `${Math.abs(c.daysLeft)} gün geçti`
                              : c.daysLeft === 0
                              ? 'Vadesi Bugün'
                              : `${c.daysLeft} gün kaldı`}
                          </span>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            );
          })()}
        </div>
      )}

      {/* ==================== GRAFİK RAPORLAR (PASTA & ÇUBUK) ==================== */}
      {subTab === 'grafik' && (
        <ChartReportsSection
          engine={engine}
          accounts={accounts}
          dateRange={dateRange}
          darkMode={darkMode}
        />
      )}

      {/* ==================== MALİ TABLO & ORAN ANALİZİ ==================== */}
      {subTab === 'analiz' && (
        <FinancialAnalysisSection engine={engine} />
      )}

      {/* ==================== STOK TAKİBİ, ENVANTER & ÜRETİM (BOM) ==================== */}
      {subTab === 'stok' && (
        <InventoryAndProductionSection
          inventory={inventory}
          setInventory={setInventory}
          valuation={engine.inventoryValuation}
          onAddItem={onAddInventoryItem}
          onStockTransaction={onStockTransaction}
          onAddRecipe={onAddRecipe}
          onExecuteProduction={onExecuteProduction}
        />
      )}

      {/* ==================== DÖNEM SONU & KDV TAHAKKUKU ==================== */}
      {subTab === 'donem' && (
        <PeriodEndSection
          engine={engine}
          vouchers={vouchers}
          onCreateMonthlyKdvVoucher={onCreateMonthlyKdvVoucher}
          onCreatePeriodEndTransferVoucher={onCreatePeriodEndTransferVoucher}
          onCreateClosingVoucher={onCreateClosingVoucher}
          onCreateOpeningFromClosingVoucher={onCreateOpeningFromClosingVoucher}
        />
      )}
    </div>
  );
}

// ============================================================================
// GRAFİK RAPORLAR BİLEŞENİ (PASTA & ÇUBUK + HESAP ARALIĞI / HESAP SEÇİMİ)
// ============================================================================
const CHART_COLORS = ['#10b981', '#6366f1', '#f59e0b', '#ef4444', '#06b6d4', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316', '#3b82f6'];

function ChartReportsSection({ engine, accounts, dateRange, darkMode }) {
  const [chartType, setChartType] = useState('both'); // pie | bar | both
  const [mode, setMode] = useState('expense'); // expense | revenue | compare | range | custom
  const [rangeStart, setRangeStart] = useState('770');
  const [rangeEnd, setRangeEnd] = useState('789');
  const [selectedCodes, setSelectedCodes] = useState(['770.01', '770.02', '770.03', '600.01']);

  const toggleCode = (code) => {
    setSelectedCodes((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const chartData = useMemo(() => {
    if (mode === 'expense') {
      return [
        ...engine.incomeStatement.operatingExpenses,
        ...engine.incomeStatement.financeExpenses,
      ]
        .filter((x) => x.amount > 0)
        .map((x) => ({ code: x.code, name: `${x.code} ${x.name}`, shortName: x.code, value: Number(x.amount.toFixed(2)) }));
    }
    if (mode === 'revenue') {
      return engine.incomeStatement.revenues
        .filter((x) => x.amount > 0)
        .map((x) => ({ code: x.code, name: `${x.code} ${x.name}`, shortName: x.code, value: Number(x.amount.toFixed(2)) }));
    }
    if (mode === 'compare') {
      const totalExp = engine.incomeStatement.totalOperatingExp + engine.incomeStatement.totalFinanceExp;
      return [
        { code: '6xx', name: 'Toplam Gelirler', shortName: 'Gelir', value: Number(engine.incomeStatement.totalRevenue.toFixed(2)) },
        { code: '7xx', name: 'Toplam Giderler', shortName: 'Gider', value: Number(totalExp.toFixed(2)) },
        { code: 'NET', name: 'Net Kâr / Tasarruf', shortName: 'Net Kâr', value: Number(Math.max(0, engine.incomeStatement.netProfit).toFixed(2)) },
      ];
    }
    if (mode === 'range') {
      const s = rangeStart.trim();
      const e = rangeEnd.trim() || '999.99';
      return engine.mizanDetail
        .filter((r) => r.code >= s && r.code <= e)
        .map((r) => ({
          code: r.code,
          name: `${r.code} ${r.name}`,
          shortName: r.code,
          value: Number(Math.max(r.debitBalance, r.creditBalance, r.debit, r.credit).toFixed(2)),
        }))
        .filter((x) => x.value > 0);
    }
    // custom selected accounts
    return engine.mizanDetail
      .filter((r) => selectedCodes.includes(r.code))
      .map((r) => ({
        code: r.code,
        name: `${r.code} ${r.name}`,
        shortName: r.code,
        value: Number(Math.max(r.debitBalance, r.creditBalance).toFixed(2)),
      }))
      .filter((x) => x.value > 0);
  }, [mode, engine, rangeStart, rangeEnd, selectedCodes]);

  const totalSum = chartData.reduce((s, d) => s + d.value, 0);

  return (
    <div className="space-y-3">
      {/* Mod & Grafik Türü Seçimi */}
      <div className="bg-white rounded-2xl p-3.5 border border-slate-200/80 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-900">Veri Kapsamı ({dateRange.start} → {dateRange.end})</span>
          <div className="flex bg-slate-100 rounded-lg p-0.5">
            {[
              { id: 'both', label: 'Tümü' },
              { id: 'pie', label: 'Pasta' },
              { id: 'bar', label: 'Çubuk' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setChartType(t.id)}
                className={`px-2 py-1 rounded-md text-[10px] font-bold ${
                  chartType === t.id ? 'bg-slate-900 text-white' : 'text-slate-600'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {[
            { id: 'expense', label: 'Gider Dağılımı' },
            { id: 'revenue', label: 'Gelir Dağılımı' },
            { id: 'compare', label: 'Gelir / Gider' },
            { id: 'range', label: 'Hesap Aralığı' },
            { id: 'custom', label: 'Hesap Seç' },
          ].map((m) => (
            <button
              key={m.id}
              onClick={() => setMode(m.id)}
              className={`py-1.5 px-2 rounded-xl text-[10px] font-bold border transition ${
                mode === m.id
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-slate-50 text-slate-600 border-slate-200'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        {mode === 'range' && (
          <div className="grid grid-cols-2 gap-2 pt-1">
            <div>
              <label className="block text-[10px] font-semibold text-slate-400">Başlangıç Kodu</label>
              <input
                type="text"
                value={rangeStart}
                onChange={(e) => setRangeStart(e.target.value)}
                placeholder="Örn: 600"
                className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono font-bold"
              />
            </div>
            <div>
              <label className="block text-[10px] font-semibold text-slate-400">Bitiş Kodu</label>
              <input
                type="text"
                value={rangeEnd}
                onChange={(e) => setRangeEnd(e.target.value)}
                placeholder="Örn: 780.99"
                className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono font-bold"
              />
            </div>
          </div>
        )}

        {mode === 'custom' && (
          <div className="pt-1">
            <p className="text-[10px] font-semibold text-slate-500 mb-1.5">
              Grafikte görmek istediğiniz hesapları işaretleyin ({selectedCodes.length} seçili):
            </p>
            <div className="max-h-32 overflow-y-auto flex flex-wrap gap-1.5 p-2 bg-slate-50 rounded-xl border border-slate-200">
              {accounts.filter((a) => a.code.includes('.')).map((acc) => {
                const active = selectedCodes.includes(acc.code);
                return (
                  <button
                    key={acc.code}
                    onClick={() => toggleCode(acc.code)}
                    className={`text-[10px] font-semibold px-2 py-1 rounded-lg border transition ${
                      active
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-white text-slate-600 border-slate-200'
                    }`}
                  >
                    {acc.code} {acc.name.slice(0, 14)}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {chartData.length === 0 ? (
        <div className="bg-white rounded-2xl p-6 text-center text-xs text-slate-400 border border-dashed border-slate-300">
          Seçili kriter ve tarih aralığında grafik verisi bulunmuyor.
        </div>
      ) : (
        <>
          {(chartType === 'pie' || chartType === 'both') && (
            <div className="bg-white rounded-2xl p-3.5 border border-slate-200/80">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-slate-800">Pasta Grafik Dağılımı</span>
                <span className="text-xs font-extrabold text-emerald-600 tabular-nums">
                  Toplam: ₺{formatCurrency(totalSum)}
                </span>
              </div>
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={42}
                      outerRadius={78}
                      paddingAngle={2}
                    >
                      {chartData.map((entry, idx) => (
                        <Cell key={entry.code} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(val) => `₺${formatCurrency(val)}`} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {(chartType === 'bar' || chartType === 'both') && (
            <div className="bg-white rounded-2xl p-3.5 border border-slate-200/80">
              <p className="text-xs font-bold text-slate-800 mb-2">Çubuk Grafik Karşılaştırması</p>
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 8, right: 8, left: -12, bottom: 4 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#334155' : '#e2e8f0'} />
                    <XAxis dataKey="shortName" tick={{ fontSize: 10, fill: darkMode ? '#cbd5e1' : '#475569' }} />
                    <YAxis tick={{ fontSize: 10, fill: darkMode ? '#cbd5e1' : '#475569' }} />
                    <Tooltip formatter={(val) => `₺${formatCurrency(val)}`} />
                    <Bar dataKey="value" name="Tutar (₺)" radius={[6, 6, 0, 0]}>
                      {chartData.map((entry, idx) => (
                        <Cell key={entry.code} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* Detay Kırılım Listesi */}
          <div className="bg-white rounded-2xl border border-slate-200/80 divide-y divide-slate-100 overflow-hidden">
            {chartData.map((item, idx) => {
              const pct = totalSum > 0 ? ((item.value / totalSum) * 100).toFixed(1) : '0.0';
              return (
                <div key={item.code} className="px-3.5 py-2.5 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 min-w-0 pr-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: CHART_COLORS[idx % CHART_COLORS.length] }}
                    />
                    <span className="truncate font-semibold text-slate-700">{item.name}</span>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-bold text-slate-900 tabular-nums">₺{formatCurrency(item.value)}</span>
                    <span className="text-[10px] text-slate-400 ml-1.5">(%{pct})</span>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

// ============================================================================
// MALİ TABLO ANALİZİ, ORAN ANALİZLERİ VE İŞLETME TAVSİYELERİ
// ============================================================================
function FinancialAnalysisSection({ engine }) {
  const { balanceSheet, incomeStatement, cashFlow, currentCash, kdvSummary, dueItems, inventoryValuation } = engine;

  const donenVarlik = balanceSheet.totals['1'] || 0;
  const kisaVadeliBorc = balanceSheet.totals['3'] || 0;
  const uzunVadeliBorc = balanceSheet.totals['4'] || 0;
  const ozKaynak = balanceSheet.totals['5'] || 0;
  const toplamAktif = balanceSheet.totalAssets || 0;
  const toplamBorc = kisaVadeliBorc + uzunVadeliBorc;

  // Stok toplamı (15x hesapları)
  const stokToplami = (balanceSheet.groups['1'] || [])
    .filter((g) => g.code.startsWith('15'))
    .reduce((s, g) => s + g.amount, 0);

  // Oranlar
  const cariOran = kisaVadeliBorc > 0 ? donenVarlik / kisaVadeliBorc : donenVarlik > 0 ? 9.99 : 0;
  const asitTestOran = kisaVadeliBorc > 0 ? (donenVarlik - stokToplami) / kisaVadeliBorc : donenVarlik > 0 ? 9.99 : 0;
  const nakitOran = kisaVadeliBorc > 0 ? currentCash / kisaVadeliBorc : currentCash > 0 ? 9.99 : 0;

  const kaldiracOrani = toplamAktif > 0 ? (toplamBorc / toplamAktif) * 100 : 0;
  const ozKaynakOrani = toplamAktif > 0 ? (ozKaynak / toplamAktif) * 100 : 0;
  const borcOzKaynak = ozKaynak > 0 ? toplamBorc / ozKaynak : 0;

  const netKarMarji = incomeStatement.totalRevenue > 0 ? (incomeStatement.netProfit / incomeStatement.totalRevenue) * 100 : 0;
  const roe = ozKaynak > 0 ? (incomeStatement.netProfit / ozKaynak) * 100 : 0;
  const roa = toplamAktif > 0 ? (incomeStatement.netProfit / toplamAktif) * 100 : 0;

  // Akıllı İşletme Değerlendirmesi & Tavsiyeler
  const recommendations = [];
  if (kisaVadeliBorc > 0 && cariOran < 1.2) {
    recommendations.push({
      level: 'warn',
      title: 'Likidite Riski (Cari Oran Düşük)',
      text: `Cari oranınız ${cariOran.toFixed(2)} seviyesinde (ideal ≥ 1.50). Kısa vadeli borçları çevirmek için nakit rezervini artırın veya borç vadelerini uzatın.`,
    });
  } else {
    recommendations.push({
      level: 'good',
      title: 'Güçlü Kısa Vadeli Ödeme Gücü',
      text: `Cari oranınız ${cariOran.toFixed(2)} ile sağlıklı bölgede. Kısa vadeli yükümlülüklerinizi karşılayacak dönen varlığınız mevcut.`,
    });
  }

  if (kaldiracOrani > 50) {
    recommendations.push({
      level: 'warn',
      title: 'Yüksek Borçluluk (Kaldıraç)',
      text: `Varlıklarınızın %${kaldiracOrani.toFixed(1)}'i yabancı kaynaklarla finanse ediliyor. Kredi/kart borçlarını azaltıp öz kaynak payını güçlendirin.`,
    });
  } else {
    recommendations.push({
      level: 'good',
      title: 'Sağlam Mali Yapı',
      text: `Öz kaynak oranınız %${ozKaynakOrani.toFixed(1)} ile borç baskısından uzak, dengeli bir sermaye yapısına sahipsiniz.`,
    });
  }

  if (netKarMarji < 10) {
    recommendations.push({
      level: 'warn',
      title: 'Kârlılık / Tasarruf Marjı Geliştirilmeli',
      text: `Net kâr marjınız %${netKarMarji.toFixed(1)}. En büyük gider kalemlerinizi Grafik Raporlar sekmesinden inceleyip maliyet optimizasyonu yapabilirsiniz.`,
    });
  } else {
    recommendations.push({
      level: 'good',
      title: 'Yüksek Net Kâr / Tasarruf Performansı',
      text: `%${netKarMarji.toFixed(1)} net marj ile gelirinizin önemli bir kısmını net varlığa dönüştürüyorsunuz.`,
    });
  }

  if (cashFlow.operatingTotal < 0) {
    recommendations.push({
      level: 'warn',
      title: 'Operasyonel Nakit Akışı Negatif',
      text: `Günlük faaliyetlerden net nakit çıkışı (₺${formatCurrency(cashFlow.operatingTotal)}) var. Alacak tahsilatlarını (120) hızlandırın.`,
    });
  }

  const overdueCount = dueItems.filter((d) => d.status === 'gecikmis').length;
  if (overdueCount > 0) {
    recommendations.push({
      level: 'warn',
      title: `${overdueCount} Adet Vadesi Geçmiş Kayıt`,
      text: 'Vade Takip sekmesinden geciken tahsilat ve ödemeleri kontrol ederek nakit akışını koruyun.',
    });
  }

  if (kdvSummary.tahminiOdenecekKdv > 0) {
    recommendations.push({
      level: 'info',
      title: 'Ay Sonu KDV Ödeme Hazırlığı',
      text: `₺${formatCurrency(kdvSummary.tahminiOdenecekKdv)} tahmini ödenecek KDV görünüyor. Ay sonunda Dönem Sonu sekmesinden KDV tahakkuk fişini oluşturmayı unutmayın.`,
    });
  }

  if (inventoryValuation.lowStockCount > 0) {
    recommendations.push({
      level: 'warn',
      title: `${inventoryValuation.lowStockCount} Ürün Kritik Stok Seviyesinde`,
      text: 'Stok & Üretim sekmesinden azalan hammadde veya ticari mallar için tedarik planı yapın.',
    });
  }

  // Genel Sağlık Skoru (0 - 100)
  let score = 50;
  if (cariOran >= 1.5) score += 15;
  else if (cariOran >= 1.0) score += 7;
  if (kaldiracOrani <= 40) score += 15;
  else if (kaldiracOrani <= 60) score += 7;
  if (netKarMarji >= 15) score += 15;
  else if (netKarMarji > 0) score += 8;
  if (cashFlow.operatingTotal >= 0) score += 5;
  score = Math.min(100, Math.max(15, score));

  return (
    <div className="space-y-3">
      {/* Mali Sağlık Skoru Özeti */}
      <div className="bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-2xl p-4 flex items-center justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-wider text-indigo-300 font-bold">
            Mali Tablolar Değerlendirme Özeti
          </p>
          <p className="text-lg font-extrabold mt-0.5">
            {score >= 80 ? 'Çok Güçlü' : score >= 60 ? 'Dengeli & Sağlıklı' : 'Dikkat Gerektiriyor'}
          </p>
          <p className="text-[11px] text-slate-300 mt-0.5">
            Bilanço, Gelir Tablosu ve Nakit Akışı verilerine göre
          </p>
        </div>
        <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/20 flex flex-col items-center justify-center shrink-0">
          <span className="text-xl font-black text-emerald-400 tabular-nums">{score}</span>
          <span className="text-[9px] text-slate-300">/ 100</span>
        </div>
      </div>

      {/* Oran Analizleri */}
      <div className="space-y-2.5">
        <RatioGroupCard
          title="1. Likidite Oranları (Ödeme Gücü)"
          items={[
            { label: 'Cari Oran (1xx / 3xx)', value: cariOran.toFixed(2), target: 'İdeal ≥ 1.50', ok: cariOran >= 1.5 },
            { label: 'Asit-Test Oranı', value: asitTestOran.toFixed(2), target: 'İdeal ≥ 1.00', ok: asitTestOran >= 1.0 },
            { label: 'Nakit Oran', value: nakitOran.toFixed(2), target: 'İdeal ≥ 0.20', ok: nakitOran >= 0.2 },
          ]}
        />
        <RatioGroupCard
          title="2. Mali Yapı & Borçluluk Oranları"
          items={[
            { label: 'Finansal Kaldıraç (Borç/Aktif)', value: `%${kaldiracOrani.toFixed(1)}`, target: 'İdeal ≤ %50', ok: kaldiracOrani <= 50 },
            { label: 'Öz Kaynak Oranı (5xx/Aktif)', value: `%${ozKaynakOrani.toFixed(1)}`, target: 'İdeal ≥ %50', ok: ozKaynakOrani >= 50 },
            { label: 'Borç / Öz Kaynak', value: borcOzKaynak.toFixed(2), target: 'İdeal ≤ 1.00', ok: borcOzKaynak <= 1.0 },
          ]}
        />
        <RatioGroupCard
          title="3. Kârlılık Oranları"
          items={[
            { label: 'Net Kâr Marjı', value: `%${netKarMarji.toFixed(1)}`, target: 'Pozitif & Yüksek', ok: netKarMarji >= 10 },
            { label: 'Öz Kaynak Kârlılığı (ROE)', value: `%${roe.toFixed(1)}`, target: 'Dönem Kârı / 5xx', ok: roe > 0 },
            { label: 'Aktif Kârlılığı (ROA)', value: `%${roa.toFixed(1)}`, target: 'Dönem Kârı / Aktif', ok: roa > 0 },
          ]}
        />
      </div>

      {/* İşletme İçin Tavsiyeler */}
      <div className="space-y-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          İşletme İçin Akıllı Tavsiyeler
        </h3>
        {recommendations.map((rec, i) => (
          <div
            key={i}
            className={`rounded-2xl p-3.5 border text-xs space-y-1 ${
              rec.level === 'warn'
                ? 'bg-rose-50/80 border-rose-200 text-rose-950'
                : rec.level === 'info'
                ? 'bg-amber-50/80 border-amber-200 text-amber-950'
                : 'bg-emerald-50/80 border-emerald-200 text-emerald-950'
            }`}
          >
            <div className="flex items-center gap-1.5 font-bold">
              {rec.level === 'warn' ? (
                <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
              ) : (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              )}
              <span>{rec.title}</span>
            </div>
            <p className="text-[11px] leading-relaxed opacity-90">{rec.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function RatioGroupCard({ title, items }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
      <div className="bg-slate-50 px-3.5 py-2 border-b border-slate-100">
        <span className="text-xs font-bold text-slate-800">{title}</span>
      </div>
      <div className="divide-y divide-slate-100">
        {items.map((it) => (
          <div key={it.label} className="px-3.5 py-2.5 flex items-center justify-between text-xs">
            <div>
              <p className="font-semibold text-slate-700">{it.label}</p>
              <p className="text-[10px] text-slate-400">{it.target}</p>
            </div>
            <span
              className={`font-extrabold tabular-nums px-2 py-0.5 rounded-lg ${
                it.ok ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
              }`}
            >
              {it.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// STOK TAKİBİ, ENVANTER YÖNTEMLERİ (FIFO/LIFO/AVG), SMM VE ÜRETİM (BOM)
// ============================================================================
function InventoryAndProductionSection({
  inventory,
  setInventory,
  valuation,
  onAddItem,
  onStockTransaction,
  onAddRecipe,
  onExecuteProduction,
}) {
  const [innerTab, setInnerTab] = useState('envanter'); // envanter | hareket | uretim
  const [newItem, setNewItem] = useState({ code: '', name: '', category: 'ticari', unit: 'adet', salePrice: '', minStock: '5' });
  const [tx, setTx] = useState({
    itemId: inventory.items[0]?.id || '',
    type: 'in',
    qty: '',
    unitCost: '',
    unitPrice: '',
    vatRate: '20',
    note: '',
    postVoucher: true,
  });

  // Üretim / Reçete (BOM) State
  const mamulItems = inventory.items.filter((i) => i.category === 'mamul');
  const rawItems = inventory.items.filter((i) => i.category !== 'mamul');
  const [recipeForm, setRecipeForm] = useState({
    productId: mamulItems[0]?.id || '',
    name: '',
    overheadPerUnit: '0',
    components: [{ itemId: rawItems[0]?.id || '', qtyPerUnit: '' }],
  });
  const [prodQtyMap, setProdQtyMap] = useState({});
  const [prodPostVoucher, setProdPostVoucher] = useState(true);

  const handleMethodChange = (method) => {
    setInventory((prev) => ({ ...prev, valuationMethod: method }));
  };

  return (
    <div className="space-y-3">
      {/* Üst Envanter & SMM Özet Kartı */}
      <div className="bg-slate-900 text-white rounded-2xl p-4 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold">ENVANTER & SMM ÖZETİ</span>
          <div className="flex bg-white/10 rounded-lg p-0.5">
            {['FIFO', 'LIFO', 'AVG'].map((m) => (
              <button
                key={m}
                onClick={() => handleMethodChange(m)}
                className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition ${
                  inventory.valuationMethod === m ? 'bg-emerald-500 text-slate-950' : 'text-slate-300'
                }`}
              >
                {m === 'AVG' ? 'Ort.' : m}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 text-center pt-1">
          <div className="bg-white/5 rounded-xl p-2">
            <p className="text-[9px] text-slate-400">Envanter Değeri</p>
            <p className="text-xs font-extrabold text-emerald-400 tabular-nums mt-0.5">
              ₺{formatCurrency(valuation.totalInventoryValue)}
            </p>
          </div>
          <div className="bg-white/5 rounded-xl p-2">
            <p className="text-[9px] text-slate-400">Toplam SMM</p>
            <p className="text-xs font-extrabold text-amber-300 tabular-nums mt-0.5">
              ₺{formatCurrency(valuation.totalCogs)}
            </p>
          </div>
          <div className="bg-white/5 rounded-xl p-2">
            <p className="text-[9px] text-slate-400">Brüt Satış Kârı</p>
            <p className="text-xs font-extrabold text-indigo-300 tabular-nums mt-0.5">
              ₺{formatCurrency(valuation.totalGrossProfit)}
            </p>
          </div>
        </div>
      </div>

      {/* Alt Mod Seçimi */}
      <div className="grid grid-cols-3 gap-1.5">
        {[
          { id: 'envanter', label: 'Envanter & Kart' },
          { id: 'hareket', label: 'Alış / Satış (SMM)' },
          { id: 'uretim', label: 'Üretim & Reçete' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setInnerTab(t.id)}
            className={`py-2 rounded-xl text-[11px] font-bold border transition ${
              innerTab === t.id
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-white text-slate-600 border-slate-200'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* 1. ENVANTER LİSTESİ & YENİ STOK KARTI */}
      {innerTab === 'envanter' && (
        <div className="space-y-3">
          <div className="space-y-2">
            {valuation.itemList.length === 0 ? (
              <div className="bg-white rounded-2xl p-6 text-center text-xs text-slate-400 border border-dashed border-slate-300">
                Henüz stok kartı bulunmuyor.
              </div>
            ) : (
              valuation.itemList.map((it) => {
                const unitProfit = it.salePrice > 0 && it.unitCost > 0 ? it.salePrice - it.unitCost : 0;
                return (
                  <div key={it.id} className="bg-white rounded-xl p-3 border border-slate-200/80 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700">
                          {it.code}
                        </span>
                        <span className="text-xs font-bold text-slate-800 truncate">{it.name}</span>
                      </div>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                          it.isLowStock ? 'bg-rose-100 text-rose-700' : 'bg-emerald-50 text-emerald-700'
                        }`}
                      >
                        {it.currentQty.toFixed(2)} {it.unit}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-1 text-[10px] text-slate-500 pt-1 border-t border-slate-100">
                      <div>
                        <span>Birim Mal.: </span>
                        <strong className="text-slate-800 tabular-nums">₺{formatCurrency(it.unitCost)}</strong>
                      </div>
                      <div>
                        <span>Envanter: </span>
                        <strong className="text-emerald-700 tabular-nums">₺{formatCurrency(it.totalValue)}</strong>
                      </div>
                      <div className="text-right">
                        <span>SMM: </span>
                        <strong className="text-amber-700 tabular-nums">₺{formatCurrency(it.totalCogs)}</strong>
                      </div>
                    </div>
                    {it.salePrice > 0 && (
                      <div className="flex justify-between text-[10px] bg-slate-50 px-2 py-1 rounded-lg">
                        <span>Satış Fiyatı: <strong>₺{formatCurrency(it.salePrice)}</strong></span>
                        <span className={unitProfit >= 0 ? 'text-emerald-700 font-bold' : 'text-rose-600 font-bold'}>
                          Birim Kâr: ₺{formatCurrency(unitProfit)}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Yeni Stok Kartı Formu */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (onAddItem(newItem)) {
                setNewItem({ code: '', name: '', category: 'ticari', unit: 'adet', salePrice: '', minStock: '5' });
              }
            }}
            className="bg-white rounded-2xl p-3.5 border border-slate-200/80 space-y-2.5"
          >
            <p className="text-xs font-bold text-slate-900">+ Yeni Stok Kartı Tanımla</p>
            <div className="grid grid-cols-3 gap-2">
              <input
                type="text"
                value={newItem.code}
                onChange={(e) => setNewItem((p) => ({ ...p, code: e.target.value }))}
                placeholder="Kod (HM-01)"
                className="col-span-1 px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold"
              />
              <input
                type="text"
                value={newItem.name}
                onChange={(e) => setNewItem((p) => ({ ...p, name: e.target.value }))}
                placeholder="Stok / Ürün Adı"
                className="col-span-2 px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
              />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <select
                value={newItem.category}
                onChange={(e) => setNewItem((p) => ({ ...p, category: e.target.value }))}
                className="px-2 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
              >
                <option value="hammadde">150 Hammadde</option>
                <option value="ticari">153 Ticari Mal</option>
                <option value="mamul">152 Mamul</option>
              </select>
              <input
                type="text"
                value={newItem.unit}
                onChange={(e) => setNewItem((p) => ({ ...p, unit: e.target.value }))}
                placeholder="Birim (kg/adet)"
                className="px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
              />
              <input
                type="number"
                value={newItem.salePrice}
                onChange={(e) => setNewItem((p) => ({ ...p, salePrice: e.target.value }))}
                placeholder="Satış Fiyatı ₺"
                className="px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold active:scale-95 transition"
            >
              Stok Kartını Kaydet
            </button>
          </form>
        </div>
      )}

      {/* 2. STOK ALIŞ / SATIŞ VE OTOMATİK SMM */}
      {innerTab === 'hareket' && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (onStockTransaction(tx)) {
              setTx((p) => ({ ...p, qty: '', unitCost: '', unitPrice: '', note: '' }));
            }
          }}
          className="bg-white rounded-2xl p-4 border border-slate-200/80 space-y-3"
        >
          <p className="text-xs font-bold text-slate-900">Stok Hareketi & Otomatik SMM</p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setTx((p) => ({ ...p, type: 'in' }))}
              className={`py-2 rounded-xl text-xs font-bold border ${
                tx.type === 'in' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-slate-50 text-slate-600 border-slate-200'
              }`}
            >
              + Stok Alışı (Giriş)
            </button>
            <button
              type="button"
              onClick={() => setTx((p) => ({ ...p, type: 'out' }))}
              className={`py-2 rounded-xl text-xs font-bold border ${
                tx.type === 'out' ? 'bg-rose-600 text-white border-rose-600' : 'bg-slate-50 text-slate-600 border-slate-200'
              }`}
            >
              - Stok Satışı (SMM)
            </button>
          </div>

          <select
            value={tx.itemId}
            onChange={(e) => setTx((p) => ({ ...p, itemId: e.target.value }))}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
          >
            <option value="">-- Stok Seçin --</option>
            {inventory.items.map((it) => (
              <option key={it.id} value={it.id}>
                {it.code} - {it.name} (Mevcut: {(valuation.byItem[it.id]?.currentQty || 0).toFixed(2)} {it.unit})
              </option>
            ))}
          </select>

          <div className="grid grid-cols-3 gap-2">
            <input
              type="number"
              step="0.01"
              value={tx.qty}
              onChange={(e) => setTx((p) => ({ ...p, qty: e.target.value }))}
              placeholder="Miktar"
              className="px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
            />
            {tx.type === 'in' ? (
              <input
                type="number"
                step="0.01"
                value={tx.unitCost}
                onChange={(e) => setTx((p) => ({ ...p, unitCost: e.target.value }))}
                placeholder="Birim Alış ₺"
                className="px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
              />
            ) : (
              <input
                type="number"
                step="0.01"
                value={tx.unitPrice}
                onChange={(e) => setTx((p) => ({ ...p, unitPrice: e.target.value }))}
                placeholder="Birim Satış ₺"
                className="px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
              />
            )}
            <select
              value={tx.vatRate}
              onChange={(e) => setTx((p) => ({ ...p, vatRate: e.target.value }))}
              className="px-2 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
            >
              <option value="20">%20 KDV</option>
              <option value="10">%10 KDV</option>
              <option value="1">%1 KDV</option>
              <option value="0">KDV Yok</option>
            </select>
          </div>

          <input
            type="text"
            value={tx.note}
            onChange={(e) => setTx((p) => ({ ...p, note: e.target.value }))}
            placeholder="İşlem açıklaması (opsiyonel)"
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
          />

          <label className="flex items-center justify-between text-[11px] text-slate-600 cursor-pointer">
            <span>Otomatik TDHP Yevmiye + SMM (620/621) Fişi Kes</span>
            <input
              type="checkbox"
              checked={tx.postVoucher}
              onChange={(e) => setTx((p) => ({ ...p, postVoucher: e.target.checked }))}
              className="w-4 h-4 accent-emerald-600"
            />
          </label>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold active:scale-95 transition"
          >
            {tx.type === 'in' ? 'Stok Girişini Kaydet' : `Satışı Kaydet & ${inventory.valuationMethod} SMM Hesapla`}
          </button>
        </form>
      )}

      {/* 3. ÜRETİM & ÜRÜN AĞACI (REÇETE / BOM) */}
      {innerTab === 'uretim' && (
        <div className="space-y-3">
          {/* Kayıtlı Reçeteler & Üretim Emri */}
          <div className="space-y-2.5">
            {(inventory.recipes || []).length === 0 ? (
              <div className="bg-white rounded-2xl p-5 text-center text-xs text-slate-400 border border-dashed border-slate-300">
                Henüz ürün reçetesi (ürün ağacı) tanımlanmadı. Aşağıdan yeni reçete ekleyin.
              </div>
            ) : (
              (inventory.recipes || []).map((rcp) => {
                const product = valuation.byItem[rcp.productId];
                const estMaterialUnitCost = rcp.components.reduce((sum, c) => {
                  const raw = valuation.byItem[c.itemId];
                  return sum + (raw?.unitCost || 0) * c.qtyPerUnit;
                }, 0);
                const estTotalUnitCost = estMaterialUnitCost + (Number(rcp.overheadPerUnit) || 0);
                const estUnitProfit = (product?.salePrice || 0) - estTotalUnitCost;

                return (
                  <div key={rcp.id} className="bg-white rounded-2xl p-3.5 border border-slate-200/80 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                          <Factory className="w-3.5 h-3.5 text-indigo-600" />
                          <span>{rcp.name}</span>
                        </p>
                        <p className="text-[10px] text-slate-500">
                          Mamul: <strong>{product?.name || '-'}</strong> • Stok: {(product?.currentQty || 0).toFixed(1)} {product?.unit}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] text-slate-400">Tahmini Birim Mal.</p>
                        <p className="text-xs font-extrabold text-indigo-700 tabular-nums">
                          ₺{formatCurrency(estTotalUnitCost)}
                        </p>
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-xl p-2 space-y-1 text-[11px]">
                      {rcp.components.map((c, idx) => {
                        const raw = valuation.byItem[c.itemId];
                        return (
                          <div key={idx} className="flex justify-between text-slate-600">
                            <span>• {raw?.name || 'Hammadde'}</span>
                            <span className="font-semibold">
                              {c.qtyPerUnit} {raw?.unit} (Stok: {(raw?.currentQty || 0).toFixed(1)})
                            </span>
                          </div>
                        );
                      })}
                      {Number(rcp.overheadPerUnit) > 0 && (
                        <div className="flex justify-between text-slate-500 border-t border-slate-200/60 pt-1">
                          <span>• İşçilik / Genel Üretim Payı</span>
                          <span className="font-semibold">₺{formatCurrency(rcp.overheadPerUnit)} / birim</span>
                        </div>
                      )}
                    </div>

                    {product?.salePrice > 0 && (
                      <div className="flex justify-between text-[11px] px-1">
                        <span className="text-slate-500">Satış Fiyatı: <strong>₺{formatCurrency(product.salePrice)}</strong></span>
                        <span className={`font-bold ${estUnitProfit >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
                          Birim Kâr: ₺{formatCurrency(estUnitProfit)}
                        </span>
                      </div>
                    )}

                    <div className="flex gap-2 pt-1">
                      <input
                        type="number"
                        min="1"
                        step="1"
                        value={prodQtyMap[rcp.id] || ''}
                        onChange={(e) => setProdQtyMap((p) => ({ ...p, [rcp.id]: e.target.value }))}
                        placeholder="Üretim Adedi"
                        className="flex-1 px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                      />
                      <button
                        onClick={() => {
                          if (
                            onExecuteProduction({
                              recipeId: rcp.id,
                              produceQty: prodQtyMap[rcp.id],
                              postVoucher: prodPostVoucher,
                            })
                          ) {
                            setProdQtyMap((p) => ({ ...p, [rcp.id]: '' }));
                          }
                        }}
                        className="px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold active:scale-95 transition shrink-0"
                      >
                        Üret & Stok Düş
                      </button>
                    </div>
                  </div>
                );
              })
            )}

            <label className="flex items-center justify-between text-[11px] text-slate-600 bg-white px-3.5 py-2.5 rounded-xl border border-slate-200/80 cursor-pointer">
              <span>Üretimde 152 Mamul / 150 Hammadde Yevmiye Fişi Kes</span>
              <input
                type="checkbox"
                checked={prodPostVoucher}
                onChange={(e) => setProdPostVoucher(e.target.checked)}
                className="w-4 h-4 accent-indigo-600"
              />
            </label>
          </div>

          {/* Yeni Ürün Ağacı (Reçete) Ekleme Formu */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (onAddRecipe(recipeForm)) {
                setRecipeForm({
                  productId: mamulItems[0]?.id || '',
                  name: '',
                  overheadPerUnit: '0',
                  components: [{ itemId: rawItems[0]?.id || '', qtyPerUnit: '' }],
                });
              }
            }}
            className="bg-white rounded-2xl p-3.5 border border-slate-200/80 space-y-2.5"
          >
            <p className="text-xs font-bold text-slate-900">+ Yeni Ürün Ağacı (Reçete / BOM)</p>
            <div className="grid grid-cols-2 gap-2">
              <select
                value={recipeForm.productId}
                onChange={(e) => setRecipeForm((p) => ({ ...p, productId: e.target.value }))}
                className="px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
              >
                <option value="">-- 152 Mamul Seç --</option>
                {mamulItems.map((m) => (
                  <option key={m.id} value={m.id}>{m.code} - {m.name}</option>
                ))}
              </select>
              <input
                type="text"
                value={recipeForm.name}
                onChange={(e) => setRecipeForm((p) => ({ ...p, name: e.target.value }))}
                placeholder="Reçete Adı"
                className="px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
              />
            </div>

            <div className="space-y-1.5">
              {recipeForm.components.map((c, idx) => (
                <div key={idx} className="grid grid-cols-12 gap-1.5">
                  <select
                    value={c.itemId}
                    onChange={(e) =>
                      setRecipeForm((p) => ({
                        ...p,
                        components: p.components.map((x, i) => (i === idx ? { ...x, itemId: e.target.value } : x)),
                      }))
                    }
                    className="col-span-7 px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                  >
                    <option value="">-- Hammadde --</option>
                    {rawItems.map((r) => (
                      <option key={r.id} value={r.id}>{r.code} - {r.name}</option>
                    ))}
                  </select>
                  <input
                    type="number"
                    step="0.001"
                    value={c.qtyPerUnit}
                    onChange={(e) =>
                      setRecipeForm((p) => ({
                        ...p,
                        components: p.components.map((x, i) => (i === idx ? { ...x, qtyPerUnit: e.target.value } : x)),
                      }))
                    }
                    placeholder="Birim Miktar"
                    className="col-span-5 px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold"
                  />
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  setRecipeForm((p) => ({
                    ...p,
                    components: [...p.components, { itemId: rawItems[0]?.id || '', qtyPerUnit: '' }],
                  }))
                }
                className="text-[11px] font-bold text-indigo-600"
              >
                + Hammadde Satırı Ekle
              </button>
            </div>

            <input
              type="number"
              step="0.01"
              value={recipeForm.overheadPerUnit}
              onChange={(e) => setRecipeForm((p) => ({ ...p, overheadPerUnit: e.target.value }))}
              placeholder="Birim Başı İşçilik / G.Ü.G. (₺ - opsiyonel)"
              className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold active:scale-95 transition"
            >
              Reçeteyi Kaydet
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// DÖNEM SONU FİŞLERİ & OTOMATİK AY SONU KDV TAHAKKUKU
// ============================================================================
function PeriodEndSection({
  engine,
  vouchers,
  onCreateMonthlyKdvVoucher,
  onCreatePeriodEndTransferVoucher,
  onCreateClosingVoucher,
  onCreateOpeningFromClosingVoucher,
}) {
  const currentYear = new Date().getFullYear();
  const [kdvMonth, setKdvMonth] = useState(getCurrentMonthPrefix());
  const [closingDate, setClosingDate] = useState(`${currentYear}-12-31`);
  const [openingDate, setOpeningDate] = useState(`${currentYear + 1}-01-01`);

  const hasClosingVoucher = vouchers.some((v) => v.type === 'Kapanış');

  return (
    <div className="space-y-3">
      {/* 1. Ay Sonu Otomatik KDV Tahakkuku */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200/80 space-y-3 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Percent className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-slate-900">Ay Sonu Otomatik KDV Tahakkuku</h3>
              <p className="text-[10px] text-slate-500">391, 191, 190 → 360.01 Ödenecek KDV</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 text-[11px] bg-slate-50 p-2.5 rounded-xl">
          <div>391 Hesaplanan: <strong>₺{formatCurrency(engine.kdvSummary.hesaplananKdv)}</strong></div>
          <div>191 İndirilecek: <strong>₺{formatCurrency(engine.kdvSummary.indirilecekKdv)}</strong></div>
        </div>
        <div className="flex gap-2">
          <input
            type="month"
            value={kdvMonth}
            onChange={(e) => setKdvMonth(e.target.value)}
            className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
          />
          <button
            onClick={() => onCreateMonthlyKdvVoucher(kdvMonth)}
            className="px-3.5 py-2 rounded-xl bg-amber-500 text-slate-950 text-xs font-bold active:scale-95 transition shrink-0"
          >
            KDV Tahakkuku Kes
          </button>
        </div>
      </div>

      {/* 2. Dönem Sonu Otomatik Virman, Kapanış ve Açılış Fişleri */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200/80 space-y-3 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <ArrowRightLeft className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-slate-900">Dönem Sonu Kapanış & Açılış Sihirbazı</h3>
            <p className="text-[10px] text-slate-500">Sırasıyla virman, kapanış ve yeni yıl açılış fişleri</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-[10px] font-semibold text-slate-400 mb-1">Dönem Sonu Tarihi</label>
            <input
              type="date"
              value={closingDate}
              onChange={(e) => setClosingDate(e.target.value)}
              className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
            />
          </div>
          <div>
            <label className="block text-[10px] font-semibold text-slate-400 mb-1">Yeni Dönem Açılış</label>
            <input
              type="date"
              value={openingDate}
              onChange={(e) => setOpeningDate(e.target.value)}
              className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
            />
          </div>
        </div>

        <div className="space-y-2 pt-1">
          <button
            onClick={() => onCreatePeriodEndTransferVoucher(closingDate)}
            className="w-full p-3 rounded-xl bg-indigo-50 hover:bg-indigo-100/80 border border-indigo-200 text-left flex items-center justify-between transition active:scale-[0.99]"
          >
            <div>
              <p className="text-xs font-bold text-indigo-950">1. Gelir / Gider → Bilanço (590/591) Virman Fişi</p>
              <p className="text-[10px] text-indigo-700">6xx ve 7xx bakiyelerini 690 üzerinden 590/591 hesabına aktarır</p>
            </div>
            <ChevronRight className="w-4 h-4 text-indigo-600 shrink-0" />
          </button>

          <button
            onClick={() => onCreateClosingVoucher(closingDate)}
            className="w-full p-3 rounded-xl bg-rose-50 hover:bg-rose-100/80 border border-rose-200 text-left flex items-center justify-between transition active:scale-[0.99]"
          >
            <div>
              <p className="text-xs font-bold text-rose-950 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5" />
                <span>2. Resmi Dönem Sonu Kapanış Fişi Oluştur</span>
              </p>
              <p className="text-[10px] text-rose-700">Tüm açık bilanço hesaplarını (1xx-5xx) sıfırlayarak kapatır</p>
            </div>
            <ChevronRight className="w-4 h-4 text-rose-600 shrink-0" />
          </button>

          <button
            onClick={() => onCreateOpeningFromClosingVoucher(openingDate)}
            className={`w-full p-3 rounded-xl border text-left flex items-center justify-between transition active:scale-[0.99] ${
              hasClosingVoucher
                ? 'bg-emerald-50 hover:bg-emerald-100/80 border-emerald-200'
                : 'bg-slate-50 border-slate-200 opacity-70'
            }`}
          >
            <div>
              <p className="text-xs font-bold text-emerald-950 flex items-center gap-1.5">
                <Unlock className="w-3.5 h-3.5" />
                <span>3. Kapanış Fişinden Yeni Dönem Açılış Fişi Oluştur</span>
              </p>
              <p className="text-[10px] text-emerald-700">
                Son kapanış fişini ters çevirip {openingDate} tarihli Açılış Fişi keser
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-emerald-600 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
}

function IncomeSection({ title, total, items, positive, onSelect }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
      <div className="bg-slate-50 px-3.5 py-2.5 flex justify-between items-center border-b border-slate-100">
        <span className="text-xs font-bold text-slate-800">{title}</span>
        <span
          className={`text-xs font-extrabold tabular-nums ${
            positive ? 'text-emerald-700' : 'text-rose-600'
          }`}
        >
          {positive ? '+' : '-'}₺{formatCurrency(total)}
        </span>
      </div>
      <div className="divide-y divide-slate-100">
        {items.length === 0 ? (
          <p className="p-3 text-[11px] text-slate-400 text-center">Kayıt yok</p>
        ) : (
          items.map((item) => (
            <div
              key={item.code}
              onClick={() => onSelect(item.code)}
              className="px-3.5 py-2.5 flex justify-between items-center text-xs cursor-pointer hover:bg-slate-50"
            >
              <div className="min-w-0 pr-2">
                <span className="font-mono text-[11px] font-bold text-indigo-700 mr-1.5">
                  {item.code}
                </span>
                <span className="text-slate-700">{item.name}</span>
              </div>
              <span className="font-bold text-slate-900 tabular-nums">
                ₺{formatCurrency(item.amount)}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function CashFlowSection({ title, total, items, onSelect }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
      <div className="bg-slate-50 px-3.5 py-2.5 flex justify-between items-center border-b border-slate-100">
        <span className="text-xs font-bold text-slate-800">{title}</span>
        <span
          className={`text-xs font-extrabold tabular-nums ${
            total >= 0 ? 'text-emerald-700' : 'text-rose-600'
          }`}
        >
          {total >= 0 ? '+' : ''}₺{formatCurrency(total)}
        </span>
      </div>
      <div className="divide-y divide-slate-100">
        {items.length === 0 ? (
          <p className="p-3 text-[11px] text-slate-400 text-center">Nakit hareketi yok</p>
        ) : (
          items.map((item) => (
            <div
              key={item.code}
              onClick={() => onSelect(item.code)}
              className="px-3.5 py-2.5 flex justify-between items-center text-xs cursor-pointer hover:bg-slate-50"
            >
              <div className="min-w-0 pr-2">
                <span className="font-mono text-[11px] font-bold text-indigo-700 mr-1.5">
                  {item.code}
                </span>
                <span className="text-slate-700">{item.name}</span>
              </div>
              <span
                className={`font-bold tabular-nums ${
                  item.amount >= 0 ? 'text-emerald-700' : 'text-rose-600'
                }`}
              >
                {item.amount >= 0 ? '+' : ''}₺{formatCurrency(item.amount)}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 5. HESAP PLANI VE KAYDET / YÜKLE (AYARLAR)
// ============================================================================
function SettingsAndAccountsView({
  accounts,
  vouchers,
  companies,
  activeCompany,
  darkMode,
  onToggleDarkMode,
  onOpenCompanyModal,
  onSwitchCompany,
  onAddAccount,
  onDeleteAccount,
  onExportJSON,
  onImportJSON,
  onResetData,
  onOpenMuavin,
}) {
  const [newCode, setNewCode] = useState('');
  const [newName, setNewName] = useState('');
  const [search, setSearch] = useState('');
  const importRef = useRef(null);

  const filteredAccounts = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return accounts;
    return accounts.filter(
      (a) => a.code.toLowerCase().includes(q) || a.name.toLowerCase().includes(q)
    );
  }, [accounts, search]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (onAddAccount({ code: newCode, name: newName })) {
      setNewCode('');
      setNewName('');
    }
  };

  return (
    <div className="p-4 space-y-5">
      {/* Gece / Karanlık Mod Seçeneği */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200/80 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-2.5">
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${darkMode ? 'bg-indigo-500/20 text-indigo-300' : 'bg-amber-50 text-amber-600'}`}>
            {darkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </div>
          <div>
            <p className="text-xs font-bold text-slate-900">Gece / Karanlık Mod</p>
            <p className="text-[10px] text-slate-500">
              {darkMode ? 'Karanlık tema aktif' : 'Aydınlık tema aktif'}
            </p>
          </div>
        </div>
        <button
          onClick={onToggleDarkMode}
          className={`w-12 h-6 rounded-full p-0.5 transition flex items-center ${
            darkMode ? 'bg-emerald-500 justify-end' : 'bg-slate-300 justify-start'
          }`}
          aria-label="Gece Modunu Değiştir"
        >
          <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
        </button>
      </div>

      {/* Çoklu Firma / Şirket Yönetimi Kartı */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-4 space-y-3 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-400 shrink-0">
              <Building2 className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] text-slate-400 font-semibold uppercase">Aktif Firma / Şirket</p>
              <p className="text-sm font-bold truncate">{activeCompany.name}</p>
            </div>
          </div>
          <button
            onClick={onOpenCompanyModal}
            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold px-3 py-1.5 rounded-xl shrink-0 active:scale-95 transition"
          >
            Yönet ({companies.length})
          </button>
        </div>
        {companies.length > 1 && (
          <div className="flex gap-1.5 overflow-x-auto pt-1">
            {companies.map((c) => (
              <button
                key={c.id}
                onClick={() => onSwitchCompany(c.id)}
                className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg shrink-0 transition ${
                  c.id === activeCompany.id
                    ? 'bg-white text-slate-900'
                    : 'bg-white/10 text-slate-300 hover:bg-white/20'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Kaydetme ve Yükleme (Yedekleme) */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200/80 space-y-3 shadow-sm">
        <div>
          <h2 className="text-sm font-bold text-slate-900">Veri Yedekleme (Kaydet / Yükle)</h2>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Verileriniz tarayıcıda otomatik saklanır. Cihaz değiştirmek için JSON yedek alabilirsiniz.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={onExportJSON}
            className="py-2.5 px-3 rounded-xl bg-slate-900 text-white text-xs font-semibold flex items-center justify-center gap-1.5 active:scale-95 transition"
          >
            <Download className="w-4 h-4 text-emerald-400" />
            <span>Kaydet (JSON)</span>
          </button>
          <button
            onClick={() => importRef.current?.click()}
            className="py-2.5 px-3 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold flex items-center justify-center gap-1.5 active:scale-95 transition"
          >
            <Upload className="w-4 h-4" />
            <span>Yükle (JSON)</span>
          </button>
          <input
            ref={importRef}
            type="file"
            accept="application/json,.json"
            onChange={(e) => {
              onImportJSON(e.target.files?.[0]);
              e.target.value = '';
            }}
            className="hidden"
          />
        </div>
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            onClick={() => onResetData(true)}
            className="py-2 px-2 rounded-xl bg-slate-100 text-slate-700 text-[11px] font-semibold hover:bg-slate-200"
          >
            Örnek Verileri Yükle
          </button>
          <button
            onClick={() => onResetData(false)}
            className="py-2 px-2 rounded-xl bg-rose-50 text-rose-700 text-[11px] font-semibold hover:bg-rose-100"
          >
            Defteri Temizle
          </button>
        </div>
      </div>

      {/* Yeni Hesap Kodu Tanımlama */}
      <form
        onSubmit={handleAdd}
        className="bg-white rounded-2xl p-4 border border-slate-200/80 space-y-3 shadow-sm"
      >
        <h2 className="text-sm font-bold text-slate-900">TDHP Hesap / Muavin Ekle</h2>
        <div className="grid grid-cols-3 gap-2">
          <input
            type="text"
            value={newCode}
            onChange={(e) => setNewCode(e.target.value)}
            placeholder="Kod (770.08)"
            className="col-span-1 px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Hesap Adı (Örn: Tatil Gideri)"
            className="col-span-2 px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
        <button
          type="submit"
          className="w-full py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 active:scale-95 transition"
        >
          <Plus className="w-4 h-4" />
          <span>Hesap Planına Ekle</span>
        </button>
      </form>

      {/* Hesap Planı Listesi */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Tek Düzen Hesap Planı ({accounts.length})
          </h2>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Hesap kodu veya adı ara..."
            className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 divide-y divide-slate-100 overflow-hidden">
          {filteredAccounts.map((acc) => {
            const isMain = !acc.code.includes('.');
            const usedCount = vouchers.filter((v) =>
              v.lines.some((l) => l.accountCode === acc.code)
            ).length;

            return (
              <div
                key={acc.code}
                className={`px-3.5 py-2.5 flex items-center justify-between ${
                  isMain ? 'bg-slate-50/90' : 'pl-6'
                }`}
              >
                <div
                  onClick={() => onOpenMuavin(acc.code)}
                  className="min-w-0 pr-2 cursor-pointer flex-1"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`font-mono text-xs ${
                        isMain ? 'font-extrabold text-slate-900' : 'font-bold text-indigo-700'
                      }`}
                    >
                      {acc.code}
                    </span>
                    <span
                      className={`text-xs truncate ${
                        isMain ? 'font-bold text-slate-800' : 'text-slate-700'
                      }`}
                    >
                      {acc.name}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {usedCount > 0 && (
                    <span className="text-[10px] font-semibold bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded">
                      {usedCount} fiş
                    </span>
                  )}
                  <button
                    onClick={() => onDeleteAccount(acc.code)}
                    className="p-1 text-slate-400 hover:text-rose-600"
                    title="Hesabı Sil"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// HIZLI HESAP EKLEME MODALI (FİŞ EKRANI İÇİNDEN)
// ============================================================================
function QuickAccountModal({ onClose, onAdd }) {
  const [code, setCode] = useState('770.');
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({ code, name });
  };

  return (
    <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl w-full max-w-xs p-5 shadow-xl space-y-3.5"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900">Hızlı Muavin Hesap Ekle</h3>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-700">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-slate-500 mb-1">
            TDHP Hesap Kodu
          </label>
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Örn: 770.08 veya 309.03"
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500"
            autoFocus
          />
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-slate-500 mb-1">Hesap Adı</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Örn: Evcil Hayvan Giderleri"
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
        <div className="flex gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold"
          >
            İptal
          </button>
          <button
            type="submit"
            className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold"
          >
            Ekle
          </button>
        </div>
      </form>
    </div>
  );
}

// ============================================================================
// İNTERAKTİF İPUCU & MUHASEBE REHBERİ MODALI (AMPUL + 4 ATEŞ BÖCEĞİ)
// ============================================================================
function InteractiveHintModal({ hintKey, onClose }) {
  const [tab, setTab] = useState('page'); // page | tdhp
  const current = PAGE_HINTS[hintKey] || PAGE_HINTS.dashboard;

  return (
    <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-3">
      <div className="bg-white rounded-2xl w-full max-w-sm max-h-[82vh] flex flex-col shadow-2xl border border-amber-200/80 overflow-hidden">
        {/* Üst Parlayan Ampul & 4 Ateş Böceği Başlığı */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-2xl bg-amber-400/20 border border-amber-300/60 flex items-center justify-center bulb-active-glow shrink-0">
              <Lightbulb className="w-5 h-5 text-amber-300 fill-amber-300" />
              <span className="firefly-dot-1 pointer-events-none absolute w-1.5 h-1.5 rounded-full bg-amber-300 shadow-[0_0_6px_#fde047]" />
              <span className="firefly-dot-2 pointer-events-none absolute w-1.5 h-1.5 rounded-full bg-yellow-200 shadow-[0_0_6px_#fef08a]" />
              <span className="firefly-dot-3 pointer-events-none absolute w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_6px_#fbbf24]" />
              <span className="firefly-dot-4 pointer-events-none absolute w-1.5 h-1.5 rounded-full bg-lime-200 shadow-[0_0_6px_#d9f99d]" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-amber-200">Akıllı Muhasebe İpucu</h3>
              <p className="text-[11px] text-slate-300">Sade ve anlaşılır rehber</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 text-slate-300 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Sekme Geçişi */}
        <div className="grid grid-cols-2 gap-1.5 p-2.5 bg-slate-100 border-b border-slate-200">
          <button
            onClick={() => setTab('page')}
            className={`py-1.5 rounded-xl text-xs font-bold transition ${
              tab === 'page' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'
            }`}
          >
            Bu Sayfa Nedir?
          </button>
          <button
            onClick={() => setTab('tdhp')}
            className={`py-1.5 rounded-xl text-xs font-bold transition ${
              tab === 'tdhp' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'
            }`}
          >
            TDHP Hesap Rehberi
          </button>
        </div>

        {/* İçerik */}
        <div className="p-4 overflow-y-auto space-y-3 text-xs">
          {tab === 'page' ? (
            <>
              <div className="bg-amber-50 border border-amber-200/80 rounded-xl p-3">
                <p className="font-bold text-amber-950 text-xs">{current.title}</p>
                <p className="text-amber-900/90 mt-1 leading-relaxed">{current.summary}</p>
              </div>
              <div className="space-y-2">
                {current.steps.map((step, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 bg-slate-50 p-2.5 rounded-xl border border-slate-100"
                  >
                    <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <p className="text-slate-700 leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="bg-indigo-50 border border-indigo-200/70 rounded-xl p-3 text-indigo-950">
                <p className="font-bold">Altın Kural (Borç = Alacak)</p>
                <p className="mt-1 leading-relaxed text-[11px]">
                  Para veya varlık bir yere <strong>girdiğinde BORÇ</strong>, bir yerden{' '}
                  <strong>çıktığında ALACAK</strong> yazılır. Her fişte toplam borç ile toplam alacak mutlaka eşit olmalıdır.
                </p>
              </div>
              <div className="space-y-2">
                {TDHP_GUIDE_ITEMS.map((item) => (
                  <div
                    key={item.group}
                    className="bg-slate-50 border border-slate-200/70 rounded-xl p-2.5 space-y-1"
                  >
                    <p className="font-bold text-slate-900">{item.group}</p>
                    <p className="text-[11px] font-semibold text-emerald-700">{item.rule}</p>
                    <p className="text-[11px] text-slate-600 leading-snug">{item.examples}</p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="p-3 border-t border-slate-100 bg-slate-50">
          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold active:scale-95 transition"
          >
            Anladım, Devam Et
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// ÇOKLU FİRMA / ŞİRKET YÖNETİMİ MODALI (EKLE, DEĞİŞTİR, KALDIR)
// ============================================================================
function CompanyManagerModal({
  companies,
  activeCompany,
  onClose,
  onSwitch,
  onAdd,
  onRename,
  onDelete,
}) {
  const [name, setName] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [withSamples, setWithSamples] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editSubtitle, setEditSubtitle] = useState('');

  const handleCreate = (e) => {
    e.preventDefault();
    if (onAdd({ name, subtitle, withSamples })) {
      setName('');
      setSubtitle('');
      setWithSamples(false);
    }
  };

  const startEdit = (comp) => {
    setEditingId(comp.id);
    setEditName(comp.name);
    setEditSubtitle(comp.subtitle || '');
  };

  const saveEdit = (id) => {
    if (onRename(id, editName, editSubtitle)) {
      setEditingId(null);
    }
  };

  return (
    <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-3">
      <div className="bg-white rounded-2xl w-full max-w-sm max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
        <div className="bg-slate-900 text-white px-4 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-emerald-400" />
            <div>
              <h3 className="text-sm font-bold">Firma & Şirket Yönetimi</h3>
              <p className="text-[10px] text-slate-400">Her firmanın hesap planı ve defteri ayrıdır</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 overflow-y-auto space-y-4">
          {/* Mevcut Firmalar Listesi */}
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Kayıtlı Firmalar ({companies.length})
            </p>
            {companies.map((comp) => {
              const isActive = comp.id === activeCompany.id;
              const isEditing = editingId === comp.id;

              return (
                <div
                  key={comp.id}
                  className={`rounded-xl p-3 border transition ${
                    isActive
                      ? 'bg-emerald-50/70 border-emerald-400'
                      : 'bg-slate-50 border-slate-200/80'
                  }`}
                >
                  {isEditing ? (
                    <div className="space-y-2">
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        placeholder="Firma adı"
                        className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                      <input
                        type="text"
                        value={editSubtitle}
                        onChange={(e) => setEditSubtitle(e.target.value)}
                        placeholder="Açıklama (opsiyonel)"
                        className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                      <div className="flex gap-1.5 justify-end">
                        <button
                          onClick={() => setEditingId(null)}
                          className="px-2.5 py-1 rounded-lg bg-slate-200 text-slate-700 text-[11px] font-semibold"
                        >
                          Vazgeç
                        </button>
                        <button
                          onClick={() => saveEdit(comp.id)}
                          className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold"
                        >
                          Kaydet
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between gap-2">
                      <div
                        onClick={() => !isActive && onSwitch(comp.id)}
                        className={`min-w-0 flex-1 ${!isActive ? 'cursor-pointer' : ''}`}
                      >
                        <div className="flex items-center gap-1.5">
                          <p className="text-xs font-bold text-slate-900 truncate">{comp.name}</p>
                          {isActive && (
                            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-600 text-white shrink-0">
                              Aktif
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] text-slate-500 truncate mt-0.5">
                          {comp.vouchers.length} fiş • {comp.accounts.length} hesap
                        </p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        {!isActive && (
                          <button
                            onClick={() => onSwitch(comp.id)}
                            className="px-2 py-1 rounded-lg bg-slate-900 text-white text-[10px] font-bold"
                          >
                            Seç
                          </button>
                        )}
                        <button
                          onClick={() => startEdit(comp)}
                          className="p-1.5 rounded-lg text-slate-500 hover:bg-white hover:text-indigo-600"
                          title="Firma Adını Değiştir"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onDelete(comp)}
                          className="p-1.5 rounded-lg text-slate-500 hover:bg-white hover:text-rose-600"
                          title="Firmayı Kaldır"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Yeni Firma / Şirket Ekle Formu */}
          <form
            onSubmit={handleCreate}
            className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200/90 space-y-2.5"
          >
            <p className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
              <Plus className="w-3.5 h-3.5 text-emerald-600" />
              <span>Yeni Firma / Şirket Ekle</span>
            </p>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Firma / Şirket Adı (Örn: Yılmaz Ticaret Ltd.)"
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <input
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="Kısa not (Örn: 2026 Ticari Defter - Opsiyonel)"
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <label className="flex items-center justify-between text-[11px] text-slate-600 cursor-pointer pt-0.5">
              <span>Örnek yevmiye fişleriyle başlat</span>
              <input
                type="checkbox"
                checked={withSamples}
                onChange={(e) => setWithSamples(e.target.checked)}
                className="rounded accent-emerald-600 w-4 h-4"
              />
            </label>
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold active:scale-95 transition"
            >
              Firmayı Ekle ve Geçiş Yap
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// A4 YAZDIRMA / BASKI ÖNİZLEME MODALI (POP-UP GEREKTİRMEDEN ÇALIŞIR)
// ============================================================================
function PrintPreviewModal({ payload, fileKey, onClose, showToast }) {
  const {
    title = 'Rapor',
    companyName = 'Defterify',
    periodText = '',
    summaryCards = [],
    headers = [],
    rows = [],
    footerRow = null,
  } = payload || {};

  const handleDirectPrint = () => {
    try {
      window.print();
      if (showToast) showToast('Yazdırma penceresi açıldı.');
    } catch (e) {
      if (showToast) showToast('Tarayıcı yazdırmayı engelledi, PDF İndir kullanabilirsiniz.', 'error');
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/75 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4">
      <div className="bg-white text-slate-900 rounded-2xl w-full max-w-md max-h-[90dvh] flex flex-col shadow-2xl overflow-hidden border border-slate-200">
        {/* Modal Üst Çubuğu (Yazdırılırken gizlenir) */}
        <div className="no-print-btn bg-slate-900 text-white px-4 py-3 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <Printer className="w-4 h-4 text-emerald-400 shrink-0" />
            <div className="min-w-0">
              <h3 className="text-xs font-bold truncate">Baskı Önizleme (A4)</h3>
              <p className="text-[10px] text-slate-400 truncate">{title}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 text-slate-300 hover:text-white shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Eylem Butonları */}
        <div className="no-print-btn bg-slate-100 px-3 py-2.5 border-b border-slate-200 grid grid-cols-3 gap-1.5 shrink-0">
          <button
            onClick={handleDirectPrint}
            className="py-2 px-2 rounded-xl bg-slate-900 text-white text-[11px] font-bold flex items-center justify-center gap-1 active:scale-95 transition"
          >
            <Printer className="w-3.5 h-3.5 text-emerald-400" />
            <span>Yazdır</span>
          </button>
          <button
            onClick={() => generateAndDownloadPdf(payload, fileKey, showToast)}
            className="py-2 px-2 rounded-xl bg-rose-600 text-white text-[11px] font-bold flex items-center justify-center gap-1 active:scale-95 transition"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>PDF İndir</span>
          </button>
          <button
            onClick={() => downloadPrintableHtml(payload, fileKey, showToast)}
            className="py-2 px-2 rounded-xl bg-white border border-slate-300 text-slate-800 text-[11px] font-bold flex items-center justify-center gap-1 active:scale-95 transition"
          >
            <Download className="w-3.5 h-3.5 text-indigo-600" />
            <span>HTML İndir</span>
          </button>
        </div>

        {/* Gerçek A4 Baskı Kağıdı Alanı */}
        <div id="tdhp-print-sheet" className="flex-1 overflow-auto p-4 bg-white text-slate-900 space-y-3">
          <div className="border-b-2 border-slate-900 pb-2.5 flex items-start justify-between gap-2">
            <div>
              <h2 className="text-sm font-extrabold text-slate-900">{title}</h2>
              <p className="text-xs font-bold text-emerald-700 mt-0.5">{companyName}</p>
            </div>
            <div className="text-right text-[10px] text-slate-500 shrink-0">
              <p><strong>Dönem:</strong> {periodText}</p>
              <p><strong>Tarih:</strong> {new Date().toLocaleDateString('tr-TR')}</p>
            </div>
          </div>

          {summaryCards.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {summaryCards.map((c, i) => (
                <div key={i} className="bg-slate-50 border border-slate-200 rounded-lg p-2">
                  <p className="text-[9px] font-bold uppercase text-slate-500">{c.label}</p>
                  <p className="text-xs font-extrabold text-slate-900 tabular-nums mt-0.5">{c.value}</p>
                </div>
              ))}
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[10px]">
              <thead>
                <tr>
                  {headers.map((h, idx) => (
                    <th
                      key={idx}
                      className={`bg-slate-900 text-white border border-slate-700 px-2 py-1.5 font-bold whitespace-nowrap ${
                        h?.align === 'right' ? 'text-right' : 'text-left'
                      }`}
                    >
                      {typeof h === 'string' ? h : h.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.length === 0 ? (
                  <tr>
                    <td colSpan={Math.max(1, headers.length)} className="text-center py-4 text-slate-400 border border-slate-200">
                      Kayıt bulunmuyor.
                    </td>
                  </tr>
                ) : (
                  rows.map((r, rIdx) => {
                    const cells = r._cells || r;
                    const isSec = Boolean(r._section);
                    return (
                      <tr
                        key={rIdx}
                        className={isSec ? 'bg-slate-200 font-bold' : rIdx % 2 === 1 ? 'bg-slate-50' : 'bg-white'}
                      >
                        {cells.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`border border-slate-200 px-2 py-1.5 ${
                              headers[cIdx]?.align === 'right' ? 'text-right tabular-nums whitespace-nowrap' : 'text-left'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    );
                  })
                )}
              </tbody>
              {footerRow && (
                <tfoot>
                  <tr>
                    {footerRow.map((cell, idx) => (
                      <td
                        key={idx}
                        className={`bg-slate-900 text-white border border-slate-800 px-2 py-1.5 font-extrabold ${
                          headers[idx]?.align === 'right' ? 'text-right tabular-nums whitespace-nowrap' : 'text-left'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}