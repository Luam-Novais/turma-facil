import { BrowserRouter } from 'react-router-dom';
import AppRoutes from '../router/index.routes';
import { PageContainer } from '../../components/layout/Container';
import { QueryClientProvider } from '@tanstack/react-query';
import queryClient from '@/config/react-query';
const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <PageContainer>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </PageContainer>
    </QueryClientProvider>
  );
};

export default App;
