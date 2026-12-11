// Synopsis.tsx	            줄거리

import type { plotsType } from "./types";
import type { Movie } from "./types";
import { plots } from "./data/synopsisData";
import { movies } from "./data/movies";

type Props = {
  movie: Movie;
};

export default function getPlots({ movie }: Props) {
  let matched: string = "";
  for (let p of plots) {
    if (movie.id === p.movieId) {
      matched = p.plot;
    }
  }
  return (
    <section>
      <div className="px-60">
        <h2 className="text-xl font-bold py-2">줄거리</h2>
        <p className="text-xl mt-2">{matched}</p>
      </div>
    </section>
  );
}
