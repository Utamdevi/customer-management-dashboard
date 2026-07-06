import React from 'react';
import styled from 'styled-components';

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;
  @media (max-width: 1024px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 560px) { grid-template-columns: 1fr; }
`;

const Card = styled.div`
  background: ${props => props.theme.colors.bgCard};
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: 12px;
  padding: 16px;
`;

const Label = styled.div`
  font-size: 11px;
  color: ${props => props.theme.colors.textSecondary};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 8px;
`;

export default function StatCards({ data }) {
  const total = data.length;
  const active = data.filter(c => c.status === 'active').length;
  const inactive = data.filter(c => c.status === 'inactive').length;
  const pending = data.filter(c => c.status === 'pending').length;

  return (
    <StatsGrid>
      <Card><Label>Total Customers</Label><h2 style={{ fontSize: '24px' }}>{total}</h2></Card>
      <Card><Label>Active Accounts</Label><h2 style={{ fontSize: '24px', color: '#4ade80' }}>{active}</h2></Card>
      <Card><Label>Inactive</Label><h2 style={{ fontSize: '24px', color: '#94a3b8' }}>{inactive}</h2></Card>
      <Card><Label>Pending Approval</Label><h2 style={{ fontSize: '24px', color: '#fbbf24' }}>{pending}</h2></Card>
    </StatsGrid>
  );
}