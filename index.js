export default function handler(req, res) {
  // ✅ fetch ও ব্রাউজার রিকোয়েস্টের জন্য CORS হেডার
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.status(200).end();
    return;
  }

  let prompt = "";

  if (req.method === "POST") {
    try {
      const data = req.body;
      prompt = data.prompt || "POST body তে prompt পাওয়া যায়নি";
    } catch {
      prompt = "Invalid JSON body";
    }
  } else {
    prompt = req.query.prompt || "GET query তে prompt পাওয়া যায়নি";
  }

  res.status(200).json({
    success: true,
    method: req.method,
    prompt: prompt,
    result: `তুমি লিখেছো: ${prompt}`
  });
}