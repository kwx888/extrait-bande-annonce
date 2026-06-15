import Link from "next/link";

export default function BackHome() {
  return (
    <Link
      href="/"
      className="
        inline-flex
        items-center
        gap-2
        mb-6
        bg-orange-500
        hover:bg-orange-600
        text-white
        px-4
        py-2
        rounded-lg
        transition
      "
    >
      ← Retour à l'accueil
    </Link>
  );
}