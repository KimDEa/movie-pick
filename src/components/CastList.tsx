import type { Movie } from "./types";
import { movies } from "./data/movies";

type Props = {
  movie: Movie;
};

export default function getCastList({ movie }: Props) {
  return (
    <section className="px-60 py-20">
      <h2 className="text-xl font-bold py-2">출연진</h2>
      <div className="flex flex-wrap px-5 gap-4">
        {movie.castMember.cast.map((name) => (
          <div className="text-xl mt-4 px-5 py-3 text-shadow-lg text-yellow-600">
            {name}
          </div>
        ))}
      </div>
    </section>
  );
}
