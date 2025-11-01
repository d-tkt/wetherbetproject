# お天気ベット - 気象予想アプリ

天気予想に賭けてポイントを獲得できるWebアプリケーションです。

## 機能

### 🎯 ポイント獲得システム
- **天気情報確認**: 天気予報をチェックしてポイント獲得
- **写真投稿**: 空の写真をアップロードしてポイント獲得
- **広告視聴**: 短い動画広告を見てポイント獲得
- **ログインボーナス**: 毎日ログインしてポイント獲得
- **連続ログインボーナス**: 連続ログインで追加ボーナス
- **友達招待**: 友達を招待して大量ポイント獲得

### 🎲 ベット機能
- **晴れ時間予想**: 明日の晴れ時間を予想
- **降水量予想**: 明日の総降水量を予想
- **気温予想**: 明日の最高気温を予想
- **オッズシステム**: 的中時にポイント獲得

### 📊 履歴管理
- **賭け履歴**: 過去の賭けの履歴確認
- **成績統計**: 的中率や獲得ポイントの統計
- **ポイント履歴**: ポイントの獲得・使用履歴

## 技術スタック

- **フロントエンド**: React 18, Vite
- **スタイリング**: Tailwind CSS
- **状態管理**: TanStack Query (React Query)
- **ルーティング**: React Router
- **アニメーション**: Framer Motion
- **UI コンポーネント**: Radix UI
- **アイコン**: Lucide React
- **日付処理**: date-fns

## セットアップ

### 前提条件
- Node.js 18以上
- npm または yarn

### インストール

1. リポジトリをクローン
```bash
git clone <repository-url>
cd weatherbetproject
```

2. 依存関係をインストール
```bash
npm install
```

3. 環境変数を設定
```bash
cp .env.example .env
```

4. 開発サーバーを起動
```bash
npm run dev
```

### ビルド

```bash
npm run build
```

### プレビュー

```bash
npm run preview
```

## プロジェクト構造

```
src/
├── api/                 # APIクライアント
│   └── base44Client.js
├── components/          # コンポーネント
│   ├── betting/        # ベット関連コンポーネント
│   ├── home/           # ホーム関連コンポーネント
│   └── ui/             # UIコンポーネント
├── Pages/              # ページコンポーネント
│   ├── Home.jsx        # ホームページ
│   ├── Betting.jsx     # ベットページ
│   └── History.jsx     # 履歴ページ
├── Entity/             # データモデル定義
│   ├── Bet.json        # ベットエンティティ
│   └── PointTransaction.json # ポイント取引エンティティ
├── utils/              # ユーティリティ関数
│   └── index.js
├── App.jsx             # メインアプリケーション
├── Layout.jsx          # レイアウトコンポーネント
├── main.jsx            # エントリーポイント
└── index.css           # グローバルスタイル
```

## 開発

### コードスタイル
- ESLint を使用したコード品質チェック
- Prettier によるコードフォーマット（推奨）

### 主要な依存関係
- `react`: React ライブラリ
- `react-dom`: React DOM レンダリング
- `react-router-dom`: ルーティング
- `@tanstack/react-query`: データフェッチング
- `framer-motion`: アニメーション
- `tailwindcss`: CSS フレームワーク
- `lucide-react`: アイコンライブラリ

## ライセンス

MIT License

## 貢献

プルリクエストやイシューの報告を歓迎します。

## サポート

質問や問題がある場合は、GitHubのIssuesページで報告してください。


