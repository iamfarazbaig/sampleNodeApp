const dbConnection = require('../../config/dbConnection');

module.exports = app => {
  const connection = dbConnection();

  app.get('/news', (req, res) => {
    connection.query('SELECT * FROM news', (err, result) => {
      if (err) return res.status(500).send('Database operation failed');
      res.render('news/news', { news: result });
    });
  });

  app.post('/news', (req, res) => {
    const { title, news } = req.body || {};
    if (typeof title !== 'string' || typeof news !== 'string') {
      return res.status(400).send('Invalid news data');
    }
    connection.query('INSERT INTO news (title, news) VALUES (?, ?)', [title, news], (err) => {
      if (err) return res.status(500).send('Database operation failed');
      res.redirect('/news');
    });
  });
};
