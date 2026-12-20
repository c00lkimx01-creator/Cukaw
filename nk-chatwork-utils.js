/* Shared rules for the standalone Chatwork client; usable without a bundler. */
(function (root) {
  'use strict';
  function isOwnMessage(message, accountId) {
    return accountId != null && String(message.account?.account_id) === String(accountId);
  }
  function unreadMessages(messages, rawCount, accountId) {
    const count = Math.max(0, Number(rawCount) || 0);
    return count ? messages.slice(-count).filter(message => !isOwnMessage(message, accountId)) : [];
  }
  function isImageFile(file) {
    return /^image\/(png|jpeg|gif|webp|avif|bmp)$/i.test(file?.mime_type || file?.type || '') || /\.(png|jpe?g|gif|webp|avif|bmp)$/i.test(file?.filename || file?.name || '');
  }
  function safeMediaUrl(value) {
    try {
      const url = new URL(value);
      return ['https:', 'http:', 'blob:'].includes(url.protocol) ? url.href : '';
    } catch { return ''; }
  }
  root.NKChatworkUtils = { isOwnMessage, unreadMessages, isImageFile, safeMediaUrl };
})(globalThis);
