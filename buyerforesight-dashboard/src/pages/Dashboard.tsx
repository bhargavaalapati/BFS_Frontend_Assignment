import { useNavigate } from 'react-router-dom';
import styled from '@emotion/styled';
import { Search, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import { useUsers } from '../hooks/useUsers';
import { useSortAndFilter } from '../hooks/useSortAndFilter';
import type { SortKey } from '../hooks/useSortAndFilter';

// --- Styled Components ---
const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;
`;

const Title = styled.h1`
  color: #111827;
  font-size: 2rem;
  margin: 0;
`;

const SearchWrapper = styled.div`
  position: relative;
  width: 100%;
  max-width: 350px;
`;

const SearchIconWrapper = styled.div`
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: #9ca3af;
  display: flex;
  align-items: center;
`;

const SearchInput = styled.input`
  padding: 0.875rem 1rem 0.875rem 2.75rem; /* Extra left padding for the icon */
  width: 100%;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 0.95rem;
  outline: none;
  box-sizing: border-box;
  transition: all 0.2s;
  
  &:focus {
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
  }
`;

const TableWrapper = styled.div`
  overflow-x: auto;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  text-align: left;
`;

const Th = styled.th<{ isSortable?: boolean }>`
  padding: 1.25rem 1.5rem; /* Generous padding for breathing room */
  background-color: #f8fafc;
  color: #475569;
  font-weight: 600;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border-bottom: 2px solid #e2e8f0;
  cursor: ${(props) => (props.isSortable ? 'pointer' : 'default')};
  user-select: none;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: ${(props) => (props.isSortable ? '#f1f5f9' : '#f8fafc')};
  }
`;

const ThContent = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const Tr = styled.tr`
  cursor: pointer;
  transition: all 0.2s ease;

  &:nth-of-type(even) {
    background-color: #f8fafc; /* Subtle zebra striping */
  }

  &:hover {
    background-color: #eff6ff;
  }
`;

const Td = styled.td`
  padding: 1.5rem; /* Huge padding to make rows look premium */
  color: #334155;
  border-bottom: 1px solid #e2e8f0;
  font-size: 0.95rem;
`;

const EmptyTd = styled.td`
  padding: 4rem 2rem;
  text-align: center;
  color: #64748b;
  font-size: 1.1rem;
`;

// --- Component ---
export default function Dashboard() {
  const navigate = useNavigate();
  
  const { data: users, isLoading, isError } = useUsers();
  const { searchTerm, setSearchTerm, sortConfig, setSortConfig, processedUsers } = useSortAndFilter(users);

  const handleSort = (key: SortKey) => {
    setSortConfig((prev) => ({
      key,
      direction: prev?.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  // Helper function to render the correct Lucide icon based on sort state
  const renderSortIcon = (key: SortKey) => {
    if (sortConfig?.key !== key) return <ArrowUpDown size={16} color="#cbd5e1" />;
    return sortConfig.direction === 'asc' 
      ? <ArrowUp size={16} color="#3b82f6" /> 
      : <ArrowDown size={16} color="#3b82f6" />;
  };

  if (isLoading) return <Container>Loading user directory...</Container>;
  if (isError) return <Container>Failed to load users. Please check your network.</Container>;

  return (
    <Container>
      <Header>
        <Title>User Directory</Title>
        <SearchWrapper>
          <SearchIconWrapper>
            <Search size={18} />
          </SearchIconWrapper>
          <SearchInput 
            type="text" 
            placeholder="Search by name or email..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search users"
          />
        </SearchWrapper>
      </Header>

      <TableWrapper>
        <StyledTable>
          <thead>
            <tr>
              <Th isSortable onClick={() => handleSort('name')}>
                <ThContent>Name {renderSortIcon('name')}</ThContent>
              </Th>
              <Th>
                <ThContent>Email</ThContent>
              </Th>
              <Th>
                <ThContent>Phone</ThContent>
              </Th>
              <Th isSortable onClick={() => handleSort('company')}>
                <ThContent>Company {renderSortIcon('company')}</ThContent>
              </Th>
            </tr>
          </thead>
          <tbody>
            {processedUsers.map((user) => (
              <Tr key={user.id} onClick={() => navigate(`/user/${user.id}`)}>
                <Td style={{ fontWeight: 500, color: '#0f172a' }}>{user.name}</Td>
                <Td>{user.email}</Td>
                <Td>{user.phone}</Td>
                <Td>{user.company.name}</Td>
              </Tr>
            ))}
            {processedUsers.length === 0 && (
              <tr>
                <EmptyTd colSpan={4}>No users found matching "{searchTerm}"</EmptyTd>
              </tr>
            )}
          </tbody>
        </StyledTable>
      </TableWrapper>
    </Container>
  );
}