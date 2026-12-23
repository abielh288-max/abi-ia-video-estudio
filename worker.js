export default {
  async fetch(request) {
    const headers = new Headers({
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    });

    if (request.method === "OPTIONS") {
      return new Response(null, { headers });
    }

    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return new Response(JSON.stringify({
        status: "online",
        project: "ABI AI VIDEO STUDIO",
        video_generation: "disabled",
        billing: "disabled",
        credits_used: 0
      }), { status: 200, headers });
    }

    return new Response(JSON.stringify({
      message: "ABI AI VIDEO STUDIO API ONLINE",
      status: "ready"
    }), { status: 200, headers });
  }
};
