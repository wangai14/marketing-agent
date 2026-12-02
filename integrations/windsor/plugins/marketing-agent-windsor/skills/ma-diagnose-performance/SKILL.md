---
name: ma-diagnose-performance
description: "Marketing Agent × Windsor.ai：分析 ROAS、CPA、花费或转化为什么变化，定位主要驱动。"
---

# 投放波动诊断

先读 [Windsor.ai 取数约定](../../references/windsor-read.md)。全程只读，按已授权账户和实际可用字段执行。

1. 默认最近 7 个完整日对比此前 7 日。先看总花费、结果量与效率，再比较贡献最大的广告系列或广告组。按实体对总花费或总结果的变化贡献排序，而非按百分比变化排名。
2. 沿 CPM → CTR → CPC → CVR → CPA/ROAS 拆解，检查花费混合结构、出价、受众、归因延迟与转化追踪。没有变更历史时请用户给历史，不把相关性写成原因。
3. 给出 1–3 个驱动、证据、替代解释、下一步验证，以及最小的优化建议。

方法来源：上游 Marketing Agent 的 `diagnose-performance`，本版取数由 Windsor.ai 执行。
