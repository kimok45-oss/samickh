"use client";

// 2026-11-14 오너 '피네 제외하고 수정'(전체페이지점검 SMK-N2): 옛 게시판 표가 상자보다 넓을 때(주로 폰)만
// 상자 위에 '옆으로 밀어 보기' 한 줄을 보인다. 넓지 않으면 아무것도 그리지 않아 생김새 그대로.
import { useEffect, useRef, useState, type ReactNode } from "react";

export default function PlateScrollHint({ hint, children }: { hint: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [over, setOver] = useState(false);

  useEffect(() => {
    const box = ref.current?.firstElementChild as HTMLElement | null;
    if (!box) return;
    const check = () => setOver(box.scrollWidth - box.clientWidth > 4);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(box);
    return () => ro.disconnect();
  }, []);

  return (
    <div>
      <p
        key={hint}
        aria-hidden
        className={over ? "mb-2 text-right text-[12px] text-ink-faint" : "hidden"}
      >
        {`${hint} →`}
      </p>
      <div ref={ref}>{children}</div>
    </div>
  );
}
