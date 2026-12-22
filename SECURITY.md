# 依存関係のセキュリティ方針

## 自動監査

CIとGitHub Pagesのデプロイは、`npm ci` の後に開発用と本番用の依存をまとめて監査します。low以上の警告があればステップは失敗します。ローカルで本番用だけを照合するコマンドも用意しています。

```bash
npm run audit:all
npm run audit:production
```

## 2026-12-22の監査

Node.js 24.18.1、npm 11.16.0で、コミット `6117a72` の全依存から高1件、中7件を検出しました。更新後は全依存・本番依存とも0件です。npmの件数には影響を受ける依存元も含まれます。

- `jsdom` 配下の `parse5` を互換範囲内の 8.1.1 へ更新しました。[parse5 Advisory](https://github.com/advisories/GHSA-wp8c-jm64-5g84)
- 上流の指定範囲に修正版が入っていなかったため、Strykerと `editorconfig` 配下の `minimatch` を 11.0.21、`js-beautify` 配下の `glob` を 15.0.9 に解決する `overrides` を追加しました。対象は開発用の依存経路です。[minimatch Advisory](https://github.com/advisories/GHSA-g3hv-75wg-m249) [minimatch Advisory](https://github.com/advisories/GHSA-c859-jr93-m5j4) [glob Advisory](https://github.com/advisories/GHSA-qxr8-q827-836c) [glob Advisory](https://github.com/advisories/GHSA-c6wh-w8c3-cv3g)
- `npm ci`、Vitest、型検査、ESLint、ビルド、Stryker（95.69%）で更新後の互換性を確認しました。上流の指定範囲に修正版が入ったら、対象の `overrides` を外して同じ検証を行います。
- 現在のロックファイルに `node-forge` は含まれていません。GitHubのDependabot一覧は権限が必要なため、この環境では再取得できませんでした。公開後は、リポジトリ所有者がdefault branchの警告とこのロックファイルを照合できます。
