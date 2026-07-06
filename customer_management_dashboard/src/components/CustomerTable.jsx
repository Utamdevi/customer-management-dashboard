import React from 'react';
import styled from 'styled-components';

const TableContainer = styled.div`
  background: ${props => props.theme.colors.bgCard};
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: 14px;
  overflow-x: auto;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  font-size: 14px;
`;

const Th = styled.th`
  padding: 14px 20px;
  background: #151f38;
  font-size: 11px;
  text-transform: uppercase;
  color: ${props => props.theme.colors.textSecondary};
  border-bottom: 1px solid ${props => props.theme.colors.border};
`;

const Tr = styled.tr`
  border-bottom: 1px solid rgba(255,255,255,0.04);
  cursor: pointer;
  &:hover { background: ${props => props.theme.colors.bgRowHover}; }
`;

const Td = styled.td`
  padding: 14px 20px;
  color: #cbd5e1;
`;

const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
  background: ${props => props.type === 'active' ? props.theme.colors.activeBg : props.type === 'pending' ? props.theme.colors.pendingBg : props.theme.colors.inactiveBg};
  color: ${props => props.type === 'active' ? props.theme.colors.activeColor : props.type === 'pending' ? props.theme.colors.pendingColor : props.theme.colors.inactiveColor};
`;

const Dot = styled.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: currentColor;
`;

const Avatar = styled.span`
  width: 30px;
  height: 30px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: bold;
  margin-right: 10px;
  background: ${props => props.colors.bg};
  color: ${props => props.colors.text};
`;

const PaginationBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-top: 1px solid ${props => props.theme.colors.border};
`;

const PageBtn = styled.button`
  background: transparent;
  border: 1px solid ${props => props.active ? props.theme.colors.brand : props.theme.colors.border};
  color: ${props => props.active ? props.theme.colors.brandLight : '#fff'};
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  margin: 0 2px;
  &:disabled { opacity: 0.3; cursor: not-allowed; }
`;

export default function CustomerTable({ items, totalCount, currentPage, perPage, onPageChange, onRowClick }) {
  const totalPages = Math.ceil(totalCount / perPage);
  const getInitials = (name) => name.split(' ').map(n => n[0]).join('').toUpperCase();

  return (
    <TableContainer>
      <Table>
        <thead>
          <tr>
            <Th>ID</Th><Th>Name</Th><Th>Email</Th><Th>Registered</Th><Th>Status</Th>
          </tr>
        </thead>
        <tbody>
          {items.map(customer => (
            <Tr key={customer.id} onClick={() => onRowClick(customer)}>
              <Td style={{ color: '#64748b' }}>{customer.id}</Td>
              <Td style={{ display: 'flex', alignItems: 'center' }}>
                <Avatar colors={customer.avatarColors}>{getInitials(customer.name)}</Avatar>
                {customer.name}
              </Td>
              <Td>{customer.email}</Td>
              <Td>{customer.reg}</Td>
              <Td>
                <Badge type={customer.status}><Dot />{customer.status}</Badge>
              </Td>
            </Tr>
          ))}
        </tbody>
      </Table>
      
      <PaginationBar>
        <span style={{ fontSize: '13px', color: '#64748b' }}>
          Showing {((currentPage - 1) * perPage) + 1} to {Math.min(currentPage * perPage, totalCount)} of {totalCount}
        </span>
        <div>
          <PageBtn disabled={currentPage === 1} onClick={() => onPageChange(currentPage - 1)}>Prev</PageBtn>
          {Array.from({ length: totalPages }, (_, i) => (
            <PageBtn key={i+1} active={currentPage === i+1} onClick={() => onPageChange(i+1)}>{i+1}</PageBtn>
          ))}
          <PageBtn disabled={currentPage === totalPages} onClick={() => onPageChange(currentPage + 1)}>Next</PageBtn>
        </div>
      </PaginationBar>
    </TableContainer>
  );
}