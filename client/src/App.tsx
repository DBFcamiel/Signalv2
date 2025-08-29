import { QueryClientProvider } from '@tanstack/react-query';
import { Route, Switch } from 'wouter';
import { queryClient } from './lib/queryClient';
import HomePage from './pages/HomePage';
import AdminPage from './pages/AdminPage';
import './index.css';

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-white">
        <Switch>
          <Route path="/" component={HomePage} />
          <Route path="/admin" component={AdminPage} />
          <Route>404 Page Not Found</Route>
        </Switch>
      </div>
    </QueryClientProvider>
  );
}

export default App;