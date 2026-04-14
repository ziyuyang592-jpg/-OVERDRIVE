module.exports = {
  apps: [
    {
      name: 'sonic-frontend',
      cwd: '/srv/sonic-liberation/frontend',
      script: 'server.js',
      // 与 Directus 一致，避免 webapp 用户 PATH 里没有 node
      interpreter: '/opt/node18/bin/node',
      env: {
        NODE_ENV: 'production',
        // Linux 上系统常自带 HOSTNAME=主机名，会覆盖此处；Next standalone 用该变量决定 bind 地址，
        // 若被设成主机名，则只监听公网 IP，127.0.0.1:3100 连不上 → Nginx 502
        HOSTNAME: '0.0.0.0',
        PORT: '3100'
      },
      uid: 'webapp',
      gid: 'webapp'
    },
    {
      name: 'sonic-directus',
      cwd: '/srv/sonic-liberation/directus-clean',
      script: '/usr/bin/bash',
      args: '-lc "export PATH=/opt/node18/bin:$PATH; set -a; source /srv/sonic-liberation/directus-clean/.env; set +a; exec /opt/node18/bin/npx directus start"',
      interpreter: 'none',
      env: {
        NODE_ENV: 'production'
      },
      uid: 'directus',
      gid: 'directus'
    }
  ]
};
