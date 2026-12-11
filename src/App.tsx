// 컴포넌트 분리 (컴포넌트 5개 이상 조립)

import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import Synopsis from "./components/Synopsis";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
// import RecommendMovies from "./components/RecommendMovies";
import { movies } from "./components/data/movies";
import { useState } from "react";
import type { Movie } from "./components/types";

export default function App() {
  const [movieId, setMovieId] = useState(3);
  let matchedId: Movie = movies[0];
  for (let i of movies) {
    if (i.id === movieId) {
      matchedId = i;
    }
  }

  return (
    <div className="min-h-screen bg-gray-300">
      <Header />
      <MovieInfo movie={matchedId} />
      <Synopsis movie={matchedId} />
      <CastList movie={matchedId} />
      <ReviewList movie={matchedId} />
    </div>
  );
}
