const express = require('express');
const app = express();
app.get('/{*path}', (req, res) => {
  res.send('<h1>Baro0Crew - 준비 중</h1>');
});
app.listen(3002, () => console.log('Running on 3002'));
