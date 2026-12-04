import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'gov.imzxl.bhpxrs',
  name: '每日大赛',
  groups: [
    {
      key: 0,
      name: '全屏广告-弹窗关闭',
      fastQuery: true,
      matchTime: 20000,
      resetMatch: 'app',
      rules: [
        {
          activityIds: 'com.views.match.MainActivity',
          matches:
            '@ImageView[clickable=true][childCount=0][width<100 && height<100][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/35884516',
        },
      ],
    },
    {
      key: 1,
      name: '功能类-系统公告',
      fastQuery: true,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          activityIds: 'com.views.match.MainActivity',
          matches: '@View[desc="确认"][clickable=true][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/35885227',
        },
      ],
    },
  ],
});
