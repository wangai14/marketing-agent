---
name: ma-meta-daily-optimization
description: "Marketing Agent × Windsor.ai：用 1 日、3 日、7 日对照做 Meta 晨间异常简报。"
---

# Meta 晨检

先读 [Windsor.ai 取数约定](../../references/windsor-read.md)。全程只读，按已授权账户和实际可用字段执行。

1. 用昨天和此前 7 个完整日基线对比，再看最近 3 日是否同向。对用户提供的变更日志，保护最近 48 小时改过的实体；无日志时将状态标记为未知。
2. 分别检查拍卖、素材、人群饱和及落地页漏斗。没有 3 日确认或有效样本时只列观察，不据一天波动建议大改。
3. 输出简短的实体、指标变化、可能原因和最小建议。

方法来源：上游 Marketing Agent 的 `meta-daily-optimization`，本版取数由 Windsor.ai 执行。
