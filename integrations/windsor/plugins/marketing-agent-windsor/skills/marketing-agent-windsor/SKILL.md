---
name: marketing-agent-windsor
description: "用户要求用 Marketing Agent 的分析方法、以 Windsor.ai 为数据源时使用。将广告诊断、浪费审计、素材疲劳、周报和平台专项路由到只读工作流。"
---

# Marketing Agent for Windsor.ai

先读 [Windsor.ai 取数约定](../../references/windsor-read.md)，再选最匹配的一项执行。组合任务按需并用，不默认扫描全部账户。把用户提供的区间、账户、目标和报告语言传给对应流程。

- [投放波动诊断](../ma-diagnose-performance/SKILL.md)：分析 ROAS、CPA、花费或转化为什么变化，定位主要驱动。
- [素材表现分析](../ma-analyse-creative/SKILL.md)：排行广告素材、分析表现、识别衰退并寻找值得延展的创意。
- [Meta 素材疲劳](../ma-meta-creative-fatigue-detection/SKILL.md)：给 Meta 活跃素材做 14 天疲劳扫描和下一轮刷新建议。
- [Meta 账户审计](../ma-meta-ads-audit/SKILL.md)：30 天 Meta 广告账户审计，包括追踪、结构、预算和素材。
- [Meta 晨检](../ma-meta-daily-optimization/SKILL.md)：用 1 日、3 日、7 日对照做 Meta 晨间异常简报。
- [浪费花费审计](../ma-clean-wasted-spend/SKILL.md)：排查零转化花费、垃圾搜索词、低效版位与失效素材。
- [预算调配建议](../ma-shift-budget/SKILL.md)：找花费节奏、预算空间和可调配量，只出方案。
- [跨渠道投放周报](../ma-build-reports/SKILL.md)：用广告、网站和店铺数据整理周报、月报和行动清单。
- [投放素材 Brief](../ma-brief-creative/SKILL.md)：把现有广告表现和用户提供的竞品素材转成测试 Brief。
- [Google 搜索广告审计](../ma-google-search-audit/SKILL.md)：按品牌与非品牌拆分 Google 搜索广告，输出 CUT/FIX/SCALE。
- [Google 搜索词审计](../ma-google-search-term-audit/SKILL.md)：深查搜索词浪费，对照广告系列基线起草否定词。
- [Google 展示份额机会](../ma-google-impression-share/SKILL.md)：结合预算/排名损失与效率评估规模、质量和持有机会。
- [Google PMax 三日晨检](../ma-google-pmax-pulse/SKILL.md)：用两个 3 日窗口比较 PMax 异常，避免短期过度调整。
- [Google Shopping 商品表现](../ma-google-ads-shopping/SKILL.md)：核查商品 Feed 并按 SKU 评估购物广告效率。
- [TikTok Ads 分析](../ma-tiktok-ads/SKILL.md)：查看 TikTok 广告、广告组、素材和不同转化目的地的表现。
- [GA4 站内漏斗核对](../ma-ga4-source-of-truth/SKILL.md)：核对 GA4 流量、关键事件、购买和归因定义。
- [Shopify 订单与营收核对](../ma-shopify-order-discipline/SKILL.md)：核对订单、退款、毛销售与净销售。
- [Search Console 自然搜索审计](../ma-search-console-audit/SKILL.md)：分析 Google 自然搜索点击、曝光、CTR 与位置变化。
- [Yahoo Japan 投放分析](../ma-yahoo-japan-ads/SKILL.md)：用上游账户诊断方法分析 Yahoo Japan Search 和 Display 广告。

LinkedIn Ads、Microsoft Ads 等没有独立迁移入口的来源，使用[投放波动诊断](../ma-diagnose-performance/SKILL.md)，以 Windsor.ai 实际返回字段为准。未接入的平台先处理账号连接；已接入且有数据的账号直接使用。此版本不执行广告写入、不使用专有竞品广告库、不启用云端定时代理。
