// 타입 설계 (Union3개, 객체 타입 3개)

// Union(Genre(영화 장르), AgeRating(영화 관람 등급), ShowStatus(영화 상영 상태))
// 객체(Movie(영화 정보), CastMember(출연진 정보), Review(관람객 리뷰 정보))

// Union 타입.
export type Genre =
  | "액션"
  | "코미디"
  | "로맨스"
  | "다큐멘터리"
  | "SF"
  | "드라마"
  | "범죄"
  | "가족"
  | "모험";
export type AgeRating =
  | "12세 이상"
  | "15세 이상"
  | "청소년 관람불가"
  | "전체이용가";
export type ShowStatus = "상영중" | "개봉예정" | "상영종료";

// 객체 타입.
export type Movie = {
  id: number;
  name: string;
  genre: Genre[];
  castMember: CastMember;
  agerating: AgeRating;
  showstatus: ShowStatus;
  runtime: number;
  releaseMonth: number;
  releaseDay: number;
  releaseYear: number;
  review: Review;
  poster: string;
};

export type CastMember = {
  cast: string[];
  director: string;
};

export type Review = {
  scoreBymember: number[];
  reviewBysns: string[];
};

export type ageBedge = {
  name: string;
  color: string;
};

export type statusBedge = {
  name: string;
  color: string;
};

export type plotsType = {
  movieId: string[];
  plot: string[];
};
