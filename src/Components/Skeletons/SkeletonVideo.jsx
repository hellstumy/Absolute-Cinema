import ContentLoader from 'react-content-loader';

const SkeletonVideo = (props) => (
  <ContentLoader
    speed={2}
    width={966}
    height={704}
    viewBox="0 0 966 704"
    backgroundColor="#878787"
    foregroundColor="#c2c2c2"
    {...props}
  >
    <rect x="0" y="0" rx="10" ry="10" width="966" height="704" />
  </ContentLoader>
);

export default SkeletonVideo;
