import {Component} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

import Header from '../Header'
import Footer from '../Footer'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class Search extends Component {
  state = {
    searchText: '',
    apiStatus: apiStatusConstants.initial,
    movies: [],
  }

  fetchSearchMovies = async searchText => {
    const trimmed = searchText.trim()
    this.setState({searchText: trimmed, apiStatus: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')

    const response = await fetch(
      `https://apis.ccbp.in/movies-app/movies-search?search=${encodeURIComponent(
        trimmed,
      )}`,
      {
        headers: {Authorization: `Bearer ${jwtToken}`},
      },
    )

    if (response.ok) {
      const data = await response.json()
      const formatted = data.results.map(movie => ({
        id: movie.id,
        title: movie.title,
        posterPath: movie.poster_path,
      }))
      this.setState({
        movies: formatted,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderSuccessView = () => {
    const {movies, searchText} = this.state

    if (movies.length === 0) {
      return (
        <div className="no-movies-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/movies-app/no-movies-img.png"
            alt="no movies"
            className="no-movies-img"
          />
          <p className="no-movies-text">
            Your search for {searchText} did not find any matches.
          </p>
        </div>
      )
    }

    return (
      <div className="search-results-grid">
        {movies.map(movie => (
          <Link key={movie.id} to={`/movies/${movie.id}`}>
            <img
              src={movie.posterPath}
              alt={movie.title}
              className="search-movie-img"
            />
          </Link>
        ))}
      </div>
    )
  }

  render() {
    const {apiStatus, searchText} = this.state

    return (
      <div className="search-route-container">
        <Header
          isSearchRoute
          searchText={searchText}
          onSearchMovies={this.fetchSearchMovies}
        />
        <main className="search-content">
          {apiStatus === apiStatusConstants.inProgress && (
            <div className="loader-container" testid="loader">
              <Loader type="TailSpin" color="#D81F26" height={50} width={50} />
            </div>
          )}
          {apiStatus === apiStatusConstants.failure && (
            <div className="failure-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/movies-app/failure-img.png"
                alt="failure view"
                className="failure-img"
              />
              <p className="failure-text">
                Something went wrong. Please try again
              </p>
              <button
                type="button"
                className="retry-btn"
                onClick={() => this.fetchSearchMovies(searchText)}
              >
                Try Again
              </button>
            </div>
          )}
          {apiStatus === apiStatusConstants.success && this.renderSuccessView()}
        </main>
        <Footer />
      </div>
    )
  }
}

export default Search