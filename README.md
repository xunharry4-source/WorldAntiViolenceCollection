# DebtShield Web MVP (No-Backend)

纯前端可部署 MVP：
- 1 分钟「方案可信度」判断
- 情况选择 → 生成针对性方案
- 可解释性输出（为什么这样建议）
- 影响提示（工作/生活/家人，默认折叠，按条件出现）
- 一页行动清单（可截图）
- 分享版文案

> 说明：本项目为信息性判断与沟通辅助工具，不构成法律意见。

## 本地运行
```bash
npm i
npm run dev
```

## 构建
```bash
npm run build
npm run preview
```

## 部署到 Vercel
- Framework: Vite
- Build Command: `npm run build`
- Output Directory: `dist`

## 部署到 Cloudflare Pages
- Build command: `npm run build`
- Build output directory: `dist`

## 配置入口
- `src/data/rules_v2.json`：规则（示例）
- `src/data/solution_templates.json`：方案模板（可扩展）
- `src/engine.ts`：规则匹配 + 方案生成 + 影响提示生成
