import type { Metadata } from "next";
import { ShopFront } from "./_components/shop-front";

export const metadata: Metadata = {
  title: "Shop",
  description: "Explore the NITRO energy drink lineup.",
};

export default function ShopPage() {
  return <ShopFront />;
}
