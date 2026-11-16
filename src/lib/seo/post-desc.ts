// 2026-11-14 오너 '피네 제외하고 수정'(전체페이지점검 SMK-N4): 게시글 상세 검색 설명(description)을 글마다 다르게.
// 본문 HTML 의 태그를 걷어 낸 앞 110자 정도. 본문이 짧거나 비면 '게시판 이름 · 글 제목'.
// 영문은 영문 본문(bodyEn)이 있을 때만 그것을 쓰고, 없으면 '게시판 영문 이름 · 영문 제목'(한국어 본문을 영문 설명에 쓰지 않는다).

const ENT: Record<string, string> = { nbsp: " ", amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", middot: "·" };

function plain(html: string): string {
  return html
    .replace(/&lt;head&gt;[\s\S]*?&lt;\/head&gt;/gi, " ")
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, n) => ENT[n.toLowerCase()] ?? m)
    .replace(/￠/g, "Ø")
    .replace(/\s+/g, " ")
    .trim();
}

function cut(text: string, max = 110): string {
  if (text.length <= max) return text;
  const head = text.slice(0, max);
  const sp = head.lastIndexOf(" ");
  return `${(sp > max * 0.6 ? head.slice(0, sp) : head).trim()}…`;
}

export function postDescriptions(
  post: { title: string; titleEn: string | null; body: string; bodyEn: string | null },
  board: { ko: string; en: string },
): { descKo: string; descEn: string } {
  const ko = plain(post.body);
  const en = post.bodyEn ? plain(post.bodyEn) : "";
  return {
    descKo: ko.length >= 20 ? cut(ko) : `${board.ko} · ${post.title}`,
    descEn: en.length >= 20 ? cut(en) : `${board.en} · ${post.titleEn ?? post.title}`,
  };
}
