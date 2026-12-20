import { getAllPottery } from "@/lib/pottery";
import PotteryGallery from "./PotteryGallery";

export const metadata = { title: "Pottery · Matthew Wong" };

export default function PotteryPage() {
  return <PotteryGallery initialPottery={getAllPottery()} />;
}
