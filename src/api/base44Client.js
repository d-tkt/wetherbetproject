// src/api/base44Client.js

// 各ページで使用されているメソッドを模倣
export const base44 = {
    auth: {
      me: async () => ({
        email: 'test@example.com',
        points: 1000,
        consecutive_login_days: 5,
        total_earned_points: 500,
        last_login_date: new Date().toISOString()
      }),
      updateMe: async (data) => data,
    },
    entities: {
      PointTransaction: {
        list: async () => [], // ダミーのトランザクションリスト
        create: async (data) => data,
      },
      Bet: {
        list: async () => [], // ダミーの賭けリスト
        create: async (data) => data,
      },
    },
    // 天気 API のダミーエントリー
    weather: {
      getForecast: async () => ({})
    }
  };