export type SiteConfig = typeof siteConfig;

// TODO update information
export const siteConfig = {
  name: 'Kanban',
  description: 'Developer love Repicle',
  ogImage: 'https://repicle.com/twitter-cards/repicle.jpeg',
  author: 'Junior Garcia',
  email: 'jrgarciadev@gmail.com',
  siteUrl: 'https://repicle.com',
  creator: '@wanosoft',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://repicle.com',
    siteName: 'repicle',
    description: 'Beautiful, fast and modern React UI Library',
    images: [
      {
        url: 'https://repicle.com/twitter-cards/repicle.jpeg',
        width: 1200,
        height: 630,
        alt: 'repicle',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'repicle - Beautiful, fast and modern React UI Library',
    description: 'Make beautiful websites regardless of your design experience.',
    image: 'https://repicle.com/twitter-cards/repicle.jpeg',
    creator: '@wanosoft',
  },
  links: {
    github: 'https://github.com/repicle-org/repicle',
    twitter: 'https://twitter.com/wanosoft',
    docs: 'https://repicle.com/docs',
    discord: 'https://discord.gg/9b6yyZKmH4',
    sponsor: 'https://patreon.com/jrgarciadev',
    portfolio: 'https://jrgarciadev.com',
  },
  navItems: [
    {
      label: 'ホーム',
      href: '/',
    },

    {
      label: '製品名称マスタ',
      href: '/dashboard/product-name-master',
    },

    {
      label: '装置名称マスタ',
      href: '/dashboard/equipment-name-master',
    },

    {
      label: '作業名称マスタ',
      href: '/dashboard/task-name-master',
    },

    {
      label: '店舗マスタ',
      href: '/dashboard/department-master',
    },

    {
      label: '実績',
      href: '/dashboard/achievement-registration',
    },

    {
      label: '作業グループマスタ',
      href: '/dashboard/task-group-master',
    },

    {
      label: '工程名称マスタ',
      href: '/dashboard/process-name-master',
    },

    {
      label: '権限設定',
      href: '/dashboard/permission-settings',
    },

    {
      label: '混載グループマスタ',
      href: '/dashboard/mixed-group-master',
    },

    {
      label: '小工程名称マスタ',
      href: '/dashboard/sub-process-name-master',
    },

    {
      label: 'ユーザ設定',
      href: '/dashboard/user-settings',
    },

    {
      label: '稼働時間設定',
      href: '/dashboard/operation-time-settings',
    },

    {
      label: 'クール設定',
      href: '/dashboard/cool-settings',
    },

    {
      label: '製品詳細設定',
      href: '/dashboard/product-detail-settings',
    },
  ],
  navMenuItems: [
    {
      label: 'ホーム',
      href: '/',
    },
  ],
};
