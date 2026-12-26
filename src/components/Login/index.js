import {Component} from 'react'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

class Login extends Component {
  state = {
    username: '',
    password: '',
    showSubmitError: false,
    errorMsg: '',
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  onSubmitSuccess = jwtToken => {
    const {history, updateCredentials} = this.props
    const {username, password} = this.state

    Cookies.set('jwt_token', jwtToken, {expires: 30})
    if (updateCredentials) {
      updateCredentials(username, password)
    }
    history.replace('/')
  }

  onSubmitFailure = errorMsg => {
    this.setState({showSubmitError: true, errorMsg})
  }

  submitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.error_msg)
    }
  }

  render() {
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }

    const {username, password, showSubmitError, errorMsg} = this.state

    return (
      <div className="login-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/movies-app/movies-app-logo.png"
          alt="login website logo"
          className="login-logo"
        />
        <form className="login-form" onSubmit={this.submitForm}>
          <h1 className="login-heading">Login</h1>
          <label htmlFor="username" className="input-label">
            USERNAME
          </label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={this.onChangeUsername}
            className="user-input"
          />

          <label htmlFor="password" className="input-label">
            PASSWORD
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={this.onChangePassword}
            className="user-input"
          />

          {showSubmitError && <p className="error-message">{errorMsg}</p>}

          <button type="submit" className="login-button">
            Login
          </button>
        </form>
      </div>
    )
  }
}

export default Login