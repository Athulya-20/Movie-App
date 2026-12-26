import {Link} from 'react-router-dom'
import Slider from 'react-slick'
import './index.css'

const settings = {
  dots: false,
  infinite: false,
  speed: 500,
  slidesToShow: 4,
  slidesToScroll: 1,
  responsive: [
    {breakpoint: 1024, settings: {slidesToShow: 3, slidesToScroll: 1}},
    {breakpoint: 600, settings: {slidesToShow: 2, slidesToScroll: 1}},
  ],
}

const SlickCarousel = ({movies}) => (
  <div className="slick-container">
    <Slider {...settings}>
      {movies.map(movie => (
        <Link key={movie.id} to={`/movies/${movie.id}`} className="slick-item">
          <img
            src={movie.posterPath}
            alt={movie.title}
            className="carousel-movie-img"
          />
        </Link>
      ))}
    </Slider>
  </div>
)

export default SlickCarousel