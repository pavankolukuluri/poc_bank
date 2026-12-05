import { Link } from 'react-router'

const Login = () => {
  return (
    <main className="login-page">
      <section className="login-card">
        <Link className="brand login-brand" to="/" aria-label="Poc Bank">
            <span className="brand-name">Poc Bank</span>
        </Link>
        <h1>Sign in</h1>
        <p className="page-description">
          Your banking overview.
        </p>
        <Link className="primary-link" to="/home">Continue to dashboard</Link>
      </section>
    </main>
  )
}

export default Login