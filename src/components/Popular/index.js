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

class Popular extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    popularMovies: [],
  }

  componentDidMount() {
    this.getPopularMovies()
  }

  getPopularMovies = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const response = await fetch(
      'https://apis.ccbp.in/movies-app/popular-movies',
      {
        headers: {Authorization: `Bearer ${jwtToken}`},
      },
    )

    if (response.ok) {
      const data = await response.json()
      const formattedMovies = data.results.map(movie => ({
        id: movie.id,
        title: movie.title,
        posterPath: movie.poster_path,
      }))
      this.setState({
        popularMovies: formattedMovies,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderSuccessView = () => {
    const {popularMovies} = this.state

    return (
      <div className="popular-movies-grid">
        {popularMovies.map(movie => (
          <Link key={movie.id} to={`/movies/${movie.id}`}>
            <img
              src={movie.posterPath}
              alt={movie.title}
              className="popular-movie-img"
            />
          </Link>
        ))}
      </div>
    )
  }

  render() {
    const {apiStatus} = this.state

    return (
      <div className="popular-container">
        <Header />
        <main className="popular-content">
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
                onClick={this.getPopularMovies}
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

export default Popular