// 함수 구현 (타입이 명시된 함수 3개)
// 3가지 기능을 수행하는 함수.
// 상영 시간 표시 / 상영 시간을 읽기 쉬운 형태로 변환
// 평균 평점 계산 / 리뷰 데이터를 기반으로 평균 평점 계산
// 등급 배지 처리 / 관람 등급에 맞는 배지 표시 처리
// 모든 함수의 매개변수와 반환 타입을 명시하세요.
// 함수 실행 결과를 실제 화면에 표시하세요.
// 함수명은 역할을 알 수 있도록 작성하세요.

import { movies } from "../data/movies";
import type { AgeRating } from "../types";

function displayRuntime() {
  const runTime: number[] = [];
  for (const m of movies) {
    runTime.push(m.runtime);
  }
  const timeFormat: string[] = [];
  for (let f of runTime) {
    let hours: number = Math.floor(f / 60);
    let min: number = Math.floor(f % 60);
    timeFormat.push(`${Math.round(hours)}시 ${Math.round(min)}분`);
  }
  console.log(runTime);
  console.log(timeFormat);
}

displayRuntime();

function meanScore() {
  const scores: number[] = [];
  for (let s of movies) {
    let total: number = 0;
    for (let i of s.review.scoreBymember) {
      total = total + i;
    }
    scores.push(total / s.review.scoreBymember.length);
  }
  console.log(scores);
}
meanScore();

function bedge() {
  const ageCategory: { name: string; color: string }[] = [];
  for (let c of movies) {
    if (c.agerating === "12세 이상") {
      ageCategory.push({ name: "12", color: "bg-yellow-500" });
    } else if (c.agerating === "15세 이상") {
      ageCategory.push({ name: "15", color: "bg-blue-500" });
    } else if (c.agerating === "청소년 관람불가") {
      ageCategory.push({ name: "청소년 관람불가", color: "bg-red-500" });
    } else if (c.agerating === "전체이용가") {
      ageCategory.push({ name: "전체 이용가", color: "bg-green-500" });
    }
  }
  console.log(ageCategory);
}
bedge();
