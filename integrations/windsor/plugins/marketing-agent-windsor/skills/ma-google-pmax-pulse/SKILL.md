---
name: ma-google-pmax-pulse
description: "Marketing Agent × Windsor.ai：用两个 3 日窗口比较 PMax 异常，避免短期过度调整。"
---

# Google PMax 三日晨检

先读 [Windsor.ai 取数约定](../../references/windsor-read.md)。全程只读，按已授权账户和实际可用字段执行。

1. 确认渠道类型为 Performance Max；比较两个连续完整 3 日窗口的花费、转化、CPA、ROAS，并获取账户总花费作占比分母。
2. 筛查 CPA 上升超过 25%、转化下降超过 25%、花费上升超过 20% 但转化未增。多个信号同时命中且花费占比超过 15% 才列重点；核对归因延迟与样本。
3. 单信号列观察，不因 3 日波动建议扩量或砍预算。重要异常先建议人工复核数据、变更和素材问题。

方法来源：上游 Marketing Agent 的 `google-pmax-pulse`，本版取数由 Windsor.ai 执行。
