---
name: ma-build-reports
description: "Marketing Agent × Windsor.ai：用广告、网站和店铺数据整理周报、月报和行动清单。"
---

# 跨渠道投放周报

先读 [Windsor.ai 取数约定](../../references/windsor-read.md)。全程只读，按已授权账户和实际可用字段执行。

1. 按用户范围读取源；默认周报比较两个完整 7 日窗口。先列各广告平台花费与归因结果，再列 GA4 或店铺独立结果，不做跨源重复归因。
2. 拆出最大波动、关键广告系列、素材、潜在浪费和数据缺口，给 7 日优先事项与复核指标。
3. 输出管理摘要、指标对照、渠道决策和建议。只在当前对话出报告，不创建自动任务或发给外部收件人。

方法来源：上游 Marketing Agent 的 `build-reports`，本版取数由 Windsor.ai 执行。
