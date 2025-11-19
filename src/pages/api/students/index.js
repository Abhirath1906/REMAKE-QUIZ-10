export default async function handler(req, res) {
    const API_URL = "https://course.summitglobal.id/students";
  
   
    if (req.method === "GET") {
      try {
        const response = await fetch(API_URL);
        const result = await response.json();
  
       
        const data = result?.body?.data || [];
  
        return res.status(200).json({ data });
      } catch (error) {
        return res.status(500).json({ message: "Gagal mengambil data" });
      }
    }
  
   
    if (req.method === "POST") {
      try {
        const response = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(req.body),
        });
  
        const result = await response.json();
  
        return res.status(response.status).json(result);
      } catch (error) {
        return res.status(500).json({ message: "Gagal menambah data" });
      }
    }
  
    return res.status(405).json({ message: "Method tidak diizinkan" });
  }
  