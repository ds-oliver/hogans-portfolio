import type { Metadata } from "next";
import Retro from "./Retro";

// Design exploration. Not linked from the live site and kept out of search.
export const metadata: Metadata = {
  title: "Hogan Marhoefer | Marlen Solutions",
  robots: { index: false, follow: false },
};

export default function RetroPage() {
  return <Retro />;
}
