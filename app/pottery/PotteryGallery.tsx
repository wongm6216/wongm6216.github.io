"use client";

import { useState, useEffect } from "react";
import type { PotteryPiece } from "@/lib/pottery";
import PotteryCard from "../components/PotteryCard";

interface PotteryGalleryProps {
  initialPottery: PotteryPiece[];
}

export default function PotteryGallery({ initialPottery }: PotteryGalleryProps) {
  const [pottery, setPottery] = useState(initialPottery);

  useEffect(() => {
    // Shuffle after hydration so the exported HTML and first browser render agree.
    const shuffled = [...initialPottery];
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
    }
    setPottery(shuffled);
  }, [initialPottery]);

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-8 text-zinc-900 dark:text-zinc-100">Pottery</h1>
        <p className="text-zinc-600 dark:text-zinc-400 mb-8">(I do it as a hobby)</p>
        {pottery.length > 0 ? (
          <div className="columns-2 sm:columns-3 md:columns-4 lg:columns-5 gap-4">
            {pottery.map((piece) => (
              <PotteryCard key={piece.slug} piece={piece} />
            ))}
          </div>
        ) : (
          <p className="text-zinc-600 dark:text-zinc-400">No pottery pieces yet.</p>
        )}
      </div>
    </div>
  );
}
