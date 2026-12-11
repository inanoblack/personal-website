const redirectDomains = new Set(["nanoblack.net", "nanoblack.dev"]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (redirectDomains.has(url.hostname)) {
      url.protocol = "https:";
      url.hostname = "nanoblack.me";
      url.port = "";

      return Response.redirect(url, 301);
    }

    return env.ASSETS.fetch(request);
  },
};
