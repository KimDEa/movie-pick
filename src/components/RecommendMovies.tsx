import type { Movie } from "./types";
import { getDisplayRuntime } from "./utils/movie";

type Props = {
  movies: Movie[];
  setMovieId: (setMovieId: number) => void;
};

export default function changeMovieId({ movies, setMovieId }: Props) {
  return (
    <section className="px-60 py-20">
      <h2 className="text-xl font-bold py-2">함께 보면 좋은 영화</h2>
      <div className="flex gap-8 py-20 px-20">
        {movies.map((movie) => (
          <div>
            <button
              key={movie.id}
              onClick={() => setMovieId(movie.id)}
              className="px-5"
            >
              <img
                className="w-40 aspect-[2/3] object-cover rounded-2xl"
                src={movie.poster}
                alt={movie.name}
              />
              <div className="">
                <p className="font-bold">{movie.name}</p>
                <p>{`[${movie.genre}]`}</p>
                <p>{getDisplayRuntime(movie.runtime)}</p>
              </div>
            </button>
          </div>
        ))}
        ;
      </div>
    </section>
  );
}

//   <p>{`[${movie.genre}]`}</p>
//   <p>{getDisplayRuntime(movie.runtime)}</p>
