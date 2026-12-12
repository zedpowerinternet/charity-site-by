const express = require('express');
const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.send('My charity website is starting to run!');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log('Server is running');
});

