const http = require("http");

function add(a, b) {
  return a + b;
}

const port = process.env.PORT || 8080;

if (require.main === module) {
  const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("App running on OpenShift\n");
  });

  server.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
}

module.exports = { add };
