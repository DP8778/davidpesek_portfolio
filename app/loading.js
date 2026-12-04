import { DualRing } from "react-css-spinners";
import { Text } from "./i18n/Text";

export default function Loading() {
  return (
    <div role="status" className="h-screen bg-[#c5c5c5] flex justify-center items-center">
      <span className="sr-only"><Text>Načítání stránky</Text></span>
      <span aria-hidden="true"><DualRing color="rgba(100,100,100,1)" size={100} thickness={3} /></span>
    </div>
  );
}
