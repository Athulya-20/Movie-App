import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

import Header from '../Header'
import Footer from '../Footer'
import SlickCarousel from '../SlickCarousel'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class Home extends Component {
  state = {
    trendingStatus: apiStatusConstants.initial,
    trendingMovies: [],
    originalsStatus: apiStatusConstants.initial,
    originalsMovies: [],
    heroMovie: null,
  }

  componentDidMount() {
    this.getTrendingMovies()
    this.getOriginalsMovies()
  }

  formatMovie = movie => ({
    id: movie.id,
    title: movie.title,
    overview: movie.overview,
    backdropPath: movie.backdrop_path,
    posterPath: movie.poster_path,
  })

  getTrendingMovies = async () => {
    this.setState({trendingStatus: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const response = await fetch(
      'https://apis.ccbp.in/movies-app/trending-movies',
      {
        headers: {Authorization: `Bearer ${jwtToken}`},
      },
    )
    if (response.ok) {
      const data = await response.json()
      this.setState({
        trendingMovies: data.results.map(this.formatMovie),
        trendingStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({trendingStatus: apiStatusConstants.failure})
    }
  }

  getOriginalsMovies = async () => {
    this.setState({originalsStatus: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const response = await fetch(
      'https://apis.ccbp.in/movies-app/originals',
      {
        headers: {Authorization: `Bearer ${jwtToken}`},
      },
    )
    if (response.ok) {
      const data = await response.json()
      const formatted = data.results.map(this.formatMovie)
      const randomIndex = Math.floor(Math.random() * formatted.length)
      this.setState({
        originalsMovies: formatted,
        heroMovie: formatted[randomIndex],
        originalsStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({originalsStatus: apiStatusConstants.failure})
    }
  }

  renderLoader = () => (
    <div className="loader-container" testid="loader">
      <Loader type="TailSpin" color="#D81F26" height={50} width={50} />
    </div>
  )

  renderFailureView = onRetry => (
    <div className="failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/movies-app/failure-img.png"
        alt="failure view"
        className="failure-img"
      />
      <p className="failure-text">Something went wrong. Please try again</p>
      <button type="button" className="retry-btn" onClick={onRetry}>
        Try Again
      </button>
    </div>
  )

  renderHeroSection = () => {
    const {originalsStatus, heroMovie} = this.state
    switch (originalsStatus) {
      case apiStatusConstants.inProgress:
        return this.renderLoader()
      case apiStatusConstants.failure:
        return this.renderFailureView(this.getOriginalsMovies)
      case apiStatusConstants.success:
        if (!heroMovie) return null
        return (
          <div
            className="hero-banner"
            style={{backgroundImage: `url(${heroMovie.backdropPath})`}}
          >
            <div className="hero-overlay">
              <div className="hero-content">
                <h1 className="hero-title">{heroMovie.title}</h1>
                <p className="hero-overview">{heroMovie.overview}</p>
                <button type="button" className="play-link">
                  Play
                </button>
              </div>
            </div>
          </div>
        )
      default:
        return null
    }
  }

  renderSection = (title, status, movies, onRetry) => {
    switch (status) {
      case apiStatusConstants.inProgress:
        return (
          <section className="movies-section">
            <h1 className="section-heading">{title}</h1>
            {this.renderLoader()}
          </section>
        )
      case apiStatusConstants.failure:
        return (
          <section className="movies-section">
            <h1 className="section-heading">{title}</h1>
            {this.renderFailureView(onRetry)}
          </section>
        )
      case apiStatusConstants.success:
        return (
          <section className="movies-section">
            <h1 className="section-heading">{title}</h1>
            <SlickCarousel movies={movies} />
          </section>
        )
      default:
        return null
    }
  }

  render() {
    const {trendingStatus, trendingMovies, originalsStatus, originalsMovies} =
      this.state

    return (
      <div className="home-container">
        <Header />
        {this.renderHeroSection()}
        {this.renderSection(
          'Trending Now',
          trendingStatus,
          trendingMovies,
          this.getTrendingMovies,
        )}
        {this.renderSection(
          'Originals',
          originalsStatus,
          originalsMovies,
          this.getOriginalsMovies,
        )}
        <Footer />
      </div>
    )
  }
}

export default Home