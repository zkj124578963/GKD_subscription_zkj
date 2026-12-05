/**
 * 已验证死路（自绘容器，GKD 覆盖不了，勿重复尝试）：
 * - 宝箱弹窗「开心收下」「我知道了」：整体挂在 MeasureOnceRelativeLayout2（vid=root_view），
 *   childCount=0，按钮无 id/vid/text/desc、clickable=false，属自绘空壳；
 * - 点 × 无可点 ImageView；标题/主按钮字符搜索读不到；root_view+坐标点击被自绘层拦截；back 无效。
 * - 判断顺序：快照先看 clickable、id/vid/text/desc、bounds，确认自绘空壳就直接搁置；
 *   纯结构选择器（index+宽高区间）锚点脆弱，换分辨率/机型易失配，不能当稳定规则。
 * - 仅当后续版本换成原生控件、能读到按钮 id/desc 或稳定文本，再考虑写规则。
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
      key: 13,
      name: '功能类-签到弹窗自动签到并关闭',
      fastQuery: true,
      actionMaximum: 2,
      resetMatch: 'activity',
      rules: [
        {
          actionDelay: 500,
          actionCd: 1500,
          activityIds: 'com.ss.android.ugc.aweme.main.MainActivity',
          matches: '@[vid="dialog_container"]',
          position: {
            left: 'width * 0.5',
            top: 'height * 0.8625',
          },
          action: 'clickCenter',
          snapshotUrls: [
            'https://i.gkd.li/i/35913495',
            'https://i.gkd.li/i/35913524',
          ],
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
    {
      key: 16,
      name: '分段广告-主页推荐卡片关闭',
      fastQuery: true,
      activityIds: 'com.ss.android.ugc.aweme.main.MainActivity',
      rules: [
        {
          matches: '[desc="关闭"][clickable=true][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/35915222',
        },
      ],
    },
  ],
});
