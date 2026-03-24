const fs = require("fs");
const axios = require("axios");

const URL_BASE = "https://pro-gnv.grupovanti.com/captacion-talleres/api/v1/garage/sale/";
const TOKEN = "eyJhbGciOiJSUzI1NiIsInR5cCIgOiAiSldUIiwia2lkIiA6ICJ3eERMTWQ5TV94d3dXX21xU0h2eDVCX09fMGp6amVxVnJtQlBjMDNvTzlVIn0.eyJleHAiOjE3NTc2MTgzOTUsImlhdCI6MTc1NzYxNzQ5NSwianRpIjoib25ydHJvOjU0MWMwYWY1LWVjZmItNDBlMi1hOWQ1LTJjNmZmNGE4MTI5MSIsImlzcyI6Imh0dHBzOi8va2V5Y2xvYWsuZ3J1cG92YW50aS5jb20vaW50ZXJuYWxzL3JlYWxtcy9nbnYiLCJhdWQiOiJhY2NvdW50Iiwic3ViIjoiN2E3MTlmZWItMmFjNC00MTcwLWI3NDEtYzFjNzYyNDIzM2E0IiwidHlwIjoiQmVhcmVyIiwiYXpwIjoiZ252LWNsaWVudCIsInNpZCI6ImQwZGViNzFiLWI4NjUtNDEyOC04NWM3LTEwNzc5NGFjZDQyNCIsImFjciI6IjEiLCJhbGxvd2VkLW9yaWdpbnMiOlsiLyoiXSwicmVhbG1fYWNjZXNzIjp7InJvbGVzIjpbIm9mZmxpbmVfYWNjZXNzIiwiZGVmYXVsdC1yb2xlcy1nbnYiLCJ1bWFfYXV0aG9yaXphdGlvbiJdfSwicmVzb3VyY2VfYWNjZXNzIjp7Imdudi1jbGllbnQiOnsicm9sZXMiOlsiVGFsbGVyIl19LCJhY2NvdW50Ijp7InJvbGVzIjpbIm1hbmFnZS1hY2NvdW50IiwibWFuYWdlLWFjY291bnQtbGlua3MiLCJ2aWV3LXByb2ZpbGUiXX19LCJzY29wZSI6IkdOVl9TY29wZSBwcm9maWxlIGVtYWlsIiwiZW1haWxfdmVyaWZpZWQiOnRydWUsInRhbGxlcklkIjoiYzdlMWU1ZWEtMDAxZS00ZmE1LWI1NzMtMDIxMzE3ODU1NWU4IiwibW9iaWxlIjoiMzAwMjY0OTI1NyIsIm5hbWUiOiJESUVHTyBHRVJNQU4gQU1FWlFVSVRBIFJBTUlSRVogIiwicHJlZmVycmVkX3VzZXJuYW1lIjoiY2lnYXNnbnYuYWRtaW5pc3RyYXRpdm9AZ21haWwuY29tIiwiZ2l2ZW5fbmFtZSI6IkRJRUdPIEdFUk1BTiIsImZhbWlseV9uYW1lIjoiQU1FWlFVSVRBIFJBTUlSRVogIiwiZW1haWwiOiJjaWdhc2dudi5hZG1pbmlzdHJhdGl2b0BnbWFpbC5jb20ifQ.Xac0nd5Kz0mekxLoYHrLl1_hj8gOyqLv4GzZ03qd90lDw66B5hPBPe8EOXYViviBFTyt5ItA9sTjej5OunxVx23pYkPptQ_CH4Sjk_fJ1HosreVWniLYhbuPNgj5bvXFNiIOjoAerkdsRh5TD_NdywPT5xuupY9NKttLRKjdGmsTH4DY7A35tGWDyjDIjNBfnr09GfE_CA8KXVDWnAXxJ_t1vRHOe2Z8orx9F8aOg4cF8D9eFjPPLrl2_nQgpO2eKFhn6aJp8XJFCwomu0moG7MEzpU8xEaUuocQfAOp9rM58onLAJ8xX7lYoonK-Bye_XJBsbLvpb9jK0gYFcwvWg"; 

const uuids = fs.readFileSync("uuids.txt", "utf-8")
  .split("\n")
  .map(u => u.trim())
  .filter(Boolean);

let results = [];

async function main() {
  for (const uuid of uuids) {
    try {
      const res = await axios.put(
        `${URL_BASE}${uuid}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${TOKEN}`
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