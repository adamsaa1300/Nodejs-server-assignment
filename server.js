const http = require('http');
const fs = require('fs');

const server = http.createServer(function(req, res) {
    
    if (req.url == '/') {
        fs.readFile('index.html', function(err, data) {
            if (err) {
                res.writeHead(500);
                res.end('Error');
                return;
            }
            res.writeHead(200, {'Content-Type': 'text/html'});
            res.end(data);
        });
    } 
    else if (req.url == '/api') {
        res.writeHead(200, {'Content-Type': 'application/json'});
        res.end(JSON.stringify({name: 'Adam Ghanem', studentId: '12326691'}));
    }
    else {
        res.writeHead(404);
        res.end('Not Found');
    }
});

server.listen(3000);
console.log('Server is running on port 3000');