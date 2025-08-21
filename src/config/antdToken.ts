import { ThemeConfig } from 'antd';
// import { mPlus1 } from './fonts';

export const antdToken: ThemeConfig = {
  token: { fontFamily: 'GenJyuuGothic' },
  components: {
    Table: {
      borderColor: '#2da2bb',
      rowHoverBg: '#e6f7ff',
      headerBg: '#2da2bb66',
      headerBorderRadius: 0,
    },
  },
};
