const express = require('express');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const HOST = '0.0.0.0';

app.use(express.static(path.join(__dirname), { dotfiles: 'ignore' }));

app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, HOST, () => console.log(`Server running on http://${HOST}:${PORT}`));
}

module.exports = app;