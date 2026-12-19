export interface FriendLink {
  name: string;
  url: string;
  /** 站点名下方的签名 / 一句介绍 */
  description: string;
  avatar?: string;
  /** 友链框体的主色（独立于站点主题），不填默认紫色 '#9b8bcb' */
  color?: string;
}

/**
 * 友链列表：在这里填写自己的友链内容。
 *
 * 添加条目后，首页的 Friends 视图会自动生成对应框体。
 * avatar 可填 public/images/friends/ 下的正方形图片路径。
 * color 默认紫色 '#9b8bcb'，不随站点主题变化。
 */
export const friendLinks: FriendLink[] = [
  // {
  //   name: 'Example',
  //   url: 'https://example.com/',
  //   description: '一句签名或站点介绍。',
  //   avatar: '/images/friends/example.png',
  //   color: '#9b8bcb',
  // },
];
