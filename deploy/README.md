# 独立域名部署

以 `https://bench.wplus.top` 为例。此流程只生成部署包，不登录服务器或变更 DNS。现有 GitHub Pages 仍使用仓库子路径。

## 构建

在 GitHub Actions 的 Build standalone website 中手动填写站点地址。若希望每次 main 更新后自动打包，在仓库 Actions Variables 设置 `STANDALONE_SITE_URL` 为实际的 HTTPS 源地址。未设置时跳过自动打包。下载 standalone-提交号 产物并解压，确保 dist 和 deploy 位于同一个目录。

本地也可在完整 Git 克隆的仓库根目录执行以下命令。使用 Node.js 22，完整历史用于计算首次收录日期。

```sh
npm ci
npm test
BASE_PATH=/ SITE_URL=https://bench.wplus.top npm run build
```

## 运行

在解压后的目录或本地构建完成的仓库根目录执行。镜像只复制静态产物与 Nginx 配置。Docker 构建上下文需要预先生成的 dist，直接克隆源代码后不能跳过构建步骤。

```sh
docker build -f deploy/Dockerfile -t benchmark-site:preview .
docker run --rm benchmark-site:preview nginx -t
docker run --rm -d --name benchmark-preview -p 127.0.0.1:18080:8080 benchmark-site:preview
curl -I http://127.0.0.1:18080/
curl -I http://127.0.0.1:18080/benchmarks/swe-sweep/
curl -I http://127.0.0.1:18080/missing-page/
curl http://127.0.0.1:18080/robots.txt
docker stop benchmark-preview
```

首页和详情应返回 200，不存在的地址应返回 404。核对站点地图域名，打开首页搜索“固定版本仓库及通用任务指令”，应出现 SWE-sweep。普通页面每次验证缓存，带内容哈希的资源缓存一年。反向代理应保留上游 Cache-Control。

正式运行时使用提交号标记镜像，保留上个版本以便回滚。由反向代理处理证书和域名。宿主机代理可连接上面的回环地址，容器代理应通过同一 Docker 网络连接站点容器的 8080 端口。生产容器可使用 `--restart unless-stopped`，不要与 `--rm` 同时使用。切换前确认实际域名、接入备案、页脚和证书配置。回滚时将代理切回上一版本。
