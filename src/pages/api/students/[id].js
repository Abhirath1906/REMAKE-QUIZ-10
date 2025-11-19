export default async function handler(req, res) {
    const { id } = req.query;
    const API_URL = `https://course.summitglobal.id/students/${id}`;
  
   
    if (req.method === "PUT") {
      try {
        const response = await fetch(API_URL, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(req.body),
        });
  
        const result = await response.json();
        return res.status(response.status).json(result);
      } catch (error) {
        return res.status(500).json({ message: "Gagal update" });
      }
    }
  
  
    if (req.method === "DELETE") {
      try {
        const response = await fetch(API_URL, {
          method: "DELETE",
        });
  
        const result = await response.json();
        return res.status(response.status).json(result);
      } catch (error) {
        return res.status(500).json({ message: "Gagal delete" });
      }
    }
  
    return res.status(405).json({ message: "Method tidak diizinkan" });
  }
  