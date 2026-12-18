import './style.css'

const url = 'https://hpreading.com/'
const name = '해리포터 읽는 영어도서관'
const title = name + ' | 부산 영어 원서 읽기'
const description = '부산 해리포터 읽는 영어도서관에서 그림책부터 해리포터 원서까지 아이의 관심과 수준에 맞춰 읽습니다. 듣기와 읽기, 말하기와 글쓰기를 연결하는 독서 수업과 학습 공간을 소개합니다.'
const image = url + '0.webp'
export const metadata = {
  metadataBase: new URL(url),
  title, description,
  alternates: { canonical: url },
  robots: { index: true, follow: true },
  openGraph: { type: 'website', locale: 'ko_KR', siteName: name, title, description, url, images: [{url: image, alt: name + ' 내부 전경'}] },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.NAVER_SITE_VERIFICATION ? {'naver-site-verification': process.env.NAVER_SITE_VERIFICATION} : {}
  }
}
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {'@type': 'EducationalOrganization', '@id': url+'#organization', name, url, description, image, telephone: '+82-51-501-2128', areaServed: '부산광역시'},
    {'@type': 'WebSite', name, url, inLanguage: 'ko-KR', publisher: {'@id': url+'#organization'}}
  ]
}
export default function Layout({children}) {
  return <html lang="ko"><body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
    {children}
  </body></html>
}
