export interface LocalizedSeatingBlock {
  howHeading: string;
  steps: [string, string, string];
  printHeading: string;
  printIntro: string;
  sizeRows: [string, string, string][];
  privacyTitle: string;
  privacyBody: string;
  faqHeading: string;
  faqs: { q: string; a: string }[];
  moreHeading: string;
  altModeBtn: string;
  shareTip: string;
}

export const SEATING_I18N_BLOCKS: Record<'es' | 'de' | 'fr' | 'pt' | 'ja', LocalizedSeatingBlock> = {
  es: {
    howHeading: 'Cómo crear e imprimir tu plano de mesas en 3 pasos',
    steps: [
      '1. Pega tu lista de invitados desde Excel, Google Sheets o Zola (dos columnas: Nombre, Mesa). El editor equilibra automáticamente las columnas sin mover cajas de texto.',
      '2. Alterna con un clic entre distribución por mesa o listado alfabético A–Z por apellido, ideal para bodas de más de 110 invitados.',
      '3. Descarga gratis un borrador en PDF, comparte un enlace privado de solo lectura con tu pareja o wedding planner, y desbloquea el pack 300 DPI ($14.90 pago único) listo para imprenta.',
    ],
    printHeading: 'Guía rápida de tamaños y cartón pluma (Foam Board)',
    printIntro: 'Todos los temas exportan PDF de alta resolución (300 DPI) compatibles con imprentas locales, copisterías y servicios en línea sin pérdida de nitidez.',
    sizeRows: [
      ['40–110 invitados', '18×24" o A2 (42×59,4 cm)', 'Cartón pluma mate de 5 mm — lectura clara a 1,5 metros'],
      ['110–250 invitados', '24×36" o A1 (59,4×84,1 cm)', 'Usa orden alfabético A–Z para que cada invitado encuentre su mesa en 3 segundos'],
      ['Mesas y protocolo', 'Tarjetas 5×7" + Escort Cards', 'Incluidas a juego en el Print Pack de pago único sin suscripción'],
    ],
    privacyTitle: '100% privado en tu navegador y sin suscripciones',
    privacyBody: 'Tu lista de invitados se guarda únicamente en tu dispositivo y nunca se sube a servidores externos. Si un familiar cambia su asistencia a última hora, puedes corregir y volver a descargar sin cargos extra.',
    faqHeading: 'Preguntas frecuentes sobre el plano de mesas imprimible',
    faqs: [
      {
        q: '¿Qué tamaño de cartel debo elegir para mi número de invitados?',
        a: 'Para bodas de 40 a 110 invitados recomendamos formato A2 o 18×24 pulgadas. Si superas los 110 invitados, elige A1 o 24×36 pulgadas y activa el modo alfabético A–Z para evitar aglomeraciones en la entrada del banquete.',
      },
      {
        q: '¿Necesito instalar Canva, Word o pagar una suscripción mensual?',
        a: 'No. Todo funciona directamente en el navegador sin crear cuenta. Puedes diseñar y probar un borrador PDF gratis, y pagar $14.90 una sola vez si deseas los archivos finales a 300 DPI sin marca de agua.',
      },
      {
        q: '¿Puedo compartir el plano con mi familia o wedding planner antes de imprimir?',
        a: 'Sí. Usa el botón de compartir enlace privado dentro del editor para enviar una vista de solo lectura con buscador de nombres instantáneo y comprobar la ortografía de cada invitado.',
      },
    ],
    moreHeading: 'Otros estilos y tamaños populares',
    altModeBtn: 'Probar modo Alfabético A–Z',
    shareTip: 'Incluye enlace privado de revisión para familia y wedding planner · Sin registro',
  },
  de: {
    howHeading: 'In 3 Schritten zum druckfertigen Hochzeit-Sitzplan',
    steps: [
      '1. Gästeliste direkt aus Excel oder Google Sheets einfügen (Spalten: Name, Tisch). Unser Layout richtet alle Spalten automatisch sauber aus – ganz ohne lästiges Textfeld-Verschieben.',
      '2. Mit einem Klick zwischen klassischer Tisch-Ansicht und alphabetischer A–Z-Sortierung (nach Nachname) wechseln – ideal ab 100 Gästen.',
      '3. Kostenlose Entwurfs-PDF herunterladen, privaten Prüf-Link mit Trauzeugen teilen und bei Bedarf das einmalige 300-DPI-Druckpaket ($14,90 ohne Abo) freischalten.',
    ],
    printHeading: 'Druckgrößen-Ratgeber (DIN A1, A2 & Hartschaumplatte)',
    printIntro: 'Alle Vorlagen liefern gestochen scharfe 300-DPI-PDFs für Online-Druckereien (z. B. Flyeralarm, CEWE, WirMachenDruck) oder den lokalen Copyshop.',
    sizeRows: [
      ['40–110 Gäste', 'DIN A2 (42×59,4 cm) oder 18×24"', 'Empfohlen: 5 mm Leichtschaumplatte (Forex/Kapa) in Matt ohne Spiegelung'],
      ['110–250 Gäste', 'DIN A1 (59,4×84,1 cm) oder 24×36"', 'Tipp: Alphabetische A–Z-Ansicht spart Wartezeit am Saaleingang'],
      ['Tischkarten-Set', '5×7"-Tischnummern + Platzkarten', 'Passend im gleichen Design im einmaligen Druckpaket enthalten'],
    ],
    privacyTitle: '100 % lokal im Browser (DSGVO-freundlich) · Kein Abo',
    privacyBody: 'Die Namen Ihrer Hochzeitsgäste verlassen niemals Ihren Browser und werden auf keinem Server gespeichert. Last-Minute-Änderungen bei Zusagen oder Absagen laden Sie beliebig oft kostenlos neu herunter.',
    faqHeading: 'Häufige Fragen zum Hochzeit-Sitzplan',
    faqs: [
      {
        q: 'Welche Größe eignet sich für unseren Sitzplan – A2 oder A1?',
        a: 'Bis ca. 110 Gäste wirkt DIN A2 (42×59,4 cm) sehr edel und bleibt aus 1,5 Metern gut lesbar. Für größere Hochzeiten von 110 bis 250 Gästen empfehlen wir DIN A1 (59,4×84,1 cm) mit A–Z-Sortierung.',
      },
      {
        q: 'Gibt es ein monatliches Abo oder eine Registrierungspflicht?',
        a: 'Nein. Sie gestalten ohne Benutzerkonto und testen das Layout kostenlos als Entwurf-PDF. Für den finalen 300-DPI-Druck ohne Wasserzeichen zahlen Sie einmalig $14,90 inklusive 14-Tage-Garantie.',
      },
      {
        q: 'Wie können Familie oder Hochzeitsplaner die Schreibweise prüfen?',
        a: 'Im Editor erstellen Sie mit einem Klick einen privaten Lese-Link inklusive Namenssuche – perfekt zum schnellen Korrekturlesen auf dem Smartphone vor dem Druck.',
      },
    ],
    moreHeading: 'Weitere beliebte Sitzplan-Designs',
    altModeBtn: 'Alphabetische A–Z-Ansicht testen',
    shareTip: 'Inklusive privatem Prüf-Link für Familie & Wedding Planner · Ohne Anmeldung',
  },
  fr: {
    howHeading: 'Créez votre plan de table imprimable en 3 étapes',
    steps: [
      '1. Copiez-collez votre liste d’invités depuis Excel ou Google Sheets (Nom, Table). Le moteur équilibre automatiquement les colonnes sans alignement manuel.',
      '2. Basculez en un clic entre l’affichage par table et le tri alphabétique A–Z par nom de famille, recommandé pour les réceptions de plus de 100 invités.',
      '3. Téléchargez un brouillon PDF gratuit, partagez un lien de vérification privé avec vos proches ou wedding planner, puis débloquez le pack 300 DPI ($14,90 paiement unique).',
    ],
    printHeading: 'Guide des formats d’impression (A2, A1 & panneau rigide)',
    printIntro: 'Chaque modèle génère un fichier PDF 300 DPI prêt pour votre imprimeur local, Copy-Top ou un service d’impression sur panneau mousse mat.',
    sizeRows: [
      ['40–110 invités', 'Format A2 (42×59,4 cm) ou 18×24"', 'Panneau mousse 5 mm finition mate anti-reflet pour la salle de réception'],
      ['110–250 invités', 'Format A1 (59,4×84,1 cm) ou 24×36"', 'Activez l’ordre alphabétique A–Z pour éviter les files devant le chevalet'],
      ['Papeterie assortie', 'Numéros de table 5×7" + marque-places', 'Inclus dans le pack d’impression unique avec téléchargements illimités'],
    ],
    privacyTitle: '100 % privé dans votre navigateur · Sans abonnement',
    privacyBody: 'Votre liste d’invités reste strictement sur votre appareil et n’est jamais envoyée sur un serveur. En cas de désistement de dernière minute, modifiez et réexportez gratuitement.',
    faqHeading: 'Questions fréquentes sur le plan de table de mariage',
    faqs: [
      {
        q: 'Faut-il imprimer un plan de table en A2 ou en A1 ?',
        a: 'Pour 40 à 110 convives, le format A2 offre un rendu élégant et très lisible sur chevalet. Au-delà de 110 invités, choisissez le format A1 (59,4×84,1 cm) et le classement alphabétique A–Z.',
      },
      {
        q: 'Dois-je créer un compte ou souscrire un abonnement mensuel ?',
        a: 'Aucun compte ni abonnement n’est requis. Vous testez tous les thèmes et téléchargez un aperçu gratuit immédiatement ; le pack final 300 DPI sans filigrane coûte $14,90 une seule fois.',
      },
      {
        q: 'Puis-je faire relire l’orthographe des noms avant l’impression ?',
        a: 'Oui, le bouton de partage génère un lien de prévisualisation en lecture seule avec recherche de nom instantanée, idéal pour vos parents ou votre wedding planner.',
      },
    ],
    moreHeading: 'Autres thèmes de plan de table',
    altModeBtn: 'Essayer l’ordre alphabétique A–Z',
    shareTip: 'Lien de relecture privé inclus · Zéro compte requis · Paiement unique',
  },
  pt: {
    howHeading: 'Monte seu mapa de mesas para impressão em 3 passos',
    steps: [
      '1. Cole sua lista de convidados do Excel ou Google Sheets (Nome, Mesa). Nosso motor organiza e equilibra automaticamente todas as colunas sem desalinhar caixas de texto.',
      '2. Alterne em um clique entre layout por mesa ou ordem alfabética A–Z pelo sobrenome, perfeito para casamentos acima de 100 convidados.',
      '3. Baixe o rascunho em PDF grátis, envie o link privado de conferência para sua assessora ou família e libere o pacote 300 DPI ($14,90 pagamento único) quando estiver pronto.',
    ],
    printHeading: 'Guia de tamanhos e placa rígida para recepção',
    printIntro: 'Todos os modelos geram PDF de alta definição (300 DPI) pronto para gráfica rápida em placa de PVC, espuma rígida (foam board) ou papel couché fosco.',
    sizeRows: [
      ['40–110 convidados', 'A2 (42×59,4 cm) ou 18×24"', 'Acabamento fosco 5 mm evita reflexo das luzes da festa e garante leitura rápida'],
      ['110–250 convidados', 'A1 (59,4×84,1 cm) ou 24×36"', 'Use ordem alfabética A–Z para evitar fila na entrada do salão'],
      ['Papelaria combinando', 'Números de mesa 5×7" + marcadores', 'Inclusos no pacote único sem mensalidade e com re-downloads ilimitados'],
    ],
    privacyTitle: '100% privado no navegador · Sem assinatura mensal',
    privacyBody: 'Os nomes dos seus convidados nunca são enviados para servidores externos. Se alguém confirmar ou cancelar na véspera, basta editar e baixar o novo PDF sem pagar novamente.',
    faqHeading: 'Dúvidas frequentes sobre o mapa de mesas',
    faqs: [
      {
        q: 'Qual o melhor tamanho para imprimir o mapa de mesas do casamento?',
        a: 'Para 40 a 110 convidados, o formato A2 (42×59,4 cm) ou 18×24 polegadas fica equilibrado no cavalete. Acima de 110 convidados, prefira A1 (59,4×84,1 cm) ou 24×36 polegadas.',
      },
      {
        q: 'Preciso assinar algum plano mensal ou baixar programa?',
        a: 'Não. Tudo funciona direto no navegador sem cadastro. Você testa grátis com rascunho em PDF e paga $14,90 apenas uma vez pelo pacote completo 300 DPI sem marca d’água.',
      },
      {
        q: 'Consigo compartilhar com a cerimonialista para conferir os nomes?',
        a: 'Sim! Dentro do editor há um botão para copiar um link somente leitura com busca por nome, permitindo revisar a grafia de todos os convidados pelo celular.',
      },
    ],
    moreHeading: 'Mais temas de mapa de mesas',
    altModeBtn: 'Testar ordem alfabética A–Z',
    shareTip: 'Link privado para revisão com cerimonialista · 100% no navegador',
  },
  ja: {
    howHeading: '3ステップで印刷用・結婚式席次表PDFを作成',
    steps: [
      '1. ExcelやGoogleスプレッドシートからゲスト名簿（氏名・テーブル名）をコピー＆ペーストするだけで、自動的に見やすい段組みレイアウトへ整列されます。',
      '2. テーブル別表示とA–Zアルファベット順をワンクリックで切り替え可能。ゲスト数が増えても文字サイズや余白を自動調整します。',
      '3. 無料のプレビューPDFを確認し、共有リンクで家族やプランナーと最終チェック。印刷用300 DPIパック（$14.90・買い切り）はサブスク不要で何度でも再ダウンロード可能です。',
    ],
    printHeading: 'ゲスト人数別・おすすめポスター印刷サイズ目安',
    printIntro: '300 DPIの高解像度PDFを出力するため、ネット印刷やキンコーズ等の出力センターでウェルカムボード・シーティングチャートとして美しく仕上がります。',
    sizeRows: [
      ['40〜110名様', 'A2サイズ (420×594mm) / 18×24インチ', 'イーゼルに飾りやすく、受付会場で最も定番のマットパネル仕上げ'],
      ['110〜250名様', 'A1サイズ (594×841mm) / 24×36インチ', '大人数の披露宴でも遠くから自分の席がすぐ見つかる大判サイズ'],
      ['お揃いアイテム', '5×7インチ テーブルナンバー＆席札PDF', '買い切りプリントパックにすべて同梱・追加料金なし'],
    ],
    privacyTitle: '完全ブラウザ処理で安心プライバシー・月額課金なし',
    privacyBody: 'ゲストのお名前やテーブル情報はサーバーへ一切送信されず、お使いの端末内のみで安全に処理されます。直前の欠席・席替えも追加料金なしで何度でも修正できます。',
    faqHeading: '結婚式席次表メーカー よくある質問',
    faqs: [
      {
        q: 'A2サイズとA1サイズ、どちらを選べばよいですか？',
        a: '40〜110名規模の披露宴ならA2サイズ（または18×24インチ）がバランス良く収まります。110名以上の場合は文字が小さくならないA1サイズ（24×36インチ）がおすすめです。',
      },
      {
        q: 'アカウント登録や月額サブスクリプションは必要ですか？',
        a: 'いいえ、登録不要・サブスクリプション一切なしです。無料下書きPDFでレイアウトを確認でき、高解像度300 DPI印刷パックも$14.90の買い切りのみでご利用いただけます。',
      },
      {
        q: '印刷前にプランナーや親族へチェック依頼できますか？',
        a: 'エディタ内の共有ボタンから、ゲスト名検索つきの閲覧専用リンクを作成できます。スマホから簡単に漢字やスペルの確認が可能です。',
      },
    ],
    moreHeading: 'その他の人気席次表デザイン',
    altModeBtn: 'A–Z順レイアウトを試す',
    shareTip: 'ゲスト名検索つき共有リンク対応・会員登録不要',
  },
};
