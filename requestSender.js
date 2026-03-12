const http = require('http');

http.get('http://localhost:3000/api', function(res) {
    
    let data = '';
    
    res.on('data', function(chunk) {
        data += chunk;
    });
    
    res.on('end', function() {
        const response = JSON.parse(data);
        console.log('Name : ' + response.name);
        console.log('Student ID : ' + response.studentId);
    });

}).on('error', function(err) {
    console.log('Error : ' + err.message);
});