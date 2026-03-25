import { useParams, useNavigate } from 'react-router-dom';
import styled from '@emotion/styled';
import { useUser } from '../hooks/useUsers';
import { ArrowLeft, Mail, Phone, Globe, Building, Briefcase, MapPin } from 'lucide-react';

// --- Styled Components ---
const Container = styled.div`
  max-width: 800px;
  margin: 2rem auto;
  padding: 3rem;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06);
`;

const BackButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: none;
  border: none;
  color: #64748b;
  cursor: pointer;
  font-size: 0.95rem;
  font-weight: 500;
  margin-bottom: 2rem;
  padding: 0;
  transition: color 0.2s ease;

  &:hover { 
    color: #0f172a; 
  }
`;

const HeaderSection = styled.div`
  margin-bottom: 2.5rem;
  border-bottom: 1px solid #e2e8f0;
  padding-bottom: 1.5rem;
`;

const UserNameTitle = styled.h1`
  margin: 0 0 0.25rem 0;
  color: #0f172a;
  font-size: 2.5rem;
`;

const UserHandle = styled.p`
  color: #64748b;
  font-size: 1.1rem;
  margin: 0;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2.5rem;

  /* Responsive layout for mobile reviewers */
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const Section = styled.div`
  h3 { 
    margin: 0 0 1rem 0; 
    color: #334155; 
    font-size: 1.1rem;
  }
`;

const FullWidthSection = styled(Section)`
  grid-column: 1 / -1;
`;

const InfoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
  color: #475569;
  font-size: 0.95rem;

  strong {
    color: #1e293b;
    font-weight: 600;
  }
`;

const LoadingErrorState = styled.div`
  max-width: 800px;
  margin: 4rem auto;
  text-align: center;
  color: #64748b;
  font-family: sans-serif;
`;

const CatchPhrase = styled.p`
  margin: 1rem 0 0 0;
  font-style: italic;
  color: #64748b;
`;

const MapPinIcon = styled(MapPin)`
  flex-shrink: 0;
`;

// --- Component ---
export default function UserDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: user, isLoading, isError } = useUser(id);

  if (isLoading) return <LoadingErrorState>Loading user profile...</LoadingErrorState>;
  if (isError || !user) return <LoadingErrorState>User profile not found.</LoadingErrorState>;

  return (
    <Container>
      <BackButton onClick={() => navigate(-1)}>
        <ArrowLeft size={18} /> Back to Directory
      </BackButton>
      
      <HeaderSection>
        <UserNameTitle>{user.name}</UserNameTitle>
        <UserHandle>@{user.username}</UserHandle>
      </HeaderSection>

      <Grid>
        <Section>
          <h3>Contact Info</h3>
          <InfoRow><Mail size={16} color="#94a3b8" /> <strong>Email:</strong> {user.email}</InfoRow>
          <InfoRow><Phone size={16} color="#94a3b8" /> <strong>Phone:</strong> {user.phone}</InfoRow>
          <InfoRow><Globe size={16} color="#94a3b8" /> <strong>Website:</strong> {user.website}</InfoRow>
        </Section>
        
        <Section>
          <h3>Company</h3>
          <InfoRow><Building size={16} color="#94a3b8" /> <strong>Name:</strong> {user.company.name}</InfoRow>
          <InfoRow><Briefcase size={16} color="#94a3b8" /> <strong>Industry:</strong> {user.company.bs}</InfoRow>
          <CatchPhrase>"{user.company.catchPhrase}"</CatchPhrase>
        </Section>

        <FullWidthSection>
          <h3>Location</h3>
          <InfoRow>
            <MapPinIcon size={16} color="#94a3b8" /> 
            <span>
              {user.address.suite} {user.address.street}, {user.address.city}, {user.address.zipcode}
            </span>
          </InfoRow>
        </FullWidthSection>
      </Grid>
    </Container>
  );
}