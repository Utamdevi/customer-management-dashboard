import React from 'react';
import styled from 'styled-components';

const HeaderWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  gap: 16px;
  flex-wrap: wrap;
`;

const SearchInput = styled.input`
  width: 280px;
  padding: 10px 16px;
  background: #1e2a45;
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: 10px;
  color: #fff;
  outline: none;
  font-size: 14px;
  &:focus { border-color: ${props => props.theme.colors.brand}; }
  @media (max-width: 480px) { width: 100%; }
`;

export default function TopHeader({ searchVal, onSearchChange }) {
  return (
    <HeaderWrapper>
      <div>
        <h1 style={{ fontSize: '22px', fontWeight: '500' }}>Customers</h1>
        <p style={{ color: '#64748b', fontSize: '13px', marginTop: '4px' }}>Manage and view all registered accounts</p>
      </div>
      <SearchInput 
        type="text" 
        placeholder="Search by name or email..." 
        value={searchVal}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </HeaderWrapper>
  );
}