// 영화 포스터 및 기본 정보
// MovieInfo.tsx	        영화 포스터 및 기본 정보

import { movies } from "./data/movies";
import type { ageBedge, Movie, statusBedge } from "./types";
import {
  getAgeBedge,
  getDisplayRuntime,
  getMeanScore,
  getStatusBedge,
} from "./utils/movie";

type Props = {
  movie: Movie;
};

export default function movieInfo({ movie }: Props) {
  console.log(movie);
  const bedgeName = getAgeBedge(movie.agerating).name;
  const bedgeColor = getAgeBedge(movie.agerating).color;
  const meanScoreColor = getMeanScore(movie.review.scoreBymember);
  let color: string = "";
  if (meanScoreColor < 3.5) {
    color = "bg-yellow-300";
  } else if (meanScoreColor < 7.5) {
    color = "bg-green-500";
  } else {
    color = "bg-red-500";
  }
  return (
    <section className="flex gap-8 px-70 py-30">
      <img src={movie.poster} alt={movie.name} className="w-106" />
      <div className="flex flex-col gap-5 justify-baseline">
        <div className="flex gap-3 px-3">
          <p className={`${bedgeColor} w-fit px-2 py-1 rounded-md text-sm`}>
            {bedgeName}
          </p>
          <p
            className={`${getStatusBedge(movie.showstatus).color} w-fit px-2 py-1 rounded-md text-sm`}
          >
            {getStatusBedge(movie.showstatus).name}
          </p>
        </div>
        <p className="text-6xl py-2">{movie.name}</p>
        <div className="flex gap-3">
          <p>{movie.releaseYear}</p>
          <p>{`[${movie.genre}]`}</p>
          <p>{getDisplayRuntime(movie.runtime)}</p>
        </div>
        <p className="flex gap-2">
          감독 <p className="font-bold">{movie.castMember.director}</p>
        </p>
        <div className="flex flex-wrap items-center">
          <p className="mr-2 text-2xl">🎬</p>
          <p>
            <p className={`${color} rounded-2xl px-1 py-1`}>
              {getMeanScore(movie.review.scoreBymember).toFixed(1)}
            </p>
          </p>
        </div>
      </div>
    </section>
  );
}
