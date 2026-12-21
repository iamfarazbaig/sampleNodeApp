

## Secure database configuration

Use Node.js 24 and run `npm ci`. Configure `MYSQL_HOST`, `MYSQL_USER` and `MYSQL_PASSWORD` in the deployment environment; `MYSQL_DATABASE` defaults to `news_portal`. Previously committed database passwords must be rotated or revoked separately. Run `npm test` and `npm audit --audit-level=low` before deployment.
