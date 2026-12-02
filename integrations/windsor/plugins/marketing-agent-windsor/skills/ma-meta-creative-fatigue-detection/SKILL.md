---
name: ma-meta-creative-fatigue-detection
description: "Marketing Agent × Windsor.ai：给 Meta 活跃素材做 14 天疲劳扫描和下一轮刷新建议。"
---

# Meta 素材疲劳

先读 [Windsor.ai 取数约定](../../references/windsor-read.md)。全程只读，按已授权账户和实际可用字段执行。

1. 最近 14 个完整日分成两个 7 日窗口；如有可靠上线日期，可用实际首周基线并注明。检查 CTR 降幅、频次、CPA 相对广告组中位数、CVR 降幅和花费轨迹。
2. 沿用原作的观察阈值：CTR 或 CVR 相对降幅 10%、25%、50%，频次 2.5、3.5、5；CPA 相对广告组中位数升幅 10%、25%、50%。将最高异常级别作为筛查，样本小、基线缺失或仅一个指标异常时注明低置信度，不称素材已报废。
3. 输出最值得复查的 20 条以内、异常证据、置信度及新钩子或形式的测试建议。

方法来源：上游 Marketing Agent 的 `meta-creative-fatigue-detection`，本版取数由 Windsor.ai 执行。
