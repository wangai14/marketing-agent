---
name: ma-google-search-term-audit
description: "Marketing Agent × Windsor.ai：深查搜索词浪费，对照广告系列基线起草否定词。"
---

# Google 搜索词审计

先读 [Windsor.ai 取数约定](../../references/windsor-read.md)。全程只读，按已授权账户和实际可用字段执行。

1. 有搜索词字段时优先覆盖构成约 80% 花费的系列及主要词；为每个词保留所属系列，显式说明隐私阈值等导致的搜索词覆盖缺口。
2. CTR 或 CVR 相对该系列低约 40% 是筛查信号。对样本、归因延迟和购买意图做复核；标出高花费无转化与低相关长尾。
3. 输出红名单、建议匹配范围、可能误伤的有效词和预计涉及花费。不把候选否定词直接应用。

方法来源：上游 Marketing Agent 的 `google-search-term-audit`，本版取数由 Windsor.ai 执行。
