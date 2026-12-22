# Balloon Typing Game

[![Frontend CI](https://github.com/juju351nicu/typingGame/actions/workflows/ci.yml/badge.svg)](https://github.com/juju351nicu/typingGame/actions/workflows/ci.yml)

Vue 3 + TypeScriptで作成した、風船を割っていくタイピングゲームです。

画面下から浮かび上がる風船型の単語を入力し、正しく打てると風船が破裂してスコアが加算されます。
プレイ後はWPM・正確率・ミス数・ランクを確認でき、同じ条件で遊んだ前回のスコアとも比較できます。

個人開発として、設計、フロントエンド・バックエンド実装、テスト、CI/CD、AWS環境構築まで一通り担当しています。

## ポートフォリオ概要

- Vue 3 / TypeScriptによるゲームUI、状態管理、レスポンシブ表示、Markdown技術ブログを実装しています。
- Spring Boot / MySQLのAPIをAWS EC2へ公開し、Nginx、HTTPS、JWT Bearer認証を使ってGitHub Pagesから接続しています。
- ロジックと主要コンポーネントを64ファイル・407テストで検証し、PlaywrightのE2E（22ケース）とStrykerJSのミューテーションテストも加えて、GitHub Actionsでformat・lint・typecheck・test・E2E・build・deployを自動化しています。

## リンク

- [Live Demo](https://juju351nicu.github.io/typingGame/)
- [Frontend Repository](https://github.com/juju351nicu/typingGame)
- [Backend Repository](https://github.com/juju351nicu/typing-game-backend)
- [依存関係のセキュリティ方針](./SECURITY.md)

## 技術ブログ

アプリ内にMarkdownの技術ブログ機能を実装し、開発中の設計判断と切り分けを記事として公開しています。

- [GitHub PagesのVueからAWS EC2上のSpring Boot APIへHTTPS接続するまで](https://juju351nicu.github.io/typingGame/guide/ec2-spring-boot-https-frontend-connection) — EC2への配置からHTTPS化、`502 Bad Gateway`などの切り分けを記録しています。
- [Spring Security Resource ServerでJWT Bearer認証を実装する](https://juju351nicu.github.io/typingGame/guide/spring-security-jwt-resource-server) — CookieからJWTへの移行理由と、`sessionStorage`を選んだトレードオフを整理しています。
- [Node.jsでMarkdownブログのposts-index.jsonを自動生成する](https://juju351nicu.github.io/typingGame/guide/nodejs-generate-posts-index) — frontmatterから記事索引を生成し、CIで更新漏れを検知する構成を説明しています。
- [ランキング画面にPlaywright E2E・Chart.js・StrykerJS・LIMIT/OFFSETページングを入れた話](https://juju351nicu.github.io/typingGame/guide/playwright-chartjs-stryker-ranking-paging) — ライブラリの選定理由、E2Eで見つかった不具合、ミューテーションスコアを87%から96%に上げた過程をまとめています。
- [見た目を維持したNuxt UI移行とPlaywright動画回帰](https://juju351nicu.github.io/typingGame/guide/nuxt-ui-playwright-video-regression) — VuetifyからNuxt UIへの移行境界、コードハイライト、主要画面を通したWebM回帰動画をまとめています。

上記以外を含む全14記事は[技術ブログ一覧](https://juju351nicu.github.io/typingGame/blogPostList)から参照できます。

## スクリーンショット

### ゲーム開始

![ゲーム開始画面](./public/images/readme-home.png)

### プレイ中

![ゲーム画面](./public/images/readme-game.png)

### リザルト・ランキング

![リザルト画面](./public/images/readme-result.png)

![ランキング画面](./public/images/readme-ranking.png)

### 技術ブログ

![ブログ一覧](./public/images/readme-blog-list.png)

### スマホ表示

![スマホ表示](./public/images/readme-mobile.png)

## 主な機能

### ゲーム

- 画面下から浮かぶ風船型の単語表示とタイピング判定
- 通常モード / タイムアタックモードと難易度設定
- 入力中の文字ハイライト、ミス入力時の強調、正解時の破裂アニメーション
- 学習補助用の仮想キーボード（次に打つキー、押したキー、ミスしたキーを表示）
- プレイ中の経過時間 / 残り時間 / スコア / ミス数表示

### リザルト・ランキング

- WPM / 正確率 / 正タイプ数 / ミス数 / ランクの計測
- 同条件で遊んだ前回スコアとの差分表示
- localStorageによるスコア履歴とローカルランキング
- ログインユーザーのスコアDB保存と、ユーザー別 / 全体ランキングの切り替え
- Chart.jsによる直近10件のスコア / WPM / 正確率の推移（折れ線）と、リザルトランク分布（棒）の表示
- 全体ランキング表は、ページ番号をAPIへ渡してLIMIT / OFFSETで表示するページだけを取得

### アカウント・API

- ユーザー登録とJWT Bearer認証によるログイン
- API障害時もプレイ結果を失わないlocalStorage fallback
- バックエンドAPI無効時のフロントエンド単体動作

### お知らせ・管理画面

- ログイン中はヘッダーのベルに未読件数をバッジ表示（100件以上は「99+」）
- ベルから最新のお知らせ一覧を開くと既読になり、リンク付きのお知らせからアプリ内の画面へ移動
- 未読件数は画面を表示している間だけ60秒ごとに再取得し、タブへ戻ったときにも更新
- 管理者だけが使えるお知らせ管理画面（`/admin/notifications`）で、全ユーザーまたは特定ユーザーへ送信し、送信履歴を確認

### UI

- スマホ幅まで対応したレスポンシブ表示
- ライト / ダークテーマ
- ARIA属性と `prefers-reduced-motion` 対応

### 技術ブログ

- Markdown記事の一覧・詳細表示（日付、セクション、技術タグ）
- 記事詳細の前後ナビゲーションと、本文からの関連記事リンク（SPA遷移）
- highlight.jsのcore buildと記事で使う言語だけを登録したコードハイライト
- Playwrightの主要画面回帰動画を同一originのWebMとして掲載
- build時に各記事の静的entryを生成し、GitHub Pagesの深いURLをHTTP 200で配信
- DOMPurifyによるMarkdown最終HTMLのサニタイズ

## 遊び方

1. デモURLまたはローカル環境でゲームを開き、必要に応じて難易度、ゲームモード、仮想キーボードを設定します。
2. `ゲームをはじめる` を押し、風船に表示された単語を入力します。正しく入力すると風船が破裂してスコアが加算されます。
3. 通常モードは風船が画面上部へ到達すると終了し、タイムアタックは制限時間内のスコアを競います。
4. 終了後は成績と前回との差分を確認し、そのまま再挑戦またはランキング表示へ進めます。

## 技術スタック

| 分類 | 技術 |
| --- | --- |
| Frontend | Vue 3, TypeScript, Vite, Vue Router, Pinia, Nuxt UI（Vueプラグイン）, Tailwind CSS v4, Iconify (Lucide) |
| Backend | Java 25, Spring Boot, Spring Security, JWT, JPA, Flyway |
| Database | MySQL 8.4, Docker Compose |
| Infrastructure | AWS EC2, Route 53, Nginx, Let's Encrypt, systemd |
| Chart | Chart.js, vue-chartjs |
| Test / CI/CD | Vitest, Vue Test Utils, Playwright, StrykerJS, ESLint, Prettier, vue-tsc, GitHub Actions, GitHub Pages |

## アーキテクチャ

```text
        GitHub Pages
   Vue 3 / TypeScript / Pinia
             │
             │  HTTPS + JWT Bearer
             ▼
      AWS EC2 (Ubuntu 24.04)
             │
        Nginx (リバースプロキシ / Let's Encrypt)
             │
        Spring Boot (systemd)
             │
        MySQL 8.4 (Docker Compose)
```

フロントエンドはGitHub Pagesの静的ホスティング、APIはEC2上のNginx経由でSpring Bootへ転送しています。
API停止中もゲーム、localStorage保存、ローカルランキング、技術ブログは動作します。

## 実装上の工夫

- ゲームロジックをComposition APIのcomposableへ責務ごとに分離し、コンポーネントは表示と接続に専念させています。
- `setInterval` のタイマーIDを管理し、`stopTimers` で画面遷移・ゲーム終了時に確実に停止させて多重起動を防いでいます。
- Spring Security Resource ServerによるJWT Bearer認証を実装し、有効期限を保存時刻から計算して期限切れトークンをAPI送信前に破棄しています。
- APIの送信先をURLのoriginで検証し、外部originへ `Authorization` ヘッダーを送らないよう制限しています。
- スコア保存をservice層へ分離し、常にlocalStorageへ保存したうえで、バックエンドAPI有効かつログイン時だけ `POST /api/me/scores` にも保存しています。
- `fetchClient` でHTTPエラーを共通例外として扱い、API保存・取得の失敗時もlocalStorageのプレイ結果と表示を維持しています。
- Markdown技術ブログを実装し、`posts-index.json` をfrontmatterから生成してGitHub Actionsで更新漏れを検知しています。
- Markdownから生成した最終HTMLをDOMPurifyでサニタイズし、XSS入力とリンク・画像保持をjsdom上の回帰テストで検証しています。
- ルート単位の遅延読み込みとMarkdown rendererの分割により、初期JSとblog chunkの肥大化を軽減しています。
- UIはNuxt UIをNuxtなしのVueプラグインとして使い、静的SPAのままGitHub Pagesへ配信しています。アイコンはビルドへ同梱し、外部のアイコンAPIへ通信しません。
- Nuxt UIのテーマ（`ui.theme.mjs`）とCSS変数でMaterial Design基調の配色・寸法をそろえ、ライト / ダークは `<html class="dark">` で切り替えています。
- お知らせの未読件数取得は `useNotifications.ts` に分離し、画面非表示中はAPIを呼ばない、二重起動しない、401で停止する、といった振る舞いをfake timersのテストで検証しています。
- 管理画面はrouterでログイン状態を復元してから管理者権限を判定し、権限のないユーザーをゲーム画面へ戻しています。
- Vitestで63ファイル / 395テストを実装し、タイピング処理、タイマー、認証、API通信、スコア保存、ランキング、ブログ、ルーティング、設定復元、Markdownサニタイズ、コンポーネント表示を検証しています。

## コンポーネント設計

`TypingPanel.vue` に集まっていた処理を、状態と副作用の境界に合わせてComposition APIのcomposableへ分離しています。

- 出題状態と入力判定: `useTypingGameWords.ts`、`useTypingInput.ts`、`useTypingWords.ts`
- 時間と画面上の移動: `useTypingTimers.ts`、`useTimeAttackTimer.ts`、`useTypingWordPositions.ts`
- ページ状態とMarkdown表示: `useRankingPageState.ts`、`useMarkdownRenderer.ts`
- お知らせと管理画面: `useNotifications.ts`、`useAdminNotificationForm.ts`、`useAdminNotificationsPageState.ts`
- 共通UI部品: `AppTextField.vue`、`AppSelectField.vue`、`AppTabs.vue` などをNuxt UIの部品の上に用意し、画面ごとの見た目をそろえています

分離の考え方は[Vue 3 / TypeScriptで画面・API通信・状態管理・Utilityの責務を分離する](https://juju351nicu.github.io/typingGame/guide/vue-typescript-responsibility-separation)で説明しています。全体は `src/composables` を参照してください。

## 開発環境

Node.js 24.11.0以上を使用します。

```bash
npm install
npm run dev
```

バックエンドAPIと接続して起動する場合:

```bash
npm run dev:api
```

`dev:api` は `VITE_ENABLE_BACKEND_API=true`、`VITE_API_BASE_URL=http://localhost:8091`、`--port 8081`、`--strictPort` 付きで起動します。
`8081` が使用中の場合はポートを自動退避せず、CORS条件のズレに気づけるようエラーで停止します。

## 品質チェック

```bash
npm run check
```

`format:check`、`lint`、`typecheck`、`test`、`build` をまとめて実行します。

### E2Eテスト（Playwright）

```bash
npm run test:e2e:install   # 初回のみ。Chromiumをインストールします
npm run test:e2e
npm run test:e2e:video     # 技術ブログ掲載用の主要journey動画を生成します
```

GitHub Pagesへ公開するものと同じビルド結果を `vite preview` で配信し、ゲームプレイ、ランキング（グラフ・ページング）、ブログ、設定画面をブラウザで操作して確認します。
APIはテスト内の `page.route` でモックするため、バックエンドを起動する必要はありません。テストは `test/e2e` にあります。
動画projectは1280×720のWebMを `test-results` 配下へ生成し、公開用に確認した動画だけを `public/videos` へ配置します。

### ミューテーションテスト（StrykerJS）

```bash
npm run test:mutation
```

スコア・ランキング・ページング・グラフ用データの計算ロジックを対象に、コードをわざと書き換えてもテストが失敗するかを確認します。
レポートは `reports/mutation/index.html` に出力されます。StrykerJS 10はNode.js 22以上が必要です。

## ビルド

```bash
npm run build
```

GitHub Pages用の `dist/` は `/typingGame/` 配下で動作します。Spring BootのJARに同梱する場合は `npm run build:jar` で `dist-spring-boot/` を生成し、サイトのルートと同一オリジンの `/api/` を使います。バックエンドのMavenプロファイルで、依存のインストールからJARの作成まで実行できます。[JARの作成・起動手順](https://github.com/juju351nicu/typing-game-backend#vueを同梱したjar)

## 技術ブログ記事の追加

```bash
npm run create-post
npm run generate:posts
```

`create-post` は `title`、`section`、`description`、任意の `tags` を入力するとfrontmatter付きの記事ファイルを作成します。
`blog_store/posts-index.json` はMarkdownのfrontmatterから自動生成するため、手動編集しません。

## デプロイ

Pull Requestでは、GitHub Actionsでブログインデックス、format、lint、typecheck、test、build、E2Eを確認します。
ミューテーションテストは対象の計算ロジックを変更したPRと手動実行のときだけ動かします。
`master` ブランチへpushすると、同じ品質チェックの通過後にGitHub Pagesへ自動デプロイされます。

```text
generate:posts / check:posts
→ format:check
→ lint
→ typecheck
→ test
→ build
→ GitHub Pages deploy
```
