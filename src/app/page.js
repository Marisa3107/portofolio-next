import Link from "next/link";
import { Star } from "lucide-react";
import Hero from "@/components/Hero";
import ProyekCard from "@/components/ProyekCard";
import SkillCard from "@/components/SkillCard";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/lib/supabase";

export default async function Home() {
  const { data: skills } = await supabase
    .from("skills")
    .select("*")
    .order("id");
  const { data: proyekTerbaru } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(3);
  const { data: testimoni } = await supabase
    .from("testimonials")
    .select("*")
    .order("id");

  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 py-10">
      <Hero
        nama="Marisa Al Zahra"
        tagline="Siswa kelas XI PPLG, calon Junior Web Developer di Kelas Industri UBIG."
      />

      <section>
        <h2 className="mb-4 text-2xl font-bold text-primary">Keahlian</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {skills && skills.map((skill) => (
            <SkillCard key={skill.nama} nama={skill.nama} level={skill.level} />
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="mb-4 text-2xl font-bold text-primary">Proyek Terbaru</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {(proyekTerbaru ?? []).map((item) => (
            <ProyekCard key={item.slug} proyek={item} />
          ))}
        </div>
        <Link
          href="/proyek"
          className={buttonVariants({ size: "lg", className: "mt-6" })}>
          Lihat semua proyek
        </Link>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold text-primary">Testimoni</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {(testimoni ?? []).map((item) => (
            <Card key={item.id}>
              <CardHeader>
                <CardTitle>{item.nama}</CardTitle>
                <CardDescription>{item.peran}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-1" role="img" aria-label={`Rating ${item.rating} dari 5`}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className={n <= item.rating ? "size-4 fill-amber-400 text-amber-400" : "size-4 text-muted-foreground"}
                    />
                  ))}
                </div>
                <p className="mt-2">&ldquo;{item.isi}&rdquo;</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}