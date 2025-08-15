import { useSelector } from 'react-redux';
import { SearchParamInYoutube } from '../../Tools/SearchParamInYoutube';
import SkeletonVideo from '../Skeletons/SkeletonVideo';

function Video() {
  const { searchFilm } = useSelector((store) => store.movies);

  if (!searchFilm || searchFilm.status === 'loading') {
    return (
      <div className="video-wrapper">
        <SkeletonVideo />
      </div>
    );
  }

  const trailerUrl = searchFilm.film?.trailerUrl;

  if (!trailerUrl) {
    return <p>Trailer not available</p>;
  }

  const videoURL = SearchParamInYoutube(trailerUrl);

  return (
    <div className="video-wrapper">
      <iframe
        width="100%"
        height="700"
        src={`https://www.youtube.com/embed/${videoURL}`}
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      ></iframe>
    </div>
  );
}

export default Video;
