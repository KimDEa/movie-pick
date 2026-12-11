// 함수 구현 (타입이 명시된 함수 3개)
// 3가지 기능을 수행하는 함수.
// 상영 시간 표시 / 상영 시간을 읽기 쉬운 형태로 변환
// 평균 평점 계산 / 리뷰 데이터를 기반으로 평균 평점 계산
// 등급 배지 처리 / 관람 등급에 맞는 배지 표시 처리
// 모든 함수의 매개변수와 반환 타입을 명시하세요.
// 함수 실행 결과를 실제 화면에 표시하세요.
// 함수명은 역할을 알 수 있도록 작성하세요.

import type {
  Movie,
  AgeRating,
  Review,
  ageBedge,
  ShowStatus,
  statusBedge,
} from "../types";

export function getDisplayRuntime(runtime: number): string {
  return `${Math.floor(runtime / 60)}시간 ${runtime % 60}분`;
}

export function getMeanScore(scores: number[]): number {
  let total: number = 0;
  for (let i of scores) {
    total = total + i;
  }
  return total / scores.length;
}

export function getAgeBedge(rating: AgeRating): ageBedge {
  if (rating === "12세 이상") {
    return { name: "12", color: "bg-yellow-500" };
  } else if (rating === "15세 이상") {
    return { name: "15", color: "bg-blue-500" };
  } else if (rating === "청소년 관람불가") {
    return { name: "청소년 관람불가", color: "bg-red-500" };
  } else {
    return { name: "전체 이용가", color: "bg-green-500" };
  }
}

export function getStatusBedge(status: ShowStatus): statusBedge {
  if (status === "상영중") {
    return { name: "상영중", color: "bg-green-500" };
  } else if (status === "개봉예정") {
    return { name: "개봉예정", color: "bg-blue-500" };
  } else {
    return { name: "상영종료", color: "bg-red-500" };
  }
}
