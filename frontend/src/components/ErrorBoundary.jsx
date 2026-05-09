import { Component } from "react";

class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <main className="auth-screen">
          <section className="auth-card">
            <p className="eyebrow">Frontend error</p>
            <h1>The app could not render</h1>
            <div className="alert">{this.state.error.message}</div>
            <p>Refresh the page once. If it continues, clear site data for localhost and open the Vite URL again.</p>
          </section>
        </main>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
