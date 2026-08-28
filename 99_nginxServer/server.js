const http = require('http');
const fs = require('fs');
const path = require('path');
const PORT = 3002;

const server = http.createServer((req, res) => {
    const filePath = path.join(__dirname, req.url === '/' ? "index.html" : req.url)
    const extName = path.extname(filePath)
    const mimeType = {
        ".html": "text/html",
        ".css": "text/css",
        ".js": "application/javascript"
    };
    const contentType = mimeType[extName] || 'text/plain';


    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(404, {
                'Content-Type': 'text/plain',
                'Developer': 'Shreeram Haridas'
            })
            res.end('Page Not Found')
        } else {
            res.writeHead(200, {
                'Content-Type': contentType,
                'Developer': 'Shreeram Haridas'
            })
            res.end(data,"utf-8")
        }
    })
})

server.listen(PORT, () => {
    console.log(`Server is listening to ${PORT}`)
})


