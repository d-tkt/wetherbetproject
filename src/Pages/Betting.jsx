import React from "react";
import { Sun, CloudRain, Thermometer, Trophy } from "lucide-react";

export default function Betting() {
  const bettingOptions = [
    {
      title: "晴れ時間",
      description: "明日の晴れ時間を予想",
      icon: Sun,
      color: "bg-yellow-500",
      options: [
        { label: "12時間以上", odds: 1.24 },
        { label: "12時間未満", odds: 1.53 }
      ]
    },
    {
      title: "降水量",
      description: "明日の総降水量を予想",
      icon: CloudRain,
      color: "bg-blue-500",
      options: [
        { label: "10mm以上", odds: 2.51 },
        { label: "10mm未満", odds: 1.03 }
      ]
    },
    {
      title: "気温",
      description: "明日の最高気温を予想",
      icon: Thermometer,
      color: "bg-red-500",
      options: [
        { label: "25度以上", odds: 1.90 },
        { label: "25度未満", odds: 1.15 }
      ]
    }
  ];

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Trophy className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              気象予想に賭ける
            </h1>
          </div>
          <p className="text-gray-600">
            明日の天気を予想してポイントを増やそう！
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {bettingOptions.map((option, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-3 rounded-xl ${option.color} bg-opacity-20`}>
                  <option.icon className={`w-6 h-6 ${option.color.replace('bg-', 'text-')}`} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{option.title}</h3>
                  <p className="text-sm text-gray-600">{option.description}</p>
                </div>
              </div>
              
              <div className="space-y-3">
                {option.options.map((opt, optIndex) => (
                  <button
                    key={optIndex}
                    className="w-full p-4 rounded-lg border-2 border-gray-200 hover:border-gray-300 transition-colors text-left"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{opt.label}</span>
                      <span className="text-sm font-bold text-blue-600">{opt.odds}倍</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}