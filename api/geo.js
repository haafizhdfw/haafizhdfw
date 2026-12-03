// Vercel serverless function: returns the visitor's country code from the IP.
// Vercel adds the "x-vercel-ip-country" header (e.g. "ID", "US") to every request.
module.exports = (req, res) => {
  const country = req.headers['x-vercel-ip-country'] || null;
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json');
  res.statusCode = 200;
  res.end(JSON.stringify({ country }));
};
