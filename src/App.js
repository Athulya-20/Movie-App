import {Component} from 'react'
import {Route, Switch, Redirect} from 'react-router-dom'

import Login from './components/Login'
import Home from './components/Home'
import Popular from './components/Popular'
import MovieItemDetails from './components/MovieItemDetails'
import Search from './components/Search'
import Account from './components/Account'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'

import './App.css'

class App extends Component {
  state = {
    username: '',
    password: '',
  }

  updateCredentials = (username, password) => {
    this.setState({username, password})
  }

  render() {
    const {username, password} = this.state

    return (
      <Switch>
        <Route
          exact
          path="/login"
          render={routeProps => (
            <Login {...routeProps} updateCredentials={this.updateCredentials} />
          )}
        />
        <ProtectedRoute exact path="/" component={Home} />
        <ProtectedRoute exact path="/popular" component={Popular} />
        <ProtectedRoute exact path="/movies/:id" component={MovieItemDetails} />
        <ProtectedRoute exact path="/search" component={Search} />
        <ProtectedRoute
          exact
          path="/account"
          render={routeProps => (
            <Account {...routeProps} username={username} password={password} />
          )}
        />
        <Route path="/not-found" component={NotFound} />
        <Redirect to="/not-found" />
      </Switch>
    )
  }
}

export default App