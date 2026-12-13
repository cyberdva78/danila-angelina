export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const peer_id = req.query.peer_id;
  const message = req.query.message;
  const token = "vk1.a.Lkhm07VYl7mlGS7AQZu6apgcdT4kXHjizQtTMSBnLK2xDtcQF58y5v2ARygu7wBpyYOHbFrwpTtyV39lpe_eRWi4wWyKTPbyPxL9I2Bv4-CBC7ylBckccfReXM02TWOkjSvqWn4KYCBAcw2rjXRbuDJ0NlzlwuNCpd6KLGf2DrEopxzoW5GL22s76-SywLmgufS21KjWjrJh7GWwBkmnAQ";
  
  const params = new URLSearchParams({
    access_token: token,
    v: "5.199",
    random_id: String(Math.floor(Math.random() * 1e9)),
    peer_id: peer_id,
    message: message
  });
  
  const r = await fetch("https://api.vk.com/method/messages.send?" + params);
  const json = await r.json();
  res.status(200).json(json);
}
