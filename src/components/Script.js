import AudioPlayer from 'react-h5-audio-player';
import 'react-h5-audio-player/lib/styles.css';
import '../styles/Script.css';

const Script = ({ audio, author, script, title, date, number, words, desc }) => {
  return (
    <div>
      <div className="date-section">
        {number}회 ({date})
      </div>
      <div className="audio-section">
        <AudioPlayer autoPlay src={audio} loop="true" showJumpControls="false" hasDefaultKeyBindings="false" />
        {/* hasDefaultKeyBindings 이거 왜 안되냐고 */}
      </div>
      <div className="script-section">
        <div className="subject">8월호 주제 ⟪피서⟫</div>
        <div className="title-8">{title}</div>
        <div className="author-8">{author}</div>
        <div className="script-8">{script}</div>
        <div className="words-section">
          <div className="author-main">{author}작가의 말</div>
          <div className="author-sub">{words}</div>
        </div>
        <div className="">
          * 설익은 청춘의 마음을 담은 소설레터 <br />* 매주 수요일, 토요일 자정에 소설 한 편을 발송해드립니다.
        </div>
      </div>
    </div>
  );
};

export default Script;
