// 페이지 상단 영역

// Header.tsx	            페이지 상단 영역
// MovieInfo.tsx	        영화 포스터 및 기본 정보
// Synopsis.tsx	            줄거리
// CastList.tsx	            출연진
// ReviewList.tsx	        리뷰 및 평점
// RecommendedMovies.tsx	추천 영화

import movieInfo from "./MovieInfo";
import getCastList from "./CastList";

export default function Header() {
  return (
    <header className="px-1 py-1 flex justify-between items-center">
      <h1 className="text-4xl font-bold text-yellow-500 p-3 ml-9">
        MOVIE PICK!
      </h1>
      <nav className="flex gap-6 mr-20 text-black text-1.5xl">
        <a href="">소개</a>
        <a href="">출연진</a>
        <a href="">리뷰</a>
      </nav>
    </header>
  );
}
