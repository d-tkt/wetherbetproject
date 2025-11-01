import React from "react";
import { Sparkles, Cloud, Camera, Video, Users } from "lucide-react";

export default function Home() {
  const earnCards = [
    {
      icon: Cloud,
      title: "天気情報を確認",
      points: 10,
      description: "今日の天気予報をチェックしてポイント獲得",
      color: "bg-blue-500",
    },
    {
      icon: Camera,
      title: "空の写真を投稿",
      points: 50,
      description: "現在の空の写真を撮影してアップロード",
      color: "bg-purple-500",
    },
    {
      icon: Video,
      title: "広告を視聴",
      points: 5,
      description: "短い動画広告を見てポイント獲得",
      color: "bg-green-500",
    },
    {
      icon: Users,
      title: "友達を招待",
      points: 100,
      description: "友達を招待して大量ポイントゲット",
      color: "bg-pink-500",
    }
  ];

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="w-8 h-8 text-yellow-500" />
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              ポイント獲得
            </h1>
          </div>
          <p className="text-gray-600">
            様々なアクションでポイントを獲得して、気象予想に賭けよう！
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {earnCards.map((card, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl ${card.color} bg-opacity-20`}>
                  <card.icon className={`w-6 h-6 ${card.color.replace('bg-', 'text-')}`} />
                </div>
                <div className={`px-3 py-1 rounded-full ${card.color} bg-opacity-20`}>
                  <span className={`text-sm font-bold ${card.color.replace('bg-', 'text-')}`}>
                    +{card.points}P
                  </span>
                </div>
              </div>
              <h3 className="text-lg font-semibold mb-2">{card.title}</h3>
              <p className="text-sm text-gray-600 mb-4">{card.description}</p>
              <button className={`w-full py-3 px-4 rounded-lg ${card.color} text-white font-semibold hover:opacity-90 transition-opacity`}>
                {card.points}ポイント獲得
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}