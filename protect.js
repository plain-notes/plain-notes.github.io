/* 담백한 노트 — 복사 시 출처 자동 표기 (protect.js, 외부 의존성 없음)
 * 60자 이상의 본문을 복사하면 클립보드 text/plain 끝에 출처와 현재 페이지 URL을 덧붙입니다.
 * 60자 미만 선택, 입력창(input·textarea), 코드(code·pre) 안의 복사는 건드리지 않습니다.
 * 어떤 오류가 나도 기본 복사 자체는 막지 않습니다. */
(function () {
  'use strict';

  var MIN_LENGTH = 60;
  var SITE_NAME = '담백한 노트';
  var EXCLUDED_SELECTOR = 'input, textarea, code, pre';

  function isExcluded(node) {
    if (!node) return false;
    var el = node.nodeType === 1 ? node : node.parentElement;
    if (!el || typeof el.closest !== 'function') return false;
    return !!el.closest(EXCLUDED_SELECTOR);
  }

  document.addEventListener('copy', function (event) {
    try {
      if (!event.clipboardData) return;
      var selection = window.getSelection ? window.getSelection() : null;
      if (!selection || selection.rangeCount === 0 || selection.isCollapsed) return;

      var selectedText = selection.toString();
      if (!selectedText || selectedText.trim().length < MIN_LENGTH) return;

      if (isExcluded(selection.anchorNode) || isExcluded(selection.focusNode)) return;
      var target = event.target;
      if (target && typeof target.closest === 'function' && target.closest(EXCLUDED_SELECTOR)) return;

      var url = window.location.href.split('#')[0];
      var attribution = '\n\n출처: ' + SITE_NAME + ' (' + url + ')';

      event.clipboardData.setData('text/plain', selectedText.replace(/\s+$/, '') + attribution);
      event.preventDefault();
    } catch (err) {
      /* 출처 표기에 실패해도 기본 복사는 그대로 동작하도록 아무것도 하지 않습니다. */
    }
  });
})();
