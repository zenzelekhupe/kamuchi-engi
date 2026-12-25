/** Minimal SMTP sink for tests. Received messages are served as JSON on port 3203. */
import { createServer as http } from "node:http";
import { createServer as tcp } from "node:net";

const messages = [];

tcp((socket) => {
  let body = null;
  let buffer = "";
  socket.setEncoding("latin1");
  socket.on("error", () => {});
  socket.write("220 test\r\n");
  socket.on("data", (chunk) => {
    buffer += chunk;
    for (;;) {
      if (body !== null) {
        const end = buffer.indexOf("\r\n.\r\n");
        if (end < 0) return;
        messages.push(buffer.slice(0, end));
        buffer = buffer.slice(end + 5);
        body = null;
        socket.write("250 queued\r\n");
        continue;
      }
      const end = buffer.indexOf("\r\n");
      if (end < 0) return;
      const command = buffer.slice(0, end).toUpperCase();
      buffer = buffer.slice(end + 2);
      if (command === "DATA") {
        body = "";
        socket.write("354 go\r\n");
      } else if (command === "QUIT") socket.end("221 bye\r\n");
      else socket.write("250 ok\r\n");
    }
  });
}).listen(3202);

http((_, res) => {
  res.setHeader("content-type", "application/json");
  res.end(JSON.stringify(messages));
}).listen(3203);
