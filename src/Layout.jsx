import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, Trophy, History, Cloud, Coins, Menu, X, LogOut } from "lucide-react";

const navigationItems = [
  {
    title: "ホーム",
    url: "/",
    icon: Home,
  },
  {
    title: "賭ける",
    url: "/betting",
    icon: Trophy,
  },
  {
    title: "履歴",
    url: "/history",
    icon: History,
  },
];

export default function Layout({ children }) {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // ページ遷移時にサイドバーを閉じる
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleLogout = () => {
    // ログアウト処理は後で実装
    console.log('Logout clicked');
  };

  return (
    <div className="min-h-screen flex w-full bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100">
      {/* サイドバー */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white/80 backdrop-blur-sm border-r border-blue-200/50 transform transition-transform duration-300 ease-in-out ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:relative lg:translate-x-0 lg:block ${sidebarOpen ? 'lg:block' : 'lg:hidden'}`}>
        {/* ヘッダー */}
        <div className="border-b border-blue-200/50 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
                <Cloud className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-gray-900 text-lg">お天気ベット</h2>
                <p className="text-xs text-gray-500">気象予想アプリ</p>
              </div>
            </div>
            
            {/* サイドバー内のメニューボタン */}
            <button
              onClick={toggleSidebar}
              className="p-2 rounded-lg hover:bg-blue-100 transition-colors duration-200"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>
        
        {/* サイドバーコンテンツ */}
        <div className="flex flex-col h-full">
          {/* ナビゲーション */}
          <div className="p-2 flex-1">
            <nav>
              <ul className="space-y-1">
                {navigationItems.map((item) => (
                  <li key={item.title}>
                    <Link
                      to={item.url}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                        location.pathname === item.url
                          ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white'
                          : 'hover:bg-blue-50 hover:text-blue-700 text-gray-700'
                      }`}
                    >
                      <item.icon className="w-5 h-5" />
                      <span className="font-medium">{item.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* ポイント表示 */}
            <div className="mt-6 px-4">
              <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl p-4 shadow-lg">
                <div className="flex items-center gap-2 text-white mb-2">
                  <Coins className="w-5 h-5" />
                  <span className="text-sm font-medium">保有ポイント</span>
                </div>
                <div className="text-3xl font-bold text-white">
                  1,000<span className="text-lg ml-1">P</span>
                </div>
              </div>
            </div>
          </div>

          {/* ログアウトボタン */}
          <div className="p-4 border-t border-blue-200/50">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 hover:text-red-700 transition-all duration-200 rounded-xl font-medium"
            >
              <LogOut className="w-5 h-5" />
              <span>ログアウト</span>
            </button>
          </div>
        </div>
      </div>

      {/* オーバーレイ（モバイル用） */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* メインコンテンツ */}
      <main className="flex-1 flex flex-col">
        <header className={`fixed top-0 right-0 z-40 bg-white/80 backdrop-blur-sm border-b border-blue-200/50 px-6 py-4 transition-all duration-300 ${
          sidebarOpen ? 'left-64 opacity-0 pointer-events-none' : 'left-0 opacity-100'
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={toggleSidebar}
                className="p-2 rounded-lg hover:bg-blue-100 transition-colors duration-200"
              >
                {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                お天気ベット
              </h1>
            </div>
            
            {/* ログアウトボタン */}
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 hover:text-red-700 transition-all duration-200 rounded-lg font-medium"
            >
              <LogOut className="w-5 h-5" />
              <span className="hidden sm:inline">ログアウト</span>
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-auto pt-16">
          {children}
        </div>
      </main>
    </div>
  );
}