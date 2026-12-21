const mysql = require('mysql2');

module.exports = () => {
  const { MYSQL_HOST, MYSQL_USER, MYSQL_PASSWORD, MYSQL_DATABASE = 'news_portal' } = process.env;
  if (!MYSQL_HOST || !MYSQL_USER || !MYSQL_PASSWORD) {
    throw new Error('MYSQL_HOST, MYSQL_USER, and MYSQL_PASSWORD must be configured');
  }
  return mysql.createConnection({ host: MYSQL_HOST, user: MYSQL_USER, password: MYSQL_PASSWORD, database: MYSQL_DATABASE });
};
