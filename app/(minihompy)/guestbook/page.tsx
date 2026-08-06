import { Metadata } from "next";
import Guestbook from "./components/Guestbook";

export const metadata: Metadata = {
  title: "방명록",
  description: "방명록을 써보세요!",
};

export default function GusetBookPage() {
  return (
    <Guestbook />
  )
}