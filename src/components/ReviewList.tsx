import type { Movie } from "./types";
import { getMeanScore } from "./utils/movie";

type Props = {
  movie: Movie;
};

export default function getReview({ movie }: Props) {
  const meanScoreColor = getMeanScore(movie.review.scoreBymember);
  let color: string = "";
  if (meanScoreColor < 3.5) {
    color = "text-yellow-300";
  } else if (meanScoreColor < 7.5) {
    color = "text-green-500";
  } else {
    color = "text-red-500";
  }
  return (
    <section className="px-60 py-20">
      <div className="flex gap-2">
        <h2 className="text-xl font-bold py-2">관객 리뷰</h2>
        <p className={`${color}`}>
          {getMeanScore(movie.review.scoreBymember).toFixed(1)}
        </p>
      </div>
      <div>
        <ul className="list-disc px-6">
          {movie.review.reviewBysns.map((name) => (
            <li className="p-4 rounded-2xl text-xl mt-2 px-3 py-3 text-black">
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
