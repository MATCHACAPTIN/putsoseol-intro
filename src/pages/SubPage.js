import beach from '../assets/beach.jpeg';
import h_wj from '../assets/h_wj.png';
import h_hw from '../assets/h_hw.png';
import h_ys from '../assets/h_ys.png';
import h_yl from '../assets/h_yl.png';
import h_jh from '../assets/h_jh.png';
import '../styles/Sub.css';
import Script from '../components/Script.js';
import AText from '../components/Book/AText.js';
import BText from '../components/Book/BText.js';
import CText from '../components/Book/CText.js';
import DText from '../components/Book/DText.js';
import EText from '../components/Book/EText.js';
import FText from '../components/Book/FText.js';

import woojung from '../audio/woojung.wav';
import yeji from '../audio/yeji.wav';
import youngseo from '../audio/youngseo.wav';
import dawon from '../audio/dawon.wav';
import yelim from '../audio/yelim.wav';
import jinhee from '../audio/jinhee.wav';

import { useState } from 'react';
import ScrollToTop from '../components/ScrollToTop.js';

const SubPage = () => {
  const [activeButton, setActiveButton] = useState(null);

  const btnImg = [h_wj, h_hw, h_ys, h_ys, h_yl, h_jh];
  const contents = [
    <Script
      author="우정"
      date="2024. 08. 07."
      title="그 해의 여름"
      script={<AText />}
      audio={woojung}
      number="37"
      words="언젠가는 너도 아무렇지 않게 바다를 볼 수 있을 거야."
      desc="※ 음악 속 대사가 끝난 후 소설을 읽어주세요 :) 홍상수 - '밤의 해변에서 혼자' 중"
    />,
    <Script
      author="허운"
      date="2024. 08. 10."
      title="얼짱귀신 한풀이 대작전"
      script={<BText />}
      audio={yeji}
      number="38"
      words="끝까지 읽어주셔서 고맙습니다."
    />,
    <Script
      author="영서"
      date="2024. 08. 14."
      title="보통의 저녁"
      script={<CText />}
      audio={woojung}
      number="39"
      words="슬아야, 슬. 아프지 마."
    />,
    <Script
      author="다원"
      date="2024. 08. 17."
      title="피서 선언"
      script={<DText />}
      audio={dawon}
      number="40"
      words="제 경험담은 아닙니다만,"
    />,
    <Script
      author="예림"
      date="2024. 08. 21."
      title="그리 운 바다"
      script={<EText />}
      audio={yelim}
      number="41"
      words="시간이 약이라는 말을 이제는 믿어요"
    />,

    <Script
      author="진희"
      date="2024. 08. 24."
      title="겨울에서 만난 여름"
      script={<FText />}
      audio={woojung}
      number="42"
      words="저는 여름파"
    />,
  ];
  return (
    <div>
      <ScrollToTop />
      이것은 서브페이지!.
      <div className="main-banner">
        <img src={beach} alt="바다사진" />
        <div className="main-banner-text">
          <div className="number7">제7호</div>
          <div className="main-title">피서</div>
          <div className="sub-title">음악과 함께합니다</div>
        </div>
      </div>
      {/* <div className="member-btn-section">
        <button className="member-name-btn">
          <img src={h_wj} alt="하이라이트 우정" />
        </button>
        <button className="member-name-btn">
          {' '}
          <img src={h_hw} alt="하이라이트 허운" />
        </button>
        <button className="member-name-btn">
          {' '}
          <img src={h_ys} alt="하이라이트 다원" />
        </button>
        <button className="member-name-btn">
          {' '}
          <img src={h_ys} alt="하이라이트 영서" />
        </button>
        <button className="member-name-btn">
          {' '}
          <img src={h_yl} alt="하이라이트 예림" />
        </button>
        <button className="member-name-btn">
          <img src={h_jh} alt="하이라이트 진희" />
        </button>
      </div> */}
      {/* 제목, 작가, 한마디, 날짜, n호 */}
      <section className="member-btn-section">
        <div className="member-name-btn">
          {contents.map((_, index) => (
            <button key={index} onClick={() => setActiveButton(index)}>
              <img src={btnImg[index]} alt={`버튼 ${index + 1}`} />
            </button>
          ))}
        </div>

        <div className="content-section">{activeButton !== null ? contents[activeButton] : '버튼 클릭해주어'}</div>
      </section>
      <section className="button-section">
        <div>후기 남기기</div>
      </section>
      <div>푸터</div>
    </div>
  );
};

export default SubPage;
