# 已验证死路 / 踩坑记录（本地笔记，不入库）

> 记录 GKD 规则调试中确认走不通的场景和原因，避免后面重复抓快照、反复试选择器浪费时间。

## 抖音极速版 · 宝箱类弹窗（自绘容器，GKD 覆盖不了）

包名 `com.ss.android.ugc.aweme.lite`，Activity `com.ss.android.ugc.aweme.main.MainActivity`。

### 涉及弹窗
1. "获得开宝箱奖励 +N 金币"：红色「看20秒广告再赚」+ 白色「开心收下」
2. "17分40秒后 来开下一个宝箱"：白色「我知道了」

### 死路特征（看到这些先判死路，别反复试）
- 弹窗整体挂在 `com.bytedance.highperformanceview.layout.MeasureOnceRelativeLayout2`（`vid=root_view`），`childCount=0`，无障碍树读不到内部任何子控件；
- 按钮节点：无 `id/vid/text/desc`，`clickable=false`，属于自绘空壳；
- 该位置层叠 20+ 节点，层叠列表里能看到 `SurfaceView` 自绘层；
- 部分节点 bounds 数值异常（right<left / top>bottom），坐标没有正常上报。

### 已验证无效（不要重复尝试）
- 点右上角 ×：弹窗内没有任何 `clickable=true` 的 ImageView；
- 字符搜索标题 / 主按钮：读不到；
- `root_view` 锚定 + `position` 坐标点击：真机无反应，被自绘层拦截；
- `back` 返回键：无效；
- 借套餐按钮文字（如 `第1天VIP`、`+30分钟`）做锚点：真机前台查询同样 0 命中。

### 教训
- 纯结构选择器（`index` + 宽高区间）锚点脆弱，换分辨率 / 机型容易失配，不能当稳定规则；
- 判断顺序：快照先看 `clickable`、`id/vid/text/desc`、bounds，确认是自绘空壳就直接搁置，不必再叠层级、坐标、back 方案。

### 状态
- 搁置，不写进 `src/apps/com.ss.android.ugc.aweme.lite.ts`；
- 仅当后续版本换成原生控件、能读到按钮 `id/desc` 或稳定文本，再考虑写规则。

### 同类参考
- 汽水音乐 VIP / 试听弹窗（"开会员完整畅听千万曲库"、"再看1个享1天VIP"）：同样 × 点不透、标题读不到、back 无效，一并搁置。
