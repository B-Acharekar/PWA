import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ error, errorInfo });
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full items-center justify-center p-6 bg-dev-bg text-white">
          <div className="bg-dev-surface border-2 border-red-500/50 p-8 rounded-xl max-w-2xl w-full shadow-lg shadow-red-500/10">
            <h2 className="text-2xl font-bold text-red-400 mb-4 flex items-center gap-2">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              Something went wrong
            </h2>
            <div className="bg-dev-bg p-4 rounded-lg overflow-x-auto border border-dev-border mb-6">
                <p className="font-mono text-sm text-red-300 mb-2">{this.state.error?.toString()}</p>
                <div className="text-xs text-slate-500 font-mono whitespace-pre">{this.state.errorInfo?.componentStack}</div>
            </div>
            <button 
                onClick={() => window.location.reload()} 
                className="bg-dev-accent text-slate-900 px-6 py-2 rounded-lg font-bold hover:bg-sky-300 transition-colors"
            >
                Reload Application
            </button>
          </div>
        </div>
      );
    }

    return this.props.children; 
  }
}

export default ErrorBoundary;
