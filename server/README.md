# Career Planning Backend

这是为生涯规划小程序准备的后端服务。

## 安装依赖

```bash
cd server
npm install
```

## 启动服务

```bash
npm start
```

## 默认端口

- http://127.0.0.1:3000
- http://localhost:3000

## API 路径

- GET /api/posts
- GET /api/posts/:id
- POST /api/posts
- POST /api/posts/:id/like
- POST /api/posts/:id/comments
- POST /api/posts/:id/comments/:commentId/reply
- DELETE /api/posts/:id
- DELETE /api/posts/:postId/comments/:commentId
- POST /api/chat

## DIFY AI 配置

你可以通过环境变量配置 DIFY API：

```bash
export DIFY_API_KEY=你的_api_key
export DIFY_BASE_URL=http://101.43.244.125:8088/v1
```

Windows PowerShell:

```powershell
$env:DIFY_API_KEY = '你的_api_key'
```

## 上线前准备

1. 部署后端到公网服务器或云服务。
2. 记住你的后端地址，例如 `https://your-domain.com/api`。
3. 修改小程序前端配置：

   `utils/config.js`

   ```js
   const BACKEND_BASE_URL = 'https://your-domain.com/api'
   module.exports = { BACKEND_BASE_URL }
   ```

4. 确保 `server/index.js` 的 `DIFY_API_KEY` 通过环境变量配置。

## 小程序上传与发布

1. 打开微信开发者工具，载入 `firstProgram` 项目。
2. 在 `utils/config.js` 中改为上线后端地址。
3. 进入“预览”检查接口是否正常。
4. 在开发者工具中选择“上传”，填写版本和备注。
5. 登录微信公众平台后台，提交审核。