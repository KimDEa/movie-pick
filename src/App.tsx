// 컴포넌트 분리 (컴포넌트 5개 이상 조립)

import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import Synopsis from "./components/Synopsis";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
import { movies } from "./components/data/movies";
import RecommendMovies from "./components/RecommendMovies";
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
      {/* JSX 태그. 이렇게 부르면 App의 자식이 된다. (JSX태그를 쓰려면 임포트를 해야한다.) */}
      <Synopsis movie={matchedId} />
      <CastList movie={matchedId} />
      <ReviewList movie={matchedId} />
      <RecommendMovies setMovieId={setMovieId} movies={movies} />
    </div>
  );
}
