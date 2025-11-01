import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
// 🚨 補完: TanStack Query (React Query) のインポート
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

// 🚨 補完: クライアントインスタンスを作成
const queryClient = new QueryClient({
  // グローバルなデフォルト設定をここに追加できます
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5分間はデータを新鮮として扱う
    },
  },
})

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(
  <React.StrictMode>
    {/* 🚨 補完: アプリ全体をQueryClientProviderでラップする */}
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </React.StrictMode>
)