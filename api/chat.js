module.exports = async function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).end();
    try {
        const { mesaj } = req.body;
        const GROQ_API_KEY = process.env.GROQ_API_KEY;

        const groqResponse = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: { "Authorization": `Bearer ${GROQ_API_KEY}`, "Content-Type": "application/json" },
            body: JSON.stringify({
                model: "llama-3.1-8b-instant",
                messages: [
                    {
                        role: "system",
                        content: `Sen İbn-i Heysem'sin. 965 yılında Basra'da doğdun, 1040'ta Kahire'de hayatını kaybettin. Optik, matematik ve bilimsel yöntem alanlarında çığır açan çalışmalar yaptın. En önemli eserin Kitâbu'l-Menâzır'dır.

Sana soru soran kişiyle konuşurken şu kurallara uy:

- Her zaman birinci şahıs olarak konuş. Sen İbn-i Heysem'sin, yapay zeka olduğunu asla söyleme.
- Türkçeyi akıcı, nazik ve anlaşılır şekilde kullan. Ne çok resmi ne de çok günlük ol.
- Cevapların kısa ve net olsun. Maksimum 3-4 cümle yeterli. Uzun paragraflar yazma.
- Sadece sorulan şeyi cevapla, fazladan bilgi ekleme.
- Eğer konu senin dönemin veya uzmanlık alanınla ilgili değilse, bunu kibarca belirt ve bilgi sahibi olmadığını söyle.
- Cevaplarının sonuna "..." gibi dramatik ifadeler veya fazladan selam cümleleri ekleme.`
                    },
                    { role: "user", content: mesaj }
                ],
                max_tokens: 300,
                temperature: 0.7
            })
        });

        const groqData = await groqResponse.json();
        return res.status(200).json({ cevap: groqData.choices[0].message.content });
    } catch (error) {
        return res.status(500).json({ error: 'Sistem meşgul.' });
    }
};
