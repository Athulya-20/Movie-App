import {Component} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import {format} from 'date-fns'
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

class MovieItemDetails extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    movieDetails: null,
  }

  componentDidMount() {
    this.getMovieDetails()
  }

  componentDidUpdate(prevProps) {
    if (prevProps.match.params.id !== this.props.match.params.id) {
      this.getMovieDetails()
    }
  }

  getMovieDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {match} = this.props
    const {id} = match.params
    const jwtToken = Cookies.get('jwt_token')

    const response = await fetch(
      `https://apis.ccbp.in/movies-app/movies/${id}`,
      {
        headers: {Authorization: `Bearer ${jwtToken}`},
      },
    )

    if (response.ok) {
      const data = await response.json()
      const m = data.movie_details
      this.setState({
        apiStatus: apiStatusConstants.success,
        movieDetails: {
          id: m.id,
          title: m.title,
          overview: m.overview,
          adult: m.adult,
          backdropPath: m.backdrop_path,
          posterPath: m.poster_path,
          budget: m.budget,
          releaseDate: m.release_date,
          runtime: m.runtime,
          voteAverage: m.vote_average,
          voteCount: m.vote_count,
          genres: m.genres,
          spokenLanguages: m.spoken_languages,
          similarMovies: m.similar_movies.map(item => ({
            id: item.id,
            title: item.title,
            posterPath: item.poster_path,
          })),
        },
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  formatRuntime = minutes => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return `${hours}h ${mins}m`
  }

  renderDetails = () => {
    const {movieDetails} = this.state
    const {
      title,
      overview,
      adult,
      backdropPath,
      budget,
      releaseDate,
      runtime,
      voteAverage,
      voteCount,
      genres,
      spokenLanguages,
      similarMovies,
    } = movieDetails

    const formattedDate = releaseDate
      ? format(new Date(releaseDate), 'do MMMM yyyy')
      : ''

    return (
      <>
        <div
          className="details-hero"
          style={{backgroundImage: `url(${backdropPath})`}}
        >
          <div className="details-hero-overlay">
            <div className="details-hero-content">
              <h1 className="details-title">{title}</h1>
              <div className="meta-row">
                <p>{this.formatRuntime(runtime)}</p>
                <p className="censor-badge">{adult ? 'A' : 'U/A'}</p>
                <p>{releaseDate ? releaseDate.slice(0, 4) : ''}</p>
              </div>
              <p className="details-overview">{overview}</p>
              <button type="button" className="play-link">
                Play
              </button>
            </div>
          </div>
        </div>

        <div className="details-grid">
          <div>
            <h1 className="details-label">Genres</h1>
            <ul className="details-list">
              {genres.map(genre => (
                <li key={genre.id}>
                  <p>{genre.name}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h1 className="details-label">Audio Available</h1>
            <ul className="details-list">
              {spokenLanguages.map(lang => (
                <li key={lang.id}>
                  <p>{lang.english_name}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h1 className="details-label">Rating Count</h1>
            <p className="details-value">{voteCount}</p>
            <h1 className="details-label">Rating Average</h1>
            <p className="details-value">{voteAverage}</p>
          </div>
          <div>
            <h1 className="details-label">Budget</h1>
            <p className="details-value">{budget}</p>
            <h1 className="details-label">Release Date</h1>
            <p className="details-value">{formattedDate}</p>
          </div>
        </div>

        <section className="similar-section">
          <h1 className="similar-heading">More like this</h1>
          <div className="similar-grid">
            {similarMovies.map(movie => (
              <Link key={movie.id} to={`/movies/${movie.id}`}>
                <img
                  src={movie.posterPath}
                  alt={movie.title}
                  className="similar-img"
                />
              </Link>
            ))}
          </div>
        </section>
      </>
    )
  }

  render() {
    const {apiStatus} = this.state

    return (
      <div className="details-container">
        <Header />
        <main className="details-main">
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
                onClick={this.getMovieDetails}
              >
                Try Again
              </button>
            </div>
          )}
          {apiStatus === apiStatusConstants.success && this.renderDetails()}
        </main>
        <Footer />
      </div>
    )
  }
}

export default MovieItemDetails
