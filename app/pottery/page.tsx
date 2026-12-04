import { getAllPottery } from "@/lib/pottery";
import PotteryGallery from "./PotteryGallery";

export default function PotteryPage() {
  return <PotteryGallery initialPottery={getAllPottery()} />;
}
