# TimeArk

TimeArk 是一个基于 [DataGravity](https://datagravity.io) API 的照片存储服务，为用户提供永久的照片存储解决方案。

## 项目结构

```
timeark/
├── components/     # React 组件
├── lib/           # 工具函数和库
├── pages/         # Next.js 页面
├── public/        # 静态资源
├── styles/        # CSS 样式文件
└── utils/         # 工具函数
```

## 技术栈

- [Next.js](https://nextjs.org/) - React 框架
- [Supabase](https://supabase.io/) - 数据库和认证
- [DataGravity API](https://datagravity.io) - 存储基础设施
- [Arweave](https://arweave.org/) - 永久存储
- [Stripe](https://stripe.com/) - 支付处理

## 功能特性

1. 客户注册和认证
2. 相册创建和管理
3. 照片上传（原图和缩略图）
4. 相册静态页面生成和永久存储
5. 支付集成（Stripe/PayPal）

## 开发环境设置

1. 安装依赖:
   ```bash
   npm install
   ```

2. 运行开发服务器:
   ```bash
   npm run dev
   ```

3. 构建生产版本:
   ```bash
   npm run build
   ```

## 环境变量

需要配置以下环境变量：

- `NEXT_PUBLIC_SUPABASE_URL` - Supabase 项目 URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Supabase 匿名密钥
- `DATAGRAVITY_API_URL` - DataGravity API URL
- `DATAGRAVITY_API_KEY` - DataGravity API 密钥
- `STRIPE_SECRET_KEY` - Stripe 密钥
- `STRIPE_WEBHOOK_SECRET` - Stripe Webhook 密钥

## 部署

部署到 Vercel:

1. 推送代码到 GitHub
2. 在 Vercel 中连接仓库
3. 配置环境变量
4. 部署应用