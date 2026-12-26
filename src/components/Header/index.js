import {Component} from 'react'
import {Link, withRouter} from 'react-router-dom'
import {HiOutlineSearch} from 'react-icons/hi'
import './index.css'

class Header extends Component {
  state = {
    searchInput: this.props.searchText || '',
  }

  onChangeSearch = event => {
    this.setState({searchInput: event.target.value})
  }

  onClickSearchButton = () => {
    const {history, onSearchMovies} = this.props
    const {searchInput} = this.state

    if (onSearchMovies) {
      onSearchMovies(searchInput)
    } else {
      history.push('/search')
    }
  }

  onKeyDownSearch = event => {
    if (event.key === 'Enter') {
      this.onClickSearchButton()
    }
  }

  render() {
    const {match, isSearchRoute} = this.props
    const {searchInput} = this.state
    const currentPath = match.path

    return (
      <nav className="nav-header">
        <div className="nav-content">
          <div className="nav-left">
            <Link to="/">
              <img
                src="https://assets.ccbp.in/frontend/react-js/movies-app/movies-app-logo.png"
                alt="website logo"
                className="header-logo"
              />
            </Link>
            <ul className="nav-links">
              <li>
                <Link
                  to="/"
                  className={`nav-link ${currentPath === '/' ? 'active-link' : ''}`}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/popular"
                  className={`nav-link ${
                    currentPath === '/popular' ? 'active-link' : ''
                  }`}
                >
                  Popular
                </Link>
              </li>
            </ul>
          </div>

          <div className="nav-right">
            {isSearchRoute && (
              <input
                type="search"
                value={searchInput}
                onChange={this.onChangeSearch}
                onKeyDown={this.onKeyDownSearch}
                placeholder="Search"
                className="search-input"
              />
            )}
            <button
              type="button"
              testid="searchButton"
              className="search-button"
              onClick={this.onClickSearchButton}
              aria-label="Search"
            >
              <HiOutlineSearch className="search-icon" />
            </button>
            <Link to="/account">
              <img
                src="https://assets.ccbp.in/frontend/react-js/movies-app/avatar-img.png"
                alt="profile"
                className="profile-avatar"
              />
            </Link>
          </div>
        </div>
      </nav>
    )
  }
}

export default withRouter(Header)