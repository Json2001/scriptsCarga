const fs = require("fs");
const axios = require("axios");

const URL_BASE = "https://pro-gnv.grupovanti.com/eds-conciliacion/cliente-corporativo-vehiculo/asociar";
const TOKEN = "eyJhbGciOiJSUzI1NiIsInR5cCIgOiAiSldUIiwia2lkIiA6ICJ3eERMTWQ5TV94d3dXX21xU0h2eDVCX09fMGp6amVxVnJtQlBjMDNvTzlVIn0.eyJleHAiOjE3NzMzMjc2MjEsImlhdCI6MTc3MzMyNjcyMSwianRpIjoib25ydHJvOjU1NDA0NTE4LWVjNGYtNDFkYS1iMTAyLTY0NGRiZjdmYmMyNiIsImlzcyI6Imh0dHBzOi8va2V5Y2xvYWsuZ3J1cG92YW50aS5jb20vaW50ZXJuYWxzL3JlYWxtcy9nbnYiLCJhdWQiOiJhY2NvdW50Iiwic3ViIjoiNDc1OWNjMDItZDQzMi00MTY5LTg5MjMtNDg5NjUyMTY0YjlhIiwidHlwIjoiQmVhcmVyIiwiYXpwIjoiZ252LWNsaWVudCIsInNpZCI6ImQwOWZlMmMwLWZiZjItNDJjMy04MWJmLTdhNDViNmNiZjU5ZCIsImFjciI6IjEiLCJhbGxvd2VkLW9yaWdpbnMiOlsiLyoiXSwicmVhbG1fYWNjZXNzIjp7InJvbGVzIjpbIm9mZmxpbmVfYWNjZXNzIiwiZGVmYXVsdC1yb2xlcy1nbnYiLCJ1bWFfYXV0aG9yaXphdGlvbiJdfSwicmVzb3VyY2VfYWNjZXNzIjp7Imdudi1jbGllbnQiOnsicm9sZXMiOlsiQWRtaW5pc3RyYWRvciJdfSwiYWNjb3VudCI6eyJyb2xlcyI6WyJtYW5hZ2UtYWNjb3VudCIsIm1hbmFnZS1hY2NvdW50LWxpbmtzIiwidmlldy1wcm9maWxlIl19fSwic2NvcGUiOiJvcGVuaWQgR05WX1Njb3BlIHByb2ZpbGUgZW1haWwiLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwibW9iaWxlIjoiMzE4NDUyNzU0OCIsIm5hbWUiOiJHZXJtYW4gWWVzaWQgQ29ydGVzIFZhcmdhcyIsInByZWZlcnJlZF91c2VybmFtZSI6InVzdWFyaW9kZWl0QGdydXBvdmFudGkuY29tIiwiZ2l2ZW5fbmFtZSI6Ikdlcm1hbiBZZXNpZCIsImZhbWlseV9uYW1lIjoiQ29ydGVzIFZhcmdhcyIsImVtYWlsIjoidXN1YXJpb2RlaXRAZ3J1cG92YW50aS5jb20ifQ.mbzM7Yj6wT2f2UJAbTDYOrhl0BKq3_kdv2vEBskr5GA6gt2v5GTsAsUZSmEz59FiLdXgHvE0jpfMkevL5rggC6AYIOycTBeRs3HMClk83AXmW9HAjM6tZ6XZntBrEFysIvqcmWj8K6JH-RHm7T5xFPM2FFPp5q76V5WV0Ikf6QCX2Dqs2T4irIT0raxNAy1_sL0NGoipAP6kgHFkQpBSC7MK8K_cx_xhVloNIBJS8A9Tqro5jd5JvpE-qQ9CcSScOzcLKzhuMnrUql8keuCD6RbJZmGvg79t8gzJp1EPA81h9UR-VWa9vrcHClAG2lJSO-6HiJsBf8kDWHWtYoWRzQ"; 

// Cada línea de uuids.txt contiene una placa
const placas = fs.readFileSync("uuids.txt", "utf-8")
  .split("\n")
  .map(p => p.trim())
  .filter(Boolean);


let results = [];

async function main() {
  for (const placa of placas) {
    try {
      const res = await axios.post(
        URL_BASE,
        {
          solicitudUuid: "eabd6847-f670-4450-a1dc-a17e93059748",
          numeroPlaca: placa,
          fechaVinculacion: "2026-02-01"
        },
        {
          headers: {
            Authorization: `Bearer ${TOKEN}`,
            "Content-Type": "application/json"
          }
        }
      );

      console.log(`Placa ${placa}:`, res.status);

      results.push({
        placa,
        status: res.status,
        body: res.data
      });

    } catch (err) {
      console.error(`Error con placa ${placa}:`, err.response?.status || err.message);

      results.push({
        placa,
        status: err.response?.status || "ERROR",
        body: err.response?.data || err.message
      });
    }
  }

  fs.writeFileSync("resultados.json", JSON.stringify(results, null, 2));
  console.log("Resultados guardados en resultados.json");
}

main();