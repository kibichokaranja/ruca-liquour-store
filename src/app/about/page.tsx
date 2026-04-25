import Image from "next/image";
import { heroImages } from "@/data/siteContent";

export default function AboutPage() {
  return (
    <section className="section-spacing">
      <div className="ruca-container grid items-start gap-8 md:grid-cols-2">
        <div>
          <h1 className="page-title">About Ruca Liquour Store</h1>
          <p className="mt-3 text-zinc-700">
            Ruca Liquour Store is focused on quality drinks, convenience, and respectful
            customer service. We combine local delivery support with modern digital
            ordering options so customers can get what they need quickly.
          </p>
          <p className="mt-3 text-zinc-700">
            This page uses placeholder visuals that can be replaced with your real store
            photos and team images.
          </p>
        </div>
        <Image
          src={heroImages.community}
          alt="Placeholder image of Black people"
          width={720}
          height={540}
          className="h-auto w-full rounded-2xl border border-black/10 bg-white"
        />
      </div>
    </section>
  );
}
