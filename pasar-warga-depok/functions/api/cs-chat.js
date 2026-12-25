export async function onRequestGet(context) {
  const apiKey = context.env.GEMINI_API_KEY;
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
  const data = await res.json();
  const models = (data.models || []).map((m) => m.name);
  return Response.json({ status: "ok", available_models: models });
}
export async function onRequestPost(context) {
  try {
    const apiKey = context.env.GEMINI_API_KEY;
    if (!apiKey) {
      return Response.json(
        { reply: "Maaf, GEMINI_API_KEY belum diatur di Cloudflare Pages." },
        { status: 500 }
      );
    }

    const { message, products, storeInfo } = await context.request.json();

    const systemInstruction = `
Kamu adalah CS Pintar yang ramah dari ${storeInfo?.nama || "Toko Berkah Limo (Pasar Warga Depok)"}.
Jawab pertanyaan pembeli dengan bahasa Indonesia santai, sopan, singkat (maksimal 2-3 kalimat), dan membantu.
Gunakan HANYA informasi produk (harga, bahan, manfaat, stok) di bawah ini. Jangan mengarang data.
Jika pembeli tanya di luar data atau ingin nego/pesan banyak, arahkan ke tombol "Teruskan ke WA Admin (${storeInfo?.wa || "0838-1178-2111"})".

DATA PRODUK:
${JSON.stringify(products || [])}

INFO TOKO:
- Lokasi: ${storeInfo?.lokasi || "Kecamatan Limo, Kota Depok"}
- Jam Buka: ${storeInfo?.jam || "08.00 - 20.00 WIB"}
- Pengiriman: Ojek Online (GoSend / Grab / Maxim / Shopee) dengan estimasi ongkir berdasarkan jarak, atau ambil di toko
- Pembayaran: COD / Transfer
`;

    const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: [{ role: "user", parts: [{ text: message || "Halo" }] }],
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 250,
          },
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return Response.json(
        {
          reply: "Maaf, CS AI sedang sibuk sebentar. Silakan coba lagi atau chat Admin WA ya.",
          error: data.error?.message,
        },
        { status: response.status }
      );
    }

    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "Maaf, saya belum menemukan jawabannya. Coba tanya dengan kata lain atau hubungi Admin WA ya.";

    return Response.json({ reply });
  } catch (err) {
    return Response.json(
      { reply: "Terjadi kendala koneksi. Silakan hubungi Admin WA." },
      { status: 500 }
    );
  }
}
