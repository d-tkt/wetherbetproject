// src/utils.js

/**
 * ページ名に基づいてURLを作成する関数
 * Layout.jsx のナビゲーションで使用されている
 */
export const createPageUrl = (name) => {
    if (name === 'Home') return '/';
    if (name === 'Betting') return '/betting';
    if (name === 'History') return '/history';
    // その他のページがあればここに追加
    return '';
  };