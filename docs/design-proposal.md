# Tanuki Tabi Travel デザイン刷新案 v0.1（2026-12）

前提：`docs/agency-pivot-requirements-2026-12.md`（§3 ポジショニング、§4 ターゲット、§5 サイト構成）。
要件定義書 §0 で「デザインは変えてもよいが優先度は低い。当面は Editorial Trust を継続する」と決まっているため、**Editorial Trust を土台に「手配サービス」の見え方へ発展させる案（案A）を推奨**する。

---

## 0. 現状の診断

| 観点 | 良い点（残す） | 問題（直す） |
|---|---|---|
| 世界観 | オフホワイト＋墨色＋ゴールド、Cormorant × Inter の組み合わせは上質で、ブログ（Editorial Trust）と統一されている | — |
| メッセージ | — | ヒーロー・Meet Manabu・How it works がすべて「私（Manabu）が案内する」前提。手配サービスであることが伝わらない |
| 情報の順序 | 信頼 → 人 → 声 → 商品の順は Clarity の分析に基づいて調整済み | 「ガイドのネットワーク」という、手配サービスの一番大事な信頼材料を置く場所がない |
| アクセシビリティ | フォーカス表示、ボタンのサイズは十分 | **ゴールド（#C9A84C）の小さい文字はオフホワイトの背景でコントラスト比が約 2.2:1** で、WCAG AA（4.5:1）を満たしていない。eyebrow ラベル、「Step 1」表示、ブログの section-eyebrow がこれに当たる |
| 一貫性 | — | ヒーローの白ボタンや見出しに、色の直書き（`#f4e5b6`、`#fffdf8` など）が多い |
| ダークモード | — | CSS 変数は定義されているが、切り替える仕組みがなく使われていない。今回はライトのみを対象にする |

---

## 1. デザインの方向性（3案）

### 案A：Editorial Trust 2.0「Concierge」（推奨）
- **コンセプト**：雑誌のような落ち着いた紙面（今の Editorial Trust）に、**旅のコンシェルジュの「手配の確かさ」**を足す。主役を「Manabu 個人」から「Manabu が選んだガイドのネットワーク」に移し、Manabu は「目利き・創業者」として登場させる。
- **配色**（CSS 変数。HSL）

  | 役割 | 変数 | 値 | 用途 |
  |---|---|---|---|
  | 背景 | `--background` | `60 20% 97%`（変更なし） | 紙のオフホワイト |
  | 文字 | `--foreground` | `0 0% 10%`（変更なし） | 墨色 |
  | ゴールド | `--accent` | `44 54% 54%`（変更なし） | 線、アイコン、面、ボタンの強調。**小さい文字には使わない** |
  | **文字用ゴールド（新規）** | `--accent-ink` | `40 62% 30%`（#7C5A1D 前後） | eyebrow、「Step」ラベル、強調リンク。背景に対して約 5.8:1 |
  | **藍（新規）** | `--indigo` / `--indigo-foreground` | `222 38% 18%` / `60 20% 97%` | 「ガイドのネットワーク」帯と最後の CTA。墨一色より「組織」「信頼」の印象を出し、日本らしさも残す |
- **タイポグラフィ**：今のまま（見出し Cormorant Garamond 600、本文 Inter 400/600）。フォントは増やさない（LCP を守る）。数字は lining figures。
- **余白・グリッド**：`container-section`（最大 1280px）を継続。セクションの上下余白は 80/112px（モバイル/デスクトップ）に統一。
- **写真**：ヒーローは**場所の写真**（富士山と芦ノ湖など全国展開を示すもの）に変える。人物写真は Manabu と実際のツアーの写真だけにする（ガイド個人の写真は出さない。ストックの人物写真も使わない）。
- **ボタン・カード**：今の墨色のピル型ボタンとゴールドの光を継続。カードは角丸 8px、1px の線、影は控えめ。
- **トーン例**：「Private tours across Japan with licensed local guides — personally matched by Manabu.」/「Tell us your trip. We'll match you with the right guide.」

### 案B：「Washi & Ink」（和の余白を強めた案）
- 生成り色の背景（`40 30% 95%`）に墨と朱（`8 65% 45%`）。見出しを大きく、写真を少なく、縦の罫線を多用する。
- 長所：日本らしさが強く、記憶に残る。短所：ブログ 130本以上の見た目と離れるので、Editorial Trust の CSS も作り直しが必要になる。朱色は CTA が「警告」に見えやすい。

### 案C：「Modern Travel Marketplace」（予約サイト寄り）
- 白背景、サンセリフの見出し（Inter 700）、青緑のアクセント、検索バーと地域カードを前面に出す。
- 長所：全国展開や地域ハブ（`/destinations`）と相性が良く、OTA のアフィリエイトとも並べやすい。短所：OTA と見分けがつかなくなり、「プライベートで上質」という差別化が消える。客単価の高いペルソナ P1 に合わない。

### 推奨：案A
- 要件定義書の「当面は Editorial Trust を継続」に合い、**ブログ 130本以上の見た目を作り直さずに済む**（SEO と表示速度のリスクが最小）。
- 手配サービスの信頼に必要なのは「見た目を変えること」ではなく、「ネットワークの事実を見せる場所」と「Manabu の役割の言い換え」。案A はそこに集中できる。
- 藍色を「ネットワーク」と「最後の CTA」の面だけに使うことで、「個人のサイト」から「サービスのサイト」への変化が一目で伝わる。

---

## 2. 主要ページのワイヤーフレーム（案A）

### ホーム `/`（`/es` も同じ構成）
1. **ヒーロー**（場所の写真＋暗いグラデーション）
   - eyebrow：Private guides across Japan · English & Español
   - H1：Private Tours Across Japan with Licensed Local Guides
   - リード：Tell us your trip. Manabu — a licensed guide with 500+ tours — matches you with the right guide from our network.
   - CTA：Plan Your Private Tour（→ /contact）／See Tours（→ /tours）
2. **数字の帯**：20+ guides ／ Licensed（全国通訳案内士） ／ English & Spanish ／ 24h reply
3. **How it works（4段階）**：Tell us your trip → Matched by Manabu → Quote & deposit → Tour day
4. **ガイドのネットワーク（藍の帯）**：審査の考え方 3点（資格の確認、面談、初回の同行・評価）＋「担当ガイドの登録番号は予約確定時にお知らせします」。将来 `/our-guides` へのリンクをここに置く
5. **創業者 Manabu**：ポートレート＋「500本以上のツアー経験から、あなたに合うガイドを選びます。特別なツアーは本人が案内することも」
6. **レビュー**（今のまま。見出しを「Reviews from Manabu's tours」として、誰の評価か正確にする）
7. **ツアーの選び方**（今のまま）
8. **注目のツアー**（今のまま。カードの担当表記は P2 で「最適なガイドを手配」に）
9. **ツアーの写真**（今のまま）
10. **最後の CTA（藍）**

### `/our-guides`（新規・P2）
- ヒーロー：Our Guides — licensed, vetted, matched to you
- 数字の帯（ホームと共通の部品）
- 審査基準（4項目のカード）／ 品質保証（ツアー後の評価、問題があった場合の対応）
- 得意分野の分布（食、歴史、写真、家族向け…）を**人ではなくテーマのカード**で見せる
- 「登録番号は予約確定時にお知らせします」
- Manabu の紹介 → CTA

### About `/about`
- Manabu を「Founder · Planner · Guide」として紹介。ネットワークを作った理由 → エージェントとしての約束（3点）→ CTA。

### Tours 一覧 `/tours`
- フィルター（東京 / 日帰り / 体験）＋カードの一覧。カードに「Matched guide」バッジ。価格は `tourPrices.json` から。

### ツアー詳細
- ヒーロー → 概要 → 行程 → 含まれるもの → 「あなたのガイドについて」（ネットワークの説明＋登録番号の案内）→ FAQ → 固定の予約バー（今のまま）。

### 問い合わせ（`/contact` → 将来 `/plan-your-trip`）
- 2列：左にフォーム（地域、日程、人数、興味、予算感、言語、「Manabu を希望する」チェック、旅行会社チェック）、右に「このあと何が起きるか」（How it works の小型版）と返信時間。

### ブログ一覧 / ブログ記事
- 一覧：カテゴリのタブ（Tours & Tickets、Destinations を追加）。記事カードは今のまま。
- 記事：Editorial Trust のまま。変更は `section-eyebrow` の文字色を `--accent-ink` にする（コントラストの改善）ことだけ。

---

## 3. 自社への誘導とアフィリエイトの見分け方（記事内）

| | 自社（プライベートツアー） | アフィリエイト（GetYourGuide / Klook） |
|---|---|---|
| 見た目 | 墨色のピル型ボタンや、ゴールドの線の付いた「Guide Note」カード | **本文中の文字リンクだけ**（ボタンやカードにしない） |
| 行き先 | 同じタブで自社のページへ | 新しいタブで外部サイトへ。`rel="sponsored"` |
| 表示 | — | 記事冒頭の開示（AffiliateDisclosure）。灰色の左罫線で「広告の注記」と分かる見た目を維持 |
| 今後の案 | — | 文字リンクの後ろに小さな外部リンクのアイコン（↗）を付け、「外部サイト」であることを視覚的に示す（P2 で検討。計測属性は変えない） |

