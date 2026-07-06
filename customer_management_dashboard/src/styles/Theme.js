import { createGlobalStyle } from 'styled-components';

export const theme = {
  colors: {
    bgApp: '#0f1629',
    bgSidebar: '#131c35',
    bgCard: '#1a2540',
    bgRowHover: 'rgba(79, 99, 210, 0.08)',
    border: 'rgba(255, 255, 255, 0.07)',
    textPrimary: '#e2e8f0',
    textSecondary: '#64748b',
    textMuted: '#4a5568',
    brand: '#4f63d2',
    brandLight: '#818cf8',
    activeBg: 'rgba(74, 222, 128, 0.12)',
    activeColor: '#4ade80',
    pendingBg: 'rgba(251, 191, 36, 0.12)',
    pendingColor: '#fbbf24',
    inactiveBg: 'rgba(148, 163, 184, 0.1)',
    inactiveColor: '#94a3b8'
  },
  typography:{
    fontFamily:theme.fonts.sans
  }
  }
};

export const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  body {
    background-color: ${props => props.theme.colors.bgApp};
    color: ${props => props.theme.colors.textPrimary};
    font-family: ${props => props.theme.colors.fonts.sans};
    -webkit-font-smoothing: antialiased;
  }
`;