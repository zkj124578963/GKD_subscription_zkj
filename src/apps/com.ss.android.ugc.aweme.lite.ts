/**
 * 已验证死路（自绘容器，GKD 覆盖不了，勿重复尝试）：
 * - 宝箱弹窗「开心收下」「我知道了」：整体挂在 MeasureOnceRelativeLayout2（vid=root_view），
 *   childCount=0，按钮无 id/vid/text/desc、clickable=false，属自绘空壳；
 * - 点 × 无可点 ImageView；标题/主按钮字符搜索读不到；root_view+坐标点击被自绘层拦截；back 无效。
 * - 判断顺序：快照先看 clickable、id/vid/text/desc、bounds，确认自绘空壳就直接搁置；
 *   纯结构选择器（index+宽高区间）锚点脆弱，换分辨率/机型易失配，不能当稳定规则。
 * - 仅当后续版本换成原生控件、能读到按钮 id/desc 或稳定文本，再考虑写规则。
 *
 * 已下架（误触，勿用通用 desc="关闭" 重做）：
 * - 主页推荐卡片关闭：`[desc="关闭"][clickable=true][visibleToUser=true]` 区分不开话题/短剧卡片
 *   和主播推荐卡片，会把主播推荐卡片也自动关掉，导致用户点"更多"无法手动屏蔽主播。
 * - 重做前提：拿到两类卡片的可读文案，用文案做兄弟锚点把关闭按钮钉到目标卡片上。
 *
 * 待验证 TODO（未入库规则；下次在 MainActivity 遇到「你可能喜欢这些直播」推荐浮窗时再实操）：
 * - 场景：推荐流整组直播推荐列表，右上角 × 关闭整组；快照 https://i.gkd.li/i/35935464
 * - 节点：View:close（id=com.ss.android.ugc.aweme.lite:id/close，vid=close，clickable=true，
 *   visibleToUser=true，72×72，childCount=0 空壳 View）；标题 TextView text="你可能喜欢这些直播"，
 *   二者同在 MeasureOnceRelativeLayout2:mdl 容器。
 * - 已试结论：标题 +n 同级锚定（+1/+2/+3）快照查询不到，标题与 close 非同一父级紧邻序列；
 *   裸 id [id="...close"][clickable=true] 快照命中 1 节点；最简版（去 activityIds、去条件、matchRoot）
 *   真机仍未触发。
 * - 候选方案（待真机验证，未启用）：
 *   matches: '[text*="你可能喜欢这些直播"] + [vid="close"]'
 *   action: 'clickCenter', actionMaximum: 1, resetMatch: 'activity',
 *   matchTime: 10000, forcedTime: 10000
 * - 下次验证顺序：
 *   1. 先在手机 GKD 本地订阅确认规则组在列表、开关已开、贴对「应用规则」入口；
 *   2. 看真机点击记录有无该规则条目；
 *   3. 规则已加载仍不触发，考虑改点 close 下层 ImageView（ImageView:f= / kd5），空壳 View 可能只是热区；
 *   4. 真机实时设备页查 [id="...close"] 确认节点真机可读；若 + 紧邻兄弟仍失配，再试后代/父级锚定。
 * - 注意：id/close 与朋友推荐弹窗(key8)复用；最终规则需文案锚定，避免误触话题/短剧/单个主播卡片。
 */
import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.ss.android.ugc.aweme.lite',
  name: '抖音极速版',
  groups: [
    {
      key: 2,
      name: '功能类-功能体验邀请弹窗',
      rules: [
        {
          key: 0,
          name: '[首页商城]体验邀请弹窗',
          fastQuery: true,
          activityIds:
            'com.ss.android.ugc.aweme.commerce.sdk.MallContainerActivity',
          matches: [
            'UIText[text^="立即体验"]',
            'FlattenUIText[text="不再提示"][visibleToUser=true]',
          ],
          snapshotUrls: 'https://i.gkd.li/i/13684791',
        },
      ],
    },
    {
      key: 8,
      name: '全屏广告-朋友推荐弹窗',
      fastQuery: true,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          activityIds: 'com.ss.android.ugc.aweme.main.MainActivity',
          matches:
            '[text="朋友推荐"] +2 [id="com.ss.android.ugc.aweme.lite:id/close"][clickable=true]',
          snapshotUrls: 'https://i.gkd.li/i/13650523',
        },
      ],
    },
    {
      key: 9,
      name: '权限提示-通知权限',
      desc: '点击暂不开启',
      fastQuery: true,
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          activityIds: 'com.ss.android.ugc.aweme.main.MainActivity',
          matches: '[text="及时获得消息提醒"] +2 [text="暂不开启"]',
          snapshotUrls: 'https://i.gkd.li/i/13888485',
        },
      ],
    },
    {
      key: 10,
      name: '功能类-选择图片时自动勾选原图',
      rules: [
        {
          fastQuery: true,
          activityIds:
            'com.ss.android.ugc.aweme.im.sdk.media.choose.MediaChooseActivity',
          matches: '[text="原图"][desc^="未选中"]',
          snapshotUrls: [
            'https://i.gkd.li/i/13946092', //未勾选原图
            'https://i.gkd.li/i/13946033', //已勾选原图
          ],
        },
      ],
    },
    {
      key: 11,
      name: '全屏广告',
      rules: [
        {
          key: 0,
          activityIds:
            'com.ss.android.ugc.aweme.live.LiveDummyHybridTransparentActivity',
          matches:
            '@Image[clickable=true][text!=null][width<100 && height<100] +4 View >2 [text="同意协议并查看额度"][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/23558501',
        },
        {
          key: 1,
          fastQuery: true,
          activityIds: 'com.ss.android.ugc.aweme.main.MainActivity',
          matches:
            '@UIView[text="不感兴趣"][clickable=true] +2 FlattenUIText[text="不感兴趣"]',
          snapshotUrls: 'https://i.gkd.li/i/24123937',
        },
      ],
    },
    {
      key: 12,
      name: '全屏广告-添加桌面小组件',
      desc: 'x掉',
      rules: [
        {
          fastQuery: true,
          activityIds: 'com.ss.android.ugc.aweme.main.MainActivity',
          matches: '@ImageView[clickable=true] - [text$="桌面小组件"]',
          snapshotUrls: 'https://i.gkd.li/i/25208769',
        },
      ],
    },
    {
      key: 15,
      name: '功能类-直播间悬浮窗引导弹窗',
      fastQuery: true,
      activityIds: 'com.ss.android.ugc.aweme.live.LivePlayActivity',
      rules: [
        {
          matches: '[text="暂不使用"][clickable=true][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/35915025',
        },
      ],
    },
  ],
});
