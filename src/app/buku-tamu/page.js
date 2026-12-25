import FormBukuTamu from "@/components/FormBukuTamu";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/lib/supabase";

export const metadata = {
    title: "Buku Tamu",
    description: "Tinggalkan kesan atau sapaan untuk Marisa Al Zahra.",
};

export default async function BukuTamu() {
    const { data: daftarPesan } = await supabase
        .from("buku_tamu")
        .select("*")
        .order("disematkan", { ascending: false })
        .order("created_at", { ascending: false });

    return (
        <main className="mx-auto w-full max-w-3xl px-4 py-10">
            <h1 className="text-3xl font-bold text-primary md:text-4xl">Buku Tamu</h1>
            <p className="mt-3 text-lg text-muted-foreground">
                Tinggalkan kesan atau sapaan. Pesanmu langsung tampil di bawah.
            </p>
            <Card className="mt-8">
                <CardContent>
                    <FormBukuTamu />
                </CardContent>
            </Card>

            <div className="mt-8 space-y-4">
                <h2 className="text-2xl font-bold text-primary">Pesan Terbaru</h2>
                {(daftarPesan ?? []).map((item) => (
                    <Card key={item.id}>
                        <CardHeader>
                            <CardTitle>{item.nama}</CardTitle>
                            <CardDescription>
                                {new Date(item.created_at).toLocaleDateString("id-ID", { dateStyle: "long", timeZone: "Asia/Jakarta" })}
                            </CardDescription>
                            {item.disematkan && <Badge className="w-fit">Disematkan</Badge>}
                        </CardHeader>
                        <CardContent>
                            <p>{item.pesan}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </main>
    );
}