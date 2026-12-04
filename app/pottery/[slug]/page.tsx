import { notFound } from "next/navigation";
import { getAllPottery, getPotteryBySlug } from "@/lib/pottery";
import PotteryPieceDetail from "./PotteryPieceDetail";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPottery().map((piece) => ({ slug: piece.slug }));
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
