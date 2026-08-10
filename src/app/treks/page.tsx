import { TrekCatalog } from "@/components/TrekCatalog";

export const metadata = {
  title: "All treks",
  description: "Browse and book guided treks by region and difficulty.",
};

export default function TreksPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-20 pt-28 md:px-8 md:pt-32">
      <TrekCatalog />
    </div>
  );
}
