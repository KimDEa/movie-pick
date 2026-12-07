// 데이터 구성 (영화 4편 데이터)

import type { Movie } from "../types";

export const movie1: Movie[] = [
  {
    id: 1,
    name: "인셉션",
    genre: ["액션", "SF", "범죄"],
    castMember: {
      cast: ["레오나르도 디카프리오", "조셉 고든레빗"],
      director: "크리스토퍼 놀란",
    },
    agerating: "12세 이상",
    showstatus: "상영종료",
    runtime: 128,
    releaseMonth: 7,
    releaseDay: 21,
    releaseYear: 2010,
    review: {
      scoreBymember: [8.9, 9.7, 8.8, 9.4],
      reviewBysns: [
        "this is really good movie",
        "i watched third times in a row, this is so good",
      ],
    },
  },
];

export const movie2: Movie[] = [
  {
    id: 2,
    name: "나홀로집에",
    genre: ["코미디", "가족"],
    castMember: {
      cast: ["맥컬리 컬킨", "조 페시", "다니엘 스턴"],
      director: "크리스 콜럼버스",
    },
    agerating: "전체이용가",
    showstatus: "상영종료",
    runtime: 105,
    releaseMonth: 7,
    releaseDay: 6,
    releaseYear: 1990,
    review: {
      scoreBymember: [8.6, 9.3, 7.8, 9.5],
      reviewBysns: [
        "this is really good movie",
        "i watched third times in a row, this is so good",
      ],
    },
  },
];

export const movie3: Movie[] = [
  {
    id: 3,
    name: "쇼생크 탈출",
    genre: ["드라마", "범죄"],
    castMember: {
      cast: ["팀 로빈스", "모건 프리먼"],
      director: "프랭크 다라본트",
    },
    agerating: "15세 이상",
    showstatus: "상영종료",
    runtime: 142,
    releaseMonth: 1,
    releaseDay: 28,
    releaseYear: 1994,
    review: {
      scoreBymember: [9.8, 8.7, 8.5, 7.6],
      reviewBysns: [
        "this is really good movie",
        "i watched third times in a row, this is so good",
      ],
    },
  },
];

export const movie4: Movie[] = [
  {
    id: 4,
    name: "인터스텔라",
    genre: ["모험", "SF", "드라마"],
    castMember: {
      cast: ["매튜 매커너히", "앤 해서웨이", "마이클 케인"],
      director: "크리스토퍼 놀란",
    },
    agerating: "12세 이상",
    showstatus: "상영종료",
    runtime: 169,
    releaseMonth: 11,
    releaseDay: 6,
    releaseYear: 2014,
    review: {
      scoreBymember: [9.9, 9.7, 8.7, 8.3],
      reviewBysns: [
        "this is really good movie",
        "i watched third times in a row, this is so good",
      ],
    },
  },
];
