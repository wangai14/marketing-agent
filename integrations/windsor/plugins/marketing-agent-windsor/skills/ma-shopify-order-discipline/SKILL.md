---
name: ma-shopify-order-discipline
description: "Marketing Agent × Windsor.ai：核对订单、退款、毛销售与净销售。"
---

# Shopify 订单与营收核对

先读 [Windsor.ai 取数约定](../../references/windsor-read.md)。全程只读，按已授权账户和实际可用字段执行。

1. 先确认店铺、销售时间口径、币种、是否按原购买日或退款发生日。订单双计和退款重复是两个独立核对点。
2. 分开订单数、毛销售、折扣、退款、净销售；说明税、配送、取消、测试订单如何处理。不要随意用单个支付状态过滤替代既定口径。
3. 和广告平台归因收入并排时标明它们不是同一个指标。

方法来源：上游 Marketing Agent 的 `shopify-order-discipline`，本版取数由 Windsor.ai 执行。
