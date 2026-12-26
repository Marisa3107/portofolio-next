import { ImageResponse } from "next/og";
import { supabase } from "@/lib/supabase";

export const alt = "Proyek portofolio Marisa Al Zahra";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }) {
    const { slug } = await params;
    const { data: item } = await supabase
        .from("projects")
        .select("judul, kategori, minggu")
        .eq("slug", slug)
        .single();

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    padding: "0 96px",
                    backgroundColor: "#1D3557",
                    color: "white",
                    borderBottom: "16px solid #C1121F",
                }}
            >
                <div style={{ fontSize: 32, letterSpacing: 6, color: "#A8DADC" }}>
                    {item ? `${item.kategori} | ${item.minggu}` : "Proyek"}
                </div>
                <div style={{ fontSize: 80, marginTop: 16 }}>
                    {item ? item.judul : "Proyek tidak ditemukan"}
                </div>
                <div style={{ fontSize: 32, marginTop: 40 }}>Portofolio Marisa Al Zahra</div>
            </div>
        ),
        size
    );
}