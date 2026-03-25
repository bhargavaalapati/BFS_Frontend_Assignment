import { Link } from 'react-router-dom';
import styled from '@emotion/styled';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 70vh;
  text-align: center;
  font-family: sans-serif;
`;

const Title = styled.h1`
  font-size: 4rem;
  margin-bottom: 0.5rem;
  color: #111827;
`;

const Message = styled.p`
  font-size: 1.25rem;
  color: #6b7280;
  margin-bottom: 2rem;
`;

const StyledLink = styled(Link)`
  padding: 10px 20px;
  background-color: #3b82f6;
  color: white;
  text-decoration: none;
  border-radius: 6px;
  font-weight: 600;
  transition: background-color 0.2s;

  &:hover {
    background-color: #2563eb;
  }
`;

export default function NotFound() {
  return (
    <Container>
      <Title>404</Title>
      <Message>Oops! The page you're looking for doesn't exist.</Message>
      <StyledLink to="/">Return to Dashboard</StyledLink>
    </Container>
  );
}