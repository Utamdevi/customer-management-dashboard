import React from 'react';
import styled from 'styled-components';

const ModalOverlay = styled.div`
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
  padding: 16px;
`;

const ModalContent = styled.div`
  background: ${props => props.theme.colors.bgCard};
  border: 1px solid ${props => props.theme.colors.border};
  width: 440px;
  border-radius: 16px;
  padding: 24px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin: 20px 0;
`;

const DetailCard = styled.div`
  background: #151f38;
  border: 1px solid ${props => props.theme.colors.border};
  padding: 12px;
  border-radius: 8px;
`;

const CloseButton = styled.button`
  width: 100%;
  padding: 10px;
  background: rgba(79, 99, 210, 0.2);
  border: 1px solid ${props => props.theme.colors.brand};
  color: ${props => props.theme.colors.brandLight};
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
`;

export default function CustomerModal({ customer, onClose }) {
  if (!customer) return null;

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={e => e.stopPropagation()}>
        <h3 style={{ marginBottom: '16px' }}>Customer Profile</h3>
        <p style={{ fontSize: '18px', fontWeight: 'bold' }}>{customer.name}</p>
        <p style={{ color: '#64748b', fontSize: '14px' }}>{customer.email}</p>
        
        <Grid>
          <DetailCard><small style={{ color: '#64748b' }}>Customer ID</small><div>{customer.id}</div></DetailCard>
          <DetailCard><small style={{ color: '#64748b' }}>Location</small><div>{customer.location}</div></DetailCard>
          <DetailCard><small style={{ color: '#64748b' }}>Orders Placed</small><div>{customer.orders}</div></DetailCard>
          <DetailCard><small style={{ color: '#64748b' }}>Total Vol.</small><div>{customer.spent}</div></DetailCard>
          <DetailCard><small style={{ color: '#64748b' }}>Last Signed In</small><div style={{ fontSize: '13px' }}>{customer.lastLogin}</div></DetailCard>
        </Grid>
        <CloseButton onClick={onClose}>Dismiss View</CloseButton>
      </ModalContent>
    </ModalOverlay>
  );
}