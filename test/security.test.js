const { test } = require('node:test');
const assert = require('node:assert/strict');
const express = require('express');
const configureNews = require('../src/app/routes/news');

test('news routes reject structured input and bind SQL parameters', async () => {
  const calls = [];
  const app = express();
  app.use(express.json());
  const db = { query(sql, values, callback) {
    calls.push({sql, values});
    callback(null, []);
  }};
  configureNews(app, db);
  const server = app.listen(0, '127.0.0.1');
  await new Promise((resolve, reject) => {
    server.once('listening', resolve);
    server.once('error', reject);
  });
  const url = 'http://127.0.0.1:' + server.address().port + '/news';
  try {
    let result = await fetch(url, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({title: {x: 1}, news:'content'}), redirect:'manual' });
    assert.equal(result.status, 400);
    assert.equal(calls.length, 0);
    const title = "example's title";
    result = await fetch(url, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({title, news:'content'}), redirect:'manual' });
    assert.equal(result.status, 302);
    assert.equal(calls[0].sql, 'INSERT INTO news (title, news) VALUES (?, ?)');
    assert.deepEqual(calls[0].values, [title, 'content']);
  } finally { await new Promise(resolve => server.close(resolve)); }
});

test('database configuration fails closed without environment credentials', () => {
  const previous = {};
  const keys = ['MYSQL_HOST', 'MYSQL_USER', 'MYSQL_PASSWORD'];
  for (const key of keys) { previous[key] = process.env[key]; delete process.env[key]; }
  try {
    assert.throws(() => require('../src/config/dbConnection')(), /must be configured/);
  } finally { for (const key of keys) if (previous[key] !== undefined) process.env[key] = previous[key]; }
});