---

## 4. 変えるもの・変えないもの

| 変える | 変えない |
|---|---|
| デザイントークン：`--accent-ink`、`--indigo` を追加 | 背景・文字・ゴールドの値、フォント、角丸 |
| eyebrow や Step ラベルなど小さいゴールド文字 → `--accent-ink` | ブログ記事の本文、`.prose-editorial` の構造、h2/h3 のルール |
| ホームのヒーロー・数字の帯・How it works・ネットワーク帯・Manabu の位置づけ（EN / ES） | SEO の title / description / canonical / hreflang / 構造化データ（P2 で文言と一緒に見直す） |
| ヘッダーの CTA 文言、フッターの説明文 | URL、ルーティング、計測（`data-cta`、`data-affiliate` など） |
| | ツアーの価格データ、ツアーカード、写真カルーセル |

---

## 5. 作業の分割（PR の単位）

1. **PR-1（今回の試作）**：トークン追加、小さいゴールド文字のコントラスト修正、ヘッダー・フッター・ホーム（EN / ES）。
2. **PR-2**：`/our-guides`（EN / ES）新規、ホームのネットワーク帯からリンク。
3. **PR-3**：About（EN / ES）、Tours 一覧とツアー詳細の担当表記。
4. **PR-4**：問い合わせフォームの拡張（地域、Manabu 希望、旅行会社チェック、スパム対策）。
5. **PR-5**：SEO の title / description / 構造化データを手配サービス向けに更新（ホーム、About、Tours）。
6. **PR-6（P3）**：`/destinations` ハブ。

**公開の条件**：PR-1〜5 は、要件定義書 §8 の法務確認（旅行業法）が済むまで本番にマージしない。

---

## 6. オーナーに確認したいこと
1. 数字の帯の表記：「20+ guides」でよいか。全国通訳案内士の**保有者の割合**（例：「8割以上」）を出せるか。出せない場合は「Many are government-licensed」とする。
2. 審査の基準（資格の確認、面談、初回の同行）は実際の運用と合っているか。
3. ヒーローの写真：富士山と芦ノ湖（全国展開を示す）でよいか。実際のツアー写真で使ってよいものがあれば差し替えたい。
4. レビューはすべて Manabu のツアーのもの。パートナーガイドのツアーのレビューが集まったら差し替える前提でよいか。

---

## 7. 試作（PR-1）で実装したこと（2026-12-06）
- トークン：`--accent-ink`（文字用ゴールド）、`--indigo`（藍）を追加し、Tailwind の `text-accent-ink`、`bg-indigo` として使えるようにした。共通クラス `.eyebrow` を追加。
- ブログ：`.section-eyebrow` と Quick Decision の eyebrow を `--accent-ink` に変更（記事の本文と構造は変更なし）。
- ホーム（EN / ES）：ヒーロー、数字の帯、How it works（4段階）、ガイドのネットワーク（藍）、創業者 Manabu を `src/components/home/AgencySections.tsx` の共通部品にして差し替え。レビューの見出しを「Manabu のツアーのレビュー」に変更。最後の CTA を藍に変更。
- ES ホーム：「¿Por qué elegir un guía japonés nativo?」（Manabu 本人が案内する前提の節）を削除。スペイン語ガイドの希少性はネットワークの帯で訴求する。
- ヒーロー画像：芦ノ湖と富士山・箱根神社の鳥居（`/images/hero-hakone-fuji-torii.webp` 131KB、スマホ用 800px 版 32KB を `srcSet` で出し分け）。
- フッター：説明文を手配サービス向けに変更。
- ヘッダー：変更なし（CTA の文言は GA4 の `book_now_click` の比較を続けるため据え置き）。

### 試作で残した課題
- `TourCard` の「View Details」などのゴールド文字は、まだ `--accent`（コントラスト不足）のまま。PR-3 で Tours と一緒に直す。
- ホームの SEO（title / description）と構造化データ（LocalBusiness の description）は、まだ「Manabu が案内する」内容のまま。PR-5 で直す。
- 文言のうち、審査の基準（資格の確認・面談・初回の確認・ツアー後の評価）と「Many hold Japan's national guide-interpreter licence」は**仮テキスト**（§6 の確認待ち）。
