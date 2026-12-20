import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllPottery, getPotteryBySlug } from "@/lib/pottery";
import PotteryPieceDetail from "./PotteryPieceDetail";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPottery().map((piece) => ({ slug: piece.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const piece = getPotteryBySlug(slug);
  return {
    title: piece?.title
      ? `Pottery ${piece.title} · Matthew Wong`
      : "Pottery · Matthew Wong",
  };
}

export default async function PotteryPiecePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const piece = getPotteryBySlug(slug);

  if (!piece) {
    notFound();
  }

  return <PotteryPieceDetail key={piece.slug} piece={piece} />;
}
