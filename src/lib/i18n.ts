export type LocaleCode = 'en' | 'es' | 'de' | 'fr' | 'pt' | 'ja';
export const NON_EN_LOCALES: Exclude<LocaleCode, 'en'>[] = ['es', 'de', 'fr', 'pt', 'ja'];
export const ALL_LOCALES: LocaleCode[] = ['en', 'es', 'de', 'fr', 'pt', 'ja'];

export interface LocaleStrings {
  code: LocaleCode;
  label: string;
  short: string;
  prefix: string;
  htmlLang: string;
  navTemplates: string;
  navStyles: string;
  navGuides: string;
  navEditor: string;
  heroBadge: string;
  heroH1: string;
  heroSub: string;
  ctaPrimary: string;
  ctaSecondary: string;
  templatesHeading: string;
  templatesSub: string;
  stylesHeading: string;
  stylesSub: string;
  customizeThis: string;
  freePreviewNote: string;
  printPackNote: string;
  templateTitleSuffix: string;
  styleTitleSuffix: string;
}

export const LOCALES: Record<LocaleCode, LocaleStrings> = {
  en: {
    code: 'en',
    label: 'English',
    short: 'EN',
    prefix: '',
    htmlLang: 'en',
    navTemplates: 'Templates',
    navStyles: 'Sizes & Styles',
    navGuides: 'Guides',
    navEditor: 'Open Editor',
    heroBadge: '100% Browser-Based · No Account Needed · 300 DPI Print-Ready PDF',
    heroH1: 'Design a Printable Wedding Seating Chart in 5 Minutes.',
    heroSub:
      'Paste your guest list from Excel or Google Sheets, toggle between By-Table and A–Z Alphabetical layouts, and export 300 DPI 18×24, 24×36, A1, or A2 poster PDFs plus matching table number & escort cards.',
    ctaPrimary: 'Create Seating Chart Free →',
    ctaSecondary: 'Browse 12 Themes',
    templatesHeading: '12 Print-Ready Wedding Seating Chart Templates',
    templatesSub: 'Every theme works in 18×24", 24×36", A1, A2, US Letter & A4 with both Table and A–Z Alphabetical layouts.',
    stylesHeading: 'Shop by Poster Size, Guest Count & Wedding Style',
    stylesSub: 'Tailored layout presets and printing tips for 50 to 250+ wedding guests.',
    customizeThis: 'Customize This Theme →',
    freePreviewNote: 'Free live preview + 72 DPI draft PDF',
    printPackNote: '$14.90 one-time Print Pack: 300 DPI Poster PDF + 5×7 Table Cards + Escort Cards',
    templateTitleSuffix: 'Wedding Seating Chart Template (Printable 300 DPI PDF)',
    styleTitleSuffix: 'Printable Wedding Seating Chart Maker',
  },
  es: {
    code: 'es',
    label: 'Español',
    short: 'ES',
    prefix: '/es',
    htmlLang: 'es',
    navTemplates: 'Plantillas',
    navStyles: 'Tamaños y Estilos',
    navGuides: 'Guías',
    navEditor: 'Abrir Editor',
    heroBadge: '100% Online · Sin Registro · Seating Plan Imprimible y Organizador de Mesas',
    heroH1: 'Seating Plan Imprimible y Plano de Mesas de Boda Online (PDF)',
    heroSub:
      'Usa nuestro organizador de mesas de boda y matrimonio online: pega tu lista desde Excel o Google Sheets, alterna vista por Mesas o Alfabética A–Z y descarga tu plano de mesas imprimible en PDF 300 DPI (A1, A2, 18×24, 24×36).',
    ctaPrimary: 'Crear Plano de Mesas Gratis →',
    ctaSecondary: 'Ver 12 Plantillas',
    templatesHeading: '12 Plantillas de Seating Plan de Boda Listas para Imprimir',
    templatesSub: 'Compatible con A1, A2, 18×24", 24×36", Carta y A4 en modo por Mesas o Alfabético A–Z.',
    stylesHeading: 'Explora por Tamaño, Número de Invitados y Estilo',
    stylesSub: 'Diseños equilibrados para bodas íntimas de 50 invitados hasta recepciones de 250+.',
    customizeThis: 'Personalizar Plantilla →',
    freePreviewNote: 'Vista previa gratis + borrador PDF 72 DPI',
    printPackNote: 'Pack Impresión $14.90 pago único: Póster 300 DPI + Números de Mesa + Tarjetas',
    templateTitleSuffix: 'Plantilla de Seating Plan de Boda (PDF 300 DPI Imprimible)',
    styleTitleSuffix: 'Creador de Seating Plan de Boda Imprimible',
  },
  de: {
    code: 'de',
    label: 'Deutsch',
    short: 'DE',
    prefix: '/de',
    htmlLang: 'de',
    navTemplates: 'Vorlagen',
    navStyles: 'Formate & Stile',
    navGuides: 'Ratgeber',
    navEditor: 'Editor öffnen',
    heroBadge: '100% im Browser · Kein Konto nötig · 300 DPI Druck-PDF',
    heroH1: 'Druckfertigen Hochzeit-Sitzplan in 5 Minuten erstellen.',
    heroSub:
      'Gästeliste aus Excel oder Google Sheets einfügen, per Klick zwischen Tisch-Ansicht und A–Z wechseln und 300-DPI-Poster-PDFs (A1, A2, 18×24, 24×36) inkl. Tischnummern & Platzkarten herunterladen.',
    ctaPrimary: 'Sitzplan kostenlos erstellen →',
    ctaSecondary: '12 Designs ansehen',
    templatesHeading: '12 Druckfertige Sitzplan-Vorlagen für deine Hochzeit',
    templatesSub: 'Optimiert für DIN A1, A2, A4, 18×24" & 24×36" — als Tischübersicht oder alphabetische A–Z Liste.',
    stylesHeading: 'Nach Format, Gästezahl & Hochzeitsstil wählen',
    stylesSub: 'Perfekte Layout-Vorlagen für 50 bis 250+ Hochzeitsgäste.',
    customizeThis: 'Vorlage anpassen →',
    freePreviewNote: 'Kostenlose Vorschau + 72 DPI Entwurfs-PDF',
    printPackNote: 'Einmalig $14.90 Druckpaket: 300 DPI Poster-PDF + Tischnummern + Platzkarten',
    templateTitleSuffix: 'Hochzeit Sitzplan Vorlage (300 DPI Druck-PDF)',
    styleTitleSuffix: 'Hochzeit Sitzplan Generator zum Ausdrucken',
  },
  fr: {
    code: 'fr',
    label: 'Français',
    short: 'FR',
    prefix: '/fr',
    htmlLang: 'fr',
    navTemplates: 'Modèles',
    navStyles: 'Formats & Styles',
    navGuides: 'Guides',
    navEditor: 'Ouvrir l’Éditeur',
    heroBadge: '100% Navigateur · Sans Inscription · PDF 300 DPI Prêt à Imprimer',
    heroH1: 'Créez votre Plan de Table de Mariage Imprimable en 5 Minutes.',
    heroSub:
      'Collez votre liste d’invités depuis Excel, basculez entre vue par Table ou Alphabétique A–Z et téléchargez vos affiches PDF 300 DPI (A1, A2, 18×24, 24×36) avec numéros de table et marque-places assortis.',
    ctaPrimary: 'Créer mon Plan de Table →',
    ctaSecondary: 'Voir les 12 Modèles',
    templatesHeading: '12 Modèles de Plan de Table de Mariage Prêts à Imprimer',
    templatesSub: 'Formats A1, A2, A4, 18×24" et 24×36" avec tri automatique par table ou alphabétique A–Z.',
    stylesHeading: 'Par Format, Nombre d’Invités et Style de Mariage',
    stylesSub: 'Mises en page équilibrées de 50 à 250+ invités.',
    customizeThis: 'Personnaliser ce Modèle →',
    freePreviewNote: 'Aperçu gratuit + brouillon PDF 72 DPI',
    printPackNote: 'Pack Impression $14.90 unique : Affiche 300 DPI + Numéros de Table + Marque-places',
    templateTitleSuffix: 'Modèle Plan de Table Mariage (PDF 300 DPI Imprimable)',
    styleTitleSuffix: 'Créateur de Plan de Table Mariage Imprimable',
  },
  pt: {
    code: 'pt',
    label: 'Português',
    short: 'PT',
    prefix: '/pt',
    htmlLang: 'pt',
    navTemplates: 'Modelos',
    navStyles: 'Tamanhos e Estilos',
    navGuides: 'Guias',
    navEditor: 'Abrir Editor',
    heroBadge: '100% no Navegador · Sem Cadastro · PDF 300 DPI para Impressão',
    heroH1: 'Crie seu Mapa de Mesas de Casamento em 5 Minutos.',
    heroSub:
      'Cole sua lista de convidados do Excel ou Google Sheets, alterne entre visão por Mesas ou Ordem Alfabética A–Z e baixe o pôster PDF 300 DPI (A1, A2, 18×24, 24×36) com placas de mesa combinando.',
    ctaPrimary: 'Criar Mapa de Mesas Grátis →',
    ctaSecondary: 'Ver 12 Modelos',
    templatesHeading: '12 Modelos de Mapa de Mesas Prontos para Imprimir',
    templatesSub: 'Compatível com A1, A2, A4, 18×24" e 24×36" em layout por Mesa ou Alfabético A–Z.',
    stylesHeading: 'Escolha por Tamanho, Convidados e Estilo',
    stylesSub: 'Layouts equilibrados para casamentos de 50 a 250+ convidados.',
    customizeThis: 'Personalizar Modelo →',
    freePreviewNote: 'Prévia grátis + rascunho PDF 72 DPI',
    printPackNote: 'Pacote Impressão $14.90 pagamento único: Pôster 300 DPI + Placas de Mesa + Cartões',
    templateTitleSuffix: 'Modelo de Mapa de Mesas de Casamento (PDF 300 DPI)',
    styleTitleSuffix: 'Gerador de Mapa de Mesas de Casamento Imprimível',
  },
  ja: {
    code: 'ja',
    label: '日本語',
    short: 'JA',
    prefix: '/ja',
    htmlLang: 'ja',
    navTemplates: 'テンプレート',
    navStyles: 'サイズ・スタイル',
    navGuides: '印刷ガイド',
    navEditor: 'エディタを開く',
    heroBadge: 'ブラウザ完結 · 登録不要 · 300 DPI 印刷用PDF出力',
    heroH1: '結婚式の席次表・シーティングチャートを5分で作成。',
    heroSub:
      'Excelやスプレッドシートのゲスト名簿を貼り付けるだけで、テーブル別・アルファベット順の印刷用ポスターPDF（A1・A2・18×24・24×36）とお揃いのテーブルナンバー・席札を自動生成します。',
    ctaPrimary: '無料で席次表を作る →',
    ctaSecondary: '12種類のデザインを見る',
    templatesHeading: '印刷対応ウェディング席次表テンプレート 12選',
    templatesSub: 'A1・A2・A4・18×24"・24×36"対応。テーブル別／アルファベット順をワンクリック切替。',
    stylesHeading: 'ポスターサイズ・人数・挙式スタイル別に選ぶ',
    stylesSub: '50名の少人数婚から250名以上の披露宴まで美しくレイアウト。',
    customizeThis: 'このデザインを編集 →',
    freePreviewNote: 'プレビュー無料 ＋ 72 DPI 確認用PDF',
    printPackNote: '買い切り $14.90 印刷パック：300 DPI ポスターPDF ＋ テーブルナンバー ＋ 席札PDF',
    templateTitleSuffix: '結婚式 席次表テンプレート（300 DPI 印刷用PDF）',
    styleTitleSuffix: '結婚式 席次表・シーティングチャート作成ツール',
  },
};
