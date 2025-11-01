import React from "react";
import { History as HistoryIcon, TrendingUp, TrendingDown, Clock } from "lucide-react";

export default function History() {
  const mockBets = [
    {
      id: 1,
      type: "晴れ時間",
      condition: "12時間以上",
      betPoints: 100,
      odds: 1.8,
      potentialReturn: 180,
      status: "pending",
      targetDate: "2024-01-15"
    },
    {
      id: 2,
      type: "降水量",
      condition: "10mm未満",
      betPoints: 50,
      odds: 1.6,
      potentialReturn: 80,
      status: "won",
      targetDate: "2024-01-14",
      resultPoints: 80
    },
    {
      id: 3,
      type: "気温",
      condition: "25度以上",
      betPoints: 200,
      odds: 1.9,
      potentialReturn: 380,
      status: "lost",
      targetDate: "2024-01-13"
    }
  ];

  const getStatusBadge = (status) => {
    if (status === 'pending') {
      return (
        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
          <Clock className="w-3 h-3 mr-1" />
          判定待ち
        </span>
      );
    } else if (status === 'won') {
      return (
        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
          <TrendingUp className="w-3 h-3 mr-1" />
          的中
        </span>
      );
    } else {
      return (
        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
          <TrendingDown className="w-3 h-3 mr-1" />
          外れ
        </span>
      );
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <HistoryIcon className="w-8 h-8 text-purple-600" />
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              賭け履歴
            </h1>
          </div>
          <p className="text-gray-600">
            あなたの予想の履歴と成績を確認できます
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg border-2 p-6 text-center">
            <p className="text-sm text-gray-600 mb-1">総賭け数</p>
            <p className="text-3xl font-bold">3</p>
          </div>
          <div className="bg-white rounded-lg border-2 border-green-200 bg-green-50 p-6 text-center">
            <p className="text-sm text-green-700 mb-1">的中</p>
            <p className="text-3xl font-bold text-green-600">1</p>
          </div>
          <div className="bg-white rounded-lg border-2 border-red-200 bg-red-50 p-6 text-center">
            <p className="text-sm text-red-700 mb-1">外れ</p>
            <p className="text-3xl font-bold text-red-600">1</p>
          </div>
          <div className="bg-white rounded-lg border-2 border-yellow-200 bg-yellow-50 p-6 text-center">
            <p className="text-sm text-yellow-700 mb-1">判定待ち</p>
            <p className="text-3xl font-bold text-yellow-600">1</p>
          </div>
        </div>

        <div className="space-y-4">
          {mockBets.map((bet) => (
            <div key={bet.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold mb-1">{bet.type}</h3>
                  <p className="text-sm text-gray-600">{bet.condition}</p>
                </div>
                {getStatusBadge(bet.status)}
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <p className="text-xs text-gray-500">賭けたポイント</p>
                  <p className="font-semibold">{bet.betPoints} P</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">オッズ</p>
                  <p className="font-semibold">{bet.odds}倍</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">予想払戻</p>
                  <p className="font-semibold text-green-600">{bet.potentialReturn} P</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">対象日</p>
                  <p className="font-semibold">{bet.targetDate}</p>
                </div>
              </div>

              {bet.status !== 'pending' && (
                <div className={`p-3 rounded-lg ${
                  bet.status === 'won' 
                    ? 'bg-green-50 border border-green-200' 
                    : 'bg-red-50 border border-red-200'
                }`}>
                  <p className="text-sm font-medium mb-1">
                    {bet.status === 'won' ? '的中！' : '残念...'}
                  </p>
                  {bet.resultPoints && (
                    <p className="text-sm font-bold">
                      獲得ポイント: +{bet.resultPoints} P
                    </p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}