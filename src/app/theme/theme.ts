import type { ThemeConfig } from 'antd';

export const theme: ThemeConfig = {
  token: {
    colorPrimary: '#0071e3', // satu-satunya warna aksen
    colorText: '#1d1d1f',
    colorTextSecondary: '#6e6e73',
    colorBorder: '#d2d2d7',
    colorBgLayout: '#f5f5f7',
    borderRadius: 10, // sudut lembut, dipakai semua komponen
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif",
  },
  components: {
    Button: { controlHeight: 38, fontWeight: 500, primaryShadow: 'none' },
    Card: { boxShadowTertiary: '0 1px 2px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.04)' },
  },
};
