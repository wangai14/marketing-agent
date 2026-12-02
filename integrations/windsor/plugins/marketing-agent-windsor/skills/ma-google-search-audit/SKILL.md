---
name: ma-google-search-audit
description: "Marketing Agent × Windsor.ai：按品牌与非品牌拆分 Google 搜索广告，输出 CUT/FIX/SCALE。"
---

# Google 搜索广告审计

先读 [Windsor.ai 取数约定](../../references/windsor-read.md)。全程只读，按已授权账户和实际可用字段执行。

1. 先用可验证的关键词、广告系列命名或用户提供分类区分品牌、非品牌和未知；只看可确认是 Search 的系列，不混入 PMax。
2. 使用花费、转化、CPA/ROAS、搜索展示份额及预算/排名损失份额。分别解释品牌流量需求上限、非品牌增长和搜索词相关性。
3. 输出 CUT / FIX / SCALE 与证据；未确认目标或份额时降低置信度，不套固定 benchmark。

方法来源：上游 Marketing Agent 的 `google-search-audit`，本版取数由 Windsor.ai 执行。
