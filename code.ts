// プラグイン起動時の処理
figma.showUI(__html__, { width: 400, height: 600 });

// UIからのメッセージハンドラ
figma.ui.onmessage = (msg) => {
  if (msg.type === 'cleanup') {
    // クリーンアップ処理はここに実装予定
    figma.notify('クリーンアップ機能は実装予定です');
  }

  if (msg.type === 'cancel') {
    figma.closePlugin();
  }
};
