'use client'
import {useState,useEffect} from 'react'
const photos=['영어 원서 서가','개인 독서석','집중 듣기 공간','도서관 안쪽']
export default function Home(){
const [i,set]=useState(0)
const [paused,pause]=useState(false)
useEffect(()=>{
  if(paused) return
  const timer=setTimeout(()=>set((i+1)%photos.length),2000)
  return ()=>clearTimeout(timer)
},[i,paused])
return <><header><a href="#" className="logo"><svg width="42" viewBox="0 0 46 42" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 13Q13 12 23 20Q33 12 43 13V35Q32 34 23 40Q14 34 3 35ZM23 20V39"/><path fill="#d59837" stroke="none" d="M23 0Q24 8 31 9Q24 10 23 17Q22 10 15 9Q22 8 23 0"/></svg>해리포터 읽는 영어도서관</a><nav><a href="#method">독서 수업</a><a href="#space">공간 소개</a></nav><a className="cta" href="#contact">상담 문의　↗</a></header>
<main><section className="hero" style={{backgroundImage:'url(/'+[1,0,2,3][i]+'.webp)'}}>
<div><small>✦　 ENGLISH READING LIBRARY</small>
<h1>영어책을 펼치면<br/><em>다음 장이</em> 궁금해져요</h1>
<p>좋아하는 그림책부터 해리포터 원서까지,<br/>아이의 속도에 맞춰 함께 읽습니다.</p>
<a href="#method" className="cta">수업 살펴보기　 ↓</a></div>
<div className="controls"><button aria-label="이전 사진" onClick={()=>set((i+3)%4)}>←</button><button aria-label="다음 사진" onClick={()=>set((i+1)%4)}>→</button><button aria-label={paused?"자동 재생":"일시 정지"} onClick={()=>pause(!paused)}>{paused?"▶":"Ⅱ"}</button><span aria-live={paused?"polite":"off"}>0{i+1}　 /　04　 {photos[i]}</span></div></section>
<section id="method"><small>01　/　READING PROGRAM</small><h2>한 권을 읽는 세 가지 방법</h2>
<div className="grid">{[['내가 고른 책으로 시작해요','읽기 수준에 맞는 원서 중에서 아이가 좋아하는 주제의 책을 함께 고릅니다.'],['눈으로 읽고 귀로 들어요','헤드폰으로 이야기를 들으며 책 속 문장을 따라갑니다. 익숙해진 장면은 혼자 다시 읽어 봅니다.'],['내 말과 글로 옮겨요','기억에 남는 장면을 이야기하고, 책에서 만난 표현을 활용해 직접 문장을 씁니다.']].map(([title,body],j)=><article key={title}><img src={'/'+[1,2,3][j]+'.webp'} alt=""/><h3>{title}</h3><p>{body}</p></article>)}</div></section>
<section id="program">
<small>02　/　LEARNING PROCESS</small>
<h2>한눈에 보는 13단계 영어 독서 과정</h2>
<a href="/reading-program.png" target="_blank" rel="noopener">
<img loading="lazy" src="/reading-program.png" alt="영어 독서 13단계 순서도. SR 테스트, 계획 세우기, 듣기, 따라 읽기, 쓰기, 어휘, 받아쓰기, 빠르게 읽기, 책 이야기 나누기, AR 퀴즈, 북뱅크, 기사 읽기, 포인트"/>
<span>원본 이미지 크게 보기 ↗</span></a>
</section>
<section id="space"><small>03　/　OUR LIBRARY</small><h2>책을 고르고 머무는 공간</h2><img src="/0.webp" alt="원목 서가와 개인 독서석이 있는 도서관 전경"/></section>
</main><footer id="contact"><h2>우리 아이는 어떤 책부터 읽을까요?</h2><p>최근에 재미있게 읽은 책과 학년을 알려주세요.</p><a className="cta" href="tel:0515012128">전화 상담　051-501-2128　↗</a></footer></>}



