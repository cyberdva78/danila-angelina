export default async function handler(request) {
  const url = new URL(request.url);
  const peer_id = url.searchParams.get("peer_id");
  const message = url.searchParams.get("message");
  
  const params = new URLSearchParams({
    access_token: "vk1.a.Lkhm07VYl7mlGS7AQZu6apgcdT4kXHjizQtTMSBnLK2xDtcQF58y5v2ARygu7wBpyYOHbFrwpTtyV39lpe_eRWi4wWyKTPbyPxL9I2Bv4-CBC7ylBckccfReXM02TWOkjSvqWn4KYCBAcw2rjXRbuDJ0NlzlwuNCpd6KLGf2DrEopxzoW5GL22s76-SywLmgufS21KjWjrJh7GWwBkmnAQ",
    v: "5.199",
    random_id: String(Math.floor(Math.random() * 1e9)),
    peer_id: peer_id,
    message: message
  });
  
  const r = await fetch("https://api.vk.com/method/messages.send?" + params);
  const json = await r.json();
  
  return new Response(JSON.stringify(json), {
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*"
    }
  });
}
