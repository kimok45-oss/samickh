/**
 * 폼 결과 안내(접수·거절)가 화면 밖이면 보이는 자리로 옮긴다. 안내 요소에 `ref={showResult}` 로 달거나 직접 부른다.
 * 2026-12-27 오너 '빠트린거없는지 한번더체크하고': 접수되면 긴 폼이 짧은 안내로 바뀌면서 폰에서는 안내가 화면 위로 밀려나
 *   보내졌는지 알 수 없었다. 이미 보이면 아무것도 하지 않는다(96 = 머리 메뉴에 가리는 높이).
 */
export function showResult(el: HTMLElement | null): void {
  if (!el) return;
  const { top, bottom } = el.getBoundingClientRect();
  if (top < 96 || bottom > window.innerHeight) el.scrollIntoView({ block: "center" });
}
