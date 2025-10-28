function MovieCard({ movie }) {
  const openTrailer = () => {
    const query = encodeURIComponent(movie.Title);
    const fmoviesUrl = `https://ww4.fmovies.co/search/${query}`;
    window.open(fmoviesUrl, "_blank");
  };

  return (
    <div
      onClick={openTrailer}
      className="bg-white shadow rounded-lg p-3 text-center transition-transform transform hover:scale-105 cursor-pointer"
    >
      <img
        src={
          movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/150"
        }
        alt={movie.Title}
        className="w-full h-64 object-cover rounded-md"
      />
      <h2 className="font-bold mt-2 text-lg">{movie.Title}</h2>
      <p className="text-sm text-gray-600">{movie.Year}</p>
    </div>
  );
}

export default MovieCard;
