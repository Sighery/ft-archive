export default {
  async fetch(request) {
    let url = new URL(request.url);
    url.hostname = "www.ft.com";
    const redirectUrl = `https://archive.today/newest/${url.href}`;

    return Response.redirect(redirectUrl, 301);
  }
}
