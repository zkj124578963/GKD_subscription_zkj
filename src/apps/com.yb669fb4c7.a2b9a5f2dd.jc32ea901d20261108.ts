import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.yb669fb4c7.a2b9a5f2dd.jc32ea901d20261108',
  name: '瓜子影视 v3.0.6.4',
  groups: [
    {
      key: 4,
      name: '局部广告-卡片广告',
      rules: [
        {
          matches: '[id$="iv_close_home_dialog"][visibleToUser=true]',
          snapshotUrls: ['https://i.gkd.li/i/35883390'],
        },
      ],
    },
  ],
});
