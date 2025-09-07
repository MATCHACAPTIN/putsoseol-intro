import Header from './Header';
import Description from './Description';
import Writing from './Writing';
import Member from './Member';
import History from '../components/History';
import Opinion from './Opinion';
import ButtonSection from './ButtonSection';
import Footer from './Footer';
import LogoBanner from './LogoBanner';
import Modal from '../components/Modal.js';
// footer 랑 Header 는 헷갈린다.. 여기 있는 게 아닌 거 같은디
import MemberCard from '../components/MemberCard';
import deviceImg from '../assets/device.png';
import reply from '../assets/reply.png';
import logo_text from '../assets/logo_text.png';

const MainPage = () => {
  const elements = document.querySelectorAll('.fade-in');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  });

  elements.forEach((el) => observer.observe(el));

  return (
    <div>
      {/* <section className="header-section">
        <div>
          <Header />
        </div>
      </section> */}
      <Modal />
      <section>
        <div>
          <LogoBanner />
        </div>
      </section>

      <section>
        <div className="gradient-line-center"></div>
        <div className="intro-text">
          안녕하세요.<br></br> 설익은 청춘의 마음을 담은 뉴스레터, <br></br>풋소설 입니다.
        </div>
        <div className="gradient-line-center"></div>
      </section>

      {/* 초단편 소설을 씁니다 */}
      <section className="writing-section">
        <div className="deviceImg-box">
          <img src={deviceImg} alt="device-img" />
        </div>
        <div className="text-group-right">
          <div className="main-text">
            초단편 소설을 <br />
            쓰고 있어요
          </div>
          <div className="sub-text">
            매월 수요일, 토요일 정각에 메일함에 도착합니다. <br />
            각자의 장소에서 각자의 템포로 글을 읽어요. <br />잠 들기 전, 혹은 아침 지하철 안에서
          </div>
        </div>
      </section>

      {/* 작가를 소개합니다 */}
      <section className="member-section">
        <div className="text-group-right">
          <div className="main-text">
            작가를 <br />
            소개합니다
          </div>
          <div className="sub-text">
            20대 미등단 작가, <br />
            우정 · 허운 · 영서 · 예림 · 진희입니다.
            <br /> 취미로 글을 쓰고 있어요.
          </div>
        </div>

        <div className="slider">
          <MemberCard />
        </div>
      </section>

      <section className="history-section">
        <History />
      </section>

      <section className="reply-section">
        <img src={reply} alt="reply" />
        <div className="text-group-left">
          <div className="main-text">
            이야기를
            <br /> 들려주세요
          </div>
          <div className="sub-text">
            남겨주신 의견은 소중하게 읽고 있습니다. <br />
            자유롭게 의견 남겨주세요. <br />
            롤링페이퍼로 각 호마다 후기를 받고 있어요.
          </div>
        </div>
      </section>

      <section className="button-section fade-in">
        <button className="main-btn">구독하기</button>
        <button className="main-btn">지난 글 보기</button>
        <button className="main-btn">후기 남기러 가기</button>
      </section>

      <section className="footer">
        <img className="textlogo-section" src={logo_text} alt="textlogo" />
        <div className="footer-text-section">
          Email | putsoseol@naver.com &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Instagram | @putsoseol
        </div>
      </section>
      {/* <div>
        <LogoBanner />
      </div>
      <div>
        <Description />
      </div>
      <div>
        <Writing />
      </div>
      <div>
        <Member />
      </div>
      <div>
        <History />
      </div>
      <div>
        <Opinion />
      </div>
      <div>
        <ButtonSection />
      </div> */}
      <div>
        <Footer />
      </div>
    </div>
  );
};

export default MainPage;
