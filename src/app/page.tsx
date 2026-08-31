import Link from "next/link";
import { ArrowRight, ShoppingCart, PackageSearch, BarChart3 } from "lucide-react";

const features = [
  {
    icon: ShoppingCart,
    title: "Caisse rapide",
    description:
      "Recherche produit, ajout au panier, encaissement — le stock se met à jour automatiquement à chaque vente.",
  },
  {
    icon: PackageSearch,
    title: "Suivi du stock",
    description:
      "Chaque produit a un seuil d'alerte : plus besoin de vérifier les rayons pour savoir ce qu'il faut recommander.",
  },
  {
    icon: BarChart3,
    title: "Tableau de bord",
    description:
      "Chiffre du jour, nombre de ventes, produits les plus vendus — visible en un coup d'œil au démarrage.",
  },
];

export default function Home() {
  return (
    <main className="flex-1">
      <section className="mx-auto max-w-3xl px-6 pt-24 pb-16 text-center">
        <p className="font-mono text-xs tracking-wide text-accent uppercase">
          Démo produit
        </p>
        <h1 className="font-display mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
          La caisse et le stock de votre mini-market, enfin simples
        </h1>
        <p className="mt-5 text-lg text-muted">
          Une caisse rapide, un catalogue à jour, et une vue claire sur ce qui se vend — sans
          tableur, sans papier.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/admin/login"
            className="flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-background transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Accéder à l&apos;espace gérant
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-24">
        <div className="grid gap-6 sm:grid-cols-3">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="rounded-2xl border border-border bg-surface p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Icon size={18} />
                </div>
                <h3 className="font-display mt-4 font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted">{f.description}</p>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
