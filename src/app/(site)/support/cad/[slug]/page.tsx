// /support/cad/[slug] — DWG/DWF DATA 상세.
import { pageMetadataI18n } from "@/lib/seo/metadata";
import { postDescriptions } from "@/lib/seo/post-desc";
import { getPostBySlug } from "@/lib/board";
import { BoardDetailScreen } from "@/components/board/BoardScreens";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug("cad", slug);
  if (!post) return pageMetadataI18n({ titleKo: "DWG/DWF DATA", titleEn: "DWG/DWF Data", path: "/support/cad" });
  return pageMetadataI18n({
    titleKo: post.title,
    titleEn: post.titleEn ?? post.title,
    // 2026-11-14 오너 '피네 제외하고 수정'(전체페이지점검 SMK-N4): 글마다 다른 검색 설명
    ...postDescriptions(post, { ko: "DWG/DWF DATA", en: "DWG/DWF Data" }),
    path: `/support/cad/${post.slug}`,
    type: "article",
    publishedTime: post.origDate?.toISOString(),
  });
}

export default function CadDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return <BoardDetailScreen board="cad" params={params} />;
}
