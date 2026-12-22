
export default {
  async fetch(request) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Content-Type": "application/json"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: cors });
    }

    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return Response.json({
        status: "online",
        project: "ABI AI VIDEO STUDIO",
        video_generation: "not_connected",
        billing: "disabled"
      }, { headers: cors });
    }

    return Response.json({
      message: "ABI AI VIDEO STUDIO API ONLINE",
      next_step: "Connect a verified free video generation provider"
    }, { headers: cors });
  }
};
