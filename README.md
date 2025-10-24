# Frame Cleanup - Figmaプラグイン

不要なFrameや要素をお掃除してくれるFigmaプラグインです。

## 機能

このプラグインは、Figmaドキュメント内の不要な要素を検出し、クリーンアップする機能を提供します。

## 開発環境のセットアップ

### 必要な環境

- Node.js (推奨: v18以上)
- npm

### インストール手順

1. このプロジェクトをクローンまたはダウンロード

2. 依存パッケージのインストール
```bash
npm install
```

3. TypeScriptのビルド
```bash
npm run build
```

または、開発中は以下のコマンドでファイルの変更を監視
```bash
npm run watch
```

### Figmaでのプラグイン読み込み

1. Figmaデスクトップアプリを開く
2. メニューから「Plugins」→「Development」→「Import plugin from manifest...」を選択
3. このプロジェクトの`manifest.json`を選択

## 開発

### スクリプト

- `npm run build` - TypeScriptをコンパイル
- `npm run watch` - ファイル変更を監視してビルド
- `npm run lint` - コードの静的解析
- `npm run lint:fix` - コードの自動修正

### ファイル構成

- `code.ts` - プラグインのメインロジック（TypeScript）
- `code.js` - コンパイル済みのJavaScript（自動生成）
- `ui.html` - プラグインのユーザーインターフェース
- `manifest.json` - Figmaプラグインの設定ファイル
- `package.json` - プロジェクトの依存関係とスクリプト
- `tsconfig.json` - TypeScriptの設定

## ライセンス

MIT
