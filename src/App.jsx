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
  FileSpreadsheet,
  Briefcase,
  ShieldCheck,
  Zap,
  Bell,
  UserCheck,
  Calculator,
  Send,
  CheckSquare,
  Square,
  Server,
  Key,
  Eye,
  EyeOff,
  Globe,
  ExternalLink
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
import {
  DEFAULT_SGK_ISKOLU_LIST,
  DEFAULT_ISKUR_PROFESSION_CODES,
  OFFICIAL_PORTAL_URLS,
  mergeCatalogItems,
  parseIskurCatalogText,
  parseNaceCatalogText
} from './data/officialCatalogs.js';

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
  { code: '335', name: 'Personele Borçlar', type: 'pasif', isMain: true },
  { code: '335.01', name: 'Ödenecek Personel Ücretleri', type: 'pasif', isMain: false },
  { code: '336', name: 'Diğer Çeşitli Borçlar', type: 'pasif', isMain: true },
  { code: '336.01', name: 'Ödenecek İşyeri Kiraları (Mal Sahibi)', type: 'pasif', isMain: false },
  { code: '360', name: 'Ödenecek Vergi ve Fonlar', type: 'pasif', isMain: true },
  { code: '360.01', name: 'Ödenecek KDV', type: 'pasif', isMain: false },
  { code: '360.02', name: 'Ödenecek Gelir Vergisi (Muhtasar)', type: 'pasif', isMain: false },
  { code: '360.03', name: 'Ödenecek Damga Vergisi', type: 'pasif', isMain: false },
  { code: '360.04', name: 'Ödenecek Kira Stopajı (Muhtasar)', type: 'pasif', isMain: false },
  { code: '361', name: 'Ödenecek Sosyal Güvenlik Kesintileri', type: 'pasif', isMain: true },
  { code: '361.01', name: 'Ödenecek SGK Primleri', type: 'pasif', isMain: false },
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
  { code: '720', name: 'Direkt İşçilik Giderleri', type: 'gider', isMain: true },
  { code: '720.01', name: 'Üretim Personeli Ücret ve SGK Giderleri', type: 'gider', isMain: false },
  { code: '770', name: 'Genel Yönetim ve Yaşam Giderleri', type: 'gider', isMain: true },
  { code: '770.01', name: 'Market ve Gıda Giderleri', type: 'gider', isMain: false },
  { code: '770.02', name: 'Kira ve Aidat Giderleri', type: 'gider', isMain: false },
  { code: '770.03', name: 'Elektrik, Su, Doğalgaz, İnternet', type: 'gider', isMain: false },
  { code: '770.04', name: 'Ulaşım ve Akaryakıt Giderleri', type: 'gider', isMain: false },
  { code: '770.05', name: 'Yeme-İçme ve Sosyal Yaşam', type: 'gider', isMain: false },
  { code: '770.06', name: 'Sağlık ve Giyim Giderleri', type: 'gider', isMain: false },
  { code: '770.07', name: 'Eğitim, Yazılım ve Abonelikler', type: 'gider', isMain: false },
  { code: '770.08', name: 'Yönetim Personeli Ücret ve SGK Giderleri', type: 'gider', isMain: false },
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
    title: 'Nakit Akış Tablosu & Forecast',
    summary: 'Kâğıt üzerindeki kâr yerine 100 Kasa ve 102 Banka hesaplarına gerçekten giren-çıkan parayı ve bekleyen çek/vade projeksiyonunu gösterir.',
    steps: [
      'Gerçekleşen Nakit Akışı yalnızca 100 Kasa ve 102 Bankaya fiilen giren-çıkan parayı (İşletme, Yatırım, Finansman) gösterir.',
      'Alt bölümdeki Cash Flow Forecast (Nakit Akış Projeksiyonu) ise henüz ödenmemiş 103 Verilen Çekler, 101 Alınan Çekler, 120/320 cariler ve 309 kart borçlarını hesaba katarak gelecek serbest nakdinizi öngörür.',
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
  'reports:bordro': {
    title: 'Bordro, Personel & SGK İşkolu Kodu',
    summary: 'Firmanızın SGK İşkolu (NACE) kodunu ve tehlike sınıfını belirleyerek personel bordrolarını otomatik hesaplar ve TDHP tahakkuk fişine dönüştürür.',
    steps: [
      'SGK İşkolu Kodu (NACE): İşkolunu seçtiğinizde tehlike sınıfı, kısa vadeli sigorta kolları oranı (KVSK) ve imalat/genel 5510 teşvik oranı otomatik uygulanır.',
      'Personel Kartı: Brütten Nete veya Netten Brüte maaş, normal/emekli statüsü ve Üretim (720) / Yönetim (770) departman ayrımı yapabilirsiniz.',
      'Tek Tuşla Tahakkuk: Hesaplanan bordroyu 720/770 Borç — 335/360/361 Alacak şeklinde tek dokunuşla yevmiye defterine işleyebilirsiniz.',
    ],
  },
  bordro: {
    title: 'Detaylı SGK & Bordro Modülü',
    summary: 'Tam kapsamlı personel özlük, puantaj, fazla mesai, teşvik (05510/06111/SGDP), BES, engellilik indirimi, ücret pusulası ve MUHSGK icmal modülüdür.',
    steps: [
      'SGK İşyeri & NACE: İşkolu kodunuzu seçin veya yerel köprü/CSV ile SGK listesini güncelleyin.',
      'Puantaj & Kazançlar: Her personel için fazla mesai (%50/%100), prim/ikramiye, yol/yemek, engellilik derecesi ve BES kesintisini tanımlayın.',
      'Ücret Pusulası & Tahakkuk: Her personelin imzalı ücret pusulasını PDF/Yazdır olarak alın ve tek tuşla TDHP bordro tahakkuk fişini kesin.',
    ],
  },
  emukellef: {
    title: 'e-Mükellef, Toplu İşlemler & Zirve Entegrasyonu',
    summary: 'Firmalara tek tek girmeden toplu kira/bordro giderleştirme, Zirve Excel fiş aktarımı, GİB e-Tebligat çekme ve SGK e-Vizite rapor onaylama sağlar.',
    steps: [
      'Tek Tuşla Toplu Giderleştirme: Seçtiğiniz tüm firmaların aylık kira (stopajlı/faturalı) ve bordro tahakkuk fişlerini tek tıkla aynı anda kesin.',
      'GİB e-Tebligat & SGK e-Vizite: Her firma için yerel köprüyle GİB/SGK sayfalarını açıp güvenlik kodunu girdikten sonra e-Tebligat ve istirahat raporlarını çekip onaylayabilirsiniz.',
      'Zirve Excel Aktarımı: Seçili firmaların fişlerini Zirve Muhasebe "Excelden Fiş Aktar" formatına birebir uygun .xls dosyası olarak indirin.',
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
// ÖRNEK BAŞLANGIÇ YEVMİYE FİŞLERİ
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
  ISKUR_CATALOG: 'defterify_iskur_catalog_v1',
  NACE_CATALOG: 'defterify_nace_catalog_v1',
  BRIDGE_URL: 'defterify_bridge_url_v1',
};

const ensureCoreAccounts = (accList) => {
  if (!Array.isArray(accList) || accList.length === 0) return DEFAULT_ACCOUNTS;
  const existingCodes = new Set(accList.map((a) => a.code));
  const coreCodes = [
    '101', '101.01', '103', '103.01', '120', '120.01',
    '150', '150.01', '152', '152.01', '153', '153.01',
    '190', '190.01', '191', '191.01',
    '320', '320.01', '335', '335.01', '336', '336.01',
    '360', '360.01', '360.02', '360.03', '360.04', '361', '361.01', '391', '391.01',
    '590', '590.01', '591', '591.01',
    '620', '620.01', '621', '621.01', '632', '632.01', '660', '660.01', '690', '690.01',
    '710', '710.01', '720', '720.01', '770.08', '771', '771.01', '781', '781.01',
  ];
  const missingCore = DEFAULT_ACCOUNTS.filter(
    (d) => coreCodes.includes(d.code) && !existingCodes.has(d.code)
  );
  return missingCore.length > 0 ? [...accList, ...missingCore] : accList;
};

// ============================================================================
// SGK İŞKOLU KODLARI (NACE REV.2) VE BORDRO HESAPLAMA MOTORU
// ============================================================================
const SGK_ISKOLU_LIST = DEFAULT_SGK_ISKOLU_LIST;
const ISKUR_PROFESSION_CODES = DEFAULT_ISKUR_PROFESSION_CODES;

// Personel Statüleri / SGK Belge Türleri
const PERSONNEL_STATUTES = [
  { id: 'normal', label: 'Normal Çalışan (4/A)', belgeTuru: '01', desc: 'Tam sigortalı, GV ve DV tabi' },
  { id: 'emekli', label: 'Emekli Çalışan (SGDP)', belgeTuru: '02', desc: 'SGDP %7,5 işçi + %22,5+KVSK işveren' },
  { id: 'kapici', label: 'Kapıcı / Konut Hizmetlisi', belgeTuru: '01', desc: 'GVK Md.23/6 gereği GV ve DV MUAF' },
  { id: 'emekli_kapici', label: 'Emekli Kapıcı (SGDP + Muaf)', belgeTuru: '02', desc: 'SGDP tabi, GV ve DV MUAF' },
  { id: 'stajyer', label: 'Stajyer / Çırak (3308 SK)', belgeTuru: '22', desc: 'GV/DV muaf, sadece KVSK+GSS primi' },
  { id: 'huzur_hakki', label: 'Yönetim Kurulu / Huzur Hakkı', belgeTuru: '00', desc: 'SGK muaf, sadece GV ve DV tabi' },
];

// Kapsamlı SGK Kanun & Teşvik Maddeleri
const SGK_LAW_CODES = [
  { code: '05510', label: '05510 - Hazine Teşviki (İmalat %5 / Genel %4)', desc: 'Düzenli prim ödeyen işveren indirimi' },
  { code: '00000', label: '00000 - Kanunsuz / Standart', desc: 'Teşviksiz tam SGK işveren primi' },
  { code: '06111', label: '06111 - Genç / Kadın / MYK İstihdam Teşviki', desc: 'İşveren SGK hissesi tamamen karşılanır' },
  { code: '14857', label: '14857 - Engelli İstihdamı Teşviki', desc: 'Engelli personel işveren hissesi %100 teşvik' },
  { code: '27103', label: '27103 - İlave İstihdam (İmalat / Bilişim)', desc: 'Prim desteği (yüksek tavanlı teşvik)' },
  { code: '17103', label: '17103 - İlave İstihdam (Diğer Sektörler)', desc: 'Asgari ücret üzerinden işveren+işçi desteği' },
  { code: '05746', label: '05746 - Ar-Ge / Tasarım Personeli', desc: 'İşveren hissesinin %50’si + GV stopaj teşviki' },
  { code: '04691', label: '04691 - Teknokent / TGB Personeli', desc: 'GV/DV muafiyeti + %50 SGK işveren desteği' },
  { code: '06486', label: '06486 - Bölgesel İlave 6 Puan Teşvik', desc: '5510 indirimi + ilave 6 puan işveren indirimi' },
  { code: 'SGDP', label: 'SGDP - Emekli Sosyal Güvenlik Destek', desc: 'Emekli çalışanlar (Belge Türü 02)' },
];

// Resmi SGK Eksik Gün Neden Kodları
const SGK_MISSING_DAY_CODES = [
  { code: '', label: 'Eksik Gün Yok (Tam Çalışma)' },
  { code: '01', label: '01 - İstirahat (Sağlık Raporu)' },
  { code: '06', label: '06 - Kısmi İstihdam (Part-Time)' },
  { code: '07', label: '07 - Puantaj Kayıtları' },
  { code: '10', label: '10 - Genel Hayatı Etkileyen Olaylar' },
  { code: '12', label: '12 - Birden Fazla Neden' },
  { code: '15', label: '15 - Devamsızlık / Mazeretsiz' },
  { code: '21', label: '21 - Diğer Ücretsiz İzin' },
  { code: '23', label: '23 - Yarım Çalışma Ödeneği' },
];

// Puantaj Gün Kodları ve Renk Paleti
const ATTENDANCE_CODES = [
  { code: 'N', label: 'Normal', paid: true, color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  { code: 'T', label: 'Hafta Tatili', paid: true, color: 'bg-sky-50 text-sky-700 border-sky-200' },
  { code: 'B', label: 'Ulusal Bayr.', paid: true, color: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
  { code: 'D', label: 'Dini Bayram', paid: true, color: 'bg-violet-50 text-violet-700 border-violet-200' },
  { code: 'Y', label: 'Yıllık İzin', paid: true, color: 'bg-teal-50 text-teal-700 border-teal-200' },
  { code: 'U', label: 'Ücretli İzin', paid: true, color: 'bg-cyan-50 text-cyan-700 border-cyan-200' },
  { code: 'R', label: 'Raporlu', paid: false, color: 'bg-amber-100 text-amber-800 border-amber-300' },
  { code: 'Z', label: 'Ücretsiz İzin', paid: false, color: 'bg-rose-50 text-rose-700 border-rose-200' },
  { code: 'M', label: 'Mazeretsiz', paid: false, color: 'bg-red-100 text-red-800 border-red-300' },
];

const TR_FIXED_NATIONAL_HOLIDAYS = {
  '01-01': 'Yılbaşı',
  '04-23': '23 Nisan Ulusal Egemenlik',
  '05-01': '1 Mayıs Emek ve Dayanışma',
  '05-19': '19 Mayıs Gençlik ve Spor',
  '07-15': '15 Temmuz Demokrasi Günü',
  '08-30': '30 Ağustos Zafer Bayramı',
  '10-29': '29 Ekim Cumhuriyet Bayramı',
};

const TR_RELIGIOUS_HOLIDAYS = {
  '2025-03-30': 'Ramazan B. 1. Gün',
  '2025-03-31': 'Ramazan B. 2. Gün',
  '2025-04-01': 'Ramazan B. 3. Gün',
  '2025-06-06': 'Kurban B. 1. Gün',
  '2025-06-07': 'Kurban B. 2. Gün',
  '2025-06-08': 'Kurban B. 3. Gün',
  '2025-06-09': 'Kurban B. 4. Gün',
  '2026-03-20': 'Ramazan B. 1. Gün',
  '2026-03-21': 'Ramazan B. 2. Gün',
  '2026-03-22': 'Ramazan B. 3. Gün',
  '2026-05-27': 'Kurban B. 1. Gün',
  '2026-05-28': 'Kurban B. 2. Gün',
  '2026-05-29': 'Kurban B. 3. Gün',
  '2026-05-30': 'Kurban B. 4. Gün',
  '2027-03-09': 'Ramazan B. 1. Gün',
  '2027-03-10': 'Ramazan B. 2. Gün',
  '2027-03-11': 'Ramazan B. 3. Gün',
  '2027-05-16': 'Kurban B. 1. Gün',
  '2027-05-17': 'Kurban B. 2. Gün',
  '2027-05-18': 'Kurban B. 3. Gün',
  '2027-05-19': 'Kurban B. 4. Gün',
};

function getMonthDaysCount(yearMonth) {
  const [y, m] = (yearMonth || getCurrentMonthPrefix()).split('-').map(Number);
  if (!y || !m) return 30;
  return new Date(y, m, 0).getDate();
}

function getHolidayInfo(yearMonth, dayNum) {
  const dd = String(dayNum).padStart(2, '0');
  const full = `${yearMonth}-${dd}`;
  const mmdd = `${yearMonth.slice(5, 7)}-${dd}`;
  if (TR_RELIGIOUS_HOLIDAYS[full]) return { code: 'D', name: TR_RELIGIOUS_HOLIDAYS[full] };
  if (TR_FIXED_NATIONAL_HOLIDAYS[mmdd]) return { code: 'B', name: TR_FIXED_NATIONAL_HOLIDAYS[mmdd] };
  return null;
}

function buildCalendarAttendanceGrid(yearMonth, weekendMode = 'sun') {
  const [y, m] = (yearMonth || getCurrentMonthPrefix()).split('-').map(Number);
  const daysInMonth = getMonthDaysCount(yearMonth);
  const grid = [];
  for (let d = 1; d <= daysInMonth; d++) {
    const hol = getHolidayInfo(yearMonth, d);
    if (hol) {
      grid.push(hol.code);
      continue;
    }
    const dow = new Date(y, m - 1, d).getDay();
    if (dow === 0 || (weekendMode === 'sat_sun' && dow === 6)) {
      grid.push('T');
    } else {
      grid.push('N');
    }
  }
  return grid;
}

function summarizeAttendanceGrid(grid, yearMonth) {
  const daysInMonth = grid?.length || getMonthDaysCount(yearMonth);
  const counts = { N: 0, T: 0, B: 0, D: 0, Y: 0, U: 0, R: 0, Z: 0, M: 0 };
  (grid || []).forEach((c) => {
    if (counts[c] !== undefined) counts[c] += 1;
  });
  const paidCalendarDays = counts.N + counts.T + counts.B + counts.D + counts.Y + counts.U;
  const unpaidDays = counts.R + counts.Z + counts.M;
  const sgkDays = unpaidDays === 0 ? 30 : Math.min(30, paidCalendarDays);
  const missingDays = unpaidDays === 0 ? 0 : Math.max(0, daysInMonth - paidCalendarDays);
  const suggestedMissingCode =
    missingDays === 0
      ? ''
      : counts.R > 0 && counts.Z === 0 && counts.M === 0
      ? '01'
      : counts.M > 0 && counts.R === 0 && counts.Z === 0
      ? '15'
      : counts.Z > 0 && counts.R === 0 && counts.M === 0
      ? '21'
      : '12';
  return {
    daysInMonth,
    counts,
    paidCalendarDays,
    unpaidDays,
    sgkDays,
    missingDays,
    suggestedMissingCode,
  };
}

const createDefaultRentConfig = (withSamples = true) => ({
  rentType: 'stopajli',
  calcMode: 'net',
  amount: withSamples ? 20000 : 0,
  stopajRate: 20,
  vatRate: 20,
  paymentMethod: '336.01',
  landlordName: withSamples ? 'Mal Sahibi' : '',
});

const createDefaultEmukellef = (companyName = 'Firma') => {
  const ym = getCurrentMonthPrefix();
  return {
    vkn: '1234567890',
    lastSync: '',
    credentials: {
      useSmmmLogin: false,
      gibUserCode: '',
      gibPassword: '',
      gibPin: '',
      sgkUser: '',
      sgkWorkplaceCode: '',
      sgkSystemPass: '',
      sgkWorkplacePass: '',
    },
    notifications: [
      {
        id: `ntf-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        source: 'GİB e-Tebligat',
        date: `${ym}-05`,
        title: `${companyName} - KDV / Muhtasar beyanname hatırlatma bildirimi`,
        status: 'okunmadi',
      },
    ],
    reports: [
      {
        id: `rep-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        employeeName: 'Ahmet Yılmaz',
        type: 'Hastalık İstirahat Raporu',
        days: 2,
        startDate: `${ym}-08`,
        endDate: `${ym}-09`,
        status: 'onay_bekliyor',
      },
    ],
  };
};

function calcLegalAnnualLeaveDays(startDateStr) {
  if (!startDateStr) return 14;
  const start = new Date(startDateStr + 'T00:00:00');
  const now = new Date();
  if (Number.isNaN(start.getTime())) return 14;
  const years = (now - start) / (1000 * 60 * 60 * 24 * 365.25);
  if (years < 1) return 0;
  if (years < 6) return 14;
  if (years < 15) return 20;
  return 26;
}

const createDefaultPayroll = (withSamples = true) => {
  const ym = getCurrentMonthPrefix();
  const sampleEmployees = withSamples
    ? [
        {
          id: 'emp-1',
          tcNo: '12345678901',
          name: 'Ahmet Yılmaz',
          role: 'Operasyon / Üretim Uzmanı',
          professionCode: '8189.02',
          iban: 'TR33 0006 1005 1978 6457 8413 26',
          phone: '0532 111 22 33',
          contractType: 'Belirsiz Süreli',
          startDate: '2024-03-01',
          exitDate: '',
          exitReason: '',
          missingDayReason: '',
          department: 'uretim',
          status: 'normal',
          lawCode: '05510',
          salaryType: 'brut',
          amount: 38000,
          days: 30,
          weekendDays: 4,
          overtimeHours50: 0,
          overtimeHours100: 0,
          bonus: 0,
          mealAllowance: 3600,
          transportAllowance: 1800,
          besDeduction: true,
          besFundType: 'Faizsiz',
          privateHealthInsurance: 0,
          alimony: 0,
          advanceDeduction: 0,
          garnishments: [],
          disabilityDegree: 0,
          cumulativeTaxBase: 0,
          apply5510: true,
        },
        {
          id: 'emp-2',
          tcNo: '23456789012',
          name: 'Ayşe Demir',
          role: 'İdari İşler & Muhasebe',
          professionCode: '4311.01',
          iban: 'TR64 0006 2000 4512 0006 2987 41',
          phone: '0533 222 33 44',
          contractType: 'Belirsiz Süreli',
          startDate: '2021-09-15',
          exitDate: '',
          exitReason: '',
          missingDayReason: '',
          department: 'yonetim',
          status: 'normal',
          lawCode: '05510',
          salaryType: 'net',
          amount: 34000,
          days: 30,
          weekendDays: 4,
          overtimeHours50: 0,
          overtimeHours100: 0,
          bonus: 0,
          mealAllowance: 3000,
          transportAllowance: 1500,
          besDeduction: false,
          besFundType: 'Faizli',
          privateHealthInsurance: 1200,
          alimony: 0,
          advanceDeduction: 0,
          garnishments: [],
          disabilityDegree: 0,
          cumulativeTaxBase: 0,
          apply5510: true,
        },
      ]
    : [];

  const sampleAttendances = withSamples
    ? {
        [ym]: {
          'emp-1': (() => {
            const g = buildCalendarAttendanceGrid(ym, 'sun');
            const s = summarizeAttendanceGrid(g, ym);
            return {
              days: s.sgkDays,
              weekendDays: s.counts.T,
              overtimeHours50: 6,
              overtimeHours100: 0,
              overtimeHoursHoliday: 0,
              overtimeHoursNight: 0,
              missingHours: 0,
              bonus: 2500,
              mealAllowance: 3600,
              transportAllowance: 1800,
              familyAllowance: 0,
              advanceDeduction: 0,
              otherDeduction: 0,
              missingDayReason: '',
              weekendMode: 'sun',
              dailyGrid: g,
            };
          })(),
          'emp-2': (() => {
            const g = buildCalendarAttendanceGrid(ym, 'sun');
            const s = summarizeAttendanceGrid(g, ym);
            return {
              days: s.sgkDays,
              weekendDays: s.counts.T,
              overtimeHours50: 0,
              overtimeHours100: 0,
              overtimeHoursHoliday: 0,
              overtimeHoursNight: 0,
              missingHours: 0,
              bonus: 0,
              mealAllowance: 3000,
              transportAllowance: 1500,
              familyAllowance: 0,
              advanceDeduction: 0,
              otherDeduction: 0,
              missingDayReason: '',
              weekendMode: 'sun',
              dailyGrid: g,
            };
          })(),
        },
      }
    : {};

  return {
    sgkWorkplace: {
      naceCode: '69.20',
      naceTitle: 'Muhasebe, defter tutma ve mali müşavirlik',
      hazardClass: 'Az Tehlikeli',
      isManufacturing: false,
      kvskRate: 2.25,
      incentive5510Rate: 4,
      sgkSicilNo: '2 6920 01 01 1045821 016 01 00',
      sgkUnitName: 'Nilüfer / Bursa SGM',
    },
    params: {
      minWageGross: 26005.50,
      sgkCeiling: 195041.40,
      severanceCeiling: 46655.43,
      stampTaxRate: 0.00759,
      bracket1Limit: 158000,
      bracket2Limit: 330000,
      bracket3Limit: 1200000,
      bracket4Limit: 4300000,
      mealDailyExemptGv: 240,
      mealDailyExemptSgk: 158,
      disability1: 9900,
      disability2: 5700,
      disability3: 2400,
    },
    lockedMonths: [],
    monthlyAttendances: sampleAttendances,
    leaveRecords: withSamples
      ? [
          {
            id: 'lv-1',
            employeeId: 'emp-1',
            startDate: `${ym}-02`,
            days: 4,
            type: 'Yıllık İzin',
            note: 'Yıllık ücretli izin kullanımı',
          },
        ]
      : [],
    employees: sampleEmployees,
  };
};

function calcProgressiveIncomeTax(taxBase, prevCumulative, params) {
  const b1 = Number(params.bracket1Limit) || 158000;
  const b2 = Number(params.bracket2Limit) || 330000;
  const b3 = Number(params.bracket3Limit) || 1200000;
  const b4 = Number(params.bracket4Limit) || 4300000;

  const brackets = [
    { limit: b1, rate: 0.15 },
    { limit: b2, rate: 0.20 },
    { limit: b3, rate: 0.27 },
    { limit: b4, rate: 0.35 },
    { limit: Infinity, rate: 0.40 },
  ];

  let remaining = Math.max(0, taxBase);
  let cursor = Math.max(0, prevCumulative);
  let tax = 0;

  for (const br of brackets) {
    if (remaining <= 0) break;
    if (cursor >= br.limit) continue;
    const room = br.limit - cursor;
    const taxableHere = Math.min(remaining, room);
    tax += taxableHere * br.rate;
    cursor += taxableHere;
    remaining -= taxableHere;
  }
  return tax;
}

function calcEmployeePayrollFromGross(gross, emp, workplace, params) {
  const days = Math.min(30, Math.max(0, Number(emp.days ?? 30)));
  const dayRatio = days / 30;
  const minWageGross = (Number(params.minWageGross) || 26005.50) * dayRatio;
  const ceilingGross = (Number(params.sgkCeiling) || 195041.40) * dayRatio;
  const stampRate = Number(params.stampTaxRate) || 0.00759;
  const kvskRate = Number(workplace.kvskRate) || 2.25;
  const incentive5510 = Number(workplace.incentive5510Rate) || (workplace.isManufacturing ? 5 : 4);

  const status = emp.status || 'normal';
  const isRetired = status === 'emekli' || status === 'emekli_kapici' || emp.lawCode === 'SGDP';
  const isKapici = status === 'kapici' || status === 'emekli_kapici';
  const isIntern = status === 'stajyer';
  const isBoardMember = status === 'huzur_hakki';
  const isTaxExemptStatus = isKapici || isIntern;

  const proratedBaseGross = gross * dayRatio;
  const hourlyGross = gross / 225;

  const overtime50Pay = (Number(emp.overtimeHours50) || 0) * hourlyGross * 1.5;
  const overtime100Pay = (Number(emp.overtimeHours100) || 0) * hourlyGross * 2.0;
  const overtimeHolidayPay = (Number(emp.overtimeHoursHoliday) || 0) * hourlyGross * 2.0;
  const overtimeNightPay = (Number(emp.overtimeHoursNight) || 0) * hourlyGross * 1.25;
  const missingHoursDeduction = (Number(emp.missingHours) || 0) * hourlyGross;

  const overtimePay = overtime50Pay + overtime100Pay + overtimeHolidayPay + overtimeNightPay;
  const bonusPay = Number(emp.bonus) || 0;
  const mealPay = Number(emp.mealAllowance) || 0;
  const transportPay = Number(emp.transportAllowance) || 0;
  const familyPay = Number(emp.familyAllowance) || 0;

  const workDaysForMeal = Math.min(26, Math.max(0, days - (Number(emp.weekendDays) || 4)));
  const mealExemptSgk = Math.min(mealPay, workDaysForMeal * (Number(params.mealDailyExemptSgk) || 158));
  const mealExemptGv = Math.min(mealPay, workDaysForMeal * (Number(params.mealDailyExemptGv) || 240));

  const totalGrossEarnings = Math.max(
    0,
    proratedBaseGross - missingHoursDeduction + overtimePay + bonusPay + mealPay + transportPay + familyPay
  );
  const sgkSubjectEarnings = Math.max(
    0,
    proratedBaseGross - missingHoursDeduction + overtimePay + bonusPay + (mealPay - mealExemptSgk) + transportPay
  );
  const sgkBase =
    days === 0 || isBoardMember
      ? 0
      : isIntern
      ? minWageGross * 0.5
      : Math.min(ceilingGross, Math.max(minWageGross, sgkSubjectEarnings));

  const lawCode = isRetired ? 'SGDP' : emp.lawCode || (emp.apply5510 ? '05510' : '00000');

  const sgkWorker = isBoardMember || isIntern ? 0 : sgkBase * (isRetired ? 0.075 : 0.14);
  const unempWorker = isBoardMember || isIntern || isRetired ? 0 : sgkBase * 0.01;

  const disDeg = Number(emp.disabilityDegree) || 0;
  const disabilityDiscount =
    disDeg === 1
      ? Number(params.disability1) || 9900
      : disDeg === 2
      ? Number(params.disability2) || 5700
      : disDeg === 3
      ? Number(params.disability3) || 2400
      : 0;

  const rawOss = Math.max(0, Number(emp.privateHealthInsurance) || 0);
  const ossDiscount = Math.min(rawOss, totalGrossEarnings * 0.15, Number(params.minWageGross) || 26005.50);

  const gvSubjectEarnings = Math.max(0, totalGrossEarnings - mealExemptGv);
  const incomeTaxBase = isTaxExemptStatus
    ? 0
    : Math.max(0, gvSubjectEarnings - sgkWorker - unempWorker - disabilityDiscount - ossDiscount);

  const rawIncomeTax = isTaxExemptStatus
    ? 0
    : calcProgressiveIncomeTax(incomeTaxBase, Number(emp.cumulativeTaxBase) || 0, params);
  const rawStampTax = isTaxExemptStatus ? 0 : gvSubjectEarnings * stampRate;

  const minWageTaxBase = minWageGross * 0.85;
  const minWageIncomeTaxExempt = minWageTaxBase * 0.15;
  const minWageStampExempt = minWageGross * stampRate;

  let payableIncomeTax = isTaxExemptStatus ? 0 : Math.max(0, rawIncomeTax - minWageIncomeTaxExempt);
  let payableStampTax = isTaxExemptStatus ? 0 : Math.max(0, rawStampTax - minWageStampExempt);

  if (lawCode === '04691') {
    payableIncomeTax = 0;
    payableStampTax = 0;
  } else if (lawCode === '05746') {
    payableIncomeTax = payableIncomeTax * 0.2;
    payableStampTax = 0;
  }

  const besAmount = emp.besDeduction && !isIntern && !isBoardMember ? sgkBase * 0.03 : 0;

  const netSalary =
    totalGrossEarnings -
    sgkWorker -
    unempWorker -
    payableIncomeTax -
    payableStampTax -
    besAmount;

  const alimonyDeduction = Math.max(0, Number(emp.alimony) || 0);
  const advanceDeduction = Math.max(0, Number(emp.advanceDeduction) || 0);
  const otherDeduction = Math.max(0, Number(emp.otherDeduction) || 0);

  const activeGarnishments = (emp.garnishments || [])
    .filter((g) => (Number(g.totalDebt) || 0) - (Number(g.paidAmount) || 0) > 0.01)
    .sort((a, b) => (Number(a.priority) || 1) - (Number(b.priority) || 1));

  let garnishmentDeduction = 0;
  if (activeGarnishments.length > 0) {
    const firstG = activeGarnishments[0];
    const remainingDebt = Math.max(0, (Number(firstG.totalDebt) || 0) - (Number(firstG.paidAmount) || 0));
    const netAfterAlimony = Math.max(0, netSalary - alimonyDeduction);
    const calcG =
      firstG.mode === 'fixed'
        ? Math.max(0, Number(firstG.fixedAmount) || 0)
        : netAfterAlimony * ((Number(firstG.ratePct) || 25) / 100);
    garnishmentDeduction = Math.min(remainingDebt, calcG);
  }

  const totalSpecialDeductions = alimonyDeduction + advanceDeduction + otherDeduction + garnishmentDeduction;
  const bankNetSalary = Math.max(0, netSalary - totalSpecialDeductions);

  let sgkEmployer = 0;
  let unempEmployer = 0;
  let incentiveDiscount = 0;

  if (isBoardMember) {
    sgkEmployer = 0;
    unempEmployer = 0;
  } else if (isIntern) {
    sgkEmployer = sgkBase * 0.06;
    unempEmployer = 0;
  } else {
    const baseEmployerPct = isRetired ? 22.5 + kvskRate : 18.5 + kvskRate;
    let incentivePct = 0;
    if (!isRetired) {
      if (lawCode === '05510') incentivePct = incentive5510;
      else if (lawCode === '06486') incentivePct = incentive5510 + 6;
      else if (lawCode === '06111' || lawCode === '14857') incentivePct = baseEmployerPct;
      else if (lawCode === '27103' || lawCode === '17103') incentivePct = baseEmployerPct;
      else if (lawCode === '05746' || lawCode === '04691') incentivePct = baseEmployerPct * 0.5;
    }
    const effectiveEmployerPct = Math.max(0, baseEmployerPct - incentivePct);
    sgkEmployer = sgkBase * (effectiveEmployerPct / 100);
    unempEmployer = isRetired ? 0 : sgkBase * 0.02;
    incentiveDiscount = sgkBase * (incentivePct / 100);
  }

  const totalSgkPayable = sgkWorker + unempWorker + sgkEmployer + unempEmployer;
  const totalEmployerCost = totalGrossEarnings + sgkEmployer + unempEmployer;
  const newCumulativeTaxBase = (Number(emp.cumulativeTaxBase) || 0) + incomeTaxBase;

  return {
    gross: totalGrossEarnings,
    baseGross: proratedBaseGross,
    hourlyGross,
    overtime50Pay,
    overtime100Pay,
    overtimeHolidayPay,
    overtimeNightPay,
    missingHoursDeduction,
    overtimePay,
    bonusPay,
    mealPay,
    transportPay,
    familyPay,
    sgkBase,
    lawCode,
    sgkWorker,
    unempWorker,
    payableIncomeTax,
    payableStampTax,
    besAmount,
    netSalary,
    alimonyDeduction,
    advanceDeduction,
    otherDeduction,
    garnishmentDeduction,
    totalSpecialDeductions,
    bankNetSalary,
    sgkEmployer,
    unempEmployer,
    incentiveDiscount,
    totalSgkPayable,
    totalEmployerCost,
    newCumulativeTaxBase,
  };
}

function calculatePayrollSummary(payroll, targetMonth = null) {
  const workplace = payroll?.sgkWorkplace || createDefaultPayroll(false).sgkWorkplace;
  const params = payroll?.params || createDefaultPayroll(false).params;
  const employees = payroll?.employees || [];
  const monthMap =
    targetMonth && payroll?.monthlyAttendances && payroll.monthlyAttendances[targetMonth]
      ? payroll.monthlyAttendances[targetMonth]
      : null;

  const hasAttendanceForMonth = Boolean(monthMap && Object.keys(monthMap).length > 0);
  const expectedDaysInMonth = targetMonth ? getMonthDaysCount(targetMonth) : 30;

  const activeList = monthMap
    ? employees
        .filter((emp) => Boolean(monthMap[emp.id]))
        .map((emp) => {
          const att = monthMap[emp.id];
          const grid =
            Array.isArray(att.dailyGrid) && att.dailyGrid.length >= 28
              ? att.dailyGrid
              : buildCalendarAttendanceGrid(targetMonth, att.weekendMode || 'sun');
          const gridStats = summarizeAttendanceGrid(grid, targetMonth);
          return {
            ...emp,
            days: att.days ?? gridStats.sgkDays,
            weekendDays: att.weekendDays ?? gridStats.counts.T,
            overtimeHours50: att.overtimeHours50 ?? 0,
            overtimeHours100: att.overtimeHours100 ?? 0,
            overtimeHoursHoliday: att.overtimeHoursHoliday ?? 0,
            overtimeHoursNight: att.overtimeHoursNight ?? 0,
            missingHours: att.missingHours ?? 0,
            bonus: att.bonus ?? 0,
            mealAllowance: att.mealAllowance ?? emp.mealAllowance ?? 0,
            transportAllowance: att.transportAllowance ?? emp.transportAllowance ?? 0,
            familyAllowance: att.familyAllowance ?? 0,
            advanceDeduction: att.advanceDeduction ?? 0,
            otherDeduction: att.otherDeduction ?? 0,
            missingDayReason: att.missingDayReason ?? gridStats.suggestedMissingCode,
            weekendMode: att.weekendMode || 'sun',
            dailyGrid: grid,
            gridStats,
            expectedDaysInMonth,
            attendanceMonth: targetMonth,
          };
        })
    : targetMonth
    ? []
    : employees;

  const rows = activeList.map((emp) => {
    const targetAmt = Math.max(0, Number(emp.amount) || 0);
    let computed;
    if (emp.salaryType === 'net') {
      let low = targetAmt;
      let high = Math.max(targetAmt * 2.2, (Number(params.minWageGross) || 26005.50) * 1.5);
      for (let i = 0; i < 36; i++) {
        const mid = (low + high) / 2;
        const test = calcEmployeePayrollFromGross(mid, emp, workplace, params);
        if (test.netSalary < targetAmt) low = mid;
        else high = mid;
      }
      computed = calcEmployeePayrollFromGross((low + high) / 2, emp, workplace, params);
    } else {
      computed = calcEmployeePayrollFromGross(targetAmt, emp, workplace, params);
    }
    return { ...emp, ...computed };
  });

  const totals = rows.reduce(
    (acc, r) => {
      acc.gross += r.gross;
      acc.overtime += r.overtimePay || 0;
      acc.bes += r.besAmount || 0;
      acc.net += r.netSalary;
      acc.bankNet += r.bankNetSalary ?? r.netSalary;
      acc.garnishment += r.garnishmentDeduction || 0;
      acc.alimony += r.alimonyDeduction || 0;
      acc.advance += r.advanceDeduction || 0;
      acc.incomeTax += r.payableIncomeTax;
      acc.stampTax += r.payableStampTax;
      acc.totalSgk += r.totalSgkPayable;
      acc.incentive += r.incentiveDiscount;
      acc.employerCost += r.totalEmployerCost;
      if (r.department === 'uretim') acc.uretimCost += r.totalEmployerCost;
      else acc.yonetimCost += r.totalEmployerCost;
      return acc;
    },
    {
      gross: 0,
      overtime: 0,
      bes: 0,
      net: 0,
      bankNet: 0,
      garnishment: 0,
      alimony: 0,
      advance: 0,
      incomeTax: 0,
      stampTax: 0,
      totalSgk: 0,
      incentive: 0,
      employerCost: 0,
      uretimCost: 0,
      yonetimCost: 0,
    }
  );

  return { workplace, params, rows, totals, hasAttendanceForMonth };
}

// ============================================================================
// STOK, ENVANTER YÖNTEMLERİ (FIFO / LIFO / AVG) VE ÜRETİM (BOM) MOTORU
// ============================================================================
const createSampleInventory = () => {
  const ym = getCurrentMonthPrefix();
  return {
    valuationMethod: 'FIFO',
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
      (h) =>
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
  const offsets = [0];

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
    pushStr('\nendstream\nendobj\n');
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

function generateAndDownloadPdf(payload, fileNameBase = 'defterify-rapor', showToast) {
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
      canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, W, H);
      y = M;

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

function downloadPrintableHtml(payload, fileNameBase = 'defterify-rapor', showToast) {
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
    const safeName = `${fileNameBase}-${new Date().toISOString().split('T')[0]}.xls`;
    a.href = url;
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
            payroll: c.payroll || createDefaultPayroll(true),
            rentConfig: c.rentConfig || createDefaultRentConfig(true),
            emukellef: c.emukellef || createDefaultEmukellef(c.name),
          }));
        }
      }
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
          payroll: createDefaultPayroll(true),
          rentConfig: createDefaultRentConfig(true),
          emukellef: createDefaultEmukellef('Kişisel Defterim'),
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
          payroll: createDefaultPayroll(true),
          rentConfig: createDefaultRentConfig(true),
          emukellef: createDefaultEmukellef('Kişisel Defterim'),
        },
      ];
    }
  });

  // İŞKUR & SGK NACE Dinamik Katalogları + Yerel Köprü Adresi
  const [bridgeUrl, setBridgeUrl] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.BRIDGE_URL) || 'http://localhost:4141';
    } catch {
      return 'http://localhost:4141';
    }
  });

  const [iskurCatalog, setIskurCatalog] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.ISKUR_CATALOG) || 'null');
      return Array.isArray(saved) && saved.length > 0
        ? mergeCatalogItems(ISKUR_PROFESSION_CODES, saved)
        : ISKUR_PROFESSION_CODES;
    } catch {
      return ISKUR_PROFESSION_CODES;
    }
  });

  const [naceCatalog, setNaceCatalog] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.NACE_CATALOG) || 'null');
      return Array.isArray(saved) && saved.length > 0
        ? mergeCatalogItems(SGK_ISKOLU_LIST, saved)
        : SGK_ISKOLU_LIST;
    } catch {
      return SGK_ISKOLU_LIST;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.BRIDGE_URL, bridgeUrl);
    } catch {}
  }, [bridgeUrl]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ISKUR_CATALOG, JSON.stringify(iskurCatalog));
    } catch {}
  }, [iskurCatalog]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.NACE_CATALOG, JSON.stringify(naceCatalog));
    } catch {}
  }, [naceCatalog]);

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
    } catch (e) {}
  }, [darkMode]);

  const [activeCompanyId, setActiveCompanyId] = useState(() => {
    try {
      const savedId = localStorage.getItem(STORAGE_KEYS.ACTIVE_COMPANY);
      if (savedId) return savedId;
    } catch (e) {}
    return 'comp-default';
  });

  const activeCompany = useMemo(() => {
    return companies.find((c) => c.id === activeCompanyId) || companies[0];
  }, [companies, activeCompanyId]);

  const accounts = activeCompany.accounts;
  const vouchers = activeCompany.vouchers;
  const inventory = activeCompany.inventory || createEmptyInventory();
  const payroll = activeCompany.payroll || createDefaultPayroll(false);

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

  const setPayroll = (updater) => {
    setCompanies((prev) =>
      prev.map((c) => {
        if (c.id !== activeCompany.id) return c;
        const curr = c.payroll || createDefaultPayroll(false);
        const nextPay = typeof updater === 'function' ? updater(curr) : updater;
        return { ...c, payroll: nextPay };
      })
    );
  };

  const [activeTab, setActiveTab] = useState('dashboard');
  const [reportSubTab, setReportSubTab] = useState('mizan');
  const [selectedMuavinCode, setSelectedMuavinCode] = useState('102.01');
  const [editingVoucherId, setEditingVoucherId] = useState(null);

  const [hintOpen, setHintOpen] = useState(false);
  const [companyModalOpen, setCompanyModalOpen] = useState(false);
  const [printPreview, setPrintPreview] = useState(null);

  const todayStr = new Date().toISOString().split('T')[0];
  const yearStartStr = `${new Date().getFullYear()}-01-01`;
  const yearEndStr = `${new Date().getFullYear()}-12-31`;
  const [dateRange, setDateRange] = useState({ start: yearStartStr, end: yearEndStr });

  const ensureDateInRange = (targetDate) => {
    if (!targetDate) return;
    setDateRange((prev) => {
      const nextStart = targetDate < prev.start ? targetDate : prev.start;
      const nextEnd = targetDate > prev.end ? targetDate : prev.end;
      if (nextStart === prev.start && nextEnd === prev.end) return prev;
      return { start: nextStart, end: nextEnd };
    });
  };

  const [toast, setToast] = useState(null);
  const [confirmModal, setConfirmModal] = useState(null);
  const [quickAccountModalOpen, setQuickAccountModalOpen] = useState(false);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3600);
    return () => clearTimeout(timer);
  }, [toast]);

  // İŞKUR & SGK NACE Canlı Çekme & CSV/JSON İçe Aktarım
  const handleSyncIskurCatalog = async (query = '') => {
    try {
      const controller = new AbortController();
      const t = setTimeout(() => controller.abort(), 7000);
      const res = await fetch(
        `${bridgeUrl.replace(/\/$/, '')}/api/catalog/iskur?q=${encodeURIComponent(query || '')}`,
        { signal: controller.signal }
      );
      clearTimeout(t);
      if (!res.ok) throw new Error('Köprü yanıt vermedi');
      const data = await res.json();
      if (Array.isArray(data.items) && data.items.length > 0) {
        setIskurCatalog((prev) => mergeCatalogItems(prev, data.items));
        showToast(`İŞKUR kataloğu güncellendi (${data.items.length} meslek kodu, kaynak: ${data.source}).`);
        return true;
      }
      showToast('İŞKUR sorgusunda yeni meslek kodu bulunamadı.', 'error');
      return false;
    } catch {
      showToast(
        'Yerel köprü (localhost:4141) kapalı. Resmi İŞKUR sayfasından indirip CSV/JSON yükleyebilir veya bridge servisini başlatabilirsiniz.',
        'error'
      );
      return false;
    }
  };

  const handleSyncNaceCatalog = async (query = '') => {
    try {
      const controller = new AbortController();
      const t = setTimeout(() => controller.abort(), 7000);
      const res = await fetch(
        `${bridgeUrl.replace(/\/$/, '')}/api/catalog/nace?q=${encodeURIComponent(query || '')}`,
        { signal: controller.signal }
      );
      clearTimeout(t);
      if (!res.ok) throw new Error('Köprü yanıt vermedi');
      const data = await res.json();
      if (Array.isArray(data.items) && data.items.length > 0) {
        setNaceCatalog((prev) => mergeCatalogItems(prev, data.items));
        showToast(`SGK İşkolu (NACE) kataloğu güncellendi (${data.items.length} kod).`);
        return true;
      }
      showToast('SGK NACE listesinde yeni kayıt bulunamadı.', 'error');
      return false;
    } catch {
      showToast(
        'Yerel köprü (localhost:4141) kapalı. NACE CSV/JSON dosyası yükleyebilir veya bridge servisini başlatabilirsiniz.',
        'error'
      );
      return false;
    }
  };

  const handleImportIskurFile = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const parsed = parseIskurCatalogText(e.target.result);
      if (parsed.length === 0) {
        showToast('Dosyada geçerli İŞKUR meslek kodu (örn. 4311.01;Muhasebe) bulunamadı.', 'error');
        return;
      }
      setIskurCatalog((prev) => mergeCatalogItems(prev, parsed));
      showToast(`${parsed.length} İŞKUR meslek kodu kataloğa aktarıldı.`);
    };
    reader.readAsText(file, 'utf-8');
  };

  const handleImportNaceFile = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const parsed = parseNaceCatalogText(e.target.result);
      if (parsed.length === 0) {
        showToast('Dosyada geçerli NACE işkolu kodu (örn. 69.20;Muhasebe;Az Tehlikeli) bulunamadı.', 'error');
        return;
      }
      setNaceCatalog((prev) => mergeCatalogItems(prev, parsed));
      showToast(`${parsed.length} SGK NACE işkolu kodu kataloğa aktarıldı.`);
    };
    reader.readAsText(file, 'utf-8');
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.COMPANIES, JSON.stringify(companies));
    } catch (e) {}
  }, [companies]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ACTIVE_COMPANY, activeCompany.id);
    } catch (e) {}
  }, [activeCompany.id]);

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
  // ÇEKİRDEK MUHASEBE MOTORU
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
            if (Math.abs(net) > 0.001) operatingExpenses.push({ code, name, amount: net });
          } else if (code.startsWith('66')) {
            const net = debit - credit;
            if (Math.abs(net) > 0.001) financeExpenses.push({ code, name, amount: net });
          } else if (code.startsWith('6')) {
            const net = credit - debit;
            if (Math.abs(net) > 0.001) revenues.push({ code, name, amount: net });
          } else if (code.startsWith('78')) {
            const net = debit - credit;
            if (Math.abs(net) > 0.001) financeExpenses.push({ code, name, amount: net });
          } else if (code.startsWith('7')) {
            const net = debit - credit;
            if (Math.abs(net) > 0.001) operatingExpenses.push({ code, name, amount: net });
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
      totals: { '1': total1, '2': total2, '3': total3, '4': total4, '5': total5 },
      totalAssets: total1 + total2,
      totalLiabilitiesAndEquity: total3 + total4 + total5,
      netWorth: total5,
    };

    const isCashAccount = (code) => code.startsWith('100') || code.startsWith('102');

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

    const cashFlowCats = { operating: {}, investing: {}, financing: {} };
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
        if (isCashAccount(l.accountCode)) voucherCashNet += netDC;
        else nonCashLines.push(l);
      });

      if (Math.abs(voucherCashNet) < 0.001) return;
      periodCashChange += voucherCashNet;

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

    let currentCardDebt = 0;
    Object.keys(asOfTotals).forEach((code) => {
      if (code.startsWith('309')) {
        currentCardDebt += asOfTotals[code].credit - asOfTotals[code].debit;
      }
    });

    let hesaplananKdv = 0;
    let indirilecekKdv = 0;
    Object.keys(rangeTotals).forEach((code) => {
      if (code.startsWith('391')) hesaplananKdv += rangeTotals[code].credit - rangeTotals[code].debit;
      else if (code.startsWith('191')) indirilecekKdv += rangeTotals[code].debit - rangeTotals[code].credit;
    });
    const kdvSummary = {
      hesaplananKdv,
      indirilecekKdv,
      tahminiOdenecekKdv: hesaplananKdv - indirilecekKdv,
    };

    const alicilar = [];
    const saticilar = [];
    Object.keys(asOfTotals)
      .sort((a, b) => a.localeCompare(b, 'tr'))
      .forEach((code) => {
        const { debit, credit } = asOfTotals[code];
        const name = accountMap[code]?.name || code;
        if (code.startsWith('120')) alicilar.push({ code, name, debit, credit, balance: debit - credit });
        else if (code.startsWith('320')) saticilar.push({ code, name, debit, credit, balance: credit - debit });
      });
    const cariSummary = {
      alicilar,
      saticilar,
      totalAlicilar: alicilar.reduce((s, x) => s + x.balance, 0),
      totalSaticilar: saticilar.reduce((s, x) => s + x.balance, 0),
    };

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
      if (code.startsWith('101')) portfoyCekTotal += asOfTotals[code].debit - asOfTotals[code].credit;
      else if (code.startsWith('103')) verilenCekTotal += asOfTotals[code].credit - asOfTotals[code].debit;
    });

    const checkSummary = { items: checkItems, portfoyCekTotal, verilenCekTotal };

    const netCashAfterChecks = balanceSheetCash + portfoyCekTotal - verilenCekTotal;
    const fullProjectedCash =
      netCashAfterChecks +
      cariSummary.totalAlicilar -
      cariSummary.totalSaticilar -
      currentCardDebt;

    const forecastRawEvents = [];
    const seenForecastKeys = new Set();

    dueItems.forEach((d) => {
      const isOutflow =
        d.accountCode.startsWith('103') ||
        (d.group === 'borc_kaynak' && d.side === 'alacak') ||
        (d.group === 'alacak_varlik' && !d.accountCode.startsWith('103') && d.side === 'alacak');
      const signedAmount = isOutflow ? -Math.abs(d.amount) : Math.abs(d.amount);
      seenForecastKeys.add(d.id);
      forecastRawEvents.push({
        id: d.id,
        dueDate: d.dueDate,
        daysLeft: d.daysLeft,
        status: d.status,
        accountCode: d.accountCode,
        accountName: d.accountName,
        description: d.description,
        checkNo: d.checkNo,
        amount: signedAmount,
      });
    });

    checkItems.forEach((c) => {
      if (seenForecastKeys.has(c.id)) return;
      const isOutflow =
        (c.checkType === 'verilen' && c.side === 'alacak') ||
        (c.checkType === 'alinan' && c.side === 'alacak');
      const signedAmount = isOutflow ? -Math.abs(c.amount) : Math.abs(c.amount);
      forecastRawEvents.push({
        id: c.id,
        dueDate: c.dueDate || 'Vade Yok',
        daysLeft: c.daysLeft,
        status: c.status,
        accountCode: c.accountCode,
        accountName: c.accountName,
        description: c.description,
        checkNo: c.checkNo !== '-' ? c.checkNo : '',
        amount: signedAmount,
      });
    });

    forecastRawEvents.sort((a, b) => {
      const da = a.dueDate === 'Vade Yok' ? '9999-12-31' : a.dueDate;
      const db = b.dueDate === 'Vade Yok' ? '9999-12-31' : b.dueDate;
      return da.localeCompare(db);
    });

    let runningForecastCash = balanceSheetCash;
    const forecastTimeline = forecastRawEvents.map((ev) => {
      runningForecastCash += ev.amount;
      return { ...ev, projectedCash: runningForecastCash };
    });

    const cashFlowForecast = {
      currentCash: balanceSheetCash,
      portfoyCekTotal,
      verilenCekTotal,
      totalAlicilar: cariSummary.totalAlicilar,
      totalSaticilar: cariSummary.totalSaticilar,
      currentCardDebt,
      netCashAfterChecks,
      fullProjectedCash,
      timeline: forecastTimeline,
    };

    const inventoryValuation = calculateInventoryValuation(inventory);
    const payrollSummary = calculatePayrollSummary(payroll);

    return {
      mizanDetail,
      mizanMain,
      incomeStatement,
      balanceSheet,
      cashFlow,
      cashFlowForecast,
      currentCash: balanceSheetCash,
      currentCardDebt,
      kdvSummary,
      cariSummary,
      dueItems,
      checkSummary,
      inventoryValuation,
      payrollSummary,
    };
  }, [vouchers, dateRange, accountMap, todayStr, inventory, payroll]);

  // --- Bordro Tahakkuk Fişi Kesme ---
  const buildPayrollVoucherLines = (payrollSummaryObj, yearMonth) => {
    const { totals, rows, workplace } = payrollSummaryObj;
    if (rows.length === 0 || totals.employerCost < 0.01) return null;

    const uretimCost = Number(totals.uretimCost.toFixed(2));
    const yonetimCost = Number(totals.yonetimCost.toFixed(2));
    const netTotal = Number((totals.net + (totals.bes || 0)).toFixed(2));
    const gvTotal = Number(totals.incomeTax.toFixed(2));
    const dvTotal = Number(totals.stampTax.toFixed(2));
    const sgkTotal = Number(totals.totalSgk.toFixed(2));

    const totalDebit = Number((uretimCost + yonetimCost).toFixed(2));
    const rawCredit = Number((netTotal + gvTotal + dvTotal + sgkTotal).toFixed(2));
    const adjustedSgk = Number((sgkTotal + (totalDebit - rawCredit)).toFixed(2));

    const lines = [];
    if (uretimCost > 0) {
      lines.push({
        accountCode: '720.01',
        description: `${yearMonth} Üretim işçilik ücret ve SGK gideri (NACE: ${workplace.naceCode})`,
        debit: uretimCost,
        credit: 0,
      });
    }
    if (yonetimCost > 0) {
      lines.push({
        accountCode: '770.08',
        description: `${yearMonth} Yönetim personel ücret ve SGK gideri (NACE: ${workplace.naceCode})`,
        debit: yonetimCost,
        credit: 0,
      });
    }
    if (netTotal > 0) {
      lines.push({
        accountCode: '335.01',
        description: `${yearMonth} Ödenecek net personel ücretleri + BES (${rows.length} kişi)`,
        debit: 0,
        credit: netTotal,
      });
    }
    if (gvTotal > 0) {
      lines.push({
        accountCode: '360.02',
        description: `${yearMonth} Muhtasar gelir vergisi kesintisi`,
        debit: 0,
        credit: gvTotal,
      });
    }
    if (dvTotal > 0) {
      lines.push({
        accountCode: '360.03',
        description: `${yearMonth} Bordro damga vergisi kesintisi`,
        debit: 0,
        credit: dvTotal,
      });
    }
    if (adjustedSgk > 0) {
      lines.push({
        accountCode: '361.01',
        description: `${yearMonth} Ödenecek SGK & İşsizlik primleri (KVSK %${workplace.kvskRate})`,
        debit: 0,
        credit: adjustedSgk,
      });
    }
    return lines;
  };

  const handlePostPayrollVoucher = ({ yearMonth, carryCumulative }) => {
    const monthSummary = calculatePayrollSummary(payroll, yearMonth);
    const effectiveSummary = monthSummary.hasAttendanceForMonth
      ? monthSummary
      : accountingEngine.payrollSummary;
    const { rows, workplace } = effectiveSummary;
    const lines = buildPayrollVoucherLines(effectiveSummary, yearMonth);
    if (!lines) {
      showToast(`${yearMonth} dönemi için tahakkuk kesilecek puantaj/personel kaydı bulunmuyor.`, 'error');
      return;
    }
    const [y, m] = yearMonth.split('-').map(Number);
    const lastDay = new Date(y, m, 0).getDate();
    const voucherDate = `${yearMonth}-${String(lastDay).padStart(2, '0')}`;

    const created = appendAutoVoucher({
      date: voucherDate,
      type: 'Mahsup',
      description: `${yearMonth} Aylık Personel Bordro Tahakkuku (İşkolu: ${workplace.naceCode})`,
      lines,
    });

    if (created) {
      if (carryCumulative) {
        setPayroll((prev) => ({
          ...prev,
          employees: prev.employees.map((e) => {
            const match = rows.find((r) => r.id === e.id);
            return match
              ? { ...e, cumulativeTaxBase: Number(match.newCumulativeTaxBase.toFixed(2)) }
              : e;
          }),
        }));
      }
      showToast(`#${created.voucherNo} Bordro Tahakkuk Fişi (${voucherDate}) oluşturuldu.`);
    }
  };

  const handleBatchPostRents = (companyIds, yearMonth) => {
    if (!companyIds || companyIds.length === 0) {
      showToast('Lütfen en az bir firma seçin.', 'error');
      return;
    }

    const eligibleIds = companies
      .filter((comp) => {
        if (!companyIds.includes(comp.id)) return false;
        const rc = comp.rentConfig || createDefaultRentConfig(false);
        return (Number(rc.amount) || 0) > 0;
      })
      .map((c) => c.id);

    if (eligibleIds.length === 0) {
      showToast('Seçili firmalarda kira tutarı 0 veya boş. Firma kartındaki "Aylık Kira (₺)" alanına tutar girin.', 'error');
      return;
    }

    const [y, m] = yearMonth.split('-').map(Number);
    const lastDay = new Date(y, m, 0).getDate();
    const voucherDate = `${yearMonth}-${String(lastDay).padStart(2, '0')}`;

    setCompanies((prev) =>
      prev.map((comp) => {
        if (!eligibleIds.includes(comp.id)) return comp;
        const rc = comp.rentConfig || createDefaultRentConfig(false);
        const amt = Number(rc.amount) || 0;
        if (amt <= 0) return comp;

        const lines = [];
        const creditAcc = rc.paymentMethod || '336.01';
        const landlord = rc.landlordName ? ` (${rc.landlordName})` : '';

        if (rc.rentType === 'faturali') {
          const vatRate = (Number(rc.vatRate) || 20) / 100;
          const base = rc.calcMode === 'brut' ? amt / (1 + vatRate) : amt;
          const vat = Number((base * vatRate).toFixed(2));
          const netBase = Number(base.toFixed(2));
          const total = Number((netBase + vat).toFixed(2));
          lines.push({ accountCode: '770.02', description: `${yearMonth} İşyeri kira gideri${landlord}`, debit: netBase, credit: 0 });
          if (vat > 0) lines.push({ accountCode: '191.01', description: `${yearMonth} Kira faturası KDV`, debit: vat, credit: 0 });
          lines.push({ accountCode: creditAcc, description: `${yearMonth} Kira borcu/ödemesi${landlord}`, debit: 0, credit: total });
        } else {
          const stopajRate = (Number(rc.stopajRate) || 20) / 100;
          const gross = rc.calcMode === 'net' ? amt / (1 - stopajRate) : amt;
          const grossFixed = Number(gross.toFixed(2));
          const stopaj = Number((grossFixed * stopajRate).toFixed(2));
          const netPayable = Number((grossFixed - stopaj).toFixed(2));
          lines.push({ accountCode: '770.02', description: `${yearMonth} Brüt işyeri kira gideri${landlord}`, debit: grossFixed, credit: 0 });
          if (stopaj > 0) lines.push({ accountCode: '360.04', description: `${yearMonth} Kira stopajı (%${rc.stopajRate})`, debit: 0, credit: stopaj });
          lines.push({ accountCode: creditAcc, description: `${yearMonth} Net kira ödemesi/borcu${landlord}`, debit: 0, credit: netPayable });
        }

        const maxNo = (comp.vouchers || []).reduce((mx, v) => Math.max(mx, v.voucherNo || 0), 0);
        const newVoucher = {
          id: `v-rent-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
          voucherNo: maxNo + 1,
          date: voucherDate,
          type: 'Mahsup',
          description: `${yearMonth} Toplu Kira Giderleştirme Fişi${landlord}`,
          lines: lines.map((l, idx) => ({ id: `rl-${Date.now()}-${idx}`, ...l })),
        };
        return {
          ...comp,
          accounts: ensureCoreAccounts(comp.accounts),
          vouchers: [newVoucher, ...(comp.vouchers || [])],
        };
      })
    );

    ensureDateInRange(voucherDate);
    showToast(`${eligibleIds.length} firmanın ${yearMonth} kira gider fişleri (${voucherDate}) tek tuşla kesildi!`);
  };

  const handleBatchPostPayrolls = (companyIds, yearMonth, carryCumulative = true) => {
    if (!companyIds || companyIds.length === 0) {
      showToast('Lütfen en az bir firma seçin.', 'error');
      return;
    }

    const eligibleIds = companies
      .filter((comp) => {
        if (!companyIds.includes(comp.id)) return false;
        const payObj = comp.payroll || createDefaultPayroll(false);
        const monthSum = calculatePayrollSummary(payObj, yearMonth);
        const summary = monthSum.hasAttendanceForMonth ? monthSum : calculatePayrollSummary(payObj);
        return Boolean(buildPayrollVoucherLines(summary, yearMonth));
      })
      .map((c) => c.id);

    if (eligibleIds.length === 0) {
      showToast('Seçili firmalarda personel veya puantaj kaydı bulunamadı.', 'error');
      return;
    }

    const [y, m] = yearMonth.split('-').map(Number);
    const lastDay = new Date(y, m, 0).getDate();
    const voucherDate = `${yearMonth}-${String(lastDay).padStart(2, '0')}`;

    setCompanies((prev) =>
      prev.map((comp) => {
        if (!eligibleIds.includes(comp.id)) return comp;
        const payObj = comp.payroll || createDefaultPayroll(false);
        const monthSum = calculatePayrollSummary(payObj, yearMonth);
        const summary = monthSum.hasAttendanceForMonth ? monthSum : calculatePayrollSummary(payObj);
        const lines = buildPayrollVoucherLines(summary, yearMonth);
        if (!lines) return comp;

        const maxNo = (comp.vouchers || []).reduce((mx, v) => Math.max(mx, v.voucherNo || 0), 0);
        const newVoucher = {
          id: `v-pay-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
          voucherNo: maxNo + 1,
          date: voucherDate,
          type: 'Mahsup',
          description: `${yearMonth} Toplu Personel Bordro Tahakkuku (${summary.rows.length} kişi)`,
          lines: lines.map((l, idx) => ({ id: `pl-${Date.now()}-${idx}`, ...l })),
        };

        const nextPayroll = carryCumulative
          ? {
              ...payObj,
              employees: payObj.employees.map((e) => {
                const match = summary.rows.find((r) => r.id === e.id);
                return match
                  ? { ...e, cumulativeTaxBase: Number(match.newCumulativeTaxBase.toFixed(2)) }
                  : e;
              }),
            }
          : payObj;

        return {
          ...comp,
          accounts: ensureCoreAccounts(comp.accounts),
          payroll: nextPayroll,
          vouchers: [newVoucher, ...(comp.vouchers || [])],
        };
      })
    );

    ensureDateInRange(voucherDate);
    showToast(`${eligibleIds.length} firmanın ${yearMonth} bordro tahakkuk fişleri (${voucherDate}) tek tuşla kesildi!`);
  };

  const handleExportZirveExcel = (companyIds, yearMonth) => {
    const targetCompanies = companies.filter((c) => companyIds.includes(c.id));
    const rows = [];
    let sumD = 0;
    let sumC = 0;

    targetCompanies.forEach((comp) => {
      const compVouchers = (comp.vouchers || []).filter(
        (v) => !yearMonth || (v.date || '').startsWith(yearMonth)
      );
      compVouchers.forEach((v) => {
        (v.lines || []).forEach((l) => {
          const d = Number(l.debit) || 0;
          const c = Number(l.credit) || 0;
          sumD += d;
          sumC += c;
          rows.push([
            comp.name,
            comp.emukellef?.vkn || '-',
            v.date,
            String(v.voucherNo),
            v.type || 'Mahsup',
            l.accountCode,
            l.description || v.description || '',
            d > 0 ? formatCurrency(d) : '',
            c > 0 ? formatCurrency(c) : '',
          ]);
        });
      });
    });

    if (rows.length === 0) {
      showToast('Seçili dönem ve firmalarda Zirve aktarımı için fiş bulunamadı.', 'error');
      return;
    }

    exportTableToExcel(
      {
        title: 'Zirve Muhasebe Toplu Fiş Aktarım Şablonu',
        companyName: `${targetCompanies.length} Firma`,
        periodText: yearMonth || 'Tüm Dönemler',
        headers: [
          { label: 'Firma Adı' },
          { label: 'VKN/TCKN' },
          { label: 'Fiş Tarihi' },
          { label: 'Fiş No' },
          { label: 'Fiş Türü' },
          { label: 'Hesap Kodu' },
          { label: 'Açıklama' },
          { label: 'Borç', align: 'right' },
          { label: 'Alacak', align: 'right' },
        ],
        rows,
        footerRow: ['TOPLAM', '', '', '', '', `${rows.length} Satır`, '', formatCurrency(sumD), formatCurrency(sumC)],
      },
      `zirve-fis-aktarim-${yearMonth || 'tumu'}`,
      showToast
    );
  };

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
    ensureDateInRange(date);
    return newVoucher;
  };

  const handleCreateMonthlyKdvVoucher = (yearMonth) => {
    const [y, m] = yearMonth.split('-').map(Number);
    const lastDay = new Date(y, m, 0).getDate();
    const endDate = `${yearMonth}-${String(lastDay).padStart(2, '0')}`;

    const upToDate = vouchers.filter((v) => v.date <= endDate);
    let b391 = 0;
    let b191 = 0;
    let b190 = 0;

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
            lines.push({ accountCode: code, description: `${code} dönem sonu virman`, debit: 0, credit: diff });
            netProfit -= diff;
          } else {
            const absVal = Math.abs(diff);
            lines.push({ accountCode: code, description: `${code} dönem sonu virman`, debit: absVal, credit: 0 });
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
        if (diff > 0) lines.push({ accountCode: code, description: 'Dönem sonu hesap kapanışı', debit: 0, credit: diff });
        else lines.push({ accountCode: code, description: 'Dönem sonu hesap kapanışı', debit: Math.abs(diff), credit: 0 });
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

  const handleCreateOpeningFromClosingVoucher = (openingDate) => {
    const closingVoucher = [...vouchers]
      .sort((a, b) => b.date.localeCompare(a.date) || b.voucherNo - a.voucherNo)
      .find((v) => v.type === 'Kapanış');

    if (!closingVoucher) {
      showToast('Önce bir Kapanış Fişi oluşturmalısınız.', 'error');
      return;
    }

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

  const handleAddInventoryItem = (newItem) => {
    if (!newItem.code.trim() || !newItem.name.trim()) {
      showToast('Stok kodu ve adı zorunludur.', 'error');
      return false;
    }
    const created = {
      id: `st-${Date.now()}`,
      code: newItem.code.trim().toUpperCase(),
      name: newItem.name.trim(),
      category: newItem.category,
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
      components: recipe.components
        .map((c) => ({ itemId: c.itemId, qtyPerUnit: parseFloat(c.qtyPerUnit) || 0 }))
        .filter((c) => c.qtyPerUnit > 0),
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
    ensureDateInRange(voucherData.date);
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

  const handleImportMizanPaste = ({ rows, voucherDate, voucherType, description }) => {
    if (!rows || rows.length === 0) {
      showToast('Aktarılacak geçerli mizan satırı bulunamadı.', 'error');
      return false;
    }

    const existingCodes = new Set(accounts.map((a) => a.code));
    const newAccounts = [];
    rows.forEach((r) => {
      if (!existingCodes.has(r.code)) {
        existingCodes.add(r.code);
        newAccounts.push({
          code: r.code,
          name: r.name || `Hesap ${r.code}`,
          type: inferAccountType(r.code),
          isMain: !r.code.includes('.'),
        });
      }
    });

    if (newAccounts.length > 0) {
      setAccounts((prev) => [...prev, ...newAccounts]);
    }

    const lines = rows
      .filter((r) => r.debit > 0.001 || r.credit > 0.001)
      .map((r) => ({
        accountCode: r.code,
        description: `${r.name} (Excel Mizan Aktarımı)`,
        debit: Number(r.debit.toFixed(2)),
        credit: Number(r.credit.toFixed(2)),
      }));

    const created = appendAutoVoucher({
      date: voucherDate || todayStr,
      type: voucherType || 'Açılış',
      description: description || `Excel Mizan Aktarımı (${voucherType || 'Açılış'})`,
      lines,
    });

    if (created) {
      showToast(
        `#${created.voucherNo} ${voucherType} Fişi oluşturuldu (${lines.length} satır${
          newAccounts.length > 0 ? `, +${newAccounts.length} yeni hesap` : ''
        }).`
      );
      return true;
    }
    return false;
  };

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
        payroll,
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `defterify-yedek-${todayStr}.json`;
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
            if (data.payroll) setPayroll(data.payroll);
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
        setPayroll(createDefaultPayroll(withSamples));
        showToast(withSamples ? 'Örnek veriler yüklendi.' : 'Defter sıfırlandı.');
        setConfirmModal(null);
      },
    });
  };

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
      payroll: createDefaultPayroll(withSamples),
      rentConfig: createDefaultRentConfig(withSamples),
      emukellef: createDefaultEmukellef(trimmed),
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

  const currentHintKey = activeTab === 'reports' ? `reports:${reportSubTab}` : activeTab;

  return (
    <div
      className={`min-h-screen flex justify-center items-start sm:py-4 font-sans antialiased selection:bg-emerald-100 ${
        darkMode ? 'dark-theme bg-slate-950 text-slate-100' : 'bg-slate-200 text-slate-900'
      }`}
    >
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

      <div className="app-shell w-full max-w-md h-[100dvh] sm:h-[820px] sm:max-h-[92vh] bg-slate-50 sm:rounded-[32px] sm:shadow-2xl sm:border sm:border-slate-300/80 flex flex-col relative overflow-hidden">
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

        <main className="flex-1 overflow-y-auto pb-24">
          {activeTab === 'dashboard' && (
            <DashboardView
              engine={accountingEngine}
              vouchers={vouchers}
              companies={companies}
              dateRange={dateRange}
              onNavigate={setActiveTab}
              onOpenReport={(sub) => {
                if (sub === 'bordro') {
                  setActiveTab('bordro');
                  return;
                }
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
              onEdit={(v) => {
                setEditingVoucherId(v.id);
                setActiveTab('entry');
              }}
              onDelete={handleDeleteVoucher}
              onOpenMuavin={handleOpenMuavin}
              onNewVoucher={() => {
                setEditingVoucherId(null);
                setActiveTab('entry');
              }}
              onOpenPrintPreview={(payload, fileKey) => setPrintPreview({ payload, fileKey })}
              showToast={showToast}
            />
          )}

          {activeTab === 'entry' && (
            <VoucherEntryView
              accounts={postableAccounts}
              editingVoucher={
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

          {activeTab === 'bordro' && (
            <StandalonePayrollModule
              companyName={activeCompany.name}
              payroll={payroll}
              setPayroll={setPayroll}
              payrollSummary={accountingEngine.payrollSummary}
              iskurCatalog={iskurCatalog}
              naceCatalog={naceCatalog}
              onSyncIskur={handleSyncIskurCatalog}
              onSyncNace={handleSyncNaceCatalog}
              onImportIskurFile={handleImportIskurFile}
              onImportNaceFile={handleImportNaceFile}
              onPostPayrollVoucher={handlePostPayrollVoucher}
              onAppendAutoVoucher={appendAutoVoucher}
              onOpenPrintPreview={(payload, fileKey) => setPrintPreview({ payload, fileKey })}
              onBack={() => setActiveTab('dashboard')}
              showToast={showToast}
            />
          )}

          {activeTab === 'emukellef' && (
            <EmukellefAndBatchModule
              companies={companies}
              setCompanies={setCompanies}
              activeCompanyId={activeCompany.id}
              bridgeUrl={bridgeUrl}
              setBridgeUrl={setBridgeUrl}
              onSwitchCompany={handleSwitchCompany}
              onBatchPostRents={handleBatchPostRents}
              onBatchPostPayrolls={handleBatchPostPayrolls}
              onExportZirveExcel={handleExportZirveExcel}
              onBack={() => setActiveTab('dashboard')}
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
              payroll={payroll}
              setPayroll={setPayroll}
              naceCatalog={naceCatalog}
              onSyncNace={handleSyncNaceCatalog}
              onImportNaceFile={handleImportNaceFile}
              onPostPayrollVoucher={handlePostPayrollVoucher}
              onCreateMonthlyKdvVoucher={handleCreateMonthlyKdvVoucher}
              onCreatePeriodEndTransferVoucher={handleCreatePeriodEndTransferVoucher}
              onCreateClosingVoucher={handleCreateClosingVoucher}
              onCreateOpeningFromClosingVoucher={handleCreateOpeningFromClosingVoucher}
              onImportMizanPaste={handleImportMizanPaste}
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

        {quickAccountModalOpen && (
          <QuickAccountModal
            onClose={() => setQuickAccountModalOpen(false)}
            onAdd={(acc) => {
              const ok = handleAddAccount(acc);
              if (ok) setQuickAccountModalOpen(false);
            }}
          />
        )}

        {hintOpen && (
          <InteractiveHintModal
            hintKey={currentHintKey}
            onClose={() => setHintOpen(false)}
          />
        )}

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

        {printPreview && (
          <PrintPreviewModal
            payload={printPreview.payload}
            fileKey={printPreview.fileKey}
            onClose={() => setPrintPreview(null)}
            showToast={showToast}
          />
        )}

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
function DashboardView({
  engine,
  vouchers,
  companies,
  dateRange,
  onNavigate,
  onOpenReport,
  onNewVoucher,
}) {
  const { balanceSheet, incomeStatement, currentCash, currentCardDebt, kdvSummary } = engine;
  const [openModuleId, setOpenModuleId] = useState(null);

  const recentVouchers = useMemo(() => {
    return [...vouchers]
      .sort((a, b) => b.date.localeCompare(a.date) || (b.voucherNo || 0) - (a.voucherNo || 0))
      .slice(0, 4);
  }, [vouchers]);

  const kdvPayable = kdvSummary.tahminiOdenecekKdv;

  const moduleGroups = [
    {
      id: 'muhasebe',
      title: 'Muhasebe',
      sub: 'Yevmiye, Mizan, Dönem Sonu',
      icon: Scale,
      color: 'bg-indigo-50 text-indigo-600',
      items: [
        { label: 'Yevmiye Defteri', sub: 'Tüm fiş kayıtları', icon: BookOpen, action: () => onNavigate('vouchers') },
        { label: 'Mizan Raporu', sub: 'Ana & muavin denge', icon: Scale, action: () => onOpenReport('mizan') },
        { label: 'Muavin Defter', sub: 'Hesap bazlı ekstre', icon: FileText, action: () => onOpenReport('muavin') },
        { label: 'Dönem Sonu', sub: 'KDV, virman & kapanış', icon: Lock, action: () => onOpenReport('donem') },
      ],
    },
    {
      id: 'finans',
      title: 'Finans',
      sub: 'Nakit, Cari, Vade, Çek',
      icon: Wallet,
      color: 'bg-purple-50 text-purple-600',
      items: [
        { label: 'Nakit Akış & Forecast', sub: 'Gerçekleşen & projeksiyon', icon: Wallet, action: () => onOpenReport('nakit') },
        { label: 'Cari Hesaplar', sub: '120 Alıcı & 320 Satıcı', icon: Users, action: () => onOpenReport('cari') },
        { label: 'Vade Takibi', sub: '1-2-3-4 vade listesi', icon: Clock, action: () => onOpenReport('vade') },
        { label: 'Çek Takibi', sub: '101 Alınan & 103 Verilen', icon: FileCheck, action: () => onOpenReport('cek') },
      ],
    },
    {
      id: 'bordro',
      title: 'Bordro & SGK',
      sub: 'Puantaj, Sicil, İcra, Kıdem',
      icon: Briefcase,
      color: 'bg-blue-50 text-blue-600',
      directAction: () => onOpenReport('bordro'),
    },
    {
      id: 'uretim',
      title: 'Üretim & Stok',
      sub: 'FIFO/LIFO, SMM & Reçete',
      icon: Factory,
      color: 'bg-lime-50 text-lime-700',
      directAction: () => onOpenReport('stok'),
    },
    {
      id: 'raporlar',
      title: 'Raporlar & Analiz',
      sub: 'Bilanço, Gelir, Grafik, Oran',
      icon: Activity,
      color: 'bg-pink-50 text-pink-600',
      items: [
        { label: 'Bilanço Tablosu', sub: 'Aktif / Pasif dengesi', icon: Layers, action: () => onOpenReport('bilanco') },
        { label: 'Gelir Tablosu', sub: 'Kâr / Zarar & tasarruf', icon: TrendingUp, action: () => onOpenReport('gelir') },
        { label: 'Grafik Raporlar', sub: 'Pasta & çubuk analiz', icon: PieChartIcon, action: () => onOpenReport('grafik') },
        { label: 'Mali Analiz', sub: 'Oranlar & tavsiyeler', icon: Activity, action: () => onOpenReport('analiz') },
      ],
    },
    {
      id: 'emukellef',
      title: 'e-Mükellef',
      sub: `${companies.length} firma • Kira, Zirve, GİB`,
      icon: Zap,
      color: 'bg-emerald-50 text-emerald-600',
      directAction: () => onNavigate('emukellef'),
    },
  ];

  const activeGroup = moduleGroups.find((g) => g.id === openModuleId && g.items);

  return (
    <div className="p-4 space-y-4">
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white rounded-3xl p-4 shadow-lg space-y-3">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Net Varlık (Öz Kaynaklar)
            </p>
            <p className="text-2xl font-extrabold tracking-tight tabular-nums mt-0.5">
              ₺{formatCurrency(balanceSheet.netWorth)}
            </p>
          </div>
          <span className="text-[10px] font-semibold px-2 py-1 rounded-lg bg-white/10 text-emerald-300">
            {dateRange.start.slice(0, 4)} Dönemi
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10">
          <div className="bg-white/5 rounded-xl p-2">
            <p className="text-[9px] text-slate-400">Nakit (100+102)</p>
            <p className="text-xs font-bold text-emerald-400 tabular-nums mt-0.5">
              ₺{formatCurrency(currentCash)}
            </p>
          </div>
          <div className="bg-white/5 rounded-xl p-2">
            <p className="text-[9px] text-slate-400">Kart Borcu (309)</p>
            <p className="text-xs font-bold text-rose-400 tabular-nums mt-0.5">
              ₺{formatCurrency(currentCardDebt)}
            </p>
          </div>
          <div className="bg-white/5 rounded-xl p-2">
            <p className="text-[9px] text-slate-400">Net Kâr / Tasarruf</p>
            <p
              className={`text-xs font-bold tabular-nums mt-0.5 ${
                incomeStatement.netProfit >= 0 ? 'text-amber-300' : 'text-rose-400'
              }`}
            >
              ₺{formatCurrency(incomeStatement.netProfit)}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-sm space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Percent className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900">Tahmini Ödenecek KDV</p>
              <p className="text-[10px] text-slate-500">391 Hesaplanan − 191 İndirilecek</p>
            </div>
          </div>
          <div className="text-right">
            <p
              className={`text-sm font-extrabold tabular-nums ${
                kdvPayable > 0 ? 'text-rose-600' : 'text-emerald-600'
              }`}
            >
              ₺{formatCurrency(Math.abs(kdvPayable))}
            </p>
            <p className="text-[9px] font-bold text-slate-400">
              {kdvPayable > 0 ? 'Ödenecek (360)' : 'Devreden (190)'}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 text-[10px] bg-slate-50 px-2.5 py-1.5 rounded-xl">
          <span className="text-slate-500">
            391 Hesaplanan: <strong className="text-slate-800">₺{formatCurrency(kdvSummary.hesaplananKdv)}</strong>
          </span>
          <span className="text-slate-500 text-right">
            191 İndirilecek: <strong className="text-slate-800">₺{formatCurrency(kdvSummary.indirilecekKdv)}</strong>
          </span>
        </div>
      </div>

      <div className="space-y-2.5">
        <div className="grid grid-cols-2 gap-2.5">
          {moduleGroups.map((mod) => {
            const Icon = mod.icon;
            const isOpen = openModuleId === mod.id;
            const hasSub = Boolean(mod.items);
            return (
              <button
                key={mod.id}
                onClick={() => {
                  if (mod.directAction) {
                    mod.directAction();
                  } else {
                    setOpenModuleId(isOpen ? null : mod.id);
                  }
                }}
                className={`rounded-2xl p-3 border shadow-sm flex items-center gap-2.5 text-left active:scale-[0.98] transition ${
                  isOpen
                    ? 'bg-slate-900 text-white border-slate-900 ring-2 ring-emerald-400/40'
                    : 'bg-white border-slate-200/80 hover:border-emerald-300'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    isOpen ? 'bg-white/15 text-emerald-300' : mod.color
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <p className={`text-xs font-bold truncate ${isOpen ? 'text-white' : 'text-slate-900'}`}>
                      {mod.title}
                    </p>
                    {hasSub ? (
                      <ChevronDown
                        className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180 text-emerald-300' : 'text-slate-400'
                        }`}
                      />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                    )}
                  </div>
                  <p className={`text-[10px] truncate ${isOpen ? 'text-slate-300' : 'text-slate-500'}`}>
                    {mod.sub}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {activeGroup && (
          <div className="bg-white rounded-2xl p-3 border border-emerald-200 shadow-sm space-y-2">
            <div className="flex items-center justify-between px-1">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
                {activeGroup.title} Alt Menüsü
              </span>
              <button
                onClick={() => setOpenModuleId(null)}
                className="text-slate-400 hover:text-slate-700 p-0.5"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {activeGroup.items.map((sub) => {
                const SubIcon = sub.icon;
                return (
                  <button
                    key={sub.label}
                    onClick={sub.action}
                    className="p-2.5 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200/70 hover:border-emerald-300 flex items-center gap-2 text-left active:scale-[0.98] transition"
                  >
                    <SubIcon className="w-4 h-4 text-slate-600 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold text-slate-900 truncate">{sub.label}</p>
                      <p className="text-[9px] text-slate-500 truncate">{sub.sub}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <button
          onClick={onNewVoucher}
          className="w-full bg-emerald-50 border border-emerald-200 rounded-2xl p-3 flex items-center gap-3 text-left hover:bg-emerald-100/70 active:scale-[0.99] transition"
        >
          <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
            <PlusCircle className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-bold text-emerald-950">Yeni Fiş Gir</p>
            <p className="text-[10px] text-emerald-700">Hızlı yevmiye kaydı, vade ve çek girişi</p>
          </div>
        </button>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between px-0.5">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Son Yevmiye Kayıtları
          </h2>
          <button
            onClick={() => onNavigate('vouchers')}
            className="text-xs font-bold text-emerald-600 hover:text-emerald-700"
          >
            Tümünü Gör
          </button>
        </div>

        {recentVouchers.length === 0 ? (
          <div className="bg-white rounded-2xl p-5 text-center text-xs text-slate-400 border border-dashed border-slate-300">
            Henüz yevmiye fişi girilmedi.
          </div>
        ) : (
          <div className="space-y-2">
            {recentVouchers.map((v) => {
              const total = (v.lines || []).reduce((s, l) => s + (Number(l.debit) || 0), 0);
              return (
                <div
                  key={v.id}
                  onClick={() => onNavigate('vouchers')}
                  className="bg-white rounded-2xl p-3 border border-slate-200/80 shadow-sm cursor-pointer hover:border-emerald-300 transition"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 font-mono">
                        #{v.voucherNo}
                      </span>
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700">
                        {v.type}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">{v.date}</span>
                    </div>
                    <span className="text-xs font-extrabold text-slate-900 tabular-nums">
                      ₺{formatCurrency(total)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 mt-1">
                    <p className="text-xs font-semibold text-slate-800 truncate">{v.description}</p>
                    <span className="text-[10px] text-slate-400 shrink-0">
                      {(v.lines || []).length} satır
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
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
  onEdit,
  onDelete,
  onOpenMuavin,
  onNewVoucher,
  onOpenPrintPreview,
  showToast,
}) {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('Tümü');
  const [expandedId, setExpandedId] = useState(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return [...vouchers]
      .sort((a, b) => b.date.localeCompare(a.date) || (b.voucherNo || 0) - (a.voucherNo || 0))
      .filter((v) => {
        if (typeFilter !== 'Tümü' && v.type !== typeFilter) return false;
        if (!q) return true;
        return (
          String(v.voucherNo).includes(q) ||
          (v.description || '').toLowerCase().includes(q) ||
          (v.date || '').includes(q) ||
          (v.lines || []).some(
            (l) =>
              (l.accountCode || '').toLowerCase().includes(q) ||
              (accountMap[l.accountCode]?.name || '').toLowerCase().includes(q) ||
              (l.description || '').toLowerCase().includes(q)
          )
        );
      });
  }, [vouchers, search, typeFilter, accountMap]);

  const buildVouchersExportPayload = () => {
    const rows = [];
    let sumD = 0;
    let sumC = 0;
    filtered.forEach((v) => {
      (v.lines || []).forEach((l) => {
        const d = Number(l.debit) || 0;
        const c = Number(l.credit) || 0;
        sumD += d;
        sumC += c;
        rows.push([
          `#${v.voucherNo}`,
          v.date,
          v.type,
          l.accountCode,
          `${accountMap[l.accountCode]?.name || l.accountCode} - ${l.description || v.description}`,
          d > 0 ? formatCurrency(d) : '',
          c > 0 ? formatCurrency(c) : '',
        ]);
      });
    });

    return {
      title: 'Yevmiye Defteri Dökümü',
      companyName,
      periodText: `${filtered.length} Fiş (Filtre: ${typeFilter})`,
      summaryCards: [
        { label: 'Fiş Sayısı', value: `${filtered.length}` },
        { label: 'Toplam Borç', value: `₺${formatCurrency(sumD)}` },
        { label: 'Toplam Alacak', value: `₺${formatCurrency(sumC)}` },
      ],
      headers: [
        { label: 'Fiş No' },
        { label: 'Tarih' },
        { label: 'Tür' },
        { label: 'Hesap' },
        { label: 'Açıklama' },
        { label: 'Borç', align: 'right' },
        { label: 'Alacak', align: 'right' },
      ],
      rows,
      footerRow: ['TOPLAM', '', '', '', `${rows.length} Satır`, formatCurrency(sumD), formatCurrency(sumC)],
    };
  };

  return (
    <div className="p-4 space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-slate-900">Yevmiye Defteri</h2>
          <p className="text-[11px] text-slate-500">{filtered.length} kayıt listeleniyor</p>
        </div>
        <button
          onClick={onNewVoucher}
          className="bg-emerald-600 text-white text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1 active:scale-95 transition"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Yeni Fiş</span>
        </button>
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        <button
          onClick={() => onOpenPrintPreview(buildVouchersExportPayload(), 'yevmiye-defteri')}
          className="py-2 px-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-[11px] font-bold flex items-center justify-center gap-1 shadow-sm"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>Çıktı Al</span>
        </button>
        <button
          onClick={() => generateAndDownloadPdf(buildVouchersExportPayload(), 'yevmiye-defteri', showToast)}
          className="py-2 px-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-[11px] font-bold flex items-center justify-center gap-1 shadow-sm"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>PDF Oluştur</span>
        </button>
        <button
          onClick={() => exportTableToExcel(buildVouchersExportPayload(), 'yevmiye-defteri', showToast)}
          className="py-2 px-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold flex items-center justify-center gap-1 shadow-sm"
        >
          <FileSpreadsheet className="w-3.5 h-3.5" />
          <span>Excel (.xls)</span>
        </button>
      </div>

      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Fiş no, hesap kodu veya açıklama ara..."
          className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
      </div>

      <div className="flex gap-1.5 overflow-x-auto pb-0.5">
        {['Tümü', 'Mahsup', 'Tahsil', 'Tediye', 'Açılış', 'Kapanış'].map((t) => (
          <button
            key={t}
            onClick={() => setTypeFilter(t)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition shrink-0 ${
              typeFilter === t
                ? 'bg-slate-900 text-white'
                : 'bg-white border border-slate-200 text-slate-600'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-6 text-center text-xs text-slate-400 border border-dashed border-slate-300">
          Arama kriterine uygun yevmiye fişi bulunamadı.
        </div>
      ) : (
        <div className="space-y-2.5">
          {filtered.map((v) => {
            const total = (v.lines || []).reduce((s, l) => s + (Number(l.debit) || 0), 0);
            const isOpen = expandedId === v.id;

            return (
              <div
                key={v.id}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden"
              >
                <div
                  onClick={() => setExpandedId(isOpen ? null : v.id)}
                  className="p-3.5 cursor-pointer hover:bg-slate-50/70 transition"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 font-mono">
                        #{v.voucherNo}
                      </span>
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700">
                        {v.type}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">{v.date}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-extrabold text-slate-900 tabular-nums">
                        ₺{formatCurrency(total)}
                      </span>
                      {isOpen ? (
                        <ChevronDown className="w-4 h-4 text-slate-400" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-slate-400" />
                      )}
                    </div>
                  </div>
                  <p className="text-xs font-semibold text-slate-800 mt-1">{v.description}</p>
                </div>

                {isOpen && (
                  <div className="border-t border-slate-100 bg-slate-50/60 p-3 space-y-2">
                    <div className="divide-y divide-slate-200/60">
                      {(v.lines || []).map((l) => (
                        <div
                          key={l.id}
                          onClick={() => onOpenMuavin(l.accountCode)}
                          className="py-1.5 flex items-start justify-between gap-2 text-[11px] cursor-pointer hover:bg-white rounded px-1"
                        >
                          <div className="min-w-0">
                            <span className="font-mono font-bold text-indigo-700 mr-1.5">
                              {l.accountCode}
                            </span>
                            <span className="font-semibold text-slate-800">
                              {accountMap[l.accountCode]?.name || l.accountCode}
                            </span>
                            {l.description && (
                              <p className="text-[10px] text-slate-500">{l.description}</p>
                            )}
                            {(l.dueDate || l.checkNo) && (
                              <p className="text-[10px] text-amber-700 font-semibold mt-0.5">
                                {l.dueDate ? `Vade: ${l.dueDate}` : ''}{' '}
                                {l.checkNo ? `• Çek: ${l.checkNo} (${l.checkBank || '-'})` : ''}
                              </p>
                            )}
                          </div>
                          <div className="text-right shrink-0 tabular-nums">
                            {Number(l.debit) > 0 && (
                              <span className="font-bold text-emerald-700 block">
                                B: ₺{formatCurrency(l.debit)}
                              </span>
                            )}
                            {Number(l.credit) > 0 && (
                              <span className="font-bold text-rose-600 block">
                                A: ₺{formatCurrency(l.credit)}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-2 pt-2 border-t border-slate-200/70">
                      <button
                        onClick={() => onEdit(v)}
                        className="flex-1 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-bold flex items-center justify-center gap-1"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Düzenle</span>
                      </button>
                      <button
                        onClick={() => onDelete(v)}
                        className="flex-1 py-1.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold flex items-center justify-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Sil</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 3. YENİ YEVMİYE FİŞİ GİRİŞİ
// ============================================================================
function VoucherEntryView({
  accounts,
  editingVoucher,
  onSave,
  onCancel,
  onOpenQuickAccount,
  showToast,
}) {
  const todayStr = new Date().toISOString().split('T')[0];
  const [date, setDate] = useState(editingVoucher?.date || todayStr);
  const [type, setType] = useState(editingVoucher?.type || 'Mahsup');
  const [description, setDescription] = useState(editingVoucher?.description || '');
  const [lines, setLines] = useState(() => {
    if (editingVoucher?.lines?.length) {
      return editingVoucher.lines.map((l) => ({
        ...l,
        debit: l.debit ? String(l.debit) : '',
        credit: l.credit ? String(l.credit) : '',
        dueDate: l.dueDate || '',
        checkNo: l.checkNo || '',
        checkBank: l.checkBank || '',
      }));
    }
    return [
      { id: 'nl-1', accountCode: '770.01', description: '', debit: '', credit: '', dueDate: '', checkNo: '', checkBank: '' },
      { id: 'nl-2', accountCode: '102.01', description: '', debit: '', credit: '', dueDate: '', checkNo: '', checkBank: '' },
    ];
  });

  const totals = useMemo(() => {
    const d = lines.reduce((s, l) => s + (parseFloat(l.debit) || 0), 0);
    const c = lines.reduce((s, l) => s + (parseFloat(l.credit) || 0), 0);
    return { debit: d, credit: c, diff: d - c };
  }, [lines]);

  const isBalanced = Math.abs(totals.diff) < 0.01 && totals.debit > 0;

  const updateLine = (id, patch) => {
    setLines((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  };

  const addLine = () => {
    setLines((prev) => [
      ...prev,
      {
        id: `nl-${Date.now()}-${prev.length}`,
        accountCode: accounts[0]?.code || '100.01',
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

  const handleAutoBalance = () => {
    if (Math.abs(totals.diff) < 0.01) return;
    const last = lines[lines.length - 1];
    if (!last) return;
    if (totals.diff > 0) {
      updateLine(last.id, {
        credit: String(((parseFloat(last.credit) || 0) + totals.diff).toFixed(2)),
        debit: '',
      });
    } else {
      updateLine(last.id, {
        debit: String(((parseFloat(last.debit) || 0) + Math.abs(totals.diff)).toFixed(2)),
        credit: '',
      });
    }
  };

  const applyTemplate = (tpl) => {
    if (tpl === 'market') {
      setType('Mahsup');
      setDescription('Market alışverişi (Kredi Kartı)');
      setLines([
        { id: 't1', accountCode: '770.01', description: 'Market gıda harcaması', debit: '', credit: '', dueDate: '', checkNo: '', checkBank: '' },
        { id: 't2', accountCode: '309.01', description: 'Kredi kartı ödemesi', debit: '', credit: '', dueDate: '', checkNo: '', checkBank: '' },
      ]);
    } else if (tpl === 'maas') {
      setType('Tahsil');
      setDescription('Aylık maaş tahsilatı');
      setLines([
        { id: 't1', accountCode: '102.01', description: 'Bankaya yatan maaş', debit: '', credit: '', dueDate: '', checkNo: '', checkBank: '' },
        { id: 't2', accountCode: '600.01', description: 'Maaş geliri', debit: '', credit: '', dueDate: '', checkNo: '', checkBank: '' },
      ]);
    } else if (tpl === 'kart') {
      setType('Tediye');
      setDescription('Kredi kartı borç ödemesi');
      setLines([
        { id: 't1', accountCode: '309.01', description: 'Kart ekstre kapatma', debit: '', credit: '', dueDate: '', checkNo: '', checkBank: '' },
        { id: 't2', accountCode: '102.01', description: 'Bankadan ödeme', debit: '', credit: '', dueDate: '', checkNo: '', checkBank: '' },
      ]);
    } else if (tpl === 'satis') {
      setType('Mahsup');
      setDescription('Vadeli satış faturası (+KDV)');
      setLines([
        { id: 't1', accountCode: '120.01', description: 'Müşteri fatura alacağı', debit: '', credit: '', dueDate: todayStr, checkNo: '', checkBank: '' },
        { id: 't2', accountCode: '600.02', description: 'Hizmet / satış geliri', debit: '', credit: '', dueDate: '', checkNo: '', checkBank: '' },
        { id: 't3', accountCode: '391.01', description: '%20 Hesaplanan KDV', debit: '', credit: '', dueDate: '', checkNo: '', checkBank: '' },
      ]);
    } else if (tpl === 'alis') {
      setType('Mahsup');
      setDescription('Vadeli alış faturası (+KDV)');
      setLines([
        { id: 't1', accountCode: '770.07', description: 'Mal / hizmet alımı', debit: '', credit: '', dueDate: '', checkNo: '', checkBank: '' },
        { id: 't2', accountCode: '191.01', description: '%20 İndirilecek KDV', debit: '', credit: '', dueDate: '', checkNo: '', checkBank: '' },
        { id: 't3', accountCode: '320.01', description: 'Satıcı vadeli borç', debit: '', credit: '', dueDate: todayStr, checkNo: '', checkBank: '' },
      ]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isBalanced) {
      showToast('Borç ve Alacak toplamları eşit ve sıfırdan büyük olmalıdır.', 'error');
      return;
    }
    const cleanLines = lines
      .map((l) => ({
        id: l.id,
        accountCode: l.accountCode,
        description: l.description.trim(),
        debit: Number((parseFloat(l.debit) || 0).toFixed(2)),
        credit: Number((parseFloat(l.credit) || 0).toFixed(2)),
        ...(l.dueDate ? { dueDate: l.dueDate } : {}),
        ...(l.checkNo ? { checkNo: l.checkNo.trim() } : {}),
        ...(l.checkBank ? { checkBank: l.checkBank.trim() } : {}),
      }))
      .filter((l) => l.debit > 0 || l.credit > 0);

    onSave({
      voucherNo: editingVoucher?.voucherNo || 0,
      date,
      type,
      description: description.trim() || `${type} Fişi`,
      lines: cleanLines,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 space-y-3.5">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-slate-900">
          {editingVoucher ? `Fiş #${editingVoucher.voucherNo} Düzenle` : 'Yeni Yevmiye Fişi'}
        </h2>
        <button
          type="button"
          onClick={onOpenQuickAccount}
          className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg"
        >
          + Hesap Ekle
        </button>
      </div>

      <div className="flex gap-1.5 overflow-x-auto pb-0.5">
        {[
          { id: 'market', label: 'Market (KK)' },
          { id: 'maas', label: 'Maaş' },
          { id: 'kart', label: 'Kart Öde' },
          { id: 'satis', label: 'Satış (120+391)' },
          { id: 'alis', label: 'Alış (320+191)' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => applyTemplate(t.id)}
            className="px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 text-[10px] font-bold text-slate-700 whitespace-nowrap shrink-0 hover:border-emerald-400"
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl p-3.5 border border-slate-200/80 space-y-2.5">
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-[10px] font-bold text-slate-400 mb-0.5">Fiş Tarihi</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-400 mb-0.5">Fiş Türü</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
            >
              <option value="Mahsup">Mahsup</option>
              <option value="Tahsil">Tahsil</option>
              <option value="Tediye">Tediye</option>
              <option value="Açılış">Açılış</option>
              <option value="Kapanış">Kapanış</option>
            </select>
          </div>
        </div>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Fiş genel açıklaması..."
          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
        />
      </div>

      <div className="space-y-2.5">
        {lines.map((line, idx) => {
          const firstDigit = (line.accountCode || '')[0];
          const needsDue = ['1', '2', '3', '4'].includes(firstDigit);
          const isCheck =
            (line.accountCode || '').startsWith('101') || (line.accountCode || '').startsWith('103');

          return (
            <div
              key={line.id}
              className="bg-white rounded-2xl p-3 border border-slate-200/90 space-y-2 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold text-slate-400">Satır #{idx + 1}</span>
                <button
                  type="button"
                  onClick={() => removeLine(line.id)}
                  className="text-slate-400 hover:text-rose-600 p-0.5"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <select
                value={line.accountCode}
                onChange={(e) => updateLine(line.id, { accountCode: e.target.value })}
                className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold font-mono"
              >
                {accounts.map((acc) => (
                  <option key={acc.code} value={acc.code}>
                    {acc.code} - {acc.name}
                  </option>
                ))}
              </select>

              <input
                type="text"
                value={line.description}
                onChange={(e) => updateLine(line.id, { description: e.target.value })}
                placeholder="Satır açıklaması (opsiyonel)"
                className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
              />

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[9px] font-bold text-emerald-600 mb-0.5">BORÇ (₺)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={line.debit}
                    onChange={(e) => updateLine(line.id, { debit: e.target.value, credit: '' })}
                    placeholder="0,00"
                    className="w-full px-2.5 py-2 bg-emerald-50/40 border border-emerald-200 rounded-xl text-xs font-extrabold tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-rose-600 mb-0.5">ALACAK (₺)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={line.credit}
                    onChange={(e) => updateLine(line.id, { credit: e.target.value, debit: '' })}
                    placeholder="0,00"
                    className="w-full px-2.5 py-2 bg-rose-50/40 border border-rose-200 rounded-xl text-xs font-extrabold tabular-nums"
                  />
                </div>
              </div>

              {needsDue && (
                <div className="pt-1.5 border-t border-slate-100 space-y-2">
                  <div className="flex items-center gap-2">
                    <label className="text-[10px] font-bold text-amber-700 shrink-0">Vade Tarihi:</label>
                    <input
                      type="date"
                      value={line.dueDate}
                      onChange={(e) => updateLine(line.id, { dueDate: e.target.value })}
                      className="flex-1 px-2 py-1 bg-amber-50/50 border border-amber-200 rounded-lg text-[11px] font-bold"
                    />
                  </div>
                  {isCheck && (
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={line.checkNo}
                        onChange={(e) => updateLine(line.id, { checkNo: e.target.value })}
                        placeholder="Çek Seri / No"
                        className="px-2 py-1.5 bg-cyan-50/50 border border-cyan-200 rounded-lg text-[11px] font-mono font-bold"
                      />
                      <input
                        type="text"
                        value={line.checkBank}
                        onChange={(e) => updateLine(line.id, { checkBank: e.target.value })}
                        placeholder="Banka / Keşideci"
                        className="px-2 py-1.5 bg-cyan-50/50 border border-cyan-200 rounded-lg text-[11px]"
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}

        <button
          type="button"
          onClick={addLine}
          className="w-full py-2.5 rounded-xl border border-dashed border-slate-300 text-slate-600 text-xs font-bold hover:border-emerald-400 hover:text-emerald-700 transition"
        >
          + Yeni Satır Ekle
        </button>
      </div>

      <div className="bg-slate-900 text-white rounded-2xl p-3.5 space-y-2.5">
        <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
          <div>
            <p className="text-slate-400 text-[9px]">Toplam Borç</p>
            <p className="font-bold text-emerald-400 tabular-nums">₺{formatCurrency(totals.debit)}</p>
          </div>
          <div>
            <p className="text-slate-400 text-[9px]">Toplam Alacak</p>
            <p className="font-bold text-rose-400 tabular-nums">₺{formatCurrency(totals.credit)}</p>
          </div>
          <div>
            <p className="text-slate-400 text-[9px]">Fark</p>
            <p
              className={`font-extrabold tabular-nums ${
                isBalanced ? 'text-emerald-400' : 'text-amber-300'
              }`}
            >
              ₺{formatCurrency(Math.abs(totals.diff))}
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          {!isBalanced && Math.abs(totals.diff) >= 0.01 && (
            <button
              type="button"
              onClick={handleAutoBalance}
              className="flex-1 py-2 rounded-xl bg-amber-400 text-slate-950 text-xs font-extrabold active:scale-95 transition"
            >
              Farkı Kapat
            </button>
          )}
          <button
            type="button"
            onClick={onCancel}
            className="px-3.5 py-2 rounded-xl bg-white/10 text-slate-200 text-xs font-bold"
          >
            İptal
          </button>
          <button
            type="submit"
            disabled={!isBalanced}
            className="flex-1 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-extrabold disabled:opacity-40 active:scale-95 transition"
          >
            {editingVoucher ? 'Güncelle' : 'Fişi Kaydet'}
          </button>
        </div>
      </div>
    </form>
  );
}

// ============================================================================
// 4. RAPORLAR EKRANI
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
  payroll,
  setPayroll,
  naceCatalog,
  onSyncNace,
  onImportNaceFile,
  onPostPayrollVoucher,
  onCreateMonthlyKdvVoucher,
  onCreatePeriodEndTransferVoucher,
  onCreateClosingVoucher,
  onCreateOpeningFromClosingVoucher,
  onImportMizanPaste,
  darkMode,
}) {
  const [mizanMode, setMizanMode] = useState('detail');
  const [bilancoSide, setBilancoSide] = useState('aktif');
  const [vadeFilter, setVadeFilter] = useState('tumu');

  const [showMizanPaste, setShowMizanPaste] = useState(false);
  const [pasteText, setPasteText] = useState('');
  const [pasteDate, setPasteDate] = useState(dateRange.start);
  const [pasteType, setPasteType] = useState('Açılış');

  const parsedMizanPaste = useMemo(() => {
    if (!pasteText.trim()) return [];
    const lines = pasteText.trim().split(/\r?\n/);
    const parseTrNum = (raw) => {
      if (!raw) return 0;
      let s = String(raw).trim().replace(/[₺\s]/g, '');
      if (s.includes(',') && s.includes('.')) {
        s = s.replace(/\./g, '').replace(',', '.');
      } else if (s.includes(',')) {
        s = s.replace(',', '.');
      }
      const n = parseFloat(s);
      return Number.isFinite(n) ? Math.abs(n) : 0;
    };

    const result = [];
    lines.forEach((ln) => {
      const cols = ln.split('\t').map((c) => c.trim());
      if (cols.length < 3) return;
      const code = cols[0];
      if (!/^\d{3}/.test(code)) return;
      const name = cols[1] || code;
      let debit = 0;
      let credit = 0;
      if (cols.length >= 6) {
        const bBal = parseTrNum(cols[4]);
        const cBal = parseTrNum(cols[5]);
        if (bBal > 0 || cBal > 0) {
          debit = bBal;
          credit = cBal;
        } else {
          debit = parseTrNum(cols[2]);
          credit = parseTrNum(cols[3]);
        }
      } else {
        debit = parseTrNum(cols[2]);
        credit = parseTrNum(cols[3] || '0');
      }
      if (debit > 0 || credit > 0) {
        result.push({ code, name, debit, credit });
      }
    });
    return result;
  }, [pasteText]);

  const tabs = [
    { id: 'mizan', label: 'Mizan' },
    { id: 'muavin', label: 'Muavin' },
    { id: 'bilanco', label: 'Bilanço' },
    { id: 'gelir', label: 'Gelir Tab.' },
    { id: 'nakit', label: 'Nakit Akış' },
    { id: 'cari', label: 'Cari Hesap' },
    { id: 'vade', label: 'Vade Takip' },
    { id: 'cek', label: 'Çek Takip' },
    { id: 'grafik', label: 'Grafikler' },
    { id: 'analiz', label: 'Mali Analiz' },
    { id: 'stok', label: 'Stok & Üretim' },
    { id: 'bordro', label: 'Bordro' },
    { id: 'donem', label: 'Dönem Sonu' },
  ];

  const muavinRows = useMemo(() => {
    const list = [];
    let running = 0;
    const isDebitNature =
      selectedMuavinCode.startsWith('1') ||
      selectedMuavinCode.startsWith('2') ||
      selectedMuavinCode.startsWith('7') ||
      selectedMuavinCode.startsWith('62') ||
      selectedMuavinCode.startsWith('63') ||
      selectedMuavinCode.startsWith('66');

    [...vouchers]
      .filter((v) => v.date >= dateRange.start && v.date <= dateRange.end)
      .sort((a, b) => a.date.localeCompare(b.date) || (a.voucherNo || 0) - (b.voucherNo || 0))
      .forEach((v) => {
        (v.lines || []).forEach((l) => {
          if (
            l.accountCode === selectedMuavinCode ||
            l.accountCode.startsWith(selectedMuavinCode + '.')
          ) {
            const d = Number(l.debit) || 0;
            const c = Number(l.credit) || 0;
            running += isDebitNature ? d - c : c - d;
            list.push({
              id: `${v.id}-${l.id}`,
              date: v.date,
              voucherNo: v.voucherNo,
              description: l.description || v.description,
              debit: d,
              credit: c,
              balance: running,
            });
          }
        });
      });
    return list;
  }, [vouchers, dateRange, selectedMuavinCode]);

  const mizanData = mizanMode === 'detail' ? engine.mizanDetail : engine.mizanMain;
  const mizanTotals = useMemo(() => {
    return mizanData.reduce(
      (acc, r) => {
        acc.debit += r.debit;
        acc.credit += r.credit;
        acc.debitBalance += r.debitBalance;
        acc.creditBalance += r.creditBalance;
        return acc;
      },
      { debit: 0, credit: 0, debitBalance: 0, creditBalance: 0 }
    );
  }, [mizanData]);

  const buildCurrentReportPayload = () => {
    const periodText = `${dateRange.start} / ${dateRange.end}`;

    if (subTab === 'mizan') {
      return {
        title: `Mizan Raporu (${mizanMode === 'detail' ? 'Muavin Detay' : 'Ana Hesap'})`,
        companyName,
        periodText,
        summaryCards: [
          { label: 'Borç Toplamı', value: `₺${formatCurrency(mizanTotals.debit)}` },
          { label: 'Alacak Toplamı', value: `₺${formatCurrency(mizanTotals.credit)}` },
          { label: 'Bakiye Toplamı', value: `₺${formatCurrency(mizanTotals.debitBalance)}` },
        ],
        headers: [
          { label: 'Kod' },
          { label: 'Hesap Adı' },
          { label: 'Borç Top.', align: 'right' },
          { label: 'Alacak Top.', align: 'right' },
          { label: 'Borç Bak.', align: 'right' },
          { label: 'Alacak Bak.', align: 'right' },
        ],
        rows: mizanData.map((r) => [
          r.code,
          r.name,
          formatCurrency(r.debit),
          formatCurrency(r.credit),
          formatCurrency(r.debitBalance),
          formatCurrency(r.creditBalance),
        ]),
        footerRow: [
          'TOPLAM',
          `${mizanData.length} Hesap`,
          formatCurrency(mizanTotals.debit),
          formatCurrency(mizanTotals.credit),
          formatCurrency(mizanTotals.debitBalance),
          formatCurrency(mizanTotals.creditBalance),
        ],
      };
    }

    if (subTab === 'muavin') {
      const sumD = muavinRows.reduce((s, r) => s + r.debit, 0);
      const sumC = muavinRows.reduce((s, r) => s + r.credit, 0);
      const lastBal = muavinRows.length ? muavinRows[muavinRows.length - 1].balance : 0;
      return {
        title: `Muavin Ekstresi: ${selectedMuavinCode} - ${accountMap[selectedMuavinCode]?.name || ''}`,
        companyName,
        periodText,
        summaryCards: [
          { label: 'Borç Toplamı', value: `₺${formatCurrency(sumD)}` },
          { label: 'Alacak Toplamı', value: `₺${formatCurrency(sumC)}` },
          { label: 'Son Bakiye', value: `₺${formatCurrency(lastBal)}` },
        ],
        headers: [
          { label: 'Tarih' },
          { label: 'Fiş' },
          { label: 'Açıklama' },
          { label: 'Borç', align: 'right' },
          { label: 'Alacak', align: 'right' },
          { label: 'Bakiye', align: 'right' },
        ],
        rows: muavinRows.map((r) => [
          r.date,
          `#${r.voucherNo}`,
          r.description,
          formatCurrency(r.debit),
          formatCurrency(r.credit),
          formatCurrency(r.balance),
        ]),
        footerRow: ['TOPLAM', '', `${muavinRows.length} Hareket`, formatCurrency(sumD), formatCurrency(sumC), formatCurrency(lastBal)],
      };
    }

    if (subTab === 'bilanco') {
      const bs = engine.balanceSheet;
      const rows = [];
      ['1', '2', '3', '4', '5'].forEach((g) => {
        rows.push({ _section: true, _cells: [getGroupTitle(g), formatCurrency(bs.totals[g])] });
        (bs.groups[g] || []).forEach((item) => {
          rows.push([`${item.code} - ${item.name}`, formatCurrency(item.amount)]);
        });
      });
      return {
        title: 'Bilanço Tablosu',
        companyName,
        periodText: `${dateRange.end} itibarıyla`,
        summaryCards: [
          { label: 'Toplam Aktif', value: `₺${formatCurrency(bs.totalAssets)}` },
          { label: 'Toplam Pasif', value: `₺${formatCurrency(bs.totalLiabilitiesAndEquity)}` },
          { label: 'Öz Kaynaklar', value: `₺${formatCurrency(bs.netWorth)}` },
        ],
        headers: [{ label: 'Bilanço Kalemi' }, { label: 'Tutar (₺)', align: 'right' }],
        rows,
        footerRow: ['AKTİF / PASİF TOPLAMI', formatCurrency(bs.totalAssets)],
      };
    }

    if (subTab === 'gelir') {
      const inc = engine.incomeStatement;
      const rows = [
        { _section: true, _cells: ['GELİRLER (6xx)', formatCurrency(inc.totalRevenue)] },
        ...inc.revenues.map((r) => [`${r.code} - ${r.name}`, formatCurrency(r.amount)]),
        { _section: true, _cells: ['FAALİYET / YAŞAM GİDERLERİ (-)', formatCurrency(-inc.totalOperatingExp)] },
        ...inc.operatingExpenses.map((r) => [`${r.code} - ${r.name}`, formatCurrency(-r.amount)]),
        { _section: true, _cells: ['FİNANSMAN GİDERLERİ (-)', formatCurrency(-inc.totalFinanceExp)] },
        ...inc.financeExpenses.map((r) => [`${r.code} - ${r.name}`, formatCurrency(-r.amount)]),
      ];
      return {
        title: 'Gelir Tablosu',
        companyName,
        periodText,
        summaryCards: [
          { label: 'Toplam Gelir', value: `₺${formatCurrency(inc.totalRevenue)}` },
          { label: 'Toplam Gider', value: `₺${formatCurrency(inc.totalOperatingExp + inc.totalFinanceExp)}` },
          { label: 'Dönem Net Kârı', value: `₺${formatCurrency(inc.netProfit)}` },
        ],
        headers: [{ label: 'Kalem' }, { label: 'Tutar (₺)', align: 'right' }],
        rows,
        footerRow: ['DÖNEM NET KÂRI / ZARARI', formatCurrency(inc.netProfit)],
      };
    }

    if (subTab === 'nakit') {
      const cf = engine.cashFlow;
      const fc = engine.cashFlowForecast;
      const rows = [
        { _section: true, _cells: ['İŞLETME / GÜNLÜK YAŞAM NAKİT AKIŞI', formatCurrency(cf.operatingTotal)] },
        ...cf.operatingList.map((r) => [`${r.code} - ${r.name}`, formatCurrency(r.amount)]),
        { _section: true, _cells: ['YATIRIM NAKİT AKIŞI', formatCurrency(cf.investingTotal)] },
        ...cf.investingList.map((r) => [`${r.code} - ${r.name}`, formatCurrency(r.amount)]),
        { _section: true, _cells: ['FİNANSMAN NAKİT AKIŞI', formatCurrency(cf.financingTotal)] },
        ...cf.financingList.map((r) => [`${r.code} - ${r.name}`, formatCurrency(r.amount)]),
        { _section: true, _cells: ['CASH FLOW FORECAST (BEKLEYEN ÇEK & VADE PROJEKSİYONU)', formatCurrency(fc.fullProjectedCash)] },
        ['Mevcut Gerçekleşen Nakit (100 + 102)', formatCurrency(fc.currentCash)],
        ['(+) 101 Alınan Çekler (Tahsil Edilecek)', formatCurrency(fc.portfoyCekTotal)],
        ['(-) 103 Verilen Çekler (Ödenecek)', formatCurrency(-fc.verilenCekTotal)],
        ['= Çek Sonrası Serbest Nakit', formatCurrency(fc.netCashAfterChecks)],
        ['(+) 120 Alıcılar (Bekleyen Alacaklar)', formatCurrency(fc.totalAlicilar)],
        ['(-) 320 Satıcılar (Bekleyen Borçlar)', formatCurrency(-fc.totalSaticilar)],
        ['(-) 309 Kredi Kartı Borçları', formatCurrency(-fc.currentCardDebt)],
      ];
      return {
        title: 'Nakit Akış Tablosu & Cash Flow Forecast',
        companyName,
        periodText,
        summaryCards: [
          { label: 'Dönem Sonu Nakit', value: `₺${formatCurrency(cf.closingCash)}` },
          { label: 'Çek Sonrası Nakit', value: `₺${formatCurrency(fc.netCashAfterChecks)}` },
          { label: 'Tam Projeksiyon', value: `₺${formatCurrency(fc.fullProjectedCash)}` },
        ],
        headers: [{ label: 'Nakit Akış / Forecast Kalemi' }, { label: 'Tutar (₺)', align: 'right' }],
        rows,
        footerRow: ['TAHMİNİ SERBEST NAKİT (FORECAST)', formatCurrency(fc.fullProjectedCash)],
      };
    }

    if (subTab === 'cari') {
      const c = engine.cariSummary;
      const rows = [
        { _section: true, _cells: ['120 ALICILAR (MÜŞTERİLER)', '', formatCurrency(c.totalAlicilar)] },
        ...c.alicilar.map((x) => [x.code, x.name, formatCurrency(x.balance)]),
        { _section: true, _cells: ['320 SATICILAR (TEDARİKÇİLER)', '', formatCurrency(c.totalSaticilar)] },
        ...c.saticilar.map((x) => [x.code, x.name, formatCurrency(x.balance)]),
      ];
      return {
        title: 'Cari Hesaplar Raporu (120 & 320)',
        companyName,
        periodText,
        headers: [{ label: 'Kod' }, { label: 'Cari Ünvan' }, { label: 'Bakiye (₺)', align: 'right' }],
        rows,
      };
    }

    if (subTab === 'vade') {
      return {
        title: 'Vade Takip Listesi',
        companyName,
        periodText,
        headers: [
          { label: 'Vade' },
          { label: 'Hesap' },
          { label: 'Açıklama' },
          { label: 'Tutar (₺)', align: 'right' },
        ],
        rows: engine.dueItems.map((d) => [
          d.dueDate,
          `${d.accountCode} ${d.accountName}`,
          d.description,
          formatCurrency(d.amount),
        ]),
      };
    }

    if (subTab === 'cek') {
      return {
        title: 'Çek Takip Raporu (101 & 103)',
        companyName,
        periodText,
        headers: [
          { label: 'Tür' },
          { label: 'Vade' },
          { label: 'Çek No / Banka' },
          { label: 'Tutar (₺)', align: 'right' },
        ],
        rows: engine.checkSummary.items.map((c) => [
          c.checkType === 'alinan' ? '101 Alınan' : '103 Verilen',
          c.dueDate || '-',
          `${c.checkNo} (${c.checkBank})`,
          formatCurrency(c.amount),
        ]),
      };
    }

    return {
      title: `Defterify Raporu (${subTab.toUpperCase()})`,
      companyName,
      periodText,
      headers: [{ label: 'Hesap' }, { label: 'Borç', align: 'right' }, { label: 'Alacak', align: 'right' }],
      rows: mizanData.map((r) => [`${r.code} - ${r.name}`, formatCurrency(r.debit), formatCurrency(r.credit)]),
    };
  };

  const handleDownloadMuavinCsv = () => {
    const csvRows = [
      ['Tarih', 'Fiş No', 'Açıklama', 'Borç', 'Alacak', 'Bakiye'],
      ...muavinRows.map((r) => [
        r.date,
        `#${r.voucherNo}`,
        `"${(r.description || '').replace(/"/g, '""')}"`,
        r.debit.toFixed(2),
        r.credit.toFixed(2),
        r.balance.toFixed(2),
      ]),
    ];
    const blob = new Blob(['\uFEFF' + csvRows.map((x) => x.join(';')).join('\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `muavin-${selectedMuavinCode}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`${selectedMuavinCode} Muavin CSV indirildi.`);
  };

  const filteredDueItems = useMemo(() => {
    if (vadeFilter === 'tumu') return engine.dueItems;
    if (vadeFilter === 'gecikmis') return engine.dueItems.filter((d) => d.status === 'gecikmis');
    if (vadeFilter === 'yaklasan')
      return engine.dueItems.filter((d) => d.status === 'bugun' || d.status === 'yaklasan');
    return engine.dueItems.filter((d) => d.status === 'ileri');
  }, [engine.dueItems, vadeFilter]);

  return (
    <div className="p-4 space-y-3.5">
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setSubTab(t.id)}
            className={`px-3 py-1.5 rounded-xl text-[11px] font-bold whitespace-nowrap transition shrink-0 ${
              subTab === t.id
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-600'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl p-2.5 border border-slate-200/80 grid grid-cols-2 gap-2">
        <div>
          <label className="block text-[9px] font-bold text-slate-400 mb-0.5">Başlangıç</label>
          <input
            type="date"
            value={dateRange.start}
            onChange={(e) => setDateRange((p) => ({ ...p, start: e.target.value }))}
            className="w-full px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg text-[11px] font-bold"
          />
        </div>
        <div>
          <label className="block text-[9px] font-bold text-slate-400 mb-0.5">Bitiş</label>
          <input
            type="date"
            value={dateRange.end}
            onChange={(e) => setDateRange((p) => ({ ...p, end: e.target.value }))}
            className="w-full px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg text-[11px] font-bold"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        <button
          onClick={() => onOpenPrintPreview(buildCurrentReportPayload(), `rapor-${subTab}`)}
          className="py-2 px-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-[11px] font-bold flex items-center justify-center gap-1 shadow-sm"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>Çıktı Al</span>
        </button>
        <button
          onClick={() => generateAndDownloadPdf(buildCurrentReportPayload(), `rapor-${subTab}`, showToast)}
          className="py-2 px-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-[11px] font-bold flex items-center justify-center gap-1 shadow-sm"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>PDF Oluştur</span>
        </button>
        <button
          onClick={() => exportTableToExcel(buildCurrentReportPayload(), `rapor-${subTab}`, showToast)}
          className="py-2 px-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold flex items-center justify-center gap-1 shadow-sm"
        >
          <FileSpreadsheet className="w-3.5 h-3.5" />
          <span>Excel (.xls)</span>
        </button>
      </div>

      {subTab === 'mizan' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex bg-slate-200/70 p-0.5 rounded-xl">
              <button
                onClick={() => setMizanMode('detail')}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold ${
                  mizanMode === 'detail' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                Muavin Detay
              </button>
              <button
                onClick={() => setMizanMode('main')}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold ${
                  mizanMode === 'main' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                Ana Hesap (3 Hane)
              </button>
            </div>
            <button
              onClick={() => setShowMizanPaste((p) => !p)}
              className="px-2.5 py-1.5 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 text-[10px] font-bold"
            >
              Excel Mizan Yapıştır
            </button>
          </div>

          {showMizanPaste && (
            <div className="bg-white rounded-2xl p-3.5 border border-indigo-200 space-y-2.5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-indigo-950">Excel'den Mizan / Açılış Fişi Yapıştır</p>
                <button onClick={() => setShowMizanPaste(false)} className="text-slate-400">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[10px] text-slate-500">
                Excel'den 4 veya 6 sütunlu (Kod, Hesap Adı, Borç, Alacak...) mizanı kopyalayıp aşağıya yapıştırın.
              </p>
              <textarea
                rows={4}
                value={pasteText}
                onChange={(e) => setPasteText(e.target.value)}
                placeholder={'100.01\tTL Kasa\t15000\t0\n500.01\tSermaye\t0\t15000'}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-[11px] font-mono"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="date"
                  value={pasteDate}
                  onChange={(e) => setPasteDate(e.target.value)}
                  className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold"
                />
                <select
                  value={pasteType}
                  onChange={(e) => setPasteType(e.target.value)}
                  className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold"
                >
                  <option value="Açılış">Açılış Fişi Oluştur</option>
                  <option value="Mahsup">Mizan Fişi (Mahsup)</option>
                </select>
              </div>
              {parsedMizanPaste.length > 0 && (
                <div className="text-[10px] bg-indigo-50 text-indigo-900 p-2 rounded-xl flex justify-between font-bold">
                  <span>{parsedMizanPaste.length} hesap okundu</span>
                  <span>
                    B: ₺{formatCurrency(parsedMizanPaste.reduce((s, x) => s + x.debit, 0))} / A: ₺
                    {formatCurrency(parsedMizanPaste.reduce((s, x) => s + x.credit, 0))}
                  </span>
                </div>
              )}
              <button
                onClick={() => {
                  if (
                    onImportMizanPaste &&
                    onImportMizanPaste({
                      rows: parsedMizanPaste,
                      voucherDate: pasteDate,
                      voucherType: pasteType,
                      description: `Excel Mizan Aktarımı (${pasteType})`,
                    })
                  ) {
                    setPasteText('');
                    setShowMizanPaste(false);
                  }
                }}
                className="w-full py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold"
              >
                Deftere Aktar ({pasteType})
              </button>
            </div>
          )}

          <div className="bg-white rounded-2xl border border-slate-200/80 divide-y divide-slate-100 overflow-hidden">
            {mizanData.length === 0 ? (
              <p className="p-6 text-center text-xs text-slate-400">Bu tarih aralığında hareket yok.</p>
            ) : (
              mizanData.map((row) => (
                <div
                  key={row.code}
                  onClick={() => onOpenMuavin(row.code)}
                  className="p-3 hover:bg-slate-50 cursor-pointer space-y-1"
                >
                  <div className="flex justify-between items-center text-xs">
                    <div className="min-w-0 pr-2">
                      <span className="font-mono font-bold text-indigo-700 mr-1.5">{row.code}</span>
                      <span className="font-semibold text-slate-800">{row.name}</span>
                    </div>
                    <span
                      className={`font-extrabold tabular-nums shrink-0 ${
                        row.debitBalance > 0 ? 'text-emerald-700' : 'text-rose-600'
                      }`}
                    >
                      {row.debitBalance > 0
                        ? `B: ₺${formatCurrency(row.debitBalance)}`
                        : row.creditBalance > 0
                        ? `A: ₺${formatCurrency(row.creditBalance)}`
                        : '₺0,00'}
                    </span>
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-400 tabular-nums">
                    <span>Borç Top: ₺{formatCurrency(row.debit)}</span>
                    <span>Alacak Top: ₺{formatCurrency(row.credit)}</span>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="bg-slate-900 text-white rounded-2xl p-3.5 text-xs space-y-1">
            <div className="flex justify-between">
              <span className="text-slate-400">Toplam Borç / Alacak:</span>
              <span className="font-bold tabular-nums">
                ₺{formatCurrency(mizanTotals.debit)} / ₺{formatCurrency(mizanTotals.credit)}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Mizan Dengesi:</span>
              <span className="text-emerald-400 font-extrabold">
                {Math.abs(mizanTotals.debit - mizanTotals.credit) < 0.01 ? 'DENK ✓' : 'FARK VAR!'}
              </span>
            </div>
          </div>
        </div>
      )}

      {subTab === 'muavin' && (
        <div className="space-y-3">
          <div className="flex gap-2">
            <select
              value={selectedMuavinCode}
              onChange={(e) => setSelectedMuavinCode(e.target.value)}
              className="flex-1 px-2.5 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold font-mono"
            >
              {accounts.map((a) => (
                <option key={a.code} value={a.code}>
                  {a.code} - {a.name}
                </option>
              ))}
            </select>
            <button
              onClick={handleDownloadMuavinCsv}
              className="px-3 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold shrink-0"
            >
              CSV
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 divide-y divide-slate-100 overflow-hidden">
            {muavinRows.length === 0 ? (
              <p className="p-6 text-center text-xs text-slate-400">Bu hesapta hareket bulunmuyor.</p>
            ) : (
              muavinRows.map((r) => (
                <div key={r.id} className="p-3 space-y-1 text-xs">
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span className="font-mono">
                      {r.date} • Fiş #{r.voucherNo}
                    </span>
                    <span className="font-bold text-slate-700 tabular-nums">
                      Bak: ₺{formatCurrency(r.balance)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center gap-2">
                    <span className="text-slate-800 truncate">{r.description}</span>
                    <span
                      className={`font-bold tabular-nums shrink-0 ${
                        r.debit > 0 ? 'text-emerald-700' : 'text-rose-600'
                      }`}
                    >
                      {r.debit > 0 ? `+₺${formatCurrency(r.debit)}` : `-₺${formatCurrency(r.credit)}`}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {subTab === 'bilanco' && (
        <div className="space-y-3">
          <div className="bg-slate-900 text-white rounded-2xl p-3.5 grid grid-cols-3 gap-2 text-center">
            <div>
              <p className="text-[9px] text-slate-400">Toplam Aktif</p>
              <p className="text-xs font-extrabold text-emerald-400 tabular-nums">
                ₺{formatCurrency(engine.balanceSheet.totalAssets)}
              </p>
            </div>
            <div>
              <p className="text-[9px] text-slate-400">Toplam Pasif</p>
              <p className="text-xs font-extrabold text-indigo-300 tabular-nums">
                ₺{formatCurrency(engine.balanceSheet.totalLiabilitiesAndEquity)}
              </p>
            </div>
            <div>
              <p className="text-[9px] text-slate-400">Denge</p>
              <p className="text-xs font-extrabold text-amber-300">
                {Math.abs(
                  engine.balanceSheet.totalAssets - engine.balanceSheet.totalLiabilitiesAndEquity
                ) < 0.01
                  ? 'DENK ✓'
                  : 'FARK'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1.5 bg-slate-200/70 p-1 rounded-xl">
            <button
              onClick={() => setBilancoSide('aktif')}
              className={`py-1.5 rounded-lg text-xs font-bold ${
                bilancoSide === 'aktif' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Aktif (Varlıklar)
            </button>
            <button
              onClick={() => setBilancoSide('pasif')}
              className={`py-1.5 rounded-lg text-xs font-bold ${
                bilancoSide === 'pasif' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Pasif (Kaynaklar)
            </button>
          </div>

          {(bilancoSide === 'aktif' ? ['1', '2'] : ['3', '4', '5']).map((g) => (
            <div key={g} className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
              <div className="bg-slate-50 px-3.5 py-2.5 flex justify-between items-center border-b border-slate-100">
                <span className="text-xs font-bold text-slate-800">{getGroupTitle(g)}</span>
                <span className="text-xs font-extrabold text-slate-900 tabular-nums">
                  ₺{formatCurrency(engine.balanceSheet.totals[g])}
                </span>
              </div>
              <div className="divide-y divide-slate-100">
                {(engine.balanceSheet.groups[g] || []).length === 0 ? (
                  <p className="p-3 text-[11px] text-slate-400 text-center">Kayıt yok</p>
                ) : (
                  engine.balanceSheet.groups[g].map((item) => (
                    <div
                      key={item.code}
                      onClick={() => !item.isDynamic && onOpenMuavin(item.code)}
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
          ))}
        </div>
      )}

      {subTab === 'gelir' && (
        <div className="space-y-3">
          <div className="bg-slate-900 text-white rounded-2xl p-4 flex justify-between items-center">
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-bold">Dönem Net Kârı / Tasarruf</p>
              <p
                className={`text-xl font-extrabold tabular-nums mt-0.5 ${
                  engine.incomeStatement.netProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                ₺{formatCurrency(engine.incomeStatement.netProfit)}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-slate-400">Tasarruf Oranı</p>
              <p className="text-sm font-extrabold text-amber-300">
                %
                {engine.incomeStatement.totalRevenue > 0
                  ? ((engine.incomeStatement.netProfit / engine.incomeStatement.totalRevenue) * 100).toFixed(1)
                  : '0.0'}
              </p>
            </div>
          </div>

          <IncomeSection
            title="Gelirler (6xx)"
            total={engine.incomeStatement.totalRevenue}
            items={engine.incomeStatement.revenues}
            positive
            onSelect={onOpenMuavin}
          />
          <IncomeSection
            title="Faaliyet ve Yaşam Giderleri (7xx / 62x-63x)"
            total={engine.incomeStatement.totalOperatingExp}
            items={engine.incomeStatement.operatingExpenses}
            positive={false}
            onSelect={onOpenMuavin}
          />
          <IncomeSection
            title="Finansman Giderleri (780 / 660)"
            total={engine.incomeStatement.totalFinanceExp}
            items={engine.incomeStatement.financeExpenses}
            positive={false}
            onSelect={onOpenMuavin}
          />
        </div>
      )}

      {subTab === 'nakit' && (
        <div className="space-y-3">
          <div className="bg-slate-900 text-white rounded-2xl p-3.5 grid grid-cols-3 gap-2 text-center">
            <div>
              <p className="text-[9px] text-slate-400">Dönem Başı</p>
              <p className="text-xs font-bold tabular-nums">₺{formatCurrency(engine.cashFlow.openingCash)}</p>
            </div>
            <div>
              <p className="text-[9px] text-slate-400">Net Değişim</p>
              <p
                className={`text-xs font-bold tabular-nums ${
                  engine.cashFlow.netCashChange >= 0 ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                ₺{formatCurrency(engine.cashFlow.netCashChange)}
              </p>
            </div>
            <div>
              <p className="text-[9px] text-slate-400">Dönem Sonu</p>
              <p className="text-xs font-extrabold text-amber-300 tabular-nums">
                ₺{formatCurrency(engine.cashFlow.closingCash)}
              </p>
            </div>
          </div>

          <CashFlowSection
            title="Günlük Yaşam / İşletme Nakit Akışı"
            total={engine.cashFlow.operatingTotal}
            items={engine.cashFlow.operatingList}
            onSelect={onOpenMuavin}
          />
          <CashFlowSection
            title="Yatırım Nakit Akışı (11x / 2xx)"
            total={engine.cashFlow.investingTotal}
            items={engine.cashFlow.investingList}
            onSelect={onOpenMuavin}
          />
          <CashFlowSection
            title="Finansman Nakit Akışı (300 / 4xx / 5xx)"
            total={engine.cashFlow.financingTotal}
            items={engine.cashFlow.financingList}
            onSelect={onOpenMuavin}
          />

          <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-900 text-white rounded-2xl p-4 space-y-3 border border-indigo-500/30 shadow-md">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center shrink-0">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-white">Cash Flow Forecast (Nakit Projeksiyonu)</p>
                  <p className="text-[10px] text-indigo-200/80">Bekleyen çek, cari ve kredi kartı dahil</p>
                </div>
              </div>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                  engine.cashFlowForecast.netCashAfterChecks >= 0
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : 'bg-rose-500/25 text-rose-300'
                }`}
              >
                {engine.cashFlowForecast.netCashAfterChecks >= 0 ? 'Nakit Yeterli' : 'Nakit Açığı!'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-center">
              <div className="bg-white/5 rounded-xl p-2.5 border border-white/10">
                <p className="text-[9px] text-slate-300">Çek Sonrası Serbest Nakit</p>
                <p
                  className={`text-sm font-extrabold tabular-nums mt-0.5 ${
                    engine.cashFlowForecast.netCashAfterChecks >= 0 ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  ₺{formatCurrency(engine.cashFlowForecast.netCashAfterChecks)}
                </p>
              </div>
              <div className="bg-white/5 rounded-xl p-2.5 border border-white/10">
                <p className="text-[9px] text-slate-300">Tam Projeksiyon (Cari+KK)</p>
                <p
                  className={`text-sm font-extrabold tabular-nums mt-0.5 ${
                    engine.cashFlowForecast.fullProjectedCash >= 0 ? 'text-amber-300' : 'text-rose-400'
                  }`}
                >
                  ₺{formatCurrency(engine.cashFlowForecast.fullProjectedCash)}
                </p>
              </div>
            </div>

            <div className="bg-white/5 rounded-xl p-3 space-y-1.5 text-[11px] divide-y divide-white/10">
              <div className="flex justify-between pt-0.5">
                <span className="text-slate-300">Mevcut Nakit (100 + 102)</span>
                <span className="font-bold tabular-nums">₺{formatCurrency(engine.cashFlowForecast.currentCash)}</span>
              </div>
              <div
                onClick={() => onOpenMuavin('101')}
                className="flex justify-between pt-1.5 cursor-pointer hover:text-emerald-300"
              >
                <span className="text-emerald-300">(+) 101 Alınan Çekler</span>
                <span className="font-bold text-emerald-400 tabular-nums">
                  +₺{formatCurrency(engine.cashFlowForecast.portfoyCekTotal)}
                </span>
              </div>
              <div
                onClick={() => onOpenMuavin('103')}
                className="flex justify-between pt-1.5 cursor-pointer hover:text-rose-300"
              >
                <span className="text-rose-300">(-) 103 Verilen Çekler (Ödenecek)</span>
                <span className="font-bold text-rose-400 tabular-nums">
                  -₺{formatCurrency(engine.cashFlowForecast.verilenCekTotal)}
                </span>
              </div>
              <div
                onClick={() => onOpenMuavin('120')}
                className="flex justify-between pt-1.5 cursor-pointer hover:text-emerald-300"
              >
                <span className="text-slate-300">(+) 120 Alıcılar (Cari Alacak)</span>
                <span className="font-semibold text-emerald-300 tabular-nums">
                  +₺{formatCurrency(engine.cashFlowForecast.totalAlicilar)}
                </span>
              </div>
              <div
                onClick={() => onOpenMuavin('320')}
                className="flex justify-between pt-1.5 cursor-pointer hover:text-rose-300"
              >
                <span className="text-slate-300">(-) 320 Satıcılar (Cari Borç)</span>
                <span className="font-semibold text-rose-300 tabular-nums">
                  -₺{formatCurrency(engine.cashFlowForecast.totalSaticilar)}
                </span>
              </div>
              <div
                onClick={() => onOpenMuavin('309')}
                className="flex justify-between pt-1.5 cursor-pointer hover:text-rose-300"
              >
                <span className="text-slate-300">(-) 309 Kredi Kartı Borcu</span>
                <span className="font-semibold text-rose-300 tabular-nums">
                  -₺{formatCurrency(engine.cashFlowForecast.currentCardDebt)}
                </span>
              </div>
            </div>
          </div>

          {engine.cashFlowForecast.timeline.length > 0 && (
            <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
              <div className="bg-slate-50 px-3.5 py-2.5 flex justify-between items-center border-b border-slate-100">
                <span className="text-xs font-bold text-slate-800">
                  Bekleyen Çek & Vade Zaman Çizelgesi
                </span>
                <span className="text-[10px] font-bold text-indigo-600">
                  {engine.cashFlowForecast.timeline.length} Kalem
                </span>
              </div>
              <div className="divide-y divide-slate-100">
                {engine.cashFlowForecast.timeline.map((ev) => (
                  <div
                    key={ev.id}
                    onClick={() => onOpenMuavin(ev.accountCode)}
                    className="px-3.5 py-2.5 space-y-1 cursor-pointer hover:bg-slate-50"
                  >
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="font-mono font-bold text-slate-500">
                        {ev.dueDate}
                        {ev.checkNo ? ` • Çek: ${ev.checkNo}` : ''}
                      </span>
                      <span
                        className={`font-bold tabular-nums ${
                          ev.projectedCash >= 0 ? 'text-slate-600' : 'text-rose-600'
                        }`}
                      >
                        Tahmini Nakit: ₺{formatCurrency(ev.projectedCash)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center gap-2 text-xs">
                      <span className="text-slate-800 font-semibold truncate">
                        <span className="font-mono text-indigo-700 mr-1">{ev.accountCode}</span>
                        {ev.description || ev.accountName}
                      </span>
                      <span
                        className={`font-extrabold tabular-nums shrink-0 ${
                          ev.amount >= 0 ? 'text-emerald-700' : 'text-rose-600'
                        }`}
                      >
                        {ev.amount >= 0 ? '+' : ''}₺{formatCurrency(ev.amount)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {subTab === 'cari' && (
        <div className="space-y-3">
          <div className="bg-slate-900 text-white rounded-2xl p-3.5 grid grid-cols-2 gap-2 text-center">
            <div>
              <p className="text-[9px] text-slate-400">120 Alıcılar (Alacak)</p>
              <p className="text-sm font-extrabold text-emerald-400 tabular-nums">
                ₺{formatCurrency(engine.cariSummary.totalAlicilar)}
              </p>
            </div>
            <div>
              <p className="text-[9px] text-slate-400">320 Satıcılar (Borç)</p>
              <p className="text-sm font-extrabold text-rose-400 tabular-nums">
                ₺{formatCurrency(engine.cariSummary.totalSaticilar)}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
            <div className="bg-slate-50 px-3.5 py-2.5 flex justify-between items-center border-b border-slate-100">
              <span className="text-xs font-bold text-slate-800">120 Alıcılar (Müşteriler)</span>
              <span className="text-xs font-extrabold text-emerald-700 tabular-nums">
                ₺{formatCurrency(engine.cariSummary.totalAlicilar)}
              </span>
            </div>
            <div className="divide-y divide-slate-100">
              {engine.cariSummary.alicilar.length === 0 ? (
                <p className="p-4 text-center text-xs text-slate-400">Kayıtlı alıcı hareketi yok.</p>
              ) : (
                engine.cariSummary.alicilar.map((c) => (
                  <div
                    key={c.code}
                    onClick={() => onOpenMuavin(c.code)}
                    className="p-3 flex justify-between items-center text-xs cursor-pointer hover:bg-slate-50"
                  >
                    <div>
                      <span className="font-mono font-bold text-indigo-700 mr-1.5">{c.code}</span>
                      <span className="font-semibold text-slate-800">{c.name}</span>
                    </div>
                    <span className="font-extrabold text-emerald-700 tabular-nums">
                      ₺{formatCurrency(c.balance)}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
            <div className="bg-slate-50 px-3.5 py-2.5 flex justify-between items-center border-b border-slate-100">
              <span className="text-xs font-bold text-slate-800">320 Satıcılar (Tedarikçiler)</span>
              <span className="text-xs font-extrabold text-rose-600 tabular-nums">
                ₺{formatCurrency(engine.cariSummary.totalSaticilar)}
              </span>
            </div>
            <div className="divide-y divide-slate-100">
              {engine.cariSummary.saticilar.length === 0 ? (
                <p className="p-4 text-center text-xs text-slate-400">Kayıtlı satıcı hareketi yok.</p>
              ) : (
                engine.cariSummary.saticilar.map((c) => (
                  <div
                    key={c.code}
                    onClick={() => onOpenMuavin(c.code)}
                    className="p-3 flex justify-between items-center text-xs cursor-pointer hover:bg-slate-50"
                  >
                    <div>
                      <span className="font-mono font-bold text-indigo-700 mr-1.5">{c.code}</span>
                      <span className="font-semibold text-slate-800">{c.name}</span>
                    </div>
                    <span className="font-extrabold text-rose-600 tabular-nums">
                      ₺{formatCurrency(c.balance)}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {subTab === 'vade' && (
        <div className="space-y-3">
          <div className="grid grid-cols-4 gap-1 bg-slate-200/70 p-1 rounded-xl">
            {[
              { id: 'tumu', label: 'Tümü' },
              { id: 'gecikmis', label: 'Geciken' },
              { id: 'yaklasan', label: '7 Gün' },
              { id: 'ileri', label: 'İleri' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setVadeFilter(f.id)}
                className={`py-1.5 rounded-lg text-[10px] font-bold transition ${
                  vadeFilter === f.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 divide-y divide-slate-100 overflow-hidden">
            {filteredDueItems.length === 0 ? (
              <p className="p-6 text-center text-xs text-slate-400">
                Bu filtrede vade kaydı bulunmuyor.
              </p>
            ) : (
              filteredDueItems.map((d) => (
                <div
                  key={d.id}
                  onClick={() => onOpenMuavin(d.accountCode)}
                  className="p-3 space-y-1 cursor-pointer hover:bg-slate-50"
                >
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="font-mono font-bold text-slate-500">
                      Vade: {d.dueDate} • Fiş #{d.voucherNo}
                    </span>
                    <span
                      className={`font-bold px-1.5 py-0.5 rounded ${
                        d.status === 'gecikmis'
                          ? 'bg-rose-100 text-rose-700'
                          : d.status === 'bugun' || d.status === 'yaklasan'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      {d.daysLeft < 0
                        ? `${Math.abs(d.daysLeft)} gün gecikti`
                        : d.daysLeft === 0
                        ? 'Bugün'
                        : `${d.daysLeft} gün kaldı`}
                    </span>
                  </div>
                  <div className="flex justify-between items-center gap-2 text-xs">
                    <div className="min-w-0">
                      <span className="font-mono font-bold text-indigo-700 mr-1.5">{d.accountCode}</span>
                      <span className="font-semibold text-slate-800">{d.description || d.accountName}</span>
                    </div>
                    <span
                      className={`font-extrabold tabular-nums shrink-0 ${
                        d.group === 'alacak_varlik' ? 'text-emerald-700' : 'text-rose-600'
                      }`}
                    >
                      ₺{formatCurrency(d.amount)}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {subTab === 'cek' && (
        <div className="space-y-3">
          <div className="bg-slate-900 text-white rounded-2xl p-3.5 grid grid-cols-2 gap-2 text-center">
            <div>
              <p className="text-[9px] text-slate-400">101 Portföydeki Çekler</p>
              <p className="text-sm font-extrabold text-emerald-400 tabular-nums">
                ₺{formatCurrency(engine.checkSummary.portfoyCekTotal)}
              </p>
            </div>
            <div>
              <p className="text-[9px] text-slate-400">103 Verilen Çekler</p>
              <p className="text-sm font-extrabold text-rose-400 tabular-nums">
                ₺{formatCurrency(engine.checkSummary.verilenCekTotal)}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 divide-y divide-slate-100 overflow-hidden">
            {engine.checkSummary.items.length === 0 ? (
              <p className="p-6 text-center text-xs text-slate-400">Kayıtlı çek hareketi bulunmuyor.</p>
            ) : (
              engine.checkSummary.items.map((c) => (
                <div
                  key={c.id}
                  onClick={() => onOpenMuavin(c.accountCode)}
                  className="p-3 space-y-1 cursor-pointer hover:bg-slate-50"
                >
                  <div className="flex items-center justify-between text-[10px]">
                    <span
                      className={`font-bold px-1.5 py-0.5 rounded ${
                        c.checkType === 'alinan'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-rose-50 text-rose-700'
                      }`}
                    >
                      {c.checkType === 'alinan' ? '101 Alınan Çek' : '103 Verilen Çek'}
                    </span>
                    <span className="font-mono text-slate-500">Vade: {c.dueDate || 'Belirsiz'}</span>
                  </div>
                  <div className="flex justify-between items-center gap-2 text-xs">
                    <div className="min-w-0">
                      <p className="font-bold text-slate-900 truncate">
                        No: {c.checkNo} • {c.checkBank}
                      </p>
                      <p className="text-[10px] text-slate-500 truncate">{c.description}</p>
                    </div>
                    <span
                      className={`font-extrabold tabular-nums shrink-0 ${
                        c.checkType === 'alinan' ? 'text-emerald-700' : 'text-rose-600'
                      }`}
                    >
                      ₺{formatCurrency(c.amount)}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {subTab === 'grafik' && <ChartReportsSection engine={engine} darkMode={darkMode} />}
      {subTab === 'analiz' && <FinancialAnalysisSection engine={engine} />}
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
      {subTab === 'bordro' && (
        <PayrollAndSgkSection
          payroll={payroll}
          setPayroll={setPayroll}
          payrollSummary={engine.payrollSummary}
          naceCatalog={naceCatalog}
          onSyncNace={onSyncNace}
          onImportNaceFile={onImportNaceFile}
          onPostPayrollVoucher={onPostPayrollVoucher}
          showToast={showToast}
        />
      )}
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
// GRAFİK RAPORLAR BİLEŞENİ
// ============================================================================
const CHART_COLORS = ['#10b981', '#6366f1', '#f59e0b', '#ec4899', '#06b6d4', '#8b5cf6', '#ef4444', '#14b8a6'];

function ChartReportsSection({ engine, darkMode }) {
  const [chartType, setChartType] = useState('pie');
  const [datasetMode, setDatasetMode] = useState('gider');

  const chartData = useMemo(() => {
    const inc = engine.incomeStatement;
    if (datasetMode === 'gelir') {
      return inc.revenues.map((r) => ({ name: `${r.code} ${r.name}`, shortName: r.code, value: Math.abs(r.amount) }));
    }
    if (datasetMode === 'karsilastirma') {
      return [
        { name: 'Toplam Gelir', shortName: 'Gelir', value: Math.max(0, inc.totalRevenue) },
        { name: 'Faaliyet Gideri', shortName: 'Faaliyet', value: Math.max(0, inc.totalOperatingExp) },
        { name: 'Finansman Gideri', shortName: 'Finansman', value: Math.max(0, inc.totalFinanceExp) },
        { name: 'Net Kâr / Tasarruf', shortName: 'Net Kâr', value: Math.max(0, inc.netProfit) },
      ];
    }
    return [...inc.operatingExpenses, ...inc.financeExpenses].map((r) => ({
      name: `${r.code} ${r.name}`,
      shortName: r.code,
      value: Math.abs(r.amount),
    }));
  }, [engine.incomeStatement, datasetMode]);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex bg-slate-200/70 p-0.5 rounded-xl">
          {[
            { id: 'gider', label: 'Giderler' },
            { id: 'gelir', label: 'Gelirler' },
            { id: 'karsilastirma', label: 'Gelir/Gider' },
          ].map((m) => (
            <button
              key={m.id}
              onClick={() => setDatasetMode(m.id)}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold ${
                datasetMode === m.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="flex bg-slate-200/70 p-0.5 rounded-xl">
          <button
            onClick={() => setChartType('pie')}
            className={`p-1.5 rounded-lg ${chartType === 'pie' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}
            title="Pasta Grafik"
          >
            <PieChartIcon className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setChartType('bar')}
            className={`p-1.5 rounded-lg ${chartType === 'bar' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}
            title="Çubuk Grafik"
          >
            <BarChart2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-3.5 border border-slate-200/80">
        {chartData.length === 0 ? (
          <p className="py-12 text-center text-xs text-slate-400">Grafik oluşturmak için veri bulunmuyor.</p>
        ) : (
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              {chartType === 'pie' ? (
                <PieChart>
                  <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={42}
                    outerRadius={82}
                    paddingAngle={2}
                  >
                    {chartData.map((_, idx) => (
                      <Cell key={idx} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => `₺${formatCurrency(v)}`} />
                </PieChart>
              ) : (
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#334155' : '#e2e8f0'} />
                  <XAxis dataKey="shortName" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 10 }} width={52} />
                  <Tooltip formatter={(v) => `₺${formatCurrency(v)}`} />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                    {chartData.map((_, idx) => (
                      <Cell key={idx} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>
        )}

        {chartData.length > 0 && (
          <div className="mt-3 pt-2.5 border-t border-slate-100 space-y-1.5">
            {chartData.map((d, idx) => (
              <div key={idx} className="flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: CHART_COLORS[idx % CHART_COLORS.length] }}
                  />
                  <span className="truncate text-slate-700">{d.name}</span>
                </div>
                <span className="font-bold text-slate-900 tabular-nums shrink-0">
                  ₺{formatCurrency(d.value)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// MALİ TABLO & ORAN ANALİZİ
// ============================================================================
function FinancialAnalysisSection({ engine }) {
  const bs = engine.balanceSheet;
  const inc = engine.incomeStatement;
  const donen = bs.totals['1'] || 0;
  const kvBorc = bs.totals['3'] || 0;
  const uvBorc = bs.totals['4'] || 0;
  const ozKaynak = bs.totals['5'] || 0;
  const toplamBorc = kvBorc + uvBorc;

  const cariOran = kvBorc > 0 ? donen / kvBorc : donen > 0 ? 9.99 : 0;
  const nakitOran = kvBorc > 0 ? engine.currentCash / kvBorc : engine.currentCash > 0 ? 9.99 : 0;
  const borcOzKaynak = ozKaynak > 0 ? toplamBorc / ozKaynak : 0;
  const netKarMarji = inc.totalRevenue > 0 ? (inc.netProfit / inc.totalRevenue) * 100 : 0;

  const ratios = [
    {
      label: 'Cari Oran (1 / 3)',
      value: cariOran.toFixed(2),
      good: cariOran >= 1.5,
      desc: 'Kısa vadeli borçları karşılama gücü (İdeal ≥ 1,50)',
    },
    {
      label: 'Nakit Oran',
      value: nakitOran.toFixed(2),
      good: nakitOran >= 0.5,
      desc: 'Sadece hazır nakitle kısa vadeli borç ödeme gücü',
    },
    {
      label: 'Borç / Öz Kaynak',
      value: `%${(borcOzKaynak * 100).toFixed(1)}`,
      good: borcOzKaynak <= 0.6,
      desc: 'Kaldıraç ve borçluluk oranı (İdeal ≤ %60)',
    },
    {
      label: 'Net Kâr / Tasarruf Marjı',
      value: `%${netKarMarji.toFixed(1)}`,
      good: netKarMarji >= 15,
      desc: 'Gelirlerin net tasarrufa dönüşüm oranı',
    },
  ];

  const tips = [];
  if (cariOran < 1.2 && kvBorc > 0) tips.push('Cari oran 1,20 altında; kısa vadeli borç ödemeleri için nakit rezervi artırılmalı.');
  if (netKarMarji >= 20) tips.push(`%${netKarMarji.toFixed(1)} tasarruf marjı çok sağlıklı; nakit fazlası yatırım araçlarında değerlendirilebilir.`);
  if (engine.currentCardDebt > engine.currentCash * 0.4 && engine.currentCardDebt > 0) {
    tips.push('Kredi kartı borcu (309) mevcut nakdin %40’ını aşıyor; dönem içi harcama limiti kontrol edilmeli.');
  }
  if (tips.length === 0) tips.push('Bilanço ve gelir tablosu dengesi sağlıklı görünüyor.');

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2.5">
        {ratios.map((r) => (
          <div key={r.label} className="bg-white rounded-2xl p-3 border border-slate-200/80 space-y-1">
            <p className="text-[10px] font-bold text-slate-500">{r.label}</p>
            <p className={`text-lg font-extrabold tabular-nums ${r.good ? 'text-emerald-600' : 'text-amber-600'}`}>
              {r.value}
            </p>
            <p className="text-[9px] text-slate-400 leading-snug">{r.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl p-3.5 border border-slate-200/80 space-y-2">
        <p className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>Akıllı Finansal Tavsiyeler</span>
        </p>
        {tips.map((t, i) => (
          <p key={i} className="text-[11px] text-slate-600 bg-slate-50 p-2.5 rounded-xl leading-relaxed">
            • {t}
          </p>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// STOK TAKİBİ, ENVANTER & ÜRETİM (BOM)
// ============================================================================
function InventoryAndProductionSection({
  inventory,
  setInventory,
  valuation,
  onAddItem,
  onStockTransaction,
  onExecuteProduction,
}) {
  const [innerTab, setInnerTab] = useState('stoklar');
  const [itemForm, setItemForm] = useState({ code: '', name: '', category: 'ticari', unit: 'adet', salePrice: '', minStock: '5' });
  const [txForm, setTxForm] = useState({
    itemId: inventory.items[0]?.id || '',
    type: 'in',
    qty: '1',
    unitCost: '',
    unitPrice: '',
    vatRate: '20',
    note: '',
    postVoucher: true,
  });
  const [prodRecipeId, setProdRecipeId] = useState((inventory.recipes || [])[0]?.id || '');
  const [prodQty, setProdQty] = useState('10');
  const [prodPostVoucher, setProdPostVoucher] = useState(true);

  return (
    <div className="space-y-3">
      <div className="bg-slate-900 text-white rounded-2xl p-3.5 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Envanter Değerleme Yöntemi</span>
          <div className="flex gap-1">
            {['FIFO', 'LIFO', 'AVG'].map((m) => (
              <button
                key={m}
                onClick={() => setInventory((p) => ({ ...p, valuationMethod: m }))}
                className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                  inventory.valuationMethod === m ? 'bg-emerald-500 text-slate-950' : 'bg-white/10 text-slate-300'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 text-center pt-1">
          <div>
            <p className="text-[9px] text-slate-400">Stok Değeri</p>
            <p className="text-xs font-extrabold text-emerald-400 tabular-nums">₺{formatCurrency(valuation.totalInventoryValue)}</p>
          </div>
          <div>
            <p className="text-[9px] text-slate-400">SMM ({valuation.method})</p>
            <p className="text-xs font-extrabold text-amber-300 tabular-nums">₺{formatCurrency(valuation.totalCogs)}</p>
          </div>
          <div>
            <p className="text-[9px] text-slate-400">Brüt Kâr</p>
            <p className="text-xs font-extrabold text-indigo-300 tabular-nums">₺{formatCurrency(valuation.totalGrossProfit)}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1 bg-slate-200/70 p-1 rounded-xl">
        {[
          { id: 'stoklar', label: 'Stok Kartları' },
          { id: 'hareket', label: 'Alış / Satış' },
          { id: 'uretim', label: 'Üretim (BOM)' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setInnerTab(t.id)}
            className={`py-1.5 rounded-lg text-[10px] font-bold ${
              innerTab === t.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {innerTab === 'stoklar' && (
        <div className="space-y-3">
          <div className="space-y-2">
            {valuation.itemList.map((st) => (
              <div key={st.id} className="bg-white rounded-2xl p-3 border border-slate-200/80 space-y-1">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-900">
                    <span className="font-mono text-indigo-700 mr-1.5">{st.code}</span>
                    {st.name}
                  </span>
                  <span className={`font-extrabold tabular-nums ${st.isLowStock ? 'text-rose-600' : 'text-emerald-700'}`}>
                    {st.currentQty.toFixed(2)} {st.unit}
                  </span>
                </div>
                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>Birim Maliyet: ₺{formatCurrency(st.unitCost)}</span>
                  <span>Toplam: ₺{formatCurrency(st.totalValue)}</span>
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (onAddItem(itemForm)) {
                setItemForm({ code: '', name: '', category: 'ticari', unit: 'adet', salePrice: '', minStock: '5' });
              }
            }}
            className="bg-white rounded-2xl p-3.5 border border-slate-200/80 space-y-2"
          >
            <p className="text-xs font-bold text-slate-900">+ Yeni Stok Kartı</p>
            <div className="grid grid-cols-3 gap-2">
              <input
                type="text"
                value={itemForm.code}
                onChange={(e) => setItemForm((p) => ({ ...p, code: e.target.value }))}
                placeholder="Kod (TM-02)"
                className="px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono"
              />
              <input
                type="text"
                value={itemForm.name}
                onChange={(e) => setItemForm((p) => ({ ...p, name: e.target.value }))}
                placeholder="Stok Adı"
                className="col-span-2 px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
              />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <select
                value={itemForm.category}
                onChange={(e) => setItemForm((p) => ({ ...p, category: e.target.value }))}
                className="px-2 py-2 bg-slate-50 border border-slate-200 rounded-xl text-[11px] font-bold"
              >
                <option value="ticari">153 Ticari</option>
                <option value="hammadde">150 Hammadde</option>
                <option value="mamul">152 Mamul</option>
              </select>
              <input
                type="text"
                value={itemForm.unit}
                onChange={(e) => setItemForm((p) => ({ ...p, unit: e.target.value }))}
                placeholder="Birim"
                className="px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
              />
              <input
                type="number"
                value={itemForm.salePrice}
                onChange={(e) => setItemForm((p) => ({ ...p, salePrice: e.target.value }))}
                placeholder="Satış ₺"
                className="px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
              />
            </div>
            <button type="submit" className="w-full py-2 rounded-xl bg-slate-900 text-white text-xs font-bold">
              Stok Kartını Ekle
            </button>
          </form>
        </div>
      )}

      {innerTab === 'hareket' && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onStockTransaction({
              ...txForm,
              itemId: txForm.itemId || inventory.items[0]?.id,
            });
          }}
          className="bg-white rounded-2xl p-4 border border-slate-200/80 space-y-2.5"
        >
          <p className="text-xs font-bold text-slate-900">Stok Alış / Satış (Otomatik SMM)</p>
          <select
            value={txForm.itemId || inventory.items[0]?.id || ''}
            onChange={(e) => setTxForm((p) => ({ ...p, itemId: e.target.value }))}
            className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
          >
            {inventory.items.map((it) => (
              <option key={it.id} value={it.id}>
                {it.code} - {it.name}
              </option>
            ))}
          </select>
          <div className="grid grid-cols-3 gap-2">
            <select
              value={txForm.type}
              onChange={(e) => setTxForm((p) => ({ ...p, type: e.target.value }))}
              className="px-2 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
            >
              <option value="in">Alış (+)</option>
              <option value="out">Satış (-)</option>
            </select>
            <input
              type="number"
              step="0.01"
              value={txForm.qty}
              onChange={(e) => setTxForm((p) => ({ ...p, qty: e.target.value }))}
              placeholder="Miktar"
              className="px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
            />
            <input
              type="number"
              step="0.01"
              value={txForm.type === 'in' ? txForm.unitCost : txForm.unitPrice}
              onChange={(e) =>
                setTxForm((p) =>
                  p.type === 'in' ? { ...p, unitCost: e.target.value } : { ...p, unitPrice: e.target.value }
                )
              }
              placeholder={txForm.type === 'in' ? 'Birim Maliyet' : 'Satış Fiyatı'}
              className="px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
            />
          </div>
          <label className="flex items-center justify-between text-[11px] text-slate-600">
            <span>TDHP Yevmiye + SMM Fişi Otomatik Kesilsin</span>
            <input
              type="checkbox"
              checked={txForm.postVoucher}
              onChange={(e) => setTxForm((p) => ({ ...p, postVoucher: e.target.checked }))}
              className="w-4 h-4 accent-emerald-600"
            />
          </label>
          <button type="submit" className="w-full py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold">
            Stok Hareketini Kaydet
          </button>
        </form>
      )}

      {innerTab === 'uretim' && (
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 space-y-3">
          <p className="text-xs font-bold text-slate-900">Üretim Emri Çalıştır (Reçete / BOM)</p>
          {(inventory.recipes || []).length === 0 ? (
            <p className="text-xs text-slate-400">Kayıtlı üretim reçetesi bulunmuyor.</p>
          ) : (
            <>
              <select
                value={prodRecipeId || inventory.recipes[0]?.id || ''}
                onChange={(e) => setProdRecipeId(e.target.value)}
                className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
              >
                {inventory.recipes.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
              <div className="flex gap-2">
                <input
                  type="number"
                  min="1"
                  value={prodQty}
                  onChange={(e) => setProdQty(e.target.value)}
                  placeholder="Üretim Adedi"
                  className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                />
                <button
                  onClick={() =>
                    onExecuteProduction({
                      recipeId: prodRecipeId || inventory.recipes[0]?.id,
                      produceQty: prodQty,
                      postVoucher: prodPostVoucher,
                    })
                  }
                  className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold"
                >
                  Üretimi Başlat
                </button>
              </div>
              <label className="flex items-center justify-between text-[11px] text-slate-600">
                <span>152 Mamul / 150 Hammadde Yevmiye Fişi Kes</span>
                <input
                  type="checkbox"
                  checked={prodPostVoucher}
                  onChange={(e) => setProdPostVoucher(e.target.checked)}
                  className="w-4 h-4 accent-indigo-600"
                />
              </label>
            </>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// BAĞIMSIZ ZİRVE TİPİ SGK & BORDRO MODÜLÜ (İŞKUR / SGK CANLI KATALOG DESTEKLİ)
// ============================================================================
function StandalonePayrollModule({
  companyName,
  payroll,
  setPayroll,
  iskurCatalog = ISKUR_PROFESSION_CODES,
  naceCatalog = SGK_ISKOLU_LIST,
  onSyncIskur,
  onSyncNace,
  onImportIskurFile,
  onImportNaceFile,
  onPostPayrollVoucher,
  onAppendAutoVoucher,
  onOpenPrintPreview,
  onBack,
  showToast,
}) {
  const [innerTab, setInnerTab] = useState('puantaj');
  const [payrollMonth, setPayrollMonth] = useState(getCurrentMonthPrefix());
  const [carryCumulative, setCarryCumulative] = useState(true);
  const [weekendMode, setWeekendMode] = useState('sun');
  const [expandedAttEmpId, setExpandedAttEmpId] = useState(null);
  const [paintCode, setPaintCode] = useState('N');
  const [syncingIskur, setSyncingIskur] = useState(false);
  const [syncingNace, setSyncingNace] = useState(false);
  const iskurFileRef = useRef(null);
  const naceFileRef = useRef(null);

  const monthSummary = useMemo(
    () => calculatePayrollSummary(payroll, payrollMonth),
    [payroll, payrollMonth]
  );
  const { workplace, params, rows, totals, hasAttendanceForMonth } = monthSummary;
  const allEmployees = payroll?.employees || [];
  const isMonthLocked = (payroll?.lockedMonths || []).includes(payrollMonth);
  const savedMonths = Object.keys(payroll?.monthlyAttendances || {}).sort().reverse();

  const monthCalendarMeta = useMemo(() => {
    const [y, m] = payrollMonth.split('-').map(Number);
    const daysCount = getMonthDaysCount(payrollMonth);
    const firstDow = new Date(y, m - 1, 1).getDay();
    const leadingBlanks = firstDow === 0 ? 6 : firstDow - 1;
    const holidays = [];
    for (let d = 1; d <= daysCount; d++) {
      const h = getHolidayInfo(payrollMonth, d);
      if (h) holidays.push({ day: d, ...h });
    }
    return { daysCount, leadingBlanks, holidays };
  }, [payrollMonth]);

  const missingEmployeesInMonth = useMemo(() => {
    const existingIds = new Set(rows.map((r) => r.id));
    return allEmployees.filter((e) => !existingIds.has(e.id));
  }, [allEmployees, rows]);

  const [showSicilForm, setShowSicilForm] = useState(false);
  const [editingEmpId, setEditingEmpId] = useState(null);
  const [iskurSearch, setIskurSearch] = useState('');
  const [empForm, setEmpForm] = useState({
    name: '',
    tcNo: '',
    role: '',
    professionCode: '',
    iban: '',
    phone: '',
    contractType: 'Belirsiz Süreli',
    startDate: new Date().toISOString().split('T')[0],
    exitDate: '',
    department: 'uretim',
    status: 'normal',
    lawCode: '05510',
    salaryType: 'brut',
    amount: '',
    mealAllowance: '0',
    transportAllowance: '0',
    besDeduction: false,
    privateHealthInsurance: '0',
    alimony: '0',
    disabilityDegree: '0',
    cumulativeTaxBase: '0',
  });

  const filteredIskur = useMemo(() => {
    const q = iskurSearch.trim().toLowerCase();
    if (!q) return iskurCatalog;
    return iskurCatalog.filter(
      (x) => x.code.toLowerCase().includes(q) || x.title.toLowerCase().includes(q)
    );
  }, [iskurSearch, iskurCatalog]);

  const [raisePct, setRaisePct] = useState('25');

  const buildDefaultAttendanceForEmp = (emp, wkMode = weekendMode) => {
    const grid = buildCalendarAttendanceGrid(payrollMonth, wkMode);
    const stats = summarizeAttendanceGrid(grid, payrollMonth);
    return {
      days: stats.sgkDays,
      weekendDays: stats.counts.T,
      overtimeHours50: 0,
      overtimeHours100: 0,
      overtimeHoursHoliday: 0,
      overtimeHoursNight: 0,
      missingHours: 0,
      bonus: 0,
      mealAllowance: Number(emp.mealAllowance) || 0,
      transportAllowance: Number(emp.transportAllowance) || 0,
      familyAllowance: 0,
      advanceDeduction: 0,
      otherDeduction: 0,
      missingDayReason: stats.suggestedMissingCode,
      weekendMode: wkMode,
      dailyGrid: grid,
    };
  };

  const handleCreateOrResetMonthAttendance = () => {
    if (isMonthLocked) {
      showToast(`${payrollMonth} dönemi kilitli, önce kilidi açın.`, 'error');
      return;
    }
    if (allEmployees.length === 0) {
      showToast('Önce Sicil Kartları sekmesinden personel ekleyin.', 'error');
      return;
    }
    const newMonthMap = {};
    allEmployees.forEach((emp) => {
      newMonthMap[emp.id] = buildDefaultAttendanceForEmp(emp, weekendMode);
    });
    setPayroll((prev) => ({
      ...prev,
      monthlyAttendances: {
        ...(prev.monthlyAttendances || {}),
        [payrollMonth]: newMonthMap,
      },
    }));
    showToast(
      `${payrollMonth} otomatik takvim puantajı (${monthCalendarMeta.daysCount} gün, ${monthCalendarMeta.holidays.length} bayram) oluşturuldu.`
    );
  };

  const handleAddSingleEmpToMonth = (emp) => {
    if (isMonthLocked) {
      showToast('Kilitli döneme personel eklenemez.', 'error');
      return;
    }
    setPayroll((prev) => {
      const monthObj = { ...((prev.monthlyAttendances || {})[payrollMonth] || {}) };
      monthObj[emp.id] = buildDefaultAttendanceForEmp(emp, weekendMode);
      return {
        ...prev,
        monthlyAttendances: { ...(prev.monthlyAttendances || {}), [payrollMonth]: monthObj },
      };
    });
    setExpandedAttEmpId(emp.id);
    showToast(`${emp.name} ${payrollMonth} puantajına eklendi.`);
  };

  const handleResetSingleEmpAttendance = (emp) => {
    if (isMonthLocked) {
      showToast('Kilitli dönem değiştirilemez.', 'error');
      return;
    }
    setPayroll((prev) => {
      const monthObj = { ...((prev.monthlyAttendances || {})[payrollMonth] || {}) };
      monthObj[emp.id] = buildDefaultAttendanceForEmp(emp, weekendMode);
      return {
        ...prev,
        monthlyAttendances: { ...(prev.monthlyAttendances || {}), [payrollMonth]: monthObj },
      };
    });
    showToast(`${emp.name} puantajı gerçek takvime göre sıfırlandı.`);
  };

  const handleDeleteSingleEmpAttendance = (empId, empName) => {
    if (isMonthLocked) {
      showToast('Kilitli dönemden personel silinemez.', 'error');
      return;
    }
    setPayroll((prev) => {
      const monthObj = { ...((prev.monthlyAttendances || {})[payrollMonth] || {}) };
      delete monthObj[empId];
      const nextAll = { ...(prev.monthlyAttendances || {}) };
      if (Object.keys(monthObj).length === 0) delete nextAll[payrollMonth];
      else nextAll[payrollMonth] = monthObj;
      return { ...prev, monthlyAttendances: nextAll };
    });
    if (expandedAttEmpId === empId) setExpandedAttEmpId(null);
    showToast(`${empName} bu dönemin puantajından silindi (sicil kartı korundu).`);
  };

  const handleDeleteMonthAttendance = () => {
    if (isMonthLocked) {
      showToast('Kilitli dönem silinemez.', 'error');
      return;
    }
    setPayroll((prev) => {
      const next = { ...(prev.monthlyAttendances || {}) };
      delete next[payrollMonth];
      return { ...prev, monthlyAttendances: next };
    });
    setExpandedAttEmpId(null);
    showToast(`${payrollMonth} dönemi puantaj kaydı tamamen silindi.`);
  };

  const toggleLockMonth = () => {
    setPayroll((prev) => {
      const current = prev.lockedMonths || [];
      const exists = current.includes(payrollMonth);
      return {
        ...prev,
        lockedMonths: exists ? current.filter((m) => m !== payrollMonth) : [...current, payrollMonth],
      };
    });
    showToast(isMonthLocked ? `${payrollMonth} kilidi açıldı.` : `${payrollMonth} dönemi kilitlendi.`);
  };

  const updateAttendanceField = (empId, patch) => {
    if (isMonthLocked) {
      showToast('Kilitli dönem puantajı düzenlenemez.', 'error');
      return;
    }
    setPayroll((prev) => {
      const monthObj = { ...((prev.monthlyAttendances || {})[payrollMonth] || {}) };
      const curr = monthObj[empId] || {};
      monthObj[empId] = { ...curr, ...patch };
      return {
        ...prev,
        monthlyAttendances: { ...(prev.monthlyAttendances || {}), [payrollMonth]: monthObj },
      };
    });
  };

  const handlePaintAttendanceDay = (empId, dayIndex) => {
    if (isMonthLocked) {
      showToast('Kilitli dönem puantajı değiştirilemez.', 'error');
      return;
    }
    setPayroll((prev) => {
      const monthObj = { ...((prev.monthlyAttendances || {})[payrollMonth] || {}) };
      const curr = monthObj[empId];
      if (!curr) return prev;
      const grid = [
        ...(Array.isArray(curr.dailyGrid) && curr.dailyGrid.length >= 28
          ? curr.dailyGrid
          : buildCalendarAttendanceGrid(payrollMonth, curr.weekendMode || weekendMode)),
      ];
      grid[dayIndex] = paintCode;
      const stats = summarizeAttendanceGrid(grid, payrollMonth);
      monthObj[empId] = {
        ...curr,
        dailyGrid: grid,
        days: stats.sgkDays,
        weekendDays: stats.counts.T,
        missingDayReason: stats.missingDays > 0 ? curr.missingDayReason || stats.suggestedMissingCode : '',
      };
      return {
        ...prev,
        monthlyAttendances: { ...(prev.monthlyAttendances || {}), [payrollMonth]: monthObj },
      };
    });
  };

  const resetEmpForm = () => {
    setEditingEmpId(null);
    setIskurSearch('');
    setEmpForm({
      name: '',
      tcNo: '',
      role: '',
      professionCode: '',
      iban: '',
      phone: '',
      contractType: 'Belirsiz Süreli',
      startDate: new Date().toISOString().split('T')[0],
      exitDate: '',
      department: 'uretim',
      status: 'normal',
      lawCode: '05510',
      salaryType: 'brut',
      amount: '',
      mealAllowance: '0',
      transportAllowance: '0',
      besDeduction: false,
      privateHealthInsurance: '0',
      alimony: '0',
      disabilityDegree: '0',
      cumulativeTaxBase: '0',
    });
  };

  const handleSaveEmployee = (e) => {
    e.preventDefault();
    if (!empForm.name.trim() || !(parseFloat(empForm.amount) > 0)) {
      showToast('Ad Soyad ve geçerli sözleşme ücreti zorunludur.', 'error');
      return;
    }
    const isRet = empForm.status === 'emekli' || empForm.status === 'emekli_kapici';
    const payload = {
      id: editingEmpId || `emp-${Date.now()}`,
      name: empForm.name.trim(),
      tcNo: empForm.tcNo.trim(),
      role: empForm.role.trim() || 'Personel',
      professionCode: empForm.professionCode.trim(),
      iban: empForm.iban.trim(),
      phone: empForm.phone.trim(),
      contractType: empForm.contractType,
      startDate: empForm.startDate,
      exitDate: empForm.exitDate,
      department: empForm.department,
      status: empForm.status,
      lawCode: isRet ? 'SGDP' : empForm.lawCode,
      salaryType: empForm.salaryType,
      amount: parseFloat(empForm.amount),
      mealAllowance: parseFloat(empForm.mealAllowance) || 0,
      transportAllowance: parseFloat(empForm.transportAllowance) || 0,
      besDeduction: empForm.besDeduction,
      privateHealthInsurance: parseFloat(empForm.privateHealthInsurance) || 0,
      alimony: parseFloat(empForm.alimony) || 0,
      disabilityDegree: parseInt(empForm.disabilityDegree, 10) || 0,
      cumulativeTaxBase: parseFloat(empForm.cumulativeTaxBase) || 0,
      apply5510: !isRet && empForm.lawCode === '05510',
    };

    setPayroll((prev) => ({
      ...prev,
      employees: editingEmpId
        ? prev.employees.map((x) => (x.id === editingEmpId ? { ...x, ...payload } : x))
        : [...prev.employees, { ...payload, garnishments: [] }],
    }));
    showToast(editingEmpId ? 'Sicil kartı güncellendi.' : `${payload.name} sicil kartı eklendi.`);
    resetEmpForm();
    setShowSicilForm(false);
  };

  const handleEditEmployee = (emp) => {
    setEditingEmpId(emp.id);
    setShowSicilForm(true);
    setEmpForm({
      name: emp.name || '',
      tcNo: emp.tcNo || '',
      role: emp.role || '',
      professionCode: emp.professionCode || '',
      iban: emp.iban || '',
      phone: emp.phone || '',
      contractType: emp.contractType || 'Belirsiz Süreli',
      startDate: emp.startDate || '',
      exitDate: emp.exitDate || '',
      department: emp.department || 'uretim',
      status: emp.status || 'normal',
      lawCode: emp.lawCode || '05510',
      salaryType: emp.salaryType || 'brut',
      amount: String(emp.amount || ''),
      mealAllowance: String(emp.mealAllowance || 0),
      transportAllowance: String(emp.transportAllowance || 0),
      besDeduction: Boolean(emp.besDeduction),
      privateHealthInsurance: String(emp.privateHealthInsurance || 0),
      alimony: String(emp.alimony || 0),
      disabilityDegree: String(emp.disabilityDegree || 0),
      cumulativeTaxBase: String(emp.cumulativeTaxBase || 0),
    });
  };

  const handleDeleteEmployee = (id) => {
    setPayroll((prev) => {
      const nextAtt = { ...(prev.monthlyAttendances || {}) };
      Object.keys(nextAtt).forEach((m) => {
        if (nextAtt[m] && nextAtt[m][id]) {
          const copy = { ...nextAtt[m] };
          delete copy[id];
          nextAtt[m] = copy;
        }
      });
      return {
        ...prev,
        employees: (prev.employees || []).filter((e) => e.id !== id),
        monthlyAttendances: nextAtt,
      };
    });
    if (editingEmpId === id) {
      resetEmpForm();
      setShowSicilForm(false);
    }
    showToast('Personel sicil kartı silindi.');
  };

  const handleBulkRaise = () => {
    const pct = parseFloat(raisePct);
    if (!Number.isFinite(pct) || pct === 0) {
      showToast('Geçerli bir zam oranı (%) girin.', 'error');
      return;
    }
    setPayroll((prev) => ({
      ...prev,
      employees: (prev.employees || []).map((emp) => ({
        ...emp,
        amount: Number(((Number(emp.amount) || 0) * (1 + pct / 100)).toFixed(2)),
      })),
    }));
    showToast(`Tüm sicil kartlarına %${pct} ücret artışı uygulandı.`);
  };

  const [selectedGarnishEmpId, setSelectedGarnishEmpId] = useState(allEmployees[0]?.id || '');
  const [garnishForm, setGarnishForm] = useState({
    fileNo: '',
    office: '',
    creditor: '',
    totalDebt: '',
    mode: 'ratio',
    ratePct: '25',
    fixedAmount: '',
    priority: '1',
    iban: '',
  });

  const handleAddGarnishment = (e) => {
    e.preventDefault();
    const targetId = selectedGarnishEmpId || allEmployees[0]?.id;
    const debt = parseFloat(garnishForm.totalDebt) || 0;
    if (!targetId || !garnishForm.fileNo.trim() || debt <= 0) {
      showToast('Personel, dosya no ve toplam borç tutarı zorunludur.', 'error');
      return;
    }
    const newG = {
      id: `grn-${Date.now()}`,
      fileNo: garnishForm.fileNo.trim(),
      office: garnishForm.office.trim() || 'İcra Dairesi',
      creditor: garnishForm.creditor.trim() || 'Alacaklı',
      totalDebt: debt,
      paidAmount: 0,
      mode: garnishForm.mode,
      ratePct: parseFloat(garnishForm.ratePct) || 25,
      fixedAmount: parseFloat(garnishForm.fixedAmount) || 0,
      priority: parseInt(garnishForm.priority, 10) || 1,
      iban: garnishForm.iban.trim(),
    };
    setPayroll((prev) => ({
      ...prev,
      employees: (prev.employees || []).map((emp) =>
        emp.id === targetId
          ? { ...emp, garnishments: [...(emp.garnishments || []), newG] }
          : emp
      ),
    }));
    setGarnishForm({
      fileNo: '',
      office: '',
      creditor: '',
      totalDebt: '',
      mode: 'ratio',
      ratePct: '25',
      fixedAmount: '',
      priority: '1',
      iban: '',
    });
    showToast(`${newG.fileNo} icra dosyası personele eklendi.`);
  };

  const handleDeleteGarnishment = (empId, garnishId) => {
    setPayroll((prev) => ({
      ...prev,
      employees: (prev.employees || []).map((emp) =>
        emp.id === empId
          ? { ...emp, garnishments: (emp.garnishments || []).filter((g) => g.id !== garnishId) }
          : emp
      ),
    }));
    showToast('İcra dosyası silindi.');
  };

  const handleRecordGarnishmentPayment = (empId, garnishId, amount) => {
    const payAmt = Number(amount) || 0;
    if (payAmt <= 0) return;
    setPayroll((prev) => ({
      ...prev,
      employees: (prev.employees || []).map((emp) =>
        emp.id === empId
          ? {
              ...emp,
              garnishments: (emp.garnishments || []).map((g) =>
                g.id === garnishId
                  ? {
                      ...g,
                      paidAmount: Number(
                        Math.min(Number(g.totalDebt) || 0, (Number(g.paidAmount) || 0) + payAmt).toFixed(2)
                      ),
                    }
                  : g
              ),
            }
          : emp
      ),
    }));
    showToast(`₺${formatCurrency(payAmt)} icra tahsilatı işlendi.`);
  };

  const [sevEmpId, setSevEmpId] = useState(allEmployees[0]?.id || '');
  const [sevExitDate, setSevExitDate] = useState(new Date().toISOString().split('T')[0]);
  const [sevExtraMonthly, setSevExtraMonthly] = useState('0');
  const [sevIncludeNotice, setSevIncludeNotice] = useState(true);

  const severanceCalc = useMemo(() => {
    const emp = allEmployees.find((e) => e.id === (sevEmpId || allEmployees[0]?.id));
    if (!emp || !emp.startDate || !sevExitDate) return null;
    const start = new Date(emp.startDate + 'T00:00:00');
    const end = new Date(sevExitDate + 'T00:00:00');
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end < start) return null;

    const totalDays = Math.floor((end - start) / (1000 * 60 * 60 * 24));
    const years = Math.floor(totalDays / 365);
    const months = Math.floor((totalDays % 365) / 30);
    const days = (totalDays % 365) % 30;

    const matchedRow = rows.find((r) => r.id === emp.id);
    const baseGross = matchedRow?.baseGross || Number(emp.amount) || 0;
    const extra = parseFloat(sevExtraMonthly) || 0;
    const dressedGross = baseGross + (Number(emp.mealAllowance) || 0) + (Number(emp.transportAllowance) || 0) + extra;

    const ceiling = Number(params.severanceCeiling) || 46655.43;
    const stampRate = Number(params.stampTaxRate) || 0.00759;
    const eligibleForSeverance = totalDays >= 365;
    const severanceBase = Math.min(dressedGross, ceiling);
    const grossSeverance = eligibleForSeverance ? severanceBase * (totalDays / 365) : 0;
    const severanceStamp = grossSeverance * stampRate;
    const netSeverance = grossSeverance - severanceStamp;

    let noticeWeeks = 2;
    if (totalDays >= 1095) noticeWeeks = 8;
    else if (totalDays >= 547) noticeWeeks = 6;
    else if (totalDays >= 180) noticeWeeks = 4;

    const grossNotice = sevIncludeNotice ? (dressedGross / 30) * (noticeWeeks * 7) : 0;
    const noticeIncomeTax = sevIncludeNotice
      ? calcProgressiveIncomeTax(grossNotice, Number(emp.cumulativeTaxBase) || 0, params)
      : 0;
    const noticeStamp = grossNotice * stampRate;
    const netNotice = Math.max(0, grossNotice - noticeIncomeTax - noticeStamp);

    return {
      emp,
      totalDays,
      years,
      months,
      days,
      dressedGross,
      ceiling,
      severanceBase,
      eligibleForSeverance,
      grossSeverance,
      severanceStamp,
      netSeverance,
      noticeWeeks,
      grossNotice,
      noticeIncomeTax,
      noticeStamp,
      netNotice,
      totalNetPayable: netSeverance + netNotice,
      totalTaxPayable: severanceStamp + noticeIncomeTax + noticeStamp,
    };
  }, [allEmployees, sevEmpId, sevExitDate, sevExtraMonthly, sevIncludeNotice, rows, params]);

  const handlePostSeveranceVoucher = () => {
    if (!severanceCalc || severanceCalc.totalNetPayable <= 0) {
      showToast('Kesilecek tazminat tutarı bulunmuyor.', 'error');
      return;
    }
    const totalGross = Number((severanceCalc.grossSeverance + severanceCalc.grossNotice).toFixed(2));
    const totalNet = Number(severanceCalc.totalNetPayable.toFixed(2));
    const totalTax = Number((totalGross - totalNet).toFixed(2));
    const expCode = severanceCalc.emp.department === 'uretim' ? '720.01' : '770.08';

    const lines = [
      {
        accountCode: expCode,
        description: `${severanceCalc.emp.name} kıdem & ihbar tazminatı gideri`,
        debit: totalGross,
        credit: 0,
      },
      {
        accountCode: '335.01',
        description: `${severanceCalc.emp.name} ödenecek net tazminat`,
        debit: 0,
        credit: totalNet,
      },
    ];
    if (totalTax > 0) {
      lines.push({
        accountCode: '360.02',
        description: `${severanceCalc.emp.name} tazminat vergi kesintileri (GV+DV)`,
        debit: 0,
        credit: totalTax,
      });
    }
    const created = onAppendAutoVoucher({
      date: sevExitDate,
      type: 'Mahsup',
      description: `Kıdem & İhbar Tazminatı Tahakkuku: ${severanceCalc.emp.name}`,
      lines,
    });
    if (created) {
      showToast(`#${created.voucherNo} Kıdem & İhbar Tazminatı fişi kesildi.`);
    }
  };

  const [leaveForm, setLeaveForm] = useState({
    employeeId: allEmployees[0]?.id || '',
    startDate: new Date().toISOString().split('T')[0],
    days: '1',
    type: 'Yıllık İzin',
    note: '',
  });

  const handleAddLeaveRecord = (e) => {
    e.preventDefault();
    const empId = leaveForm.employeeId || allEmployees[0]?.id;
    const d = parseInt(leaveForm.days, 10) || 0;
    if (!empId || d <= 0) {
      showToast('Personel ve geçerli izin günü girin.', 'error');
      return;
    }
    const newLeave = {
      id: `lv-${Date.now()}`,
      employeeId: empId,
      startDate: leaveForm.startDate,
      days: d,
      type: leaveForm.type,
      note: leaveForm.note.trim(),
    };
    setPayroll((prev) => ({
      ...prev,
      leaveRecords: [newLeave, ...(prev.leaveRecords || [])],
    }));
    setLeaveForm((p) => ({ ...p, days: '1', note: '' }));
    showToast(`${d} gün ${leaveForm.type} kaydı eklendi.`);
  };

  const [docEmpId, setDocEmpId] = useState(allEmployees[0]?.id || '');

  const buildPayslipPayload = (r) => ({
    title: `Ücret Hesap Pusulası (${payrollMonth})`,
    companyName,
    periodText: `${r.name} | TC: ${r.tcNo || '-'} | SGK: ${r.days} Gün | Kanun: ${r.lawCode}`,
    summaryCards: [
      { label: 'Brüt Kazanç', value: `₺${formatCurrency(r.gross)}` },
      { label: 'Kesintiler', value: `₺${formatCurrency(r.gross - r.bankNetSalary)}` },
      { label: 'Bankaya Net', value: `₺${formatCurrency(r.bankNetSalary)}` },
    ],
    headers: [{ label: 'Bordro Kalemi' }, { label: 'Tutar (₺)', align: 'right' }],
    rows: [
      { _section: true, _cells: ['KAZANÇLAR', formatCurrency(r.gross)] },
      ['Temel Aylık Brüt Ücret', formatCurrency(r.baseGross)],
      ...(r.overtime50Pay > 0 ? [[`%50 Fazla Mesai (${r.overtimeHours50} saat)`, formatCurrency(r.overtime50Pay)]] : []),
      ...(r.overtime100Pay > 0 ? [[`%100 Hafta Tatili Mesaisi (${r.overtimeHours100} saat)`, formatCurrency(r.overtime100Pay)]] : []),
      ...(r.overtimeHolidayPay > 0 ? [[`Bayram / UBGT Mesaisi (${r.overtimeHoursHoliday} saat)`, formatCurrency(r.overtimeHolidayPay)]] : []),
      ...(r.overtimeNightPay > 0 ? [[`Gece / Vardiya Zammı (${r.overtimeHoursNight} saat)`, formatCurrency(r.overtimeNightPay)]] : []),
      ...(r.missingHoursDeduction > 0 ? [[`Eksik Çalışma Saati (${r.missingHours} saat)`, formatCurrency(-r.missingHoursDeduction)]] : []),
      ...(r.bonusPay > 0 ? [['Prim / İkramiye', formatCurrency(r.bonusPay)]] : []),
      ...(r.mealPay > 0 ? [['Yemek Yardımı', formatCurrency(r.mealPay)]] : []),
      ...(r.transportPay > 0 ? [['Yol Yardımı', formatCurrency(r.transportPay)]] : []),
      ...(r.familyPay > 0 ? [['Aile / Çocuk Yardımı', formatCurrency(r.familyPay)]] : []),
      { _section: true, _cells: ['YASAL VE ÖZEL KESİNTİLER (-)', formatCurrency(-(r.gross - r.bankNetSalary))] },
      ['SGK İşçi Payı', formatCurrency(-r.sgkWorker)],
      ['İşsizlik Sigortası İşçi Payı', formatCurrency(-r.unempWorker)],
      ['Gelir Vergisi (İstisna Sonrası)', formatCurrency(-r.payableIncomeTax)],
      ['Damga Vergisi (İstisna Sonrası)', formatCurrency(-r.payableStampTax)],
      ...(r.besAmount > 0 ? [['Otomatik BES Kesintisi (%3)', formatCurrency(-r.besAmount)]] : []),
      ...(r.alimonyDeduction > 0 ? [['Nafaka Kesintisi', formatCurrency(-r.alimonyDeduction)]] : []),
      ...(r.garnishmentDeduction > 0 ? [['İcra Kesintisi', formatCurrency(-r.garnishmentDeduction)]] : []),
      ...(r.advanceDeduction > 0 ? [['Avans Kesintisi', formatCurrency(-r.advanceDeduction)]] : []),
      ...(r.otherDeduction > 0 ? [['Diğer Kesintiler', formatCurrency(-r.otherDeduction)]] : []),
    ],
    footerRow: ['BANKAYA YATACAK NET ÜCRET', formatCurrency(r.bankNetSalary)],
  });

  const buildBankPaymentPayload = () => ({
    title: `Banka Maaş Ödeme Listesi (${payrollMonth})`,
    companyName,
    periodText: `${rows.length} Personel`,
    summaryCards: [
      { label: 'Personel Sayısı', value: `${rows.length}` },
      { label: 'Toplam Banka Net', value: `₺${formatCurrency(totals.bankNet)}` },
    ],
    headers: [
      { label: 'Ad Soyad' },
      { label: 'TC Kimlik No' },
      { label: 'IBAN' },
      { label: 'Ödenecek Net (₺)', align: 'right' },
    ],
    rows: rows.map((r) => [r.name, r.tcNo || '-', r.iban || '-', formatCurrency(r.bankNetSalary)]),
    footerRow: ['TOPLAM', '', `${rows.length} Kişi`, formatCurrency(totals.bankNet)],
  });

  const [naceSearch, setNaceSearch] = useState('');
  const [customNace, setCustomNace] = useState({
    code: '',
    title: '',
    hazard: 'Tehlikeli',
    isManufacturing: false,
  });

  const filteredNace = useMemo(() => {
    const q = naceSearch.trim().toLowerCase();
    if (!q) return naceCatalog;
    return naceCatalog.filter(
      (n) =>
        n.code.toLowerCase().includes(q) ||
        n.title.toLowerCase().includes(q) ||
        (n.hazard || '').toLowerCase().includes(q)
    );
  }, [naceSearch, naceCatalog]);

  const handleSelectNace = (item) => {
    setPayroll((prev) => ({
      ...prev,
      sgkWorkplace: {
        ...prev.sgkWorkplace,
        naceCode: item.code,
        naceTitle: item.title,
        hazardClass: item.hazard,
        isManufacturing: item.isManufacturing,
        kvskRate: item.kvskRate ?? 2.25,
        incentive5510Rate: item.isManufacturing ? 5 : 4,
      },
    }));
    showToast(`SGK İşkolu Kodu ${item.code} (${item.hazard}) olarak tanımlandı.`);
  };

  const moduleTabs = [
    { id: 'puantaj', label: 'Aylık Puantaj' },
    { id: 'sicil', label: `Sicil (${allEmployees.length})` },
    { id: 'icra', label: 'İcra/Nafaka' },
    { id: 'tazminat', label: 'Kıdem/İhbar' },
    { id: 'izin', label: 'Yıllık İzin' },
    { id: 'evrak', label: 'Evrak/Banka' },
    { id: 'muhsgk', label: 'MUHSGK' },
    { id: 'iskolu', label: 'SGK İşkolu' },
    { id: 'parametre', label: 'Parametre' },
  ];

  return (
    <div className="p-4 space-y-3.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <button
            onClick={onBack}
            className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <h2 className="text-base font-bold text-slate-900 truncate">SGK & Bordro Modülü</h2>
            <p className="text-[11px] text-slate-500 truncate">
              NACE {workplace.naceCode} • {workplace.hazardClass}
            </p>
          </div>
        </div>
        <button
          onClick={toggleLockMonth}
          className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold flex items-center gap-1 shrink-0 transition ${
            isMonthLocked ? 'bg-rose-600 text-white' : 'bg-slate-900 text-emerald-300'
          }`}
        >
          {isMonthLocked ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
          <span>{isMonthLocked ? 'Kilitli' : 'Kilitle'}</span>
        </button>
      </div>

      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {moduleTabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setInnerTab(t.id)}
            className={`px-3 py-1.5 rounded-xl text-[11px] font-bold whitespace-nowrap transition shrink-0 ${
              innerTab === t.id
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-600'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {innerTab === 'puantaj' && (
        <div className="space-y-3 pb-4">
          <div className="bg-slate-900 text-white rounded-2xl p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <input
                type="month"
                value={payrollMonth}
                onChange={(e) => {
                  setPayrollMonth(e.target.value);
                  setExpandedAttEmpId(null);
                }}
                className="px-2.5 py-1.5 bg-white/10 border border-white/20 rounded-xl text-xs font-bold text-white"
              />
              <select
                value={weekendMode}
                onChange={(e) => setWeekendMode(e.target.value)}
                className="px-2 py-1.5 bg-white/10 border border-white/20 rounded-xl text-[10px] font-bold text-emerald-300"
                title="Hafta Tatili Düzeni"
              >
                <option value="sun">Hafta Tatili: Pazar</option>
                <option value="sat_sun">Hafta Tatili: Cmt+Paz</option>
              </select>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={handleCreateOrResetMonthAttendance}
                className="flex-1 py-2 px-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-[11px] font-extrabold active:scale-95 transition"
              >
                {hasAttendanceForMonth
                  ? `Takvimden Yeniden Oluştur (${monthCalendarMeta.daysCount} Gün)`
                  : `Otomatik Takvim Puantajı Oluştur (${monthCalendarMeta.daysCount} Gün)`}
              </button>
              {hasAttendanceForMonth && (
                <button
                  onClick={handleDeleteMonthAttendance}
                  className="py-2 px-2.5 rounded-xl bg-rose-500/20 border border-rose-400/30 text-rose-300 text-[11px] font-bold"
                >
                  Dönemi Sil
                </button>
              )}
            </div>

            {monthCalendarMeta.holidays.length > 0 && (
              <div className="bg-indigo-500/20 border border-indigo-400/30 rounded-xl px-2.5 py-1.5 text-[10px] text-indigo-200 flex flex-wrap gap-1.5 items-center">
                <Calendar className="w-3 h-3 text-amber-300 shrink-0" />
                <span className="font-bold text-amber-200">Resmi/Dini Tatiller:</span>
                {monthCalendarMeta.holidays.map((h) => (
                  <span key={h.day} className="bg-white/10 px-1.5 py-0.5 rounded font-semibold">
                    {h.day} ({h.code}: {h.name})
                  </span>
                ))}
              </div>
            )}

            {savedMonths.length > 0 && (
              <div className="flex gap-1 overflow-x-auto">
                {savedMonths.map((m) => (
                  <button
                    key={m}
                    onClick={() => {
                      setPayrollMonth(m);
                      setExpandedAttEmpId(null);
                    }}
                    className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold shrink-0 ${
                      m === payrollMonth ? 'bg-blue-500 text-white' : 'bg-white/10 text-slate-300'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            )}

            <div className="grid grid-cols-3 gap-2 text-center pt-1.5 border-t border-white/10">
              <div>
                <p className="text-[9px] text-slate-400">Banka Net</p>
                <p className="text-xs font-extrabold text-emerald-400 tabular-nums">₺{formatCurrency(totals.bankNet)}</p>
              </div>
              <div>
                <p className="text-[9px] text-slate-400">SGK + Vergi</p>
                <p className="text-xs font-extrabold text-amber-300 tabular-nums">
                  ₺{formatCurrency(totals.totalSgk + totals.incomeTax + totals.stampTax)}
                </p>
              </div>
              <div>
                <p className="text-[9px] text-slate-400">İşveren Maliyeti</p>
                <p className="text-xs font-extrabold text-indigo-300 tabular-nums">₺{formatCurrency(totals.employerCost)}</p>
              </div>
            </div>
          </div>

          {hasAttendanceForMonth && missingEmployeesInMonth.length > 0 && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 space-y-1.5">
              <p className="text-[10px] font-bold text-amber-900">
                Bu döneme henüz eklenmemiş sicil personelleri ({missingEmployeesInMonth.length}):
              </p>
              <div className="flex flex-wrap gap-1.5">
                {missingEmployeesInMonth.map((emp) => (
                  <button
                    key={emp.id}
                    onClick={() => handleAddSingleEmpToMonth(emp)}
                    className="px-2.5 py-1 rounded-lg bg-white border border-amber-300 text-[10px] font-bold text-amber-900 flex items-center gap-1"
                  >
                    <Plus className="w-3 h-3" />
                    <span>{emp.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {!hasAttendanceForMonth ? (
            <div className="bg-white rounded-2xl p-6 text-center border border-dashed border-slate-300 space-y-2.5">
              <p className="text-xs font-semibold text-slate-600">
                {payrollMonth} dönemi için henüz puantaj oluşturulmadı.
              </p>
              <p className="text-[10px] text-slate-400">
                Otomatik oluşturulduğunda bu ayın {monthCalendarMeta.daysCount} günü, hafta sonları ve resmi/dini bayramları takvimden otomatik çekilir.
              </p>
              <button
                onClick={handleCreateOrResetMonthAttendance}
                className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold"
              >
                Takvimden Otomatik Puantaj Oluştur
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              {rows.map((r) => {
                const isExpanded = expandedAttEmpId === r.id;
                const stats = r.gridStats || summarizeAttendanceGrid(r.dailyGrid, payrollMonth);
                const statusInfo = PERSONNEL_STATUTES.find((s) => s.id === (r.status || 'normal'));

                return (
                  <div
                    key={r.id}
                    className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden"
                  >
                    <div className="p-3.5 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div
                          onClick={() => setExpandedAttEmpId(isExpanded ? null : r.id)}
                          className="min-w-0 flex-1 cursor-pointer"
                        >
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <p className="text-xs font-extrabold text-slate-900">{r.name}</p>
                            <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-blue-50 text-blue-700">
                              {r.lawCode}
                            </span>
                            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                              {statusInfo?.label?.split(' ')[0] || 'Normal'}
                            </span>
                          </div>
                          <p className="text-[10px] text-slate-500 mt-0.5">
                            SGK: <strong>{r.days}g</strong> • N:{stats.counts.N} T:{stats.counts.T}
                            {stats.counts.B + stats.counts.D > 0 ? ` Bay:${stats.counts.B + stats.counts.D}` : ''}
                            {stats.unpaidDays > 0 ? ` Eksik:${stats.unpaidDays}` : ''}
                            {r.overtimePay > 0 ? ` • Mesai: +₺${formatCurrency(r.overtimePay)}` : ''}
                          </p>
                        </div>

                        <div className="text-right shrink-0">
                          <p className="text-xs font-extrabold text-emerald-700 tabular-nums">
                            ₺{formatCurrency(r.bankNetSalary)}
                          </p>
                          <p className="text-[9px] text-slate-400 tabular-nums">
                            Brüt: ₺{formatCurrency(r.gross)}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-4 gap-1 pt-1.5 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => setExpandedAttEmpId(isExpanded ? null : r.id)}
                          className={`py-1.5 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1 ${
                            isExpanded ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-700'
                          }`}
                        >
                          <Edit3 className="w-3 h-3" />
                          <span>{isExpanded ? 'Kapat' : 'Düzenle'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleResetSingleEmpAttendance(r)}
                          className="py-1.5 rounded-lg bg-slate-100 text-slate-700 text-[10px] font-bold flex items-center justify-center gap-1"
                        >
                          <RefreshCw className="w-3 h-3" />
                          <span>Sıfırla</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onOpenPrintPreview(
                              buildPayslipPayload(r),
                              `pusula-${payrollMonth}-${r.name.toLowerCase().replace(/\s+/g, '-')}`
                            )
                          }
                          className="py-1.5 rounded-lg bg-emerald-50 text-emerald-700 text-[10px] font-bold flex items-center justify-center gap-1"
                        >
                          <FileText className="w-3 h-3" />
                          <span>Pusula</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteSingleEmpAttendance(r.id, r.name)}
                          className="py-1.5 rounded-lg bg-rose-50 text-rose-600 text-[10px] font-bold flex items-center justify-center gap-1"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Sil</span>
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="border-t border-slate-200 bg-slate-50/80 p-3.5 space-y-3.5">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <p className="text-[10px] font-extrabold text-slate-700 uppercase">
                              1. Gerçek Takvim Puantajı (Kodu Seç → Güne Dokun)
                            </p>
                            <span className="text-[10px] font-mono font-bold text-blue-700">
                              Saatlik: ₺{formatCurrency(r.hourlyGross)}
                            </span>
                          </div>

                          <div className="flex flex-wrap gap-1">
                            {ATTENDANCE_CODES.map((ac) => (
                              <button
                                key={ac.code}
                                type="button"
                                onClick={() => setPaintCode(ac.code)}
                                className={`px-2 py-1 rounded-lg text-[9px] font-bold border transition ${
                                  paintCode === ac.code
                                    ? 'bg-slate-900 text-white border-slate-900 scale-105 shadow-sm'
                                    : ac.color
                                }`}
                              >
                                {ac.code}: {ac.label}
                              </button>
                            ))}
                          </div>

                          <div className="bg-white rounded-xl p-2 border border-slate-200">
                            <div className="grid grid-cols-7 gap-1 text-center text-[9px] font-bold text-slate-400 mb-1">
                              <span>Pt</span><span>Sa</span><span>Ça</span><span>Pe</span><span>Cu</span>
                              <span className="text-sky-600">Ct</span><span className="text-rose-500">Pz</span>
                            </div>
                            <div className="grid grid-cols-7 gap-1">
                              {Array.from({ length: monthCalendarMeta.leadingBlanks }).map((_, bi) => (
                                <div key={`b-${bi}`} className="h-8" />
                              ))}
                              {(r.dailyGrid || []).map((code, idx) => {
                                const dayNum = idx + 1;
                                const hol = getHolidayInfo(payrollMonth, dayNum);
                                const styleObj =
                                  ATTENDANCE_CODES.find((x) => x.code === code) || ATTENDANCE_CODES[0];
                                return (
                                  <button
                                    key={dayNum}
                                    type="button"
                                    onClick={() => handlePaintAttendanceDay(r.id, idx)}
                                    title={hol ? `${dayNum} - ${hol.name}` : `${dayNum}. Gün (${styleObj.label})`}
                                    className={`h-8 rounded-lg border flex flex-col items-center justify-center leading-none transition active:scale-90 ${styleObj.color}`}
                                  >
                                    <span className="text-[8px] opacity-75">{dayNum}</span>
                                    <span className="text-[10px] font-mono font-extrabold">{code}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                          <div>
                            <label className="block text-[9px] font-bold text-slate-500 mb-0.5">SGK Prim Günü</label>
                            <input
                              type="number"
                              min="0"
                              max="30"
                              value={r.days}
                              onChange={(e) =>
                                updateAttendanceField(r.id, {
                                  days: Math.min(30, Math.max(0, parseInt(e.target.value, 10) || 0)),
                                })
                              }
                              className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold"
                            />
                          </div>
                          <div className="col-span-2">
                            <label className="block text-[9px] font-bold text-slate-500 mb-0.5">SGK Eksik Gün Nedeni</label>
                            <select
                              value={r.missingDayReason || ''}
                              onChange={(e) => updateAttendanceField(r.id, { missingDayReason: e.target.value })}
                              className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-[10px] font-bold"
                            >
                              {SGK_MISSING_DAY_CODES.map((mc) => (
                                <option key={mc.code} value={mc.code}>{mc.label}</option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div className="bg-white rounded-xl p-2.5 border border-slate-200 space-y-2">
                          <p className="text-[10px] font-extrabold text-slate-700 uppercase">
                            2. Fazla Mesai Çeşitleri (Saat) & Eksik Çalışma
                          </p>
                          <div className="grid grid-cols-2 gap-2 text-[10px]">
                            <div>
                              <label className="text-slate-500 flex justify-between">
                                <span>%50 Hafta İçi (1.5x)</span>
                                <strong className="text-emerald-700">₺{formatCurrency(r.overtime50Pay)}</strong>
                              </label>
                              <input
                                type="number"
                                step="0.5"
                                min="0"
                                value={r.overtimeHours50 || 0}
                                onChange={(e) =>
                                  updateAttendanceField(r.id, { overtimeHours50: parseFloat(e.target.value) || 0 })
                                }
                                className="w-full mt-0.5 px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg font-bold"
                              />
                            </div>
                            <div>
                              <label className="text-slate-500 flex justify-between">
                                <span>%100 Hafta Tatili (2x)</span>
                                <strong className="text-emerald-700">₺{formatCurrency(r.overtime100Pay)}</strong>
                              </label>
                              <input
                                type="number"
                                step="0.5"
                                min="0"
                                value={r.overtimeHours100 || 0}
                                onChange={(e) =>
                                  updateAttendanceField(r.id, { overtimeHours100: parseFloat(e.target.value) || 0 })
                                }
                                className="w-full mt-0.5 px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg font-bold"
                              />
                            </div>
                            <div>
                              <label className="text-slate-500 flex justify-between">
                                <span>Bayram / UBGT (2x)</span>
                                <strong className="text-indigo-700">₺{formatCurrency(r.overtimeHolidayPay)}</strong>
                              </label>
                              <input
                                type="number"
                                step="0.5"
                                min="0"
                                value={r.overtimeHoursHoliday || 0}
                                onChange={(e) =>
                                  updateAttendanceField(r.id, { overtimeHoursHoliday: parseFloat(e.target.value) || 0 })
                                }
                                className="w-full mt-0.5 px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg font-bold"
                              />
                            </div>
                            <div>
                              <label className="text-slate-500 flex justify-between">
                                <span>Gece / Vardiya (1.25x)</span>
                                <strong className="text-indigo-700">₺{formatCurrency(r.overtimeNightPay)}</strong>
                              </label>
                              <input
                                type="number"
                                step="0.5"
                                min="0"
                                value={r.overtimeHoursNight || 0}
                                onChange={(e) =>
                                  updateAttendanceField(r.id, { overtimeHoursNight: parseFloat(e.target.value) || 0 })
                                }
                                className="w-full mt-0.5 px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg font-bold"
                              />
                            </div>
                            <div className="col-span-2">
                              <label className="text-rose-600 flex justify-between">
                                <span>Eksik Çalışma Saati Kesintisi (Saat)</span>
                                <strong className="text-rose-700">-₺{formatCurrency(r.missingHoursDeduction)}</strong>
                              </label>
                              <input
                                type="number"
                                step="0.5"
                                min="0"
                                value={r.missingHours || 0}
                                onChange={(e) =>
                                  updateAttendanceField(r.id, { missingHours: parseFloat(e.target.value) || 0 })
                                }
                                className="w-full mt-0.5 px-2 py-1 bg-rose-50/40 border border-rose-200 rounded-lg font-bold"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="bg-white rounded-xl p-2.5 border border-slate-200 space-y-2">
                          <p className="text-[10px] font-extrabold text-slate-700 uppercase">
                            3. Ek Ödemeler & Kesintiler (₺)
                          </p>
                          <div className="grid grid-cols-3 gap-1.5 text-[10px]">
                            <div>
                              <label className="text-slate-400 block">Prim / İkramiye</label>
                              <input
                                type="number"
                                value={r.bonus || 0}
                                onChange={(e) => updateAttendanceField(r.id, { bonus: parseFloat(e.target.value) || 0 })}
                                className="w-full px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg font-bold"
                              />
                            </div>
                            <div>
                              <label className="text-slate-400 block">Yemek (₺)</label>
                              <input
                                type="number"
                                value={r.mealAllowance || 0}
                                onChange={(e) =>
                                  updateAttendanceField(r.id, { mealAllowance: parseFloat(e.target.value) || 0 })
                                }
                                className="w-full px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg font-bold"
                              />
                            </div>
                            <div>
                              <label className="text-slate-400 block">Yol (₺)</label>
                              <input
                                type="number"
                                value={r.transportAllowance || 0}
                                onChange={(e) =>
                                  updateAttendanceField(r.id, { transportAllowance: parseFloat(e.target.value) || 0 })
                                }
                                className="w-full px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg font-bold"
                              />
                            </div>
                            <div>
                              <label className="text-slate-400 block">Aile/Çocuk (₺)</label>
                              <input
                                type="number"
                                value={r.familyAllowance || 0}
                                onChange={(e) =>
                                  updateAttendanceField(r.id, { familyAllowance: parseFloat(e.target.value) || 0 })
                                }
                                className="w-full px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg font-bold"
                              />
                            </div>
                            <div>
                              <label className="text-rose-500 block">Avans Kes. (₺)</label>
                              <input
                                type="number"
                                value={r.advanceDeduction || 0}
                                onChange={(e) =>
                                  updateAttendanceField(r.id, { advanceDeduction: parseFloat(e.target.value) || 0 })
                                }
                                className="w-full px-2 py-1 bg-rose-50/40 border border-rose-200 rounded-lg font-bold"
                              />
                            </div>
                            <div>
                              <label className="text-rose-500 block">Diğer Kes. (₺)</label>
                              <input
                                type="number"
                                value={r.otherDeduction || 0}
                                onChange={(e) =>
                                  updateAttendanceField(r.id, { otherDeduction: parseFloat(e.target.value) || 0 })
                                }
                                className="w-full px-2 py-1 bg-rose-50/40 border border-rose-200 rounded-lg font-bold"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="bg-slate-900 text-white rounded-xl p-2.5 text-[10px] grid grid-cols-2 gap-1.5 tabular-nums">
                          <div>SGK İşçi: <strong>₺{formatCurrency(r.sgkWorker + r.unempWorker)}</strong></div>
                          <div>GV + DV: <strong>₺{formatCurrency(r.payableIncomeTax + r.payableStampTax)}</strong></div>
                          <div>BES / İcra: <strong>₺{formatCurrency((r.besAmount || 0) + (r.garnishmentDeduction || 0))}</strong></div>
                          <div>Teşvik Kazancı: <strong className="text-emerald-400">₺{formatCurrency(r.incentiveDiscount)}</strong></div>
                          <div>İşveren Maliyeti: <strong className="text-indigo-300">₺{formatCurrency(r.totalEmployerCost)}</strong></div>
                          <div>Bankaya Net: <strong className="text-emerald-400">₺{formatCurrency(r.bankNetSalary)}</strong></div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="bg-white rounded-2xl p-3.5 border border-slate-200/90 space-y-2">
                <label className="flex items-center justify-between text-[11px] text-slate-600">
                  <span>Kümülatif vergi matrahlarını ileri aktar</span>
                  <input
                    type="checkbox"
                    checked={carryCumulative}
                    onChange={(e) => setCarryCumulative(e.target.checked)}
                    className="w-4 h-4 accent-blue-600"
                  />
                </label>
                <button
                  onClick={() => onPostPayrollVoucher({ yearMonth: payrollMonth, carryCumulative })}
                  className="w-full py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold active:scale-95 transition"
                >
                  {payrollMonth} TDHP Bordro Tahakkuk Fişi Kes
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {innerTab === 'sicil' && (
        <div className="space-y-3 pb-6">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                resetEmpForm();
                setShowSicilForm((p) => !p);
              }}
              className="flex-1 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 active:scale-95 transition"
            >
              <Plus className="w-4 h-4" />
              <span>{showSicilForm && !editingEmpId ? 'Formu Kapat' : 'Yeni Sicil Kartı Aç'}</span>
            </button>
          </div>

          <div className="bg-white rounded-2xl p-3 border border-slate-200/80 flex items-center gap-2">
            <span className="text-[11px] font-bold text-slate-700 shrink-0">Toplu Zam (%):</span>
            <input
              type="number"
              value={raisePct}
              onChange={(e) => setRaisePct(e.target.value)}
              className="w-20 px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold"
            />
            <button
              onClick={handleBulkRaise}
              className="flex-1 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold"
            >
              Tüm Sicillere Uygula
            </button>
          </div>

          {showSicilForm && (
            <form onSubmit={handleSaveEmployee} className="bg-white rounded-2xl p-4 border-2 border-blue-200 space-y-3 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-extrabold text-blue-900">
                  {editingEmpId ? 'Personel Sicil Kartı Düzenle (F10)' : '+ Yeni Personel Sicil Kartı (F10)'}
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    resetEmpForm();
                    setShowSicilForm(false);
                  }}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 mb-0.5">Ad Soyad *</label>
                  <input
                    type="text"
                    value={empForm.name}
                    onChange={(e) => setEmpForm((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Ad Soyad"
                    className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 mb-0.5">TC Kimlik No</label>
                  <input
                    type="text"
                    value={empForm.tcNo}
                    onChange={(e) => setEmpForm((p) => ({ ...p, tcNo: e.target.value }))}
                    placeholder="11 Haneli TC"
                    className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[9px] font-bold text-slate-400 mb-0.5">
                  Personel Statüsü / SGK Belge Türü
                </label>
                <select
                  value={empForm.status}
                  onChange={(e) => {
                    const st = e.target.value;
                    setEmpForm((p) => ({
                      ...p,
                      status: st,
                      lawCode: st === 'emekli' || st === 'emekli_kapici' ? 'SGDP' : p.lawCode === 'SGDP' ? '05510' : p.lawCode,
                    }));
                  }}
                  className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                >
                  {PERSONNEL_STATUTES.map((st) => (
                    <option key={st.id} value={st.id}>
                      {st.label} (Belge: {st.belgeTuru}) — {st.desc}
                    </option>
                  ))}
                </select>
              </div>

              {/* İŞKUR Meslek Kodu Seçici + İŞKUR'dan Canlı Çek / CSV Yükle */}
              <div className="bg-slate-50 rounded-xl p-2.5 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between gap-1 flex-wrap">
                  <label className="text-[9px] font-extrabold text-indigo-700 uppercase">
                    İŞKUR Meslek Kodu ({iskurCatalog.length} kod)
                  </label>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={syncingIskur}
                      onClick={async () => {
                        if (!onSyncIskur) return;
                        setSyncingIskur(true);
                        await onSyncIskur(iskurSearch);
                        setSyncingIskur(false);
                      }}
                      className="px-2 py-0.5 rounded-md bg-indigo-600 text-white text-[9px] font-bold flex items-center gap-1 disabled:opacity-60"
                    >
                      <RefreshCw className={`w-2.5 h-2.5 ${syncingIskur ? 'animate-spin' : ''}`} />
                      <span>İŞKUR'dan Çek</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => iskurFileRef.current?.click()}
                      className="px-2 py-0.5 rounded-md bg-white border border-slate-300 text-slate-700 text-[9px] font-bold"
                    >
                      CSV/JSON
                    </button>
                    <a
                      href={OFFICIAL_PORTAL_URLS.ISKUR_MESLEK}
                      target="_blank"
                      rel="noreferrer"
                      className="px-1.5 py-0.5 rounded-md bg-white border border-indigo-200 text-indigo-700 text-[9px] font-bold flex items-center gap-0.5"
                      title="Resmi İŞKUR Meslek Arama sayfasını aç"
                    >
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                    <input
                      ref={iskurFileRef}
                      type="file"
                      accept=".csv,.txt,.json"
                      className="hidden"
                      onChange={(e) => {
                        onImportIskurFile?.(e.target.files?.[0]);
                        e.target.value = '';
                      }}
                    />
                  </div>
                </div>
                <input
                  type="text"
                  value={iskurSearch}
                  onChange={(e) => setIskurSearch(e.target.value)}
                  placeholder="İŞKUR kodu veya meslek ara (örn: kapıcı, muhasebe, şoför)..."
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-[11px]"
                />
                <select
                  value={empForm.professionCode}
                  onChange={(e) => {
                    const code = e.target.value;
                    const found = iskurCatalog.find((x) => x.code === code);
                    setEmpForm((p) => ({
                      ...p,
                      professionCode: code,
                      role: found ? found.title : p.role,
                    }));
                  }}
                  className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-[11px] font-bold"
                >
                  <option value="">-- İŞKUR Listesinden Meslek Seç ({filteredIskur.length}) --</option>
                  {filteredIskur.map((m) => (
                    <option key={m.code} value={m.code}>
                      {m.code} - {m.title}
                    </option>
                  ))}
                </select>
                <div className="grid grid-cols-3 gap-1.5">
                  <input
                    type="text"
                    value={empForm.professionCode}
                    onChange={(e) => setEmpForm((p) => ({ ...p, professionCode: e.target.value }))}
                    placeholder="Kod (5153.01)"
                    className="col-span-1 px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-[11px] font-mono font-bold"
                  />
                  <input
                    type="text"
                    value={empForm.role}
                    onChange={(e) => setEmpForm((p) => ({ ...p, role: e.target.value }))}
                    placeholder="Görev / İş Tanımı"
                    className="col-span-2 px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-[11px]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[9px] font-bold text-slate-400 mb-0.5">
                  Tabi Olduğu SGK Kanun / Teşvik Maddesi
                </label>
                <select
                  value={empForm.lawCode}
                  onChange={(e) => setEmpForm((p) => ({ ...p, lawCode: e.target.value }))}
                  className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                >
                  {SGK_LAW_CODES.map((lw) => (
                    <option key={lw.code} value={lw.code}>{lw.label}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 mb-0.5">İşe Giriş Tarihi</label>
                  <input
                    type="date"
                    value={empForm.startDate}
                    onChange={(e) => setEmpForm((p) => ({ ...p, startDate: e.target.value }))}
                    className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 mb-0.5">Departman (Muhasebe)</label>
                  <select
                    value={empForm.department}
                    onChange={(e) => setEmpForm((p) => ({ ...p, department: e.target.value }))}
                    className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                  >
                    <option value="uretim">720 Üretim İşçiliği</option>
                    <option value="yonetim">770 Genel Yönetim</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 mb-0.5">Ücret Türü</label>
                  <select
                    value={empForm.salaryType}
                    onChange={(e) => setEmpForm((p) => ({ ...p, salaryType: e.target.value }))}
                    className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                  >
                    <option value="brut">Brüt</option>
                    <option value="net">Net</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 mb-0.5">Sözleşme Maaşı *</label>
                  <input
                    type="number"
                    step="0.01"
                    value={empForm.amount}
                    onChange={(e) => setEmpForm((p) => ({ ...p, amount: e.target.value }))}
                    placeholder="₺"
                    className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 mb-0.5">Engellilik</label>
                  <select
                    value={empForm.disabilityDegree}
                    onChange={(e) => setEmpForm((p) => ({ ...p, disabilityDegree: e.target.value }))}
                    className="w-full px-2 py-2 bg-slate-50 border border-slate-200 rounded-xl text-[10px] font-bold"
                  >
                    <option value="0">Yok</option>
                    <option value="1">1. Derece</option>
                    <option value="2">2. Derece</option>
                    <option value="3">3. Derece</option>
                  </select>
                </div>
              </div>

              <input
                type="text"
                value={empForm.iban}
                onChange={(e) => setEmpForm((p) => ({ ...p, iban: e.target.value }))}
                placeholder="Banka IBAN (TR...)"
                className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono"
              />

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 mb-0.5">Yemek (₺)</label>
                  <input
                    type="number"
                    value={empForm.mealAllowance}
                    onChange={(e) => setEmpForm((p) => ({ ...p, mealAllowance: e.target.value }))}
                    className="w-full px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 mb-0.5">Yol (₺)</label>
                  <input
                    type="number"
                    value={empForm.transportAllowance}
                    onChange={(e) => setEmpForm((p) => ({ ...p, transportAllowance: e.target.value }))}
                    className="w-full px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 mb-0.5">ÖSS / Nafaka</label>
                  <input
                    type="number"
                    value={empForm.alimony}
                    onChange={(e) => setEmpForm((p) => ({ ...p, alimony: e.target.value }))}
                    placeholder="Nafaka ₺"
                    className="w-full px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold"
                  />
                </div>
              </div>

              <label className="flex items-center justify-between text-[11px] text-slate-600">
                <span>Otomatik BES (%3) Kesintisi Uygula</span>
                <input
                  type="checkbox"
                  checked={empForm.besDeduction}
                  onChange={(e) => setEmpForm((p) => ({ ...p, besDeduction: e.target.checked }))}
                  className="w-4 h-4 accent-blue-600"
                />
              </label>

              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    resetEmpForm();
                    setShowSicilForm(false);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold"
                >
                  Vazgeç
                </button>
                <button type="submit" className="flex-1 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold">
                  {editingEmpId ? 'Sicil Kartını Güncelle' : 'Sicil Kartını Kaydet'}
                </button>
              </div>
            </form>
          )}

          <div className="space-y-2">
            {allEmployees.map((emp) => {
              const stObj = PERSONNEL_STATUTES.find((s) => s.id === (emp.status || 'normal'));
              return (
                <div
                  key={emp.id}
                  className="bg-white rounded-2xl p-3.5 border border-slate-200/80 flex items-center justify-between gap-2 shadow-sm"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <p className="text-xs font-bold text-slate-900 truncate">{emp.name}</p>
                      <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-blue-50 text-blue-700">
                        {emp.lawCode || '05510'}
                      </span>
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700">
                        {stObj?.label?.split(' (')[0] || 'Normal'}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-500 truncate mt-0.5">
                      {emp.professionCode ? `[${emp.professionCode}] ` : ''}
                      {emp.role}
                    </p>
                    <p className="text-[10px] text-slate-600 font-semibold mt-0.5">
                      {emp.salaryType === 'net' ? 'Net' : 'Brüt'} ₺{formatCurrency(emp.amount)} • Giriş: {emp.startDate || '-'}
                    </p>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <button
                      onClick={() => handleEditEmployee(emp)}
                      className="p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteEmployee(emp.id)}
                      className="p-2 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-100"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {innerTab === 'icra' && (
        <div className="space-y-3">
          <form
            onSubmit={handleAddGarnishment}
            className="bg-white rounded-2xl p-4 border border-slate-200/90 space-y-2.5 shadow-sm"
          >
            <h3 className="text-xs font-bold text-slate-900">+ Yeni İcra Dosyası Tanımla</h3>
            <select
              value={selectedGarnishEmpId || allEmployees[0]?.id || ''}
              onChange={(e) => setSelectedGarnishEmpId(e.target.value)}
              className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
            >
              {allEmployees.map((emp) => (
                <option key={emp.id} value={emp.id}>{emp.name}</option>
              ))}
            </select>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={garnishForm.fileNo}
                onChange={(e) => setGarnishForm((p) => ({ ...p, fileNo: e.target.value }))}
                placeholder="Dosya No (2026/142 E.) *"
                className="px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono"
              />
              <input
                type="text"
                value={garnishForm.office}
                onChange={(e) => setGarnishForm((p) => ({ ...p, office: e.target.value }))}
                placeholder="İcra Dairesi"
                className="px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={garnishForm.creditor}
                onChange={(e) => setGarnishForm((p) => ({ ...p, creditor: e.target.value }))}
                placeholder="Alacaklı Adı"
                className="px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
              />
              <input
                type="number"
                step="0.01"
                value={garnishForm.totalDebt}
                onChange={(e) => setGarnishForm((p) => ({ ...p, totalDebt: e.target.value }))}
                placeholder="Toplam Borç (₺) *"
                className="px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
              />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <select
                value={garnishForm.mode}
                onChange={(e) => setGarnishForm((p) => ({ ...p, mode: e.target.value }))}
                className="px-2 py-2 bg-slate-50 border border-slate-200 rounded-xl text-[11px] font-bold"
              >
                <option value="ratio">Oran (%)</option>
                <option value="fixed">Sabit (₺)</option>
              </select>
              <input
                type="number"
                value={garnishForm.mode === 'ratio' ? garnishForm.ratePct : garnishForm.fixedAmount}
                onChange={(e) =>
                  setGarnishForm((p) =>
                    p.mode === 'ratio'
                      ? { ...p, ratePct: e.target.value }
                      : { ...p, fixedAmount: e.target.value }
                  )
                }
                placeholder={garnishForm.mode === 'ratio' ? 'Oran (%25)' : 'Aylık ₺'}
                className="px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
              />
              <input
                type="number"
                min="1"
                value={garnishForm.priority}
                onChange={(e) => setGarnishForm((p) => ({ ...p, priority: e.target.value }))}
                placeholder="Sıra (1)"
                className="px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
              />
            </div>
            <input
              type="text"
              value={garnishForm.iban}
              onChange={(e) => setGarnishForm((p) => ({ ...p, iban: e.target.value }))}
              placeholder="İcra Dairesi IBAN (Opsiyonel)"
              className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono"
            />
            <button type="submit" className="w-full py-2.5 rounded-xl bg-rose-600 text-white text-xs font-bold">
              İcra Dosyasını Personele Ekle
            </button>
          </form>

          <div className="space-y-2">
            {allEmployees.flatMap((emp) =>
              (emp.garnishments || []).map((g) => {
                const rem = Math.max(0, (Number(g.totalDebt) || 0) - (Number(g.paidAmount) || 0));
                const matchRow = rows.find((r) => r.id === emp.id);
                const monthlyCut = matchRow?.garnishmentDeduction || 0;
                return (
                  <div key={g.id} className="bg-white rounded-2xl p-3.5 border border-slate-200/90 space-y-2 shadow-sm">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-bold text-slate-900">
                          {emp.name} • <span className="font-mono text-rose-700">{g.fileNo}</span>
                        </p>
                        <p className="text-[10px] text-slate-500">
                          {g.office} • Alacaklı: {g.creditor} • Sıra: #{g.priority}
                        </p>
                      </div>
                      <button
                        onClick={() => handleDeleteGarnishment(emp.id, g.id)}
                        className="p-1 text-slate-400 hover:text-rose-600"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5 text-[10px] bg-slate-50 p-2 rounded-xl text-center tabular-nums">
                      <div>
                        <p className="text-slate-400">Toplam Borç</p>
                        <p className="font-bold text-slate-800">₺{formatCurrency(g.totalDebt)}</p>
                      </div>
                      <div>
                        <p className="text-slate-400">Tahsil Edilen</p>
                        <p className="font-bold text-emerald-700">₺{formatCurrency(g.paidAmount)}</p>
                      </div>
                      <div>
                        <p className="text-slate-400">Kalan Borç</p>
                        <p className="font-extrabold text-rose-700">₺{formatCurrency(rem)}</p>
                      </div>
                    </div>
                    {rem > 0 && monthlyCut > 0 && (
                      <button
                        onClick={() => handleRecordGarnishmentPayment(emp.id, g.id, monthlyCut)}
                        className="w-full py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold"
                      >
                        Bu Ayın Kesintisini Tahsil İşle (₺{formatCurrency(monthlyCut)})
                      </button>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {innerTab === 'tazminat' && (
        <div className="space-y-3">
          <div className="bg-white rounded-2xl p-4 border border-slate-200/90 space-y-2.5 shadow-sm">
            <h3 className="text-xs font-bold text-slate-900">Kıdem & İhbar Tazminatı Hesapla</h3>
            <select
              value={sevEmpId || allEmployees[0]?.id || ''}
              onChange={(e) => setSevEmpId(e.target.value)}
              className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
            >
              {allEmployees.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.name} (Giriş: {emp.startDate || '-'})
                </option>
              ))}
            </select>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[9px] font-bold text-slate-400 mb-0.5">İşten Çıkış Tarihi</label>
                <input
                  type="date"
                  value={sevExitDate}
                  onChange={(e) => setSevExitDate(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-[9px] font-bold text-slate-400 mb-0.5">Aylık Yan Hak İlave (₺)</label>
                <input
                  type="number"
                  value={sevExtraMonthly}
                  onChange={(e) => setSevExtraMonthly(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold"
                />
              </div>
            </div>
            <label className="flex items-center justify-between text-[11px] text-slate-600 cursor-pointer">
              <span>İhbar Tazminatı Dahil Edilsin</span>
              <input
                type="checkbox"
                checked={sevIncludeNotice}
                onChange={(e) => setSevIncludeNotice(e.target.checked)}
                className="w-4 h-4 accent-blue-600"
              />
            </label>
          </div>

          {severanceCalc && (
            <div className="bg-white rounded-2xl p-4 border border-slate-200/90 space-y-3 shadow-sm">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-900">
                  Çalışma Süresi: {severanceCalc.years} Yıl {severanceCalc.months} Ay {severanceCalc.days} Gün
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700">
                  Tavan: ₺{formatCurrency(severanceCalc.ceiling)}
                </span>
              </div>

              <div className="divide-y divide-slate-100 text-xs">
                <div className="py-1.5 flex justify-between">
                  <span className="text-slate-500">Giydirilmiş Brüt Ücret</span>
                  <strong className="tabular-nums">₺{formatCurrency(severanceCalc.dressedGross)}</strong>
                </div>
                <div className="py-1.5 flex justify-between">
                  <span className="text-slate-500">
                    Net Kıdem Tazminatı {!severanceCalc.eligibleForSeverance ? '(1 Yıl Altı)' : ''}
                  </span>
                  <strong className="text-emerald-700 tabular-nums">
                    ₺{formatCurrency(severanceCalc.netSeverance)}
                  </strong>
                </div>
                <div className="py-1.5 flex justify-between">
                  <span className="text-slate-500">
                    Net İhbar Tazminatı ({severanceCalc.noticeWeeks} Hafta)
                  </span>
                  <strong className="text-emerald-700 tabular-nums">
                    ₺{formatCurrency(severanceCalc.netNotice)}
                  </strong>
                </div>
                <div className="py-2 flex justify-between text-sm">
                  <span className="font-bold text-slate-900">Ödenecek Toplam Net</span>
                  <strong className="text-emerald-700 tabular-nums">
                    ₺{formatCurrency(severanceCalc.totalNetPayable)}
                  </strong>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() =>
                    onOpenPrintPreview(
                      {
                        title: `Kıdem & İhbar Tazminatı Bordrosu`,
                        companyName,
                        periodText: `${severanceCalc.emp.name} | Çıkış: ${sevExitDate}`,
                        summaryCards: [
                          { label: 'Kıdem Süresi', value: `${severanceCalc.years}Y ${severanceCalc.months}A ${severanceCalc.days}G` },
                          { label: 'Net Kıdem', value: `₺${formatCurrency(severanceCalc.netSeverance)}` },
                          { label: 'Net İhbar', value: `₺${formatCurrency(severanceCalc.netNotice)}` },
                          { label: 'Toplam Ödenecek', value: `₺${formatCurrency(severanceCalc.totalNetPayable)}` },
                        ],
                        headers: [{ label: 'Kalem' }, { label: 'Tutar (₺)', align: 'right' }],
                        rows: [
                          ['Giydirilmiş Brüt Ücret', formatCurrency(severanceCalc.dressedGross)],
                          ['Kıdem Esas Tavan Ücret', formatCurrency(severanceCalc.severanceBase)],
                          ['Brüt Kıdem Tazminatı', formatCurrency(severanceCalc.grossSeverance)],
                          ['Kıdem Damga Vergisi (-)', formatCurrency(-severanceCalc.severanceStamp)],
                          ['Brüt İhbar Tazminatı', formatCurrency(severanceCalc.grossNotice)],
                          ['İhbar Gelir & Damga Vergisi (-)', formatCurrency(-(severanceCalc.noticeIncomeTax + severanceCalc.noticeStamp))],
                        ],
                        footerRow: ['ÖDENECEK TOPLAM NET', formatCurrency(severanceCalc.totalNetPayable)],
                      },
                      `tazminat-${severanceCalc.emp.name.toLowerCase().replace(/\s+/g, '-')}`
                    )
                  }
                  className="py-2 rounded-xl bg-slate-900 text-white text-xs font-bold"
                >
                  Bordro Yazdır / PDF
                </button>
                <button
                  onClick={handlePostSeveranceVoucher}
                  className="py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
                >
                  TDHP Fişi Kes
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {innerTab === 'izin' && (
        <div className="space-y-3">
          <div className="space-y-2">
            {allEmployees.map((r) => {
              const entitled = calcLegalAnnualLeaveDays(r.startDate);
              const used = (payroll.leaveRecords || [])
                .filter((lv) => lv.employeeId === r.id && lv.type === 'Yıllık İzin')
                .reduce((s, lv) => s + (Number(lv.days) || 0), 0);
              const remaining = Math.max(0, entitled - used);
              return (
                <div key={r.id} className="bg-white rounded-2xl p-3.5 border border-slate-200/90 space-y-2">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-xs font-bold text-slate-900">{r.name}</p>
                      <p className="text-[10px] text-slate-500">İşe Giriş: {r.startDate || '-'}</p>
                    </div>
                    <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
                      Kalan: {remaining} Gün
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 text-[10px] bg-slate-50 p-2 rounded-xl text-center">
                    <div><p className="text-slate-400">Yasal Hak</p><p className="font-bold text-slate-800">{entitled} Gün</p></div>
                    <div><p className="text-slate-400">Kullanılan</p><p className="font-bold text-amber-700">{used} Gün</p></div>
                    <div><p className="text-slate-400">Kalan</p><p className="font-extrabold text-emerald-700">{remaining} Gün</p></div>
                  </div>
                </div>
              );
            })}
          </div>

          <form onSubmit={handleAddLeaveRecord} className="bg-white rounded-2xl p-4 border border-slate-200/90 space-y-2.5">
            <h3 className="text-xs font-bold text-slate-900">+ Yeni İzin Kaydı / İzin İstek Formu</h3>
            <select
              value={leaveForm.employeeId || allEmployees[0]?.id || ''}
              onChange={(e) => setLeaveForm((p) => ({ ...p, employeeId: e.target.value }))}
              className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
            >
              {allEmployees.map((r) => (
                <option key={r.id} value={r.id}>{r.name}</option>
              ))}
            </select>
            <div className="grid grid-cols-3 gap-2">
              <input
                type="date"
                value={leaveForm.startDate}
                onChange={(e) => setLeaveForm((p) => ({ ...p, startDate: e.target.value }))}
                className="px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-[11px] font-bold"
              />
              <input
                type="number"
                min="1"
                value={leaveForm.days}
                onChange={(e) => setLeaveForm((p) => ({ ...p, days: e.target.value }))}
                placeholder="Gün"
                className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold"
              />
              <select
                value={leaveForm.type}
                onChange={(e) => setLeaveForm((p) => ({ ...p, type: e.target.value }))}
                className="px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-[10px] font-bold"
              >
                <option value="Yıllık İzin">Yıllık İzin</option>
                <option value="Ücretsiz İzin">Ücretsiz İzin</option>
                <option value="Rapor / İstirahat">Rapor</option>
                <option value="Mazeret İzni">Mazeret</option>
              </select>
            </div>
            <input
              type="text"
              value={leaveForm.note}
              onChange={(e) => setLeaveForm((p) => ({ ...p, note: e.target.value }))}
              placeholder="Açıklama (Opsiyonel)"
              className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
            />
            <button type="submit" className="w-full py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold">
              İzin Kaydını Ekle
            </button>
          </form>
        </div>
      )}

      {innerTab === 'evrak' && (
        <div className="space-y-3">
          <div className="bg-white rounded-2xl p-4 border border-slate-200/90 space-y-2.5">
            <h3 className="text-xs font-bold text-slate-900">Banka Maaş Ödeme Listesi ({payrollMonth})</h3>
            <p className="text-[10px] text-slate-500">
              İcra, nafaka ve avans kesintileri düşüldükten sonra personellerin IBAN hesaplarına yatacak net liste.
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => onOpenPrintPreview(buildBankPaymentPayload(), `banka-maas-${payrollMonth}`)}
                className="py-2 rounded-xl bg-slate-900 text-white text-xs font-bold"
              >
                Yazdır / PDF
              </button>
              <button
                onClick={() => exportTableToExcel(buildBankPaymentPayload(), `banka-maas-${payrollMonth}`, showToast)}
                className="py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
              >
                Banka Excel (.xls)
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-slate-200/90 space-y-2.5">
            <h3 className="text-xs font-bold text-slate-900">Personel Özlük & SGK Evrakları</h3>
            <select
              value={docEmpId || allEmployees[0]?.id || ''}
              onChange={(e) => setDocEmpId(e.target.value)}
              className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
            >
              {allEmployees.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.name} (TC: {emp.tcNo || '-'})
                </option>
              ))}
            </select>

            {(() => {
              const target = allEmployees.find((e) => e.id === docEmpId) || allEmployees[0];
              if (!target) return null;
              return (
                <div className="grid grid-cols-1 gap-2 pt-1">
                  <button
                    onClick={() =>
                      onOpenPrintPreview(
                        {
                          title: 'Çalışma Belgesi (4857 Sayılı İş Kanunu Md. 28)',
                          companyName,
                          periodText: `Düzenleme: ${new Date().toLocaleDateString('tr-TR')}`,
                          headers: [{ label: 'Bilgi' }, { label: 'Değer' }],
                          rows: [
                            ['Personel Adı Soyadı', target.name],
                            ['TC Kimlik No', target.tcNo || '-'],
                            ['Görevi / Meslek Kodu', `${target.role || '-'} (${target.professionCode || '-'})`],
                            ['İşe Giriş Tarihi', target.startDate || '-'],
                            ['İşten Çıkış Tarihi', target.exitDate || 'Devam Ediyor'],
                            ['SGK İşyeri Sicil No', workplace.sgkSicilNo || '-'],
                          ],
                        },
                        `calisma-belgesi-${target.name.toLowerCase().replace(/\s+/g, '-')}`
                      )
                    }
                    className="py-2 px-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold text-left flex justify-between items-center"
                  >
                    <span>Çalışma Belgesi Oluştur (PDF/Yazdır)</span>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </button>
                  <button
                    onClick={() =>
                      onOpenPrintPreview(
                        {
                          title: 'İbraname & Hesap Tasfiye Belgesi',
                          companyName,
                          periodText: `${target.name} (TC: ${target.tcNo || '-'})`,
                          headers: [{ label: 'Madde' }, { label: 'Açıklama' }],
                          rows: [
                            ['İşveren', companyName],
                            ['Çalışan', `${target.name} • TC: ${target.tcNo || '-'}`],
                            ['Çalışma Dönemi', `${target.startDate || '-'} — ${target.exitDate || new Date().toISOString().split('T')[0]}`],
                            ['Ödeme IBAN', target.iban || '-'],
                            ['Beyan', 'Tüm ücret, fazla mesai, yıllık izin ve yasal haklarımı banka kanalıyla eksiksiz teslim aldım.'],
                          ],
                        },
                        `ibraname-${target.name.toLowerCase().replace(/\s+/g, '-')}`
                      )
                    }
                    className="py-2 px-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold text-left flex justify-between items-center"
                  >
                    <span>İbraname Belgesi Hazırla (PDF/Yazdır)</span>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </button>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {innerTab === 'muhsgk' && (
        <div className="bg-white rounded-2xl p-4 border border-slate-200/90 space-y-2.5 text-xs">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-slate-900">MUHSGK / APHB İcmali ({payrollMonth})</h3>
            <span className="text-[10px] font-mono font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
              {rows.length} Sigortalı
            </span>
          </div>
          <div className="divide-y divide-slate-100">
            <div className="py-1.5 flex justify-between">
              <span className="text-slate-500">Prime Esas Kazanç Toplamı</span>
              <strong className="tabular-nums">₺{formatCurrency(rows.reduce((s, r) => s + (r.sgkBase || 0), 0))}</strong>
            </div>
            <div className="py-1.5 flex justify-between">
              <span className="text-slate-500">Toplam Ödenecek SGK Primi (361)</span>
              <strong className="tabular-nums">₺{formatCurrency(totals.totalSgk)}</strong>
            </div>
            <div className="py-1.5 flex justify-between">
              <span className="text-slate-500">Muhtasar Gelir Vergisi (360.02)</span>
              <strong className="tabular-nums">₺{formatCurrency(totals.incomeTax)}</strong>
            </div>
            <div className="py-1.5 flex justify-between">
              <span className="text-slate-500">Damga Vergisi (360.03)</span>
              <strong className="tabular-nums">₺{formatCurrency(totals.stampTax)}</strong>
            </div>
            <div className="py-1.5 flex justify-between">
              <span className="text-slate-500">Kanun Teşvik Kazancı (5510/6111)</span>
              <strong className="text-emerald-700 tabular-nums">₺{formatCurrency(totals.incentive)}</strong>
            </div>
          </div>
        </div>
      )}

      {innerTab === 'iskolu' && (
        <div className="space-y-3">
          <div className="bg-white rounded-2xl p-3.5 border border-slate-200/80 space-y-2.5">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              <h3 className="text-xs font-bold text-slate-900">SGK İşyeri & İşkolu (NACE) Bilgileri</h3>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[10px] font-semibold text-slate-400 mb-0.5">KVSK Prim Oranı (%)</label>
                <input
                  type="number"
                  step="0.05"
                  value={workplace.kvskRate}
                  onChange={(e) =>
                    setPayroll((p) => ({
                      ...p,
                      sgkWorkplace: { ...p.sgkWorkplace, kvskRate: parseFloat(e.target.value) || 0 },
                    }))
                  }
                  className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-[10px] font-semibold text-slate-400 mb-0.5">5510 Teşvik (%)</label>
                <input
                  type="number"
                  step="1"
                  value={workplace.incentive5510Rate}
                  onChange={(e) =>
                    setPayroll((p) => ({
                      ...p,
                      sgkWorkplace: { ...p.sgkWorkplace, incentive5510Rate: parseFloat(e.target.value) || 0 },
                    }))
                  }
                  className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold"
                />
              </div>
            </div>
            <input
              type="text"
              value={workplace.sgkSicilNo || ''}
              onChange={(e) =>
                setPayroll((p) => ({
                  ...p,
                  sgkWorkplace: { ...p.sgkWorkplace, sgkSicilNo: e.target.value },
                }))
              }
              placeholder="26 Haneli SGK İşyeri Sicil No"
              className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono"
            />
          </div>

          <div className="bg-white rounded-2xl p-3.5 border border-slate-200/80 space-y-2.5">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <p className="text-xs font-bold text-slate-900">SGK İşkolu Kodu (NACE Rev.2 • {naceCatalog.length})</p>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={syncingNace}
                  onClick={async () => {
                    if (!onSyncNace) return;
                    setSyncingNace(true);
                    await onSyncNace(naceSearch);
                    setSyncingNace(false);
                  }}
                  className="px-2 py-1 rounded-lg bg-blue-600 text-white text-[10px] font-bold flex items-center gap-1 disabled:opacity-60"
                >
                  <RefreshCw className={`w-3 h-3 ${syncingNace ? 'animate-spin' : ''}`} />
                  <span>SGK/NACE Çek</span>
                </button>
                <button
                  type="button"
                  onClick={() => naceFileRef.current?.click()}
                  className="px-2 py-1 rounded-lg bg-slate-100 text-slate-700 text-[10px] font-bold"
                >
                  CSV/JSON
                </button>
                <input
                  ref={naceFileRef}
                  type="file"
                  accept=".csv,.txt,.json"
                  className="hidden"
                  onChange={(e) => {
                    onImportNaceFile?.(e.target.files?.[0]);
                    e.target.value = '';
                  }}
                />
              </div>
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={naceSearch}
                onChange={(e) => setNaceSearch(e.target.value)}
                placeholder="Kod veya sektör ara..."
                className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
              />
            </div>
            <div className="max-h-52 overflow-y-auto divide-y divide-slate-100 border border-slate-100 rounded-xl">
              {filteredNace.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => handleSelectNace(item)}
                  className={`w-full p-2.5 text-left flex items-start justify-between gap-2 ${
                    workplace.naceCode === item.code ? 'bg-blue-50' : 'hover:bg-slate-50'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-[11px] font-bold text-blue-700">{item.code}</span>
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700">
                        {item.hazard}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-700 mt-0.5">{item.title}</p>
                  </div>
                  {workplace.naceCode === item.code && <Check className="w-4 h-4 text-blue-600 shrink-0" />}
                </button>
              ))}
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!customNace.code.trim() || !customNace.title.trim()) return;
              handleSelectNace({ ...customNace, kvskRate: workplace.kvskRate || 2.25 });
              setCustomNace({ code: '', title: '', hazard: 'Tehlikeli', isManufacturing: false });
            }}
            className="bg-white rounded-2xl p-3.5 border border-slate-200/80 space-y-2"
          >
            <p className="text-xs font-bold text-slate-900">Manuel İşkolu Kodu Ekle</p>
            <div className="grid grid-cols-3 gap-2">
              <input
                type="text"
                value={customNace.code}
                onChange={(e) => setCustomNace((p) => ({ ...p, code: e.target.value }))}
                placeholder="Kod (47.91)"
                className="col-span-1 px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono"
              />
              <input
                type="text"
                value={customNace.title}
                onChange={(e) => setCustomNace((p) => ({ ...p, title: e.target.value }))}
                placeholder="Faaliyet Adı"
                className="col-span-2 px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
              />
            </div>
            <button type="submit" className="w-full py-2 rounded-xl bg-slate-900 text-white text-xs font-bold">
              Özel NACE Kodunu Uygula
            </button>
          </form>
        </div>
      )}

      {innerTab === 'parametre' && (
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 space-y-3">
          <p className="text-xs font-bold text-slate-900">Yasal Bordro, Kıdem & İstisna Parametreleri</p>
          <div className="grid grid-cols-2 gap-2.5">
            {[
              { key: 'minWageGross', label: 'Brüt Asgari Ücret (₺)' },
              { key: 'sgkCeiling', label: 'SGK Tavan Ücreti (₺)' },
              { key: 'severanceCeiling', label: 'Kıdem Tazm. Tavanı (₺)' },
              { key: 'bracket1Limit', label: '1. Dilim %15 (₺)' },
              { key: 'bracket2Limit', label: '2. Dilim %20 (₺)' },
              { key: 'mealDailyExemptGv', label: 'Günlük Yemek GV İst.' },
              { key: 'mealDailyExemptSgk', label: 'Günlük Yemek SGK İst.' },
            ].map((f) => (
              <div key={f.key}>
                <label className="block text-[10px] font-semibold text-slate-400 mb-0.5">{f.label}</label>
                <input
                  type="number"
                  step="0.01"
                  value={params[f.key] ?? 0}
                  onChange={(e) =>
                    setPayroll((p) => ({
                      ...p,
                      params: { ...p.params, [f.key]: parseFloat(e.target.value) || 0 },
                    }))
                  }
                  className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// E-MÜKELLEF, TOPLU KİRA/BORDRO, GİB e-TEBLİGAT & SGK e-VİZİTE ONAY MODÜLÜ
// ============================================================================
function EmukellefAndBatchModule({
  companies,
  setCompanies,
  activeCompanyId,
  bridgeUrl,
  setBridgeUrl,
  onSwitchCompany,
  onBatchPostRents,
  onBatchPostPayrolls,
  onExportZirveExcel,
  onBack,
  showToast,
}) {
  const [innerTab, setInnerTab] = useState('toplu');
  const [selectedIds, setSelectedIds] = useState(() => companies.map((c) => c.id));
  const [targetMonth, setTargetMonth] = useState(getCurrentMonthPrefix());
  const [isScanning, setIsScanning] = useState(false);
  const [busyCompAction, setBusyCompAction] = useState('');
  const [bridgeStatus, setBridgeStatus] = useState('checking'); // checking | connected | offline
  const [vaultCompId, setVaultCompId] = useState(activeCompanyId || companies[0]?.id || '');
  const [showSecrets, setShowSecrets] = useState(false);

  const normalizedBridge = (bridgeUrl || 'http://localhost:4141').replace(/\/$/, '');

  const checkBridgeHealth = async (silent = true) => {
    setBridgeStatus('checking');
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 1800);
      const res = await fetch(`${normalizedBridge}/api/health`, { signal: controller.signal });
      clearTimeout(timer);
      if (res.ok) {
        setBridgeStatus('connected');
        if (!silent) showToast('Yerel köprü servisi bağlı ve hazır ✓');
        return true;
      }
      setBridgeStatus('offline');
      if (!silent) showToast('Yerel köprü servisi yanıt vermedi.', 'error');
      return false;
    } catch {
      setBridgeStatus('offline');
      if (!silent) showToast('Yerel köprü kapalı (cd bridge && npm start ile başlatın).', 'error');
      return false;
    }
  };

  useEffect(() => {
    checkBridgeHealth(true);
  }, [normalizedBridge]);

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (selectedIds.length === companies.length) setSelectedIds([]);
    else setSelectedIds(companies.map((c) => c.id));
  };

  const updateCompanyRent = (compId, patch) => {
    setCompanies((prev) =>
      prev.map((c) =>
        c.id === compId
          ? { ...c, rentConfig: { ...(c.rentConfig || createDefaultRentConfig(false)), ...patch } }
          : c
      )
    );
  };

  const updateCompanyEmukellef = (compId, patch) => {
    setCompanies((prev) =>
      prev.map((c) =>
        c.id === compId
          ? { ...c, emukellef: { ...(c.emukellef || createDefaultEmukellef(c.name)), ...patch } }
          : c
      )
    );
  };

  const updateCompanyCredentials = (compId, credPatch) => {
    setCompanies((prev) =>
      prev.map((c) => {
        if (c.id !== compId) return c;
        const baseEm = c.emukellef || createDefaultEmukellef(c.name);
        return {
          ...c,
          emukellef: {
            ...baseEm,
            credentials: {
              ...(baseEm.credentials || createDefaultEmukellef(c.name).credentials),
              ...credPatch,
            },
          },
        };
      })
    );
  };

  const mergeCompanyNotifications = (compId, incomingList) => {
    if (!Array.isArray(incomingList) || incomingList.length === 0) return;
    const nowStamp = `${new Date().toISOString().split('T')[0]} ${new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}`;
    setCompanies((prev) =>
      prev.map((c) => {
        if (c.id !== compId) return c;
        const baseEm = c.emukellef || createDefaultEmukellef(c.name);
        const existing = baseEm.notifications || [];
        const existingKeys = new Set(existing.map((n) => `${n.date}|${n.title}`));
        const fresh = incomingList.filter((n) => !existingKeys.has(`${n.date}|${n.title}`));
        return {
          ...c,
          emukellef: {
            ...baseEm,
            lastSync: nowStamp,
            notifications: [...fresh, ...existing],
          },
        };
      })
    );
  };

  const mergeCompanyReports = (compId, incomingList) => {
    if (!Array.isArray(incomingList) || incomingList.length === 0) return;
    const nowStamp = `${new Date().toISOString().split('T')[0]} ${new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}`;
    setCompanies((prev) =>
      prev.map((c) => {
        if (c.id !== compId) return c;
        const baseEm = c.emukellef || createDefaultEmukellef(c.name);
        const existing = baseEm.reports || [];
        const existingKeys = new Set(existing.map((r) => `${r.employeeName}|${r.startDate}|${r.endDate}`));
        const fresh = incomingList.filter((r) => !existingKeys.has(`${r.employeeName}|${r.startDate}|${r.endDate}`));
        return {
          ...c,
          emukellef: {
            ...baseEm,
            lastSync: nowStamp,
            reports: [...fresh, ...existing],
          },
        };
      })
    );
  };

  const handleFetchGibForCompany = async (comp) => {
    const key = `gib:${comp.id}`;
    setBusyCompAction(key);
    try {
      const res = await fetch(`${normalizedBridge}/api/gib/fetch-tebligat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyId: comp.id,
          companyName: comp.name,
          vkn: comp.emukellef?.vkn || '',
          credentials: comp.emukellef?.credentials || {},
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || 'GİB sorgusu başarısız.');
      if (data.notifications?.length) mergeCompanyNotifications(comp.id, data.notifications);
      setBridgeStatus('connected');
      showToast(data.message || `${comp.name} e-Tebligat sorgusu tamamlandı.`);
    } catch {
      setBridgeStatus('offline');
      window.open(OFFICIAL_PORTAL_URLS.GIB_DIJITAL, '_blank', 'noopener,noreferrer');
      showToast(
        'Yerel köprü kapalı olduğundan GİB Dijital Vergi Dairesi yeni sekmede açıldı. Otomatik çekim için bridge servisini başlatın.'
      );
    } finally {
      setBusyCompAction('');
    }
  };

  const handleOpenSgkViziteForCompany = async (comp) => {
    const key = `sgk:${comp.id}`;
    setBusyCompAction(key);
    try {
      const res = await fetch(`${normalizedBridge}/api/sgk/open-vizite`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyId: comp.id,
          companyName: comp.name,
          vkn: comp.emukellef?.vkn || '',
          credentials: comp.emukellef?.credentials || {},
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || 'SGK e-Vizite açılamadı.');
      if (data.reports?.length) mergeCompanyReports(comp.id, data.reports);
      setBridgeStatus('connected');
      showToast(data.message || `${comp.name} SGK e-Vizite sayfası açıldı.`);
    } catch {
      setBridgeStatus('offline');
      window.open(OFFICIAL_PORTAL_URLS.SGK_EVIZITE, '_blank', 'noopener,noreferrer');
      showToast(
        'Yerel köprü kapalı olduğundan SGK e-Vizite sayfası yeni sekmede açıldı. Otomatik giriş ve rapor çekimi için bridge servisini başlatın.'
      );
    } finally {
      setBusyCompAction('');
    }
  };

  const handleMarkNotificationRead = (compId, ntfId) => {
    setCompanies((prev) =>
      prev.map((c) => {
        if (c.id !== compId) return c;
        return {
          ...c,
          emukellef: {
            ...c.emukellef,
            notifications: (c.emukellef?.notifications || []).map((n) =>
              n.id === ntfId ? { ...n, status: 'okundu' } : n
            ),
          },
        };
      })
    );
  };

  const handleApproveSgkReport = async (compId, rep, approvalType = 'calismadi') => {
    const label = approvalType === 'calisti' ? 'Çalıştı' : 'Çalışmadı';
    let bridgeApproved = false;

    if (bridgeStatus === 'connected') {
      try {
        const res = await fetch(`${normalizedBridge}/api/sgk/approve-report`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            companyId: compId,
            reportId: rep.id,
            employeeName: rep.employeeName,
            approvalType,
          }),
        });
        const data = await res.json();
        if (res.ok && data.ok) {
          bridgeApproved = true;
          showToast(data.message || `SGK e-Vizite ekranında "${label}" onayı hazırlandı.`);
        } else if (data.needsLogin) {
          showToast(data.error, 'error');
          return;
        }
      } catch {
        setBridgeStatus('offline');
      }
    }

    setCompanies((prev) =>
      prev.map((c) => {
        if (c.id !== compId) return c;
        return {
          ...c,
          emukellef: {
            ...c.emukellef,
            reports: (c.emukellef?.reports || []).map((r) =>
              r.id === rep.id ? { ...r, status: 'onaylandi', approvalType } : r
            ),
          },
        };
      })
    );

    if (!bridgeApproved) {
      showToast(`Rapor yerelde "${label} Onaylandı" işaretlendi. SGK portalında onaylamak için "SGK Aç" butonunu kullanabilirsiniz.`);
    }
  };

  const handleRunBulkScan = async () => {
    setIsScanning(true);
    const nowLabel = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
    const today = new Date().toISOString().split('T')[0];

    try {
      const targetPayload = companies
        .filter((c) => selectedIds.includes(c.id))
        .map((c) => ({
          id: c.id,
          name: c.name,
          vkn: c.emukellef?.vkn || '',
          credentials: c.emukellef?.credentials || {},
        }));

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 4500);
      const res = await fetch(`${normalizedBridge}/api/emukellef/scan`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ companies: targetPayload }),
        signal: controller.signal,
      });
      clearTimeout(timeout);
      if (res.ok) {
        const data = await res.json();
        setBridgeStatus('connected');
        (data.results || []).forEach((item) => {
          if (item.notifications?.length) mergeCompanyNotifications(item.companyId, item.notifications);
          if (item.reports?.length) mergeCompanyReports(item.companyId, item.reports);
        });
        showToast('Yerel köprü üzerinden açık GİB/SGK oturumları tarandı ve güncellendi.');
        setIsScanning(false);
        return;
      }
    } catch {
      setBridgeStatus('offline');
    }

    setTimeout(() => {
      setCompanies((prev) =>
        prev.map((c) => {
          if (!selectedIds.includes(c.id)) return c;
          return {
            ...c,
            emukellef: {
              ...(c.emukellef || createDefaultEmukellef(c.name)),
              lastSync: `${today} ${nowLabel}`,
            },
          };
        })
      );
      setIsScanning(false);
      showToast(`${selectedIds.length} firma senkronize edildi (Canlı GİB/SGK için yerel köprüyü açın).`);
    }, 500);
  };

  const allNotifications = companies.flatMap((c) =>
    (c.emukellef?.notifications || []).map((n) => ({ ...n, companyId: c.id, companyName: c.name }))
  );
  const allReports = companies.flatMap((c) =>
    (c.emukellef?.reports || []).map((r) => ({ ...r, companyId: c.id, companyName: c.name }))
  );

  return (
    <div className="p-4 space-y-3.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <button onClick={onBack} className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 shrink-0">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <h2 className="text-base font-bold text-slate-900 truncate">e-Mükellef & Otomasyon</h2>
            <div className="flex items-center gap-1.5">
              <span
                className={`w-2 h-2 rounded-full ${
                  bridgeStatus === 'connected'
                    ? 'bg-emerald-500'
                    : bridgeStatus === 'checking'
                    ? 'bg-amber-400 animate-pulse'
                    : 'bg-slate-400'
                }`}
              />
              <p className="text-[10px] text-slate-500 truncate">
                {bridgeStatus === 'connected'
                  ? 'Yerel Köprü Bağlı (GİB/SGK Hazır)'
                  : 'Tarayıcı Modu (Köprü Kapalı)'}
              </p>
            </div>
          </div>
        </div>
        <button
          onClick={handleRunBulkScan}
          disabled={isScanning}
          className="bg-emerald-600 text-white text-[11px] font-bold px-2.5 py-1.5 rounded-xl flex items-center gap-1 active:scale-95 transition disabled:opacity-60 shrink-0"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isScanning ? 'animate-spin' : ''}`} />
          <span>{isScanning ? 'Taranıyor' : 'Toplu Tara'}</span>
        </button>
      </div>

      <div className="flex gap-1 overflow-x-auto bg-slate-200/70 p-1 rounded-xl">
        {[
          { id: 'toplu', label: 'Toplu İşlem' },
          { id: 'tebligat', label: `Tebligat (${allNotifications.filter((n) => n.status === 'okunmadi').length})` },
          { id: 'raporlar', label: `SGK Rapor (${allReports.filter((r) => r.status === 'onay_bekliyor').length})` },
          { id: 'sifreler', label: 'GİB/SGK Şifre' },
          { id: 'zirve', label: 'Zirve & Köprü' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setInnerTab(t.id)}
            className={`py-1.5 px-2.5 rounded-lg text-[10px] font-bold whitespace-nowrap shrink-0 transition ${
              innerTab === t.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {innerTab === 'toplu' && (
        <div className="space-y-3">
          <div className="bg-slate-900 text-white rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-xs font-bold text-emerald-400">Firmalara Tek Tek Girmeden İşle</p>
                <p className="text-[10px] text-slate-300">{selectedIds.length} / {companies.length} firma seçili</p>
              </div>
              <input
                type="month"
                value={targetMonth}
                onChange={(e) => setTargetMonth(e.target.value)}
                className="px-2.5 py-1.5 bg-white/10 border border-white/20 rounded-xl text-xs font-bold text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => onBatchPostRents(selectedIds, targetMonth)}
                className="py-2.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold flex items-center justify-center gap-1.5 active:scale-95 transition"
              >
                <Zap className="w-4 h-4" />
                <span>Toplu Kira Kes</span>
              </button>
              <button
                onClick={() => onBatchPostPayrolls(selectedIds, targetMonth, true)}
                className="py-2.5 px-3 rounded-xl bg-blue-500 hover:bg-blue-400 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 active:scale-95 transition"
              >
                <Briefcase className="w-4 h-4" />
                <span>Toplu Bordro Kes</span>
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-bold text-slate-700">Firma Kira, Bordro & Portal Erişimi</span>
            <button onClick={toggleAll} className="text-[11px] font-bold text-emerald-600">
              {selectedIds.length === companies.length ? 'Seçimi Kaldır' : 'Tümünü Seç'}
            </button>
          </div>

          <div className="space-y-2.5">
            {companies.map((comp) => {
              const checked = selectedIds.includes(comp.id);
              const rc = comp.rentConfig || createDefaultRentConfig(false);
              const paySummary = calculatePayrollSummary(comp.payroll || createDefaultPayroll(false));

              return (
                <div
                  key={comp.id}
                  className={`bg-white rounded-2xl p-3.5 border transition space-y-2.5 ${
                    checked ? 'border-emerald-400 shadow-sm' : 'border-slate-200/80 opacity-80'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <button
                      onClick={() => toggleSelect(comp.id)}
                      className="flex items-center gap-2 min-w-0 text-left"
                    >
                      {checked ? (
                        <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-900 truncate">{comp.name}</p>
                        <p className="text-[10px] text-slate-500">
                          {paySummary.rows.length} personel • Bordro: ₺{formatCurrency(paySummary.totals.employerCost)}
                        </p>
                      </div>
                    </button>
                    {comp.id !== activeCompanyId && (
                      <button
                        onClick={() => onSwitchCompany(comp.id)}
                        className="text-[10px] font-bold px-2 py-1 rounded-lg bg-slate-100 text-slate-700 shrink-0"
                      >
                        Aç
                      </button>
                    )}
                  </div>

                  {/* Firma Bazlı GİB e-Tebligat & SGK e-Vizite Hızlı Butonları */}
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      disabled={busyCompAction === `gib:${comp.id}`}
                      onClick={() => handleFetchGibForCompany(comp)}
                      className="py-1.5 px-2 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-800 text-[10px] font-bold flex items-center justify-center gap-1 disabled:opacity-60"
                    >
                      <Globe className="w-3 h-3" />
                      <span>{busyCompAction === `gib:${comp.id}` ? 'GİB Açılıyor...' : 'GİB e-Tebligat Çek'}</span>
                    </button>
                    <button
                      type="button"
                      disabled={busyCompAction === `sgk:${comp.id}`}
                      onClick={() => handleOpenSgkViziteForCompany(comp)}
                      className="py-1.5 px-2 rounded-xl bg-blue-50 border border-blue-200 text-blue-800 text-[10px] font-bold flex items-center justify-center gap-1 disabled:opacity-60"
                    >
                      <ShieldCheck className="w-3 h-3" />
                      <span>{busyCompAction === `sgk:${comp.id}` ? 'SGK Açılıyor...' : 'SGK Rapor Aç & Çek'}</span>
                    </button>
                  </div>

                  <div className="pt-2 border-t border-slate-100 space-y-2">
                    <div className="grid grid-cols-3 gap-1.5">
                      <div>
                        <label className="block text-[9px] font-bold text-slate-400 mb-0.5">Kira Türü</label>
                        <select
                          value={rc.rentType}
                          onChange={(e) => updateCompanyRent(comp.id, { rentType: e.target.value })}
                          className="w-full px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-[10px] font-bold"
                        >
                          <option value="stopajli">Stopajlı (%20)</option>
                          <option value="faturali">Faturalı (+KDV)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold text-slate-400 mb-0.5">Girilen Tutar</label>
                        <select
                          value={rc.calcMode}
                          onChange={(e) => updateCompanyRent(comp.id, { calcMode: e.target.value })}
                          className="w-full px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-[10px] font-bold"
                        >
                          <option value="net">Net Kira</option>
                          <option value="brut">Brüt Kira</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold text-emerald-700 mb-0.5">Aylık Kira (₺) *</label>
                        <input
                          type="number"
                          min="0"
                          step="100"
                          value={rc.amount === 0 ? '' : rc.amount}
                          onChange={(e) => updateCompanyRent(comp.id, { amount: parseFloat(e.target.value) || 0 })}
                          placeholder="Örn: 25000"
                          className="w-full px-2 py-1.5 bg-emerald-50/50 border border-emerald-300 rounded-lg text-xs font-extrabold text-right"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5">
                      <div>
                        <label className="block text-[9px] font-bold text-slate-400 mb-0.5">Mal Sahibi / Açıklama</label>
                        <input
                          type="text"
                          value={rc.landlordName || ''}
                          onChange={(e) => updateCompanyRent(comp.id, { landlordName: e.target.value })}
                          placeholder="Mal sahibi adı"
                          className="w-full px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg text-[10px]"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold text-slate-400 mb-0.5">Karşı Hesap (Alacak)</label>
                        <select
                          value={rc.paymentMethod || '336.01'}
                          onChange={(e) => updateCompanyRent(comp.id, { paymentMethod: e.target.value })}
                          className="w-full px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg text-[10px] font-bold"
                        >
                          <option value="336.01">336.01 Mal Sahibi (Borç)</option>
                          <option value="102.01">102.01 Bankadan Öde</option>
                          <option value="100.01">100.01 Kasadan Öde</option>
                        </select>
                      </div>
                    </div>

                    {(Number(rc.amount) || 0) > 0 && (() => {
                      const amt = Number(rc.amount) || 0;
                      if (rc.rentType === 'faturali') {
                        const vr = (Number(rc.vatRate) || 20) / 100;
                        const base = rc.calcMode === 'brut' ? amt / (1 + vr) : amt;
                        const vat = base * vr;
                        return (
                          <div className="text-[10px] bg-slate-50 px-2.5 py-1.5 rounded-lg flex justify-between text-slate-600 tabular-nums">
                            <span>770.02: <strong>₺{formatCurrency(base)}</strong></span>
                            <span>191 KDV: <strong>₺{formatCurrency(vat)}</strong></span>
                            <span>Top: <strong>₺{formatCurrency(base + vat)}</strong></span>
                          </div>
                        );
                      }
                      const sr = (Number(rc.stopajRate) || 20) / 100;
                      const gross = rc.calcMode === 'net' ? amt / (1 - sr) : amt;
                      const stopaj = gross * sr;
                      const netP = gross - stopaj;
                      return (
                        <div className="text-[10px] bg-slate-50 px-2.5 py-1.5 rounded-lg flex justify-between text-slate-600 tabular-nums">
                          <span>770 Brüt: <strong>₺{formatCurrency(gross)}</strong></span>
                          <span>360 Stp: <strong>₺{formatCurrency(stopaj)}</strong></span>
                          <span>Net: <strong>₺{formatCurrency(netP)}</strong></span>
                        </div>
                      );
                    })()}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {innerTab === 'tebligat' && (
        <div className="space-y-3">
          <div className="bg-white rounded-2xl p-3 border border-indigo-200 space-y-2">
            <p className="text-[11px] font-bold text-indigo-950">Firma Bazlı GİB e-Tebligat Çek</p>
            <div className="flex flex-wrap gap-1.5">
              {companies.map((c) => (
                <button
                  key={c.id}
                  disabled={busyCompAction === `gib:${c.id}`}
                  onClick={() => handleFetchGibForCompany(c)}
                  className="px-2.5 py-1.5 rounded-xl bg-indigo-600 text-white text-[10px] font-bold flex items-center gap-1 disabled:opacity-60"
                >
                  <Globe className="w-3 h-3" />
                  <span>{c.name}</span>
                </button>
              ))}
            </div>
          </div>

          {allNotifications.length === 0 ? (
            <div className="bg-white rounded-2xl p-6 text-center text-xs text-slate-400 border border-dashed border-slate-300">
              Kayıtlı e-Tebligat bulunmuyor.
            </div>
          ) : (
            allNotifications.map((n) => (
              <div
                key={n.id}
                className={`bg-white rounded-2xl p-3.5 border space-y-1.5 ${
                  n.status === 'okunmadi' ? 'border-rose-300 bg-rose-50/30' : 'border-slate-200/80'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-900 text-white">
                    {n.source}
                  </span>
                  <span className="text-[10px] text-slate-400">{n.date}</span>
                </div>
                <p className="text-xs font-bold text-slate-900">{n.companyName}</p>
                <p className="text-[11px] text-slate-600">{n.title}</p>
                <div className="flex items-center justify-between pt-1">
                  <span
                    className={`text-[10px] font-bold ${
                      n.status === 'okunmadi' ? 'text-rose-600' : 'text-emerald-600'
                    }`}
                  >
                    {n.status === 'okunmadi' ? '● Okunmadı' : '✓ Okundu'}
                  </span>
                  {n.status === 'okunmadi' && (
                    <button
                      onClick={() => handleMarkNotificationRead(n.companyId, n.id)}
                      className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-slate-900 text-white"
                    >
                      Okundu İşaretle
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {innerTab === 'raporlar' && (
        <div className="space-y-3">
          <div className="bg-white rounded-2xl p-3 border border-blue-200 space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-bold text-blue-950">SGK e-Vizite Rapor Onaylama Sayfasını Aç</p>
              <a
                href={OFFICIAL_PORTAL_URLS.SGK_EVIZITE}
                target="_blank"
                rel="noreferrer"
                className="text-[10px] font-bold text-blue-600 flex items-center gap-0.5"
              >
                <span>Portal</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {companies.map((c) => (
                <button
                  key={c.id}
                  disabled={busyCompAction === `sgk:${c.id}`}
                  onClick={() => handleOpenSgkViziteForCompany(c)}
                  className="px-2.5 py-1.5 rounded-xl bg-blue-600 text-white text-[10px] font-bold flex items-center gap-1 disabled:opacity-60"
                >
                  <ShieldCheck className="w-3 h-3" />
                  <span>{c.name}</span>
                </button>
              ))}
            </div>
          </div>

          {allReports.length === 0 ? (
            <div className="bg-white rounded-2xl p-6 text-center text-xs text-slate-400 border border-dashed border-slate-300">
              Onay bekleyen SGK istirahat raporu bulunmuyor.
            </div>
          ) : (
            allReports.map((r) => (
              <div key={r.id} className="bg-white rounded-2xl p-3.5 border border-slate-200/80 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900">{r.companyName}</span>
                  <span
                    className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                      r.status === 'onay_bekliyor'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-emerald-100 text-emerald-700'
                    }`}
                  >
                    {r.status === 'onay_bekliyor' ? 'Onay Bekliyor' : 'Onaylandı'}
                  </span>
                </div>
                <p className="text-[11px] font-semibold text-slate-700">
                  {r.employeeName} • {r.type} ({r.days} Gün)
                </p>
                <div className="flex items-center justify-between gap-2 pt-1 text-[10px] text-slate-500 flex-wrap">
                  <span>{r.startDate} → {r.endDate}</span>
                  {r.status === 'onay_bekliyor' && (
                    <div className="flex gap-1.5">
                      <button
                        onClick={() => handleApproveSgkReport(r.companyId, r, 'calismadi')}
                        className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-bold"
                      >
                        Çalışmadı Onayla
                      </button>
                      <button
                        onClick={() => handleApproveSgkReport(r.companyId, r, 'calisti')}
                        className="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 font-bold"
                      >
                        Çalıştı Onayla
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {innerTab === 'sifreler' && (() => {
        const targetComp = companies.find((c) => c.id === vaultCompId) || companies[0];
        const em = targetComp?.emukellef || createDefaultEmukellef(targetComp?.name);
        const cred = em.credentials || createDefaultEmukellef(targetComp?.name).credentials;
        const gibReady = Boolean(cred.useSmmmLogin || (cred.gibUserCode && cred.gibPassword));
        const sgkReady = Boolean(cred.sgkUser && cred.sgkSystemPass && cred.sgkWorkplacePass);

        return (
          <div className="space-y-3">
            <div className="bg-slate-900 text-white rounded-2xl p-3.5 space-y-1.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Key className="w-4 h-4 text-amber-300" />
                  <h3 className="text-xs font-bold">Mükellef GİB & SGK Şifre Kasası</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSecrets((p) => !p)}
                  className="text-[10px] font-bold px-2 py-1 rounded-lg bg-white/10 text-slate-200 flex items-center gap-1"
                >
                  {showSecrets ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                  <span>{showSecrets ? 'Gizle' : 'Göster'}</span>
                </button>
              </div>
              <p className="text-[10px] text-slate-300 leading-relaxed">
                Şifreler dış sunucuya gönderilmez; yalnızca kendi cihazınızda saklanır ve yerel köprü servisiyle GİB e-Tebligat ve SGK e-Vizite ekranlarını ön-doldurmakta kullanılır. Güvenlik kodları (CAPTCHA) görünür tarayıcıda kullanıcı tarafından girilir.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-3.5 border border-slate-200/80 space-y-2">
              <label className="block text-[10px] font-bold text-slate-500">Şifre Girilecek Firma</label>
              <select
                value={targetComp?.id || ''}
                onChange={(e) => setVaultCompId(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
              >
                {companies.map((c) => {
                  const cr = c.emukellef?.credentials || {};
                  const gOk = cr.useSmmmLogin || (cr.gibUserCode && cr.gibPassword);
                  const sOk = cr.sgkUser && cr.sgkSystemPass && cr.sgkWorkplacePass;
                  return (
                    <option key={c.id} value={c.id}>
                      {c.name} {gOk ? '[GİB ✓]' : '[GİB -]'} {sOk ? '[SGK ✓]' : '[SGK -]'}
                    </option>
                  );
                })}
              </select>
              <div className="flex gap-2 text-[10px] font-bold pt-0.5">
                <span className={`px-2 py-0.5 rounded-md ${gibReady ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                  {gibReady ? 'GİB Bilgisi Hazır ✓' : 'GİB Şifresi Eksik'}
                </span>
                <span className={`px-2 py-0.5 rounded-md ${sgkReady ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                  {sgkReady ? 'SGK e-Vizite Hazır ✓' : 'SGK Şifresi Eksik'}
                </span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 border border-slate-200/80 space-y-2.5">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-slate-900">1. GİB Dijital Vergi Dairesi (e-Tebligat)</h4>
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700">GİB</span>
              </div>

              <div>
                <label className="block text-[9px] font-bold text-slate-400 mb-0.5">Vergi No (VKN) / TCKN</label>
                <input
                  type="text"
                  value={em.vkn || ''}
                  onChange={(e) => updateCompanyEmukellef(targetComp.id, { vkn: e.target.value })}
                  placeholder="10 veya 11 haneli VKN/TCKN"
                  className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold"
                />
              </div>

              <label className="flex items-center justify-between text-[11px] text-slate-700 bg-slate-50 p-2.5 rounded-xl cursor-pointer">
                <span>SMMM Aracılık Şifresi ile Giriş Yap (Mükellef şifresiz)</span>
                <input
                  type="checkbox"
                  checked={Boolean(cred.useSmmmLogin)}
                  onChange={(e) => updateCompanyCredentials(targetComp.id, { useSmmmLogin: e.target.checked })}
                  className="w-4 h-4 accent-emerald-600"
                />
              </label>

              {!cred.useSmmmLogin && (
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[9px] font-bold text-slate-400 mb-0.5">Kullanıcı Kodu</label>
                    <input
                      type="text"
                      value={cred.gibUserCode || ''}
                      onChange={(e) => updateCompanyCredentials(targetComp.id, { gibUserCode: e.target.value })}
                      placeholder="GİB Kodu"
                      className="w-full px-2 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-bold text-slate-400 mb-0.5">Parola</label>
                    <input
                      type={showSecrets ? 'text' : 'password'}
                      value={cred.gibPassword || ''}
                      onChange={(e) => updateCompanyCredentials(targetComp.id, { gibPassword: e.target.value })}
                      placeholder="••••••"
                      className="w-full px-2 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-bold text-slate-400 mb-0.5">Şifre</label>
                    <input
                      type={showSecrets ? 'text' : 'password'}
                      value={cred.gibPin || ''}
                      onChange={(e) => updateCompanyCredentials(targetComp.id, { gibPin: e.target.value })}
                      placeholder="••••••"
                      className="w-full px-2 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono"
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl p-4 border border-slate-200/80 space-y-2.5">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-slate-900">2. SGK e-Vizite (İstirahat Raporu)</h4>
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-blue-50 text-blue-700">SGK</span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 mb-0.5">SGK Kullanıcı Adı</label>
                  <input
                    type="text"
                    value={cred.sgkUser || ''}
                    onChange={(e) => updateCompanyCredentials(targetComp.id, { sgkUser: e.target.value })}
                    placeholder="Örn: 12345678901"
                    className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 mb-0.5">İşyeri Kodu (3 Hane)</label>
                  <input
                    type="text"
                    value={cred.sgkWorkplaceCode || ''}
                    onChange={(e) => updateCompanyCredentials(targetComp.id, { sgkWorkplaceCode: e.target.value })}
                    placeholder="Örn: 016"
                    className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 mb-0.5">Sistem Şifresi</label>
                  <input
                    type={showSecrets ? 'text' : 'password'}
                    value={cred.sgkSystemPass || ''}
                    onChange={(e) => updateCompanyCredentials(targetComp.id, { sgkSystemPass: e.target.value })}
                    placeholder="••••••"
                    className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 mb-0.5">İşyeri Şifresi</label>
                  <input
                    type={showSecrets ? 'text' : 'password'}
                    value={cred.sgkWorkplacePass || ''}
                    onChange={(e) => updateCompanyCredentials(targetComp.id, { sgkWorkplacePass: e.target.value })}
                    placeholder="••••••"
                    className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => showToast(`${targetComp.name} GİB & SGK bilgileri cihaza kaydedildi.`)}
                className="w-full py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold active:scale-95 transition"
              >
                Şifreleri Kaydet ve Hazırla
              </button>
            </div>
          </div>
        );
      })()}

      {innerTab === 'zirve' && (
        <div className="space-y-3">
          <div className="bg-white rounded-2xl p-4 border border-slate-200/90 space-y-3">
            <div className="flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5 text-emerald-600" />
              <div>
                <h3 className="text-xs font-bold text-slate-900">Zirve Muhasebe Toplu Fiş Aktarımı</h3>
                <p className="text-[10px] text-slate-500">
                  Seçili {selectedIds.length} firmanın {targetMonth} fişlerini Zirve Excel şablonuna aktarır.
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <input
                type="month"
                value={targetMonth}
                onChange={(e) => setTargetMonth(e.target.value)}
                className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
              />
              <button
                onClick={() => onExportZirveExcel(selectedIds, targetMonth)}
                className="px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold active:scale-95 transition shrink-0"
              >
                Zirve (.xls) İndir
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-slate-200/90 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Server className="w-4 h-4 text-indigo-600" />
                <h3 className="text-xs font-bold text-slate-900">Defterify Yerel Köprü Servisi</h3>
              </div>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  bridgeStatus === 'connected'
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {bridgeStatus === 'connected' ? 'Bağlı ✓' : 'Kapalı'}
              </span>
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Bilgisayarınızda <code className="bg-slate-100 px-1 rounded">cd bridge &amp;&amp; npm install &amp;&amp; npm start</code> komutunu çalıştırdığınızda İŞKUR/NACE kod çekme, GİB e-Tebligat ve SGK e-Vizite rapor onaylama otomatik devreye girer.
            </p>
            <div className="flex gap-2">
              <input
                type="text"
                value={bridgeUrl}
                onChange={(e) => setBridgeUrl(e.target.value)}
                className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold"
              />
              <button
                type="button"
                onClick={() => checkBridgeHealth(false)}
                className="px-3 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold shrink-0"
              >
                Test Et
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// RAPORLAR İÇİ HIZLI BORDRO & SGK İŞKOLU BÖLÜMÜ
// ============================================================================
function PayrollAndSgkSection({
  payroll,
  setPayroll,
  payrollSummary,
  naceCatalog = SGK_ISKOLU_LIST,
  onSyncNace,
  onImportNaceFile,
  onPostPayrollVoucher,
  showToast,
}) {
  const { workplace, params, rows, totals } = payrollSummary;
  const [innerTab, setInnerTab] = useState('bordro');
  const [naceSearch, setNaceSearch] = useState('');
  const [syncingNace, setSyncingNace] = useState(false);
  const naceFileRef = useRef(null);
  const [customNace, setCustomNace] = useState({
    code: '',
    title: '',
    hazard: 'Tehlikeli',
    isManufacturing: false,
  });
  const [payrollMonth, setPayrollMonth] = useState(getCurrentMonthPrefix());
  const [carryCumulative, setCarryCumulative] = useState(true);

  const [empForm, setEmpForm] = useState({
    name: '',
    role: '',
    department: 'uretim',
    status: 'normal',
    salaryType: 'brut',
    amount: '',
    days: '30',
    cumulativeTaxBase: '0',
    apply5510: true,
  });

  const filteredNace = useMemo(() => {
    const q = naceSearch.trim().toLowerCase();
    if (!q) return naceCatalog;
    return naceCatalog.filter(
      (n) =>
        n.code.toLowerCase().includes(q) ||
        n.title.toLowerCase().includes(q) ||
        (n.hazard || '').toLowerCase().includes(q)
    );
  }, [naceSearch, naceCatalog]);

  const handleSelectNace = (item) => {
    setPayroll((prev) => ({
      ...prev,
      sgkWorkplace: {
        ...prev.sgkWorkplace,
        naceCode: item.code,
        naceTitle: item.title,
        hazardClass: item.hazard,
        isManufacturing: item.isManufacturing,
        kvskRate: item.kvskRate ?? 2.25,
        incentive5510Rate: item.isManufacturing ? 5 : 4,
      },
    }));
    showToast(`SGK İşkolu Kodu ${item.code} (${item.hazard}) olarak tanımlandı.`);
  };

  const handleSaveCustomNace = (e) => {
    e.preventDefault();
    if (!customNace.code.trim() || !customNace.title.trim()) {
      showToast('İşkolu (NACE) kodu ve faaliyet adı zorunludur.', 'error');
      return;
    }
    handleSelectNace({
      code: customNace.code.trim(),
      title: customNace.title.trim(),
      hazard: customNace.hazard,
      isManufacturing: customNace.isManufacturing,
      kvskRate: workplace.kvskRate || 2.25,
    });
    setCustomNace({ code: '', title: '', hazard: 'Tehlikeli', isManufacturing: false });
  };

  const handleAddEmployee = (e) => {
    e.preventDefault();
    if (!empForm.name.trim() || !(parseFloat(empForm.amount) > 0)) {
      showToast('Personel adı ve geçerli bir maaş tutarı girin.', 'error');
      return;
    }
    const newEmp = {
      id: `emp-${Date.now()}`,
      name: empForm.name.trim(),
      role: empForm.role.trim() || 'Personel',
      department: empForm.department,
      status: empForm.status,
      salaryType: empForm.salaryType,
      amount: parseFloat(empForm.amount),
      days: Math.min(30, Math.max(1, parseInt(empForm.days, 10) || 30)),
      cumulativeTaxBase: parseFloat(empForm.cumulativeTaxBase) || 0,
      apply5510: empForm.apply5510,
    };
    setPayroll((prev) => ({
      ...prev,
      employees: [...(prev.employees || []), newEmp],
    }));
    setEmpForm({
      name: '',
      role: '',
      department: 'uretim',
      status: 'normal',
      salaryType: 'brut',
      amount: '',
      days: '30',
      cumulativeTaxBase: '0',
      apply5510: true,
    });
    showToast(`${newEmp.name} bordro listesine eklendi.`);
    setInnerTab('bordro');
  };

  const handleRemoveEmployee = (id) => {
    setPayroll((prev) => ({
      ...prev,
      employees: (prev.employees || []).filter((e) => e.id !== id),
    }));
    showToast('Personel listeden kaldırıldı.');
  };

  return (
    <div className="space-y-3">
      <div className="bg-slate-900 text-white rounded-2xl p-4 space-y-2.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-500/20 text-blue-300 border border-blue-400/30 font-mono">
                NACE {workplace.naceCode}
              </span>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                  workplace.hazardClass === 'Çok Tehlikeli'
                    ? 'bg-rose-500/20 text-rose-300'
                    : workplace.hazardClass === 'Tehlikeli'
                    ? 'bg-amber-500/20 text-amber-300'
                    : 'bg-emerald-500/20 text-emerald-300'
                }`}
              >
                {workplace.hazardClass}
              </span>
              <span className="text-[10px] font-semibold text-slate-300">
                KVSK %{workplace.kvskRate} • 5510 %{workplace.incentive5510Rate}
              </span>
            </div>
            <p className="text-[11px] text-slate-300 truncate mt-1">{workplace.naceTitle}</p>
          </div>
          <button
            onClick={() => setInnerTab('iskolu')}
            className="text-[10px] font-bold px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-emerald-300 shrink-0"
          >
            İşkolu Seç
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center pt-1.5 border-t border-white/10">
          <div className="bg-white/5 rounded-xl p-2">
            <p className="text-[9px] text-slate-400">Toplam Net (335)</p>
            <p className="text-xs font-extrabold text-emerald-400 tabular-nums mt-0.5">
              ₺{formatCurrency(totals.net)}
            </p>
          </div>
          <div className="bg-white/5 rounded-xl p-2">
            <p className="text-[9px] text-slate-400">SGK + Vergi</p>
            <p className="text-xs font-extrabold text-amber-300 tabular-nums mt-0.5">
              ₺{formatCurrency(totals.totalSgk + totals.incomeTax + totals.stampTax)}
            </p>
          </div>
          <div className="bg-white/5 rounded-xl p-2">
            <p className="text-[9px] text-slate-400">İşveren Maliyeti</p>
            <p className="text-xs font-extrabold text-indigo-300 tabular-nums mt-0.5">
              ₺{formatCurrency(totals.employerCost)}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-1">
        {[
          { id: 'bordro', label: 'Bordro' },
          { id: 'iskolu', label: 'SGK İşkolu' },
          { id: 'personel', label: '+ Personel' },
          { id: 'parametre', label: 'Oranlar' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setInnerTab(t.id)}
            className={`py-2 rounded-xl text-[10px] font-bold border transition ${
              innerTab === t.id
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-slate-600 border-slate-200'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {innerTab === 'bordro' && (
        <div className="space-y-3">
          {rows.length === 0 ? (
            <div className="bg-white rounded-2xl p-6 text-center border border-dashed border-slate-300 space-y-2">
              <p className="text-xs text-slate-500">Bu firmada henüz kayıtlı personel yok.</p>
              <button onClick={() => setInnerTab('personel')} className="text-xs font-bold text-blue-600 hover:underline">
                + İlk Personeli Ekle
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              {rows.map((r) => (
                <div key={r.id} className="bg-white rounded-2xl p-3.5 border border-slate-200/80 space-y-2 shadow-sm">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs font-bold text-slate-900">{r.name}</span>
                        <span
                          className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                            r.department === 'uretim' ? 'bg-indigo-50 text-indigo-700' : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {r.department === 'uretim' ? '720 Üretim' : '770 Yönetim'}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-500">
                        {r.role} • {r.days} gün • {r.salaryType === 'net' ? 'Netten Brüte' : 'Brütten Nete'}
                      </p>
                    </div>
                    <button onClick={() => handleRemoveEmployee(r.id)} className="p-1 text-slate-400 hover:text-rose-600">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 text-[11px] pt-1.5 border-t border-slate-100">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Brüt Ücret:</span>
                      <span className="font-bold text-slate-800 tabular-nums">₺{formatCurrency(r.gross)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-emerald-600 font-medium">Net Maaş:</span>
                      <span className="font-extrabold text-emerald-700 tabular-nums">₺{formatCurrency(r.netSalary)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="bg-white rounded-2xl p-4 border border-slate-200/80 space-y-3 shadow-sm">
            <h3 className="text-xs font-bold text-slate-900">Tek Tuşla TDHP Bordro Tahakkuku</h3>
            <label className="flex items-center justify-between text-[11px] text-slate-600 cursor-pointer">
              <span>Kümülatif vergi matrahlarını bir sonraki aya aktar</span>
              <input
                type="checkbox"
                checked={carryCumulative}
                onChange={(e) => setCarryCumulative(e.target.checked)}
                className="w-4 h-4 accent-blue-600"
              />
            </label>
            <div className="flex gap-2">
              <input
                type="month"
                value={payrollMonth}
                onChange={(e) => setPayrollMonth(e.target.value)}
                className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
              />
              <button
                onClick={() => onPostPayrollVoucher({ yearMonth: payrollMonth, carryCumulative })}
                className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold active:scale-95 transition shrink-0"
              >
                Tahakkuk Fişi Kes
              </button>
            </div>
          </div>
        </div>
      )}

      {innerTab === 'iskolu' && (
        <div className="space-y-3">
          <div className="bg-white rounded-2xl p-3.5 border border-slate-200/80 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-bold text-slate-900">SGK İşkolu Kodu (NACE • {naceCatalog.length})</p>
              <div className="flex gap-1">
                <button
                  type="button"
                  disabled={syncingNace}
                  onClick={async () => {
                    if (!onSyncNace) return;
                    setSyncingNace(true);
                    await onSyncNace(naceSearch);
                    setSyncingNace(false);
                  }}
                  className="px-2 py-1 rounded-lg bg-blue-600 text-white text-[10px] font-bold flex items-center gap-1"
                >
                  <RefreshCw className={`w-3 h-3 ${syncingNace ? 'animate-spin' : ''}`} />
                  <span>SGK Çek</span>
                </button>
                <button
                  type="button"
                  onClick={() => naceFileRef.current?.click()}
                  className="px-2 py-1 rounded-lg bg-slate-100 text-slate-700 text-[10px] font-bold"
                >
                  CSV
                </button>
                <input
                  ref={naceFileRef}
                  type="file"
                  accept=".csv,.txt,.json"
                  className="hidden"
                  onChange={(e) => {
                    onImportNaceFile?.(e.target.files?.[0]);
                    e.target.value = '';
                  }}
                />
              </div>
            </div>
            <input
              type="text"
              value={naceSearch}
              onChange={(e) => setNaceSearch(e.target.value)}
              placeholder="Kod veya sektör ara..."
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
            />
            <div className="max-h-52 overflow-y-auto divide-y divide-slate-100 border border-slate-100 rounded-xl">
              {filteredNace.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => handleSelectNace(item)}
                  className={`w-full p-2.5 text-left flex items-start justify-between gap-2 ${
                    workplace.naceCode === item.code ? 'bg-blue-50' : 'hover:bg-slate-50'
                  }`}
                >
                  <div>
                    <span className="font-mono text-[11px] font-bold text-blue-700 mr-1.5">{item.code}</span>
                    <span className="text-[11px] text-slate-700">{item.title}</span>
                  </div>
                  {workplace.naceCode === item.code && <Check className="w-4 h-4 text-blue-600 shrink-0" />}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSaveCustomNace} className="bg-white rounded-2xl p-3.5 border border-slate-200/80 space-y-2.5">
            <p className="text-xs font-bold text-slate-900">Manuel İşkolu Kodu Gir</p>
            <div className="grid grid-cols-3 gap-2">
              <input
                type="text"
                value={customNace.code}
                onChange={(e) => setCustomNace((p) => ({ ...p, code: e.target.value }))}
                placeholder="Kod (47.91)"
                className="col-span-1 px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold"
              />
              <input
                type="text"
                value={customNace.title}
                onChange={(e) => setCustomNace((p) => ({ ...p, title: e.target.value }))}
                placeholder="Faaliyet Adı"
                className="col-span-2 px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
              />
            </div>
            <button type="submit" className="w-full py-2 rounded-xl bg-slate-900 text-white text-xs font-bold">
              Özel İşkolu Kodunu Uygula
            </button>
          </form>
        </div>
      )}

      {innerTab === 'personel' && (
        <form onSubmit={handleAddEmployee} className="bg-white rounded-2xl p-4 border border-slate-200/80 space-y-3">
          <p className="text-xs font-bold text-slate-900">+ Yeni Personel Kartı Ekle</p>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              value={empForm.name}
              onChange={(e) => setEmpForm((p) => ({ ...p, name: e.target.value }))}
              placeholder="Ad Soyad"
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
            />
            <input
              type="text"
              value={empForm.role}
              onChange={(e) => setEmpForm((p) => ({ ...p, role: e.target.value }))}
              placeholder="Görevi"
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
            />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <select
              value={empForm.salaryType}
              onChange={(e) => setEmpForm((p) => ({ ...p, salaryType: e.target.value }))}
              className="px-2 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
            >
              <option value="brut">Brüt</option>
              <option value="net">Net</option>
            </select>
            <input
              type="number"
              step="0.01"
              value={empForm.amount}
              onChange={(e) => setEmpForm((p) => ({ ...p, amount: e.target.value }))}
              placeholder="Tutar (₺)"
              className="px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
            />
            <input
              type="number"
              min="1"
              max="30"
              value={empForm.days}
              onChange={(e) => setEmpForm((p) => ({ ...p, days: e.target.value }))}
              placeholder="Gün"
              className="px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
            />
          </div>
          <button type="submit" className="w-full py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold">
            Personeli Kaydet
          </button>
        </form>
      )}

      {innerTab === 'parametre' && (
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 space-y-3">
          <p className="text-xs font-bold text-slate-900">Yasal Bordro Parametreleri</p>
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[10px] font-semibold text-slate-400 mb-0.5">Brüt Asgari Ücret (₺)</label>
              <input
                type="number"
                step="0.01"
                value={params.minWageGross}
                onChange={(e) =>
                  setPayroll((p) => ({ ...p, params: { ...p.params, minWageGross: parseFloat(e.target.value) || 0 } }))
                }
                className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
              />
            </div>
            <div>
              <label className="block text-[10px] font-semibold text-slate-400 mb-0.5">SGK Tavan Ücreti (₺)</label>
              <input
                type="number"
                step="0.01"
                value={params.sgkCeiling}
                onChange={(e) =>
                  setPayroll((p) => ({ ...p, params: { ...p.params, sgkCeiling: parseFloat(e.target.value) || 0 } }))
                }
                className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
              />
            </div>
          </div>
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
      <div className="bg-white rounded-2xl p-4 border border-slate-200/80 space-y-3 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Percent className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-slate-900">Ay Sonu Otomatik KDV Tahakkuku</h3>
            <p className="text-[10px] text-slate-500">391, 191, 190 → 360.01 Ödenecek KDV</p>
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
            className="w-full p-3 rounded-xl bg-indigo-50 hover:bg-indigo-100/80 border border-indigo-200 text-left flex items-center justify-between transition"
          >
            <div>
              <p className="text-xs font-bold text-indigo-950">1. Gelir / Gider → Bilanço (590/591) Virman Fişi</p>
              <p className="text-[10px] text-indigo-700">6xx ve 7xx bakiyelerini 690 üzerinden 590/591 hesabına aktarır</p>
            </div>
            <ChevronRight className="w-4 h-4 text-indigo-600 shrink-0" />
          </button>

          <button
            onClick={() => onCreateClosingVoucher(closingDate)}
            className="w-full p-3 rounded-xl bg-rose-50 hover:bg-rose-100/80 border border-rose-200 text-left flex items-center justify-between transition"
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
            className={`w-full p-3 rounded-xl border text-left flex items-center justify-between transition ${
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
        <span className={`text-xs font-extrabold tabular-nums ${positive ? 'text-emerald-700' : 'text-rose-600'}`}>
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
                <span className="font-mono text-[11px] font-bold text-indigo-700 mr-1.5">{item.code}</span>
                <span className="text-slate-700">{item.name}</span>
              </div>
              <span className="font-bold text-slate-900 tabular-nums">₺{formatCurrency(item.amount)}</span>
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
        <span className={`text-xs font-extrabold tabular-nums ${total >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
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
                <span className="font-mono text-[11px] font-bold text-indigo-700 mr-1.5">{item.code}</span>
                <span className="text-slate-700">{item.name}</span>
              </div>
              <span className={`font-bold tabular-nums ${item.amount >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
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
      <div className="bg-white rounded-2xl p-4 border border-slate-200/80 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-2.5">
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${darkMode ? 'bg-indigo-500/20 text-indigo-300' : 'bg-amber-50 text-amber-600'}`}>
            {darkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </div>
          <div>
            <p className="text-xs font-bold text-slate-900">Gece / Karanlık Mod</p>
            <p className="text-[10px] text-slate-500">{darkMode ? 'Karanlık tema aktif' : 'Aydınlık tema aktif'}</p>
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
            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold px-3 py-1.5 rounded-xl shrink-0"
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
                  c.id === activeCompany.id ? 'bg-white text-slate-900' : 'bg-white/10 text-slate-300'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        )}
      </div>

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
            className="py-2.5 px-3 rounded-xl bg-slate-900 text-white text-xs font-semibold flex items-center justify-center gap-1.5"
          >
            <Download className="w-4 h-4 text-emerald-400" />
            <span>Kaydet (JSON)</span>
          </button>
          <button
            onClick={() => importRef.current?.click()}
            className="py-2.5 px-3 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold flex items-center justify-center gap-1.5"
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
            className="py-2 px-2 rounded-xl bg-slate-100 text-slate-700 text-[11px] font-semibold"
          >
            Örnek Verileri Yükle
          </button>
          <button
            onClick={() => onResetData(false)}
            className="py-2 px-2 rounded-xl bg-rose-50 text-rose-700 text-[11px] font-semibold"
          >
            Defteri Temizle
          </button>
        </div>
      </div>

      <form onSubmit={handleAdd} className="bg-white rounded-2xl p-4 border border-slate-200/80 space-y-3 shadow-sm">
        <h2 className="text-sm font-bold text-slate-900">TDHP Hesap / Muavin Ekle</h2>
        <div className="grid grid-cols-3 gap-2">
          <input
            type="text"
            value={newCode}
            onChange={(e) => setNewCode(e.target.value)}
            placeholder="Kod (770.08)"
            className="col-span-1 px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold"
          />
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Hesap Adı (Örn: Tatil Gideri)"
            className="col-span-2 px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
          />
        </div>
        <button type="submit" className="w-full py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold flex items-center justify-center gap-1.5">
          <Plus className="w-4 h-4" />
          <span>Hesap Planına Ekle</span>
        </button>
      </form>

      <div className="space-y-2.5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Tek Düzen Hesap Planı ({accounts.length})
        </h2>
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Hesap kodu veya adı ara..."
            className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs"
          />
        </div>
        <div className="bg-white rounded-2xl border border-slate-200/80 divide-y divide-slate-100 overflow-hidden">
          {filteredAccounts.map((acc) => {
            const isMain = !acc.code.includes('.');
            const usedCount = vouchers.filter((v) => v.lines.some((l) => l.accountCode === acc.code)).length;
            return (
              <div
                key={acc.code}
                className={`px-3.5 py-2.5 flex items-center justify-between ${isMain ? 'bg-slate-50/90' : 'pl-6'}`}
              >
                <div onClick={() => onOpenMuavin(acc.code)} className="min-w-0 pr-2 cursor-pointer flex-1">
                  <div className="flex items-center gap-2">
                    <span className={`font-mono text-xs ${isMain ? 'font-extrabold text-slate-900' : 'font-bold text-indigo-700'}`}>
                      {acc.code}
                    </span>
                    <span className={`text-xs truncate ${isMain ? 'font-bold text-slate-800' : 'text-slate-700'}`}>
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
                  <button onClick={() => onDeleteAccount(acc.code)} className="p-1 text-slate-400 hover:text-rose-600">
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
// MODALLAR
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
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl w-full max-w-xs p-5 shadow-xl space-y-3.5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900">Hızlı Muavin Hesap Ekle</h3>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-700">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-slate-500 mb-1">TDHP Hesap Kodu</label>
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Örn: 770.08 veya 309.03"
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold"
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
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
          />
        </div>
        <div className="flex gap-2 pt-1">
          <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold">
            İptal
          </button>
          <button type="submit" className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold">
            Ekle
          </button>
        </div>
      </form>
    </div>
  );
}

function InteractiveHintModal({ hintKey, onClose }) {
  const [tab, setTab] = useState('page');
  const current = PAGE_HINTS[hintKey] || PAGE_HINTS.dashboard;

  return (
    <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-3">
      <div className="bg-white rounded-2xl w-full max-w-sm max-h-[82vh] flex flex-col shadow-2xl border border-amber-200/80 overflow-hidden">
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
          <button onClick={onClose} className="p-1.5 rounded-lg bg-white/10 text-slate-300 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-1.5 p-2.5 bg-slate-100 border-b border-slate-200">
          <button
            onClick={() => setTab('page')}
            className={`py-1.5 rounded-xl text-xs font-bold transition ${tab === 'page' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}
          >
            Bu Sayfa Nedir?
          </button>
          <button
            onClick={() => setTab('tdhp')}
            className={`py-1.5 rounded-xl text-xs font-bold transition ${tab === 'tdhp' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}
          >
            TDHP Hesap Rehberi
          </button>
        </div>

        <div className="p-4 overflow-y-auto space-y-3 text-xs">
          {tab === 'page' ? (
            <>
              <div className="bg-amber-50 border border-amber-200/80 rounded-xl p-3">
                <p className="font-bold text-amber-950 text-xs">{current.title}</p>
                <p className="text-amber-900/90 mt-1 leading-relaxed">{current.summary}</p>
              </div>
              <div className="space-y-2">
                {current.steps.map((step, i) => (
                  <div key={i} className="flex items-start gap-2.5 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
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
                  Para veya varlık bir yere <strong>girdiğinde BORÇ</strong>, bir yerden <strong>çıktığında ALACAK</strong> yazılır.
                </p>
              </div>
              <div className="space-y-2">
                {TDHP_GUIDE_ITEMS.map((item) => (
                  <div key={item.group} className="bg-slate-50 border border-slate-200/70 rounded-xl p-2.5 space-y-1">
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
          <button onClick={onClose} className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold">
            Anladım, Devam Et
          </button>
        </div>
      </div>
    </div>
  );
}

function CompanyManagerModal({ companies, activeCompany, onClose, onSwitch, onAdd, onRename, onDelete }) {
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
    if (onRename(id, editName, editSubtitle)) setEditingId(null);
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
                    isActive ? 'bg-emerald-50/70 border-emerald-400' : 'bg-slate-50 border-slate-200/80'
                  }`}
                >
                  {isEditing ? (
                    <div className="space-y-2">
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        placeholder="Firma adı"
                        className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-bold"
                      />
                      <input
                        type="text"
                        value={editSubtitle}
                        onChange={(e) => setEditSubtitle(e.target.value)}
                        placeholder="Açıklama (opsiyonel)"
                        className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs"
                      />
                      <div className="flex gap-1.5 justify-end">
                        <button onClick={() => setEditingId(null)} className="px-2.5 py-1 rounded-lg bg-slate-200 text-slate-700 text-[11px] font-semibold">
                          Vazgeç
                        </button>
                        <button onClick={() => saveEdit(comp.id)} className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold">
                          Kaydet
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between gap-2">
                      <div onClick={() => !isActive && onSwitch(comp.id)} className={`min-w-0 flex-1 ${!isActive ? 'cursor-pointer' : ''}`}>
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
                          <button onClick={() => onSwitch(comp.id)} className="px-2 py-1 rounded-lg bg-slate-900 text-white text-[10px] font-bold">
                            Seç
                          </button>
                        )}
                        <button onClick={() => startEdit(comp)} className="p-1.5 rounded-lg text-slate-500 hover:bg-white hover:text-indigo-600">
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => onDelete(comp)} className="p-1.5 rounded-lg text-slate-500 hover:bg-white hover:text-rose-600">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <form onSubmit={handleCreate} className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200/90 space-y-2.5">
            <p className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
              <Plus className="w-3.5 h-3.5 text-emerald-600" />
              <span>Yeni Firma / Şirket Ekle</span>
            </p>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Firma / Şirket Adı (Örn: Yılmaz Ticaret Ltd.)"
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold"
            />
            <input
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="Kısa not (Opsiyonel)"
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs"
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
            <button type="submit" className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">
              Firmayı Ekle ve Geçiş Yap
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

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
        <div className="no-print-btn bg-slate-900 text-white px-4 py-3 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <Printer className="w-4 h-4 text-emerald-400 shrink-0" />
            <div className="min-w-0">
              <h3 className="text-xs font-bold truncate">Baskı Önizleme (A4)</h3>
              <p className="text-[10px] text-slate-400 truncate">{title}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg bg-white/10 text-slate-300 hover:text-white shrink-0">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="no-print-btn bg-slate-100 px-3 py-2.5 border-b border-slate-200 grid grid-cols-3 gap-1.5 shrink-0">
          <button onClick={handleDirectPrint} className="py-2 px-2 rounded-xl bg-slate-900 text-white text-[11px] font-bold flex items-center justify-center gap-1">
            <Printer className="w-3.5 h-3.5 text-emerald-400" />
            <span>Yazdır</span>
          </button>
          <button onClick={() => generateAndDownloadPdf(payload, fileKey, showToast)} className="py-2 px-2 rounded-xl bg-rose-600 text-white text-[11px] font-bold flex items-center justify-center gap-1">
            <FileText className="w-3.5 h-3.5" />
            <span>PDF İndir</span>
          </button>
          <button onClick={() => downloadPrintableHtml(payload, fileKey, showToast)} className="py-2 px-2 rounded-xl bg-white border border-slate-300 text-slate-800 text-[11px] font-bold flex items-center justify-center gap-1">
            <Download className="w-3.5 h-3.5 text-indigo-600" />
            <span>HTML İndir</span>
          </button>
        </div>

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
                      <tr key={rIdx} className={isSec ? 'bg-slate-200 font-bold' : rIdx % 2 === 1 ? 'bg-slate-50' : 'bg-white'}>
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