const fs = require("fs");
const axios = require("axios");

const URL_BASE = "https://pro-gnv.grupovanti.com/backoffice/api/v1/proceeding/aprove";
const TOKEN = "eyJhbGciOiJSUzI1NiIsInR5cCIgOiAiSldUIiwia2lkIiA6ICJ3eERMTWQ5TV94d3dXX21xU0h2eDVCX09fMGp6amVxVnJtQlBjMDNvTzlVIn0.eyJleHAiOjE3Njk1NTM3NjQsImlhdCI6MTc2OTU1Mjg2NCwianRpIjoib25ydHJvOjZjNDY4ZDIzLTkyNzMtNDNiZS04MDdiLWE1OTJhOGZhMjI4NyIsImlzcyI6Imh0dHBzOi8va2V5Y2xvYWsuZ3J1cG92YW50aS5jb20vaW50ZXJuYWxzL3JlYWxtcy9nbnYiLCJhdWQiOiJhY2NvdW50Iiwic3ViIjoiNDc1OWNjMDItZDQzMi00MTY5LTg5MjMtNDg5NjUyMTY0YjlhIiwidHlwIjoiQmVhcmVyIiwiYXpwIjoiZ252LWNsaWVudCIsInNpZCI6IjJjNzQxMTJjLTU1M2UtNGYyOC04NTIwLTU2NzViODAyZmNkMiIsImFjciI6IjEiLCJhbGxvd2VkLW9yaWdpbnMiOlsiLyoiXSwicmVhbG1fYWNjZXNzIjp7InJvbGVzIjpbIm9mZmxpbmVfYWNjZXNzIiwiZGVmYXVsdC1yb2xlcy1nbnYiLCJ1bWFfYXV0aG9yaXphdGlvbiJdfSwicmVzb3VyY2VfYWNjZXNzIjp7Imdudi1jbGllbnQiOnsicm9sZXMiOlsiQWRtaW5pc3RyYWRvciJdfSwiYWNjb3VudCI6eyJyb2xlcyI6WyJtYW5hZ2UtYWNjb3VudCIsIm1hbmFnZS1hY2NvdW50LWxpbmtzIiwidmlldy1wcm9maWxlIl19fSwic2NvcGUiOiJvcGVuaWQgR05WX1Njb3BlIHByb2ZpbGUgZW1haWwiLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwibW9iaWxlIjoiMzE4NDUyNzU0OCIsIm5hbWUiOiJHZXJtYW4gWWVzaWQgQ29ydGVzIFZhcmdhcyIsInByZWZlcnJlZF91c2VybmFtZSI6InVzdWFyaW9kZWl0QGdydXBvdmFudGkuY29tIiwiZ2l2ZW5fbmFtZSI6Ikdlcm1hbiBZZXNpZCIsImZhbWlseV9uYW1lIjoiQ29ydGVzIFZhcmdhcyIsImVtYWlsIjoidXN1YXJpb2RlaXRAZ3J1cG92YW50aS5jb20ifQ.X6GrTvVmknqC004mJ8x9kumOH5GY2MuC31GJLm1aPS56XGY825KqF-sDo3wnz4SXnMF5ni-ECoOnMTM7YCK3aJDjgp77GYJU_sGIPII_VeiQzkqns_D0Ur1fe38KCWLfOzfdOPrOLC0qEqb_vajkMlZSRyO9pOzpTyCaSEK9_KuKTwaITbbJuyatfx5XGYKUXyB0KH175GNeEavG2B3KOsY1cQsqty91Gj6HAN_3dkFFBVBhAl1UmEcte2ULJ6khUf7TdIGNRUqR7JxVfnGWwpI_zV3hQnZDyRcyvt37aDy-T43Pzvln2UmQlpMhtLkMskWed6H6FGf72Z9lEJfD2Q"; 

const uuids = fs.readFileSync("uuids.txt", "utf-8")
  .split("\n")
  .map(u => u.trim())
  .filter(Boolean);


let results = [];

async function main() {
  for (const uuid of uuids) {
    try {
      const res = await axios.put(
        URL_BASE,
        {},
        {
          headers: {
            Authorization: `Bearer ${TOKEN}`
          },
          params: {
            expedienteId: uuid
          }
        }
      );

      console.log(`UUID ${uuid}:`, res.status);

      results.push({
        uuid,
        status: res.status,
        body: res.data
      });

    } catch (err) {
      console.error(`Error con ${uuid}:`, err.response?.status || err.message);

      results.push({
        uuid,
        status: err.response?.status || "ERROR",
        body: err.response?.data || err.message
      });
    }
  }

  fs.writeFileSync("resultados.json", JSON.stringify(results, null, 2));
  console.log("Resultados guardados en resultados.json");
}

main();