import React, { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import AppLayout from './layouts/AppLayout';
import ErrorBoundary from './core/ErrorBoundary';

// Lazy loaded page boundaries
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const ScannerPage = React.lazy(() => import('./pages/ScannerPage'));
const SandboxPage = React.lazy(() => import('./pages/SandboxPage'));
const GithubAnalyzerPage = React.lazy(() => import('./pages/GithubAnalyzerPage'));

const PageLoader = () => (
    <div className="flex h-full items-center justify-center bg-dev-bg">
        <div className="w-10 h-10 border-4 border-dev-border border-t-dev-accent rounded-full animate-spin"></div>
    </div>
);

function App() {
  return (
    <ErrorBoundary>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={
            <Suspense fallback={<PageLoader />}><Dashboard /></Suspense>
          } />
          <Route path="scanner" element={
            <Suspense fallback={<PageLoader />}><ScannerPage /></Suspense>
          } />
          <Route path="sandbox" element={
            <Suspense fallback={<PageLoader />}><SandboxPage /></Suspense>
          } />
          <Route path="github" element={
            <Suspense fallback={<PageLoader />}><GithubAnalyzerPage /></Suspense>
          } />
        </Route>
      </Routes>
    </ErrorBoundary>
  );
}

export default App;
