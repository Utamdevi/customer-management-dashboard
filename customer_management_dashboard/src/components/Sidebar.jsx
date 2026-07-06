import React from 'react';
import styled from 'styled-components';

// Mobile overlay dimmed background
const Overlay = styled.div`
  display: none;
  @media (max-width: 768px) {
    display: ${props => props.$isOpen ? 'block' : 'none'};
    position: fixed;
    top: 0; left: 0; right: 0; bottom: 0;
    background: rgba(0, 0, 0, 0.6);
    backdrop-filter: blur(4px);
    z-index: 99;
  }
`;

const SidebarContainer = styled.aside`
  width: 240px;
  background: ${props => props.theme.colors.bgSidebar};
  border-right: 1px solid ${props => props.theme.colors.border};
  display: flex;
  flex-direction: column;
  height: 100vh;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 100;
  transition: transform 0.3s ease-in-out;

  @media (max-width: 768px) {
    transform: ${props => props.$isOpen ? 'translateX(0)' : 'translateX(-100%)'};
    box-shadow: ${props => props.$isOpen ? '10px 0 30px rgba(0,0,0,0.5)' : 'none'};
  }
`;

const Logo = styled.div`
  padding: 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid ${props => props.theme.colors.border};
`;

const LogoFlex = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const LogoIcon = styled.div`
  width: 32px;
  height: 32px;
  background: ${props => props.theme.colors.brand};
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
`;

const CloseMenuBtn = styled.button`
  display: none;
  background: transparent;
  border: none;
  color: ${props => props.theme.colors.textSecondary};
  font-size: 20px;
  cursor: pointer;
  @media (max-width: 768px) {
    display: block;
  }
`;

const NavList = styled.nav`
  padding: 20px 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
`;

const NavItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 16px;
  border-radius: 8px;
  font-size: 14px;
  color: ${props => props.active ? props.theme.colors.brandLight : props.theme.colors.textSecondary};
  background: ${props => props.active ? 'rgba(79, 99, 210, 0.15)' : 'transparent'};
  cursor: pointer;
  transition: all 0.2s;
  &:hover {
    background: rgba(255, 255, 255, 0.05);
    color: ${props => props.theme.colors.textPrimary};
  }
`;

export default function Sidebar({ isOpen, toggleSidebar }) {
  return (
    <>
      <Overlay $isOpen={isOpen} onClick={toggleSidebar} />
      <SidebarContainer $isOpen={isOpen}>
        <Logo>
          <LogoFlex>
            <LogoIcon>N</LogoIcon>
            <span style={{ fontWeight: '500' }}>Nexus CRM</span>
          </LogoFlex>
          <CloseMenuBtn onClick={toggleSidebar}>✕</CloseMenuBtn>
        </Logo>
        <NavList>
          <NavItem>Overview</NavItem>
          <NavItem active>Customers</NavItem>
          <NavItem>Orders</NavItem>
          <NavItem>Analytics</NavItem>
          <NavItem style={{ marginTop: 'auto' }}>Settings</NavItem>
        </NavList>
      </SidebarContainer>
    </>
  );
}