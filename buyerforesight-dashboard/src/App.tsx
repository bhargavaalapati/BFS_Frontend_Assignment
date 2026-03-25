import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from 'react-error-boundary';
import type { FallbackProps } from 'react-error-boundary';
import styled from '@emotion/styled';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const UserDetail = lazy(() => import('./pages/UserDetail'));
const NotFound = lazy(() => import('./pages/NotFound'));

const queryClient = new QueryClient();

// --- Styled Components (Fixes Inline Style Warnings) ---
const FallbackContainer = styled.div`
  padding: 2rem;
  color: #dc2626;
  text-align: center;
  font-family: sans-serif;
`;

const RetryButton = styled.button`
  padding: 10px;
  margin-top: 10px;
  cursor: pointer;
`;

const LoadingContainer = styled.div`
  padding: 2rem;
  text-align: center;
  font-family: sans-serif;
`;

// --- Error Boundary Fallback (Fixes 'unknown' error type) ---
function ErrorFallback({ error, resetErrorBoundary }: FallbackProps) {
  const errorMessage = error instanceof Error ? error.message : String(error);
  
  return (
    <FallbackContainer>
      <h2>Something went wrong.</h2>
      <pre>{errorMessage}</pre>
      <RetryButton onClick={resetErrorBoundary}>Try again</RetryButton>
    </FallbackContainer>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <BrowserRouter>
          <Suspense fallback={<LoadingContainer>Loading App...</LoadingContainer>}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/user/:id" element={<UserDetail />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </ErrorBoundary>
    </QueryClientProvider>
  );
}