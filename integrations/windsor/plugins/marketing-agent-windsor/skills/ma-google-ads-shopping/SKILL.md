---
name: ma-google-ads-shopping
description: "Marketing Agent × Windsor.ai：核查商品 Feed 并按 SKU 评估购物广告效率。"
---

# Google Shopping 商品表现

先读 [Windsor.ai 取数约定](../../references/windsor-read.md)。全程只读，按已授权账户和实际可用字段执行。

1. 如 Merchant Center 已授权且字段支持，核查拒登和库存等 Feed 质量；缺这一步就标为未核实，不把投放波动全归为出价。
2. 按 SKU 拉花费、点击、转化、归因收入，分开币种和系列。以 ROAS 目标、客单价和成交样本做升级、降级、观察分类；避免系列与 SKU 花费重复。
3. 给商品和 Feed 优先事项及待核查信息，不操作商品组。

方法来源：上游 Marketing Agent 的 `google-ads-shopping`，本版取数由 Windsor.ai 执行。
