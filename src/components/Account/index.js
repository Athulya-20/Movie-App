import Cookies from 'js-cookie'
import Header from '../Header'
import Footer from '../Footer'
import './index.css'

const Account = ({history, username, password}) => {
  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  const maskedPassword = password ? '*'.repeat(password.length) : '********'

  return (
    <div className="account-container">
      <Header />
      <main className="account-content">
        <div className="account-card">
          <h1 className="account-heading">Account</h1>
          <hr className="divider" />
          <div className="membership-row">
            <p className="account-label">Member ship</p>
            <div>
              <p className="account-value">{username || 'rahul'}</p>
              <p className="account-password">Password: {maskedPassword}</p>
            </div>
          </div>
          <hr className="divider" />
          <div className="membership-row">
            <p className="account-label">Plan details</p>
            <div className="plan-row">
              <p className="account-value">Premium</p>
              <p className="plan-badge">Ultra HD</p>
            </div>
          </div>
          <hr className="divider" />
          <div className="logout-wrapper">
            <button
              type="button"
              className="logout-btn"
              onClick={onClickLogout}
            >
              Logout
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default Account
