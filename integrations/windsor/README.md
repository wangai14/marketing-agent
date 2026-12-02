# Marketing Agent × Windsor.ai（Codex 本地版）

保留上游 Marketing Agent 的分析方法，把已迁移流程的取数层换为 **Windsor.ai**。本插件不包含或注册 MCP 服务器，依赖当前 Codex 登录中已可用的 Windsor.ai 插件与已授权的数据源。原仓库、GoMarble 原版插件目录与升级流程保持独立。此工程不包含 GoMarble 账号或订阅依赖，也不改变 Windsor.ai 的套餐规则。

## 使用

在 Codex 插件面板启用 **Marketing Agent for Windsor.ai** 及 **Windsor.ai**，新建会话后选择 `marketing-agent-windsor` 技能，或直接说「用 Marketing Agent Windsor 做最近 7 天广告诊断」。也可直接选择任一 `ma-*` 专项技能。未安装本地插件时，在此目录运行：

```powershell
codex plugin marketplace add .
codex plugin add marketing-agent-windsor@marketing-agent-local
```

验证安装清单：`codex plugin list --marketplace marketing-agent-local`。开发校验：从本目录运行 `node --test test/port.test.mjs`。

## 已迁移

- `ma-diagnose-performance` — 投放波动诊断（上游 `diagnose-performance`）
- `ma-analyse-creative` — 素材表现分析（上游 `analyse-creative`）
- `ma-meta-creative-fatigue-detection` — Meta 素材疲劳（上游 `meta-creative-fatigue-detection`）
- `ma-meta-ads-audit` — Meta 账户审计（上游 `meta-ads-audit`）
- `ma-meta-daily-optimization` — Meta 晨检（上游 `meta-daily-optimization`）
- `ma-clean-wasted-spend` — 浪费花费审计（上游 `clean-wasted-spend`）
- `ma-shift-budget` — 预算调配建议（上游 `shift-budget`）
- `ma-build-reports` — 跨渠道投放周报（上游 `build-reports`）
- `ma-brief-creative` — 投放素材 Brief（上游 `brief-creative`）
- `ma-google-search-audit` — Google 搜索广告审计（上游 `google-search-audit`）
- `ma-google-search-term-audit` — Google 搜索词审计（上游 `google-search-term-audit`）
- `ma-google-impression-share` — Google 展示份额机会（上游 `google-impression-share`）
- `ma-google-pmax-pulse` — Google PMax 三日晨检（上游 `google-pmax-pulse`）
- `ma-google-ads-shopping` — Google Shopping 商品表现（上游 `google-ads-shopping`）
- `ma-tiktok-ads` — TikTok Ads 分析（上游 `tiktok-ads`）
- `ma-ga4-source-of-truth` — GA4 站内漏斗核对（上游 `ga4-source-of-truth`）
- `ma-shopify-order-discipline` — Shopify 订单与营收核对（上游 `shopify-order-discipline`）
- `ma-search-console-audit` — Search Console 自然搜索审计（上游 `search-console-master-skill`）
- `ma-yahoo-japan-ads` — Yahoo Japan 投放分析（上游 `diagnose-performance`）

只读分析和优化建议；不迁移 GoMarble 专有的广告图库、品牌记忆、广告写入及定时代理。这不是把原版工具名换几个字符串，而是按 Windsor.ai 的账户、字段、归因和报表粒度执行。YouTube Ads 通过 Google Ads；YouTube 频道数据通过 YouTube Analytics。

分析方法改编自 [gomarble-ai/marketing-agent](https://github.com/gomarble-ai/marketing-agent)，采用上游 [MIT 许可](../../LICENSE)。这是本地适配，不是原作者发布的 Windsor.ai 版本。
