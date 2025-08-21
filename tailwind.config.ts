import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2DA2BB',
        'dark-red': '#FF0000',
        'blue-light': '#00BFFF',
        'green-light': '#34A853',
        'pink-light': '#FF69B4',
        'orange-light': '#FF9E53',
        'manago-light': '#A0A0FF',
        'be-light': '#E4C441',
        'orange-red-light': '#F4511E',
        'green-yellow-light': '#B9C42F',
        'purple-light': '#8E24AA',
        'primary-light': '#002060',
        'black-short': '#666565',
        'green-forest': '#E2EFD9',
        'yellow-orange': '#FFC000',
        'gray-table': '#c8c8c8',
        'pink-button': '#F37787;',
        'orange-button': '#EC9B4B',
        'orange-modal': '#FFBB00',
        'blue-button': '#1D519E',
        'blue-title': '#05309F',
        'green-button': '#2DBB82',
        'gray-footer-table': '#E4EDEF',
        'gray-border-el': '#999999',
        'green-sidebar': '#07642C',
        'gray-title': '#403D3D',
        'blue-light-card': '#2877ED42',
        'green-light-card': '#02D08642',
        'gray-light-card': '#594E4E42',
        'primary-dashboard': '#60D8F2',
        'primary-border-button-dashboard': '#14AAAA',
        'red-warning': ' #F64C4C85',
        'very-dark-red': '#C12B2B',
        'gray-border-dashboard': '#C1BDBD',
        'primary-border-dashboard': '#4CD4F2',
        'gray-card-dashboard': '#FBF8F8',
        'primary-date-dashboard': '#88E6FBB0',
        success: '#198754',
        error: '#dc3545',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      boxShadow: {
        base: '0px 4px 4px 0px #00000040',
        'red-warning': '0px 4px 4px 0px #F64C4C85',
        'primary-base': '0px 4px 4px 0px #88E6FBB0',
        'gray-base': '0px 4px 4px 0px #594E4E42',
      },
    },
    screens: {
      mobile: { max: '480px' },
      // => @media (max-width: 480px) { ... }

      tablet: { min: '481px', max: '1024px' },

      pc: { min: '1025px' },
      // => @media (min-width: 1024px) { ... }
    },
  },
  darkMode: 'class',
};
export default config;
