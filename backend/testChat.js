// fetch inherently supported in Node 22
fetch('http://localhost:5000/api/chat', { 
  method: 'POST', 
  headers: { 'Content-Type': 'application/json' }, 
  body: JSON.stringify({ message: 'latte' }) 
})
.then(r => r.text())
.then(console.log)
.catch(console.error);
