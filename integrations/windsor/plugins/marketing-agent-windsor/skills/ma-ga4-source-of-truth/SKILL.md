---
name: ma-ga4-source-of-truth
description: "Marketing Agent × Windsor.ai：核对 GA4 流量、关键事件、购买和归因定义。"
---

# GA4 站内漏斗核对

先读 [Windsor.ai 取数约定](../../references/windsor-read.md)。全程只读，按已授权账户和实际可用字段执行。

1. 会话、用户、关键事件、交易次数、购买收入是独立定义；把全站总量和加维度后出现阈值或漏行的数据分开。
2. Paid Social 是渠道分组而非 Meta 专属。用实际 source/medium 或已核实 UTM 映射核对，不把不同归因模型下的报表生拉硬凑。
3. 以完整数据日和属性时区为准，输出口径、变化与待验证漏斗阶段。

方法来源：上游 Marketing Agent 的 `ga4-source-of-truth`，本版取数由 Windsor.ai 执行。
