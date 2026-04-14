# 酒吧官网最终交接包 - 2026-04-01

## 1. 当前结论（一句话）
酒吧官网当前已完成一轮生产级收口：生产根已迁至 `/srv/sonic-liberation`，前后台已切换为非 root 运行，Directus 已改为本机监听，留言墙已完成专项硬化与 sqlite3 本地访问层重构，生产根中的历史重建目录已迁出归档。

---

## 2. 当前活跃生产链

### 生产根
- 活跃生产根：`/srv/sonic-liberation`
- 保留回滚根：`/root/sonic-liberation`

### 生产根当前仅保留以下活跃目录
- `/srv/sonic-liberation/backups`
- `/srv/sonic-liberation/data`
- `/srv/sonic-liberation/deploy`
- `/srv/sonic-liberation/directus-clean`
- `/srv/sonic-liberation/frontend`
- `/srv/sonic-liberation/logs`
- `/srv/sonic-liberation/scripts`

### 已迁出历史目录
已迁至：`/srv/sonic-archive/legacy-runtime/20260401-132904`
- `directus`
- `directus-rebuild`
- `directus-rebuild-plan`
- `site-stage2`

### 前台历史目录归档
已迁至：`/srv/sonic-archive/frontend-history`
- `archive-*`
- `backup-*`

---

## 3. 当前运行链

### 前台
- PM2 进程名：`sonic-frontend`
- 运行用户：`webapp`
- 工作目录：`/srv/sonic-liberation/frontend`
- 启动方式：`npm run start`
- 对外入口：Nginx `:80`
- 内部监听：`127.0.0.1:3100`

### 后台（Directus）
- PM2 进程名：`sonic-directus`
- 运行用户：`directus`
- 工作目录：`/srv/sonic-liberation/directus-clean`
- 启动方式：
  `/usr/bin/bash -lc "export PATH=/opt/node18/bin:$PATH; set -a; source /srv/sonic-liberation/directus-clean/.env; set +a; exec /opt/node18/bin/npx directus start"`
- 内部监听：`127.0.0.1:8055`
- 对外后台入口：`http://115.191.33.129/admin`

### Nginx
- 配置文件：`/etc/nginx/conf.d/00-marshall-like.conf`
- 前台反代：`127.0.0.1:3100`
- 后台反代：`127.0.0.1:8055`

---

## 4. 当前数据与资源路径
- SQLite 数据库：`/srv/sonic-liberation/data/directus/database.sqlite`
- uploads：`/srv/sonic-liberation/data/uploads`
- 备份目录：`/srv/sonic-liberation/backups`

---

## 5. 当前安全边界

### 已完成
- Directus 已改为本机监听：`HOST=127.0.0.1`
- 公网不能再直接访问 `115.191.33.129:8055`
- 前台 `.directus-token` 已删除
- frontend 活跃树中的 `DIRECTUS_TOKEN=` 残留已清理
- Directus `KEY` / `SECRET` 已轮换
- 生产根已脱离 `/root`
- 前后台已非 root 运行

### 当前 Directus .env 基线
- `HOST=127.0.0.1`
- `PORT=8055`
- `PUBLIC_URL=http://115.191.33.129/admin`
- `DB_FILENAME=/srv/sonic-liberation/data/directus/database.sqlite`
- `STORAGE_LOCAL_ROOT=/srv/sonic-liberation/data/uploads`

---

## 6. 留言墙当前状态

### 当前实现
- 页面：`/srv/sonic-liberation/frontend/app/wall/page.tsx`
- API：`/srv/sonic-liberation/frontend/app/api/wall-posts/route.ts`
- DB 访问层：`/srv/sonic-liberation/frontend/app/api/wall-posts/wall-db.ts`

### 当前特性
- 默认进入审核队列，不立即公开
- honeypot 蜂蜜罐字段
- 30 秒限流
- 重复内容去重
- 昵称/内容最小长度校验
- 300 字软上限
- 刷屏特征拦截
- 敏感文本标记
- Node sqlite3 本地访问链，不再依赖 `python3` 子进程

### 当前对外口径
- 提交成功：`留言已提交，审核后显示`

---

## 7. 当前工程基线
已现场验证通过：
- `npm run lint`
- `npm run typecheck`
- `npm run build`

页面验活通过：
- `/`
- `/people`
- `/bands`
- `/gallery`
- `/wall`
- `/admin/`

---

## 8. 当前已落文档
位于：`/srv/sonic-liberation/deploy`
- `PRODUCTION_BASELINE_2026-04-01.md`
- `ROLLBACK_RUNBOOK_2026-04-01.md`
- `FOLLOWUPS_2026-04-01.md`
- 以及此前的迁根 / cutover / recovery 文档链

本文件可作为总入口摘要。

---

## 9. 回滚口径（极简）
如果新生产根异常：
1. 删除当前 PM2 的 `sonic-frontend`、`sonic-directus`
2. 从 `/root/sonic-liberation/frontend` 重启前台
3. 从 `/root/sonic-liberation/directus-clean` 重启后台
4. `pm2 save`
5. 重新验证 `/` 与 `/admin/`

详细步骤见：
- `ROLLBACK_RUNBOOK_2026-04-01.md`

---

## 10. 仍然存在但不再紧急的后续项
1. 精简 Nginx 规则，减少重复 `/admin/*` 代理块
2. 给留言墙补更正式的审核 / 审计 / 运营规则
3. 评估是否将 `backups` 进一步迁到生产根外部
4. 如需长期进一步标准化，可考虑 PM2 之外的服务化管理基线

---

## 11. 接手注意事项
- 当前活跃后台只有 `directus-clean`，不要再误碰历史 `directus` / `directus-rebuild` 目录
- 当前活跃生产根只有 `/srv/sonic-liberation`
- 任何配置变更优先读：
  - `deploy/PRODUCTION_BASELINE_2026-04-01.md`
  - `deploy/ROLLBACK_RUNBOOK_2026-04-01.md`
  - `deploy/FOLLOWUPS_2026-04-01.md`
- 如果看到 `/root/sonic-liberation`，应先理解为“回滚根/旧根”，不是当前主运行根
