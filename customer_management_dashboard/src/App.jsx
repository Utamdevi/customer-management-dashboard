import React, { useState, useMemo } from 'react';
import styled, { ThemeProvider } from 'styled-components';
import { theme, GlobalStyle } from './styles/Theme';
import { customersData } from './data/mockData';
import Sidebar from './components/Sidebar';
import TopHeader from './components/TopHeader';
import StatCards from './components/StatCards';
import CustomerTable from './components/CustomerTable';
import CustomerModal from './components/CustomerModal';

const ViewportMain = styled.main`
  margin-left: 240px;
  padding: 32px;
  min-height: 100vh;
  transition: margin 0.3s ease;
  @media (max-width: 768px) { 
    margin-left: 0; 
    padding: 16px;
    padding-top: 70px; /* Space for mobile navbar trigger header */
  }
`;

const MobileTopBar = styled.div`
  display: none;
  @media (max-width: 768px) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: fixed;
    top: 0; left: 0; right: 0;
    height: 56px;
    background: ${props => props.theme.colors.bgSidebar};
    border-bottom: 1px solid ${props => props.theme.colors.border};
    padding: 0 16px;
    z-index: 90;
  }
`;

const HamburgerBtn = styled.button`
  background: transparent;
  border: none;
  color: ${props => props.theme.colors.textPrimary};
  font-size: 22px;
  cursor: pointer;
  display: flex;
  align-items: center;
`;

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const itemsPerPage = 10;

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const filteredCustomers = useMemo(() => {
    return customersData.filter(c => 
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const paginatedItems = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredCustomers.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredCustomers, currentPage]);

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      
      {/* Mobile Sticky Navbar Header */}
      <MobileTopBar>
        <HamburgerBtn onClick={toggleSidebar}>☰</HamburgerBtn>
        <span style={{ fontWeight: '500', fontSize: '15px' }}>Nexus CRM</span>
        <div style={{ width: 22 }} /> {/* Balancer structural space element */}
      </MobileTopBar>

      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      
      <ViewportMain>
        <TopHeader searchVal={searchQuery} onSearchChange={setSearchQuery} />
        <StatCards data={filteredCustomers} />
        <CustomerTable 
          items={paginatedItems}
          totalCount={filteredCustomers.length}
          currentPage={currentPage}
          perPage={itemsPerPage}
          onPageChange={setCurrentPage}
          onRowClick={setSelectedCustomer}
        />
        <CustomerModal customer={selectedCustomer} onClose={() => setSelectedCustomer(null)} />
      </ViewportMain>
    </ThemeProvider>
  );
}