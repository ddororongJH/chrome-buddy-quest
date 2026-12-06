import { ArrowRight, BookOpen, ClipboardCheck, Keyboard, GraduationCap, ListChecks, MousePointer2, Play, RotateCcw, Star, UserRound } from "lucide-react";
import { QUESTS } from "@/types/quest";
import bloomWallpaper from "@/assets/windows11-bloom-light.jpg";
import "./StartScreen.css";

interface StartScreenProps {
  onStart: () => void;
  onLevelCheck?: () => void;
  onTyping?: () => void;
  hasProgress?: boolean;
  completedCount?: number;
  totalQuests?: number;
  currentQuestTitle?: string;
  onResume?: () => void;
  onFreePractice?: () => void;
  onTeacher?: () => void;
  onFreshStart?: () => void;
}

const StartScreen = ({
  onStart,
  onLevelCheck,
  onTyping,
  hasProgress,
  completedCount = 0,
  totalQuests,
  currentQuestTitle,
  onResume,
  onFreePractice,
  onTeacher,
  onFreshStart,
}: StartScreenProps) => {
  const total = totalQuests ?? QUESTS.length;
  const primaryLabel = hasProgress ? "이어서 하기" : "내 수준 확인하고 시작하기";
  const primaryHandler = hasProgress ? (onResume ?? onStart) : (onLevelCheck ?? onStart);
  const progress = total > 0 ? Math.min(100, Math.max(0, completedCount / total * 100)) : 0;

  return (
    <main className="windows-welcome" style={{ backgroundImage: `url(${bloomWallpaper})` }}>
      <section className="welcome-window" aria-labelledby="welcome-title">
        <header className="welcome-titlebar">
          <span className="welcome-brand">
            <span className="welcome-windows-mark" aria-hidden="true"><i /><i /><i /><i /></span>
            <span>Windows 11 <span className="welcome-brand-divider">|</span> 컴퓨터 실습</span>
          </span>
          <span className="welcome-version">26H2</span>
        </header>

        <div className="welcome-content">
          <div className="welcome-app-icon" aria-hidden="true">
            <span className="welcome-windows-mark"><i /><i /><i /><i /></span>
          </div>
          <p className="welcome-eyebrow">처음이어도 괜찮습니다</p>
          <h1 id="welcome-title">PC·AI 첫걸음</h1>
          <p className="welcome-description">마우스 클릭부터 인터넷, 단축키까지,<br className="welcome-mobile-break" /> 직접 해 보며 배웁니다.</p>

          <div className="welcome-facts" aria-label="학습 구성">
            <span><MousePointer2 size={15} aria-hidden="true" /> {total}개 실습</span>
            <span className="welcome-fact-divider" aria-hidden="true" />
            <span><Star size={15} aria-hidden="true" /> 내 속도로 진행</span>
          </div>

          {hasProgress && (
            <div className="welcome-progress">
              <div className="welcome-progress-heading"><span>나의 진도</span><strong>{completedCount}<span> / {total} 완료</span></strong></div>
              <div className="welcome-progress-track" role="progressbar" aria-label="완료한 실습" aria-valuemin={0} aria-valuemax={total} aria-valuenow={completedCount}><span style={{ width: `${progress}%` }} /></div>
              {currentQuestTitle && <p>다음 실습: {currentQuestTitle}</p>}
            </div>
          )}

          <nav className="welcome-actions" aria-label="학습 시작 방법">
            <button type="button" onClick={primaryHandler} className="welcome-primary">
              <Play size={18} aria-hidden="true" /><span>{primaryLabel}</span><ArrowRight size={18} aria-hidden="true" />
            </button>
            {hasProgress ? (
              <button type="button" onClick={onLevelCheck} className="welcome-secondary">
                <span className="welcome-action-icon"><ClipboardCheck size={21} aria-hidden="true" /></span>
                <span><strong>내 수준 다시 확인하기</strong><small>열두 문항으로 시작할 단계를 다시 정합니다</small></span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            ) : (
              <button type="button" onClick={onStart} className="welcome-secondary">
                <span className="welcome-action-icon"><MousePointer2 size={21} aria-hidden="true" /></span>
                <span><strong>1단계부터 차근차근 하기</strong><small>마우스 클릭부터 순서대로 배웁니다</small></span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            )}
            <button type="button" onClick={onFreePractice} className="welcome-secondary">
              <span className="welcome-action-icon"><ListChecks size={21} aria-hidden="true" /></span>
              <span><strong>원하는 실습 연습하기</strong><small>궁금한 기능을 자유롭게 고르세요</small></span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
            <button type="button" onClick={onTyping} className="welcome-secondary">
              <span className="welcome-action-icon"><Keyboard size={21} aria-hidden="true" /></span>
              <span><strong>한글 타자 연습</strong><small>문장이 점점 길어집니다. 최고 기록에 도전해 보세요</small></span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
            <button type="button" onClick={onTeacher} className="welcome-secondary">
              <span className="welcome-action-icon"><GraduationCap size={22} aria-hidden="true" /></span>
              <span><strong>강사와 함께 배우기</strong><small>오늘 배울 주제로 바로 시작합니다</small></span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </nav>

          {hasProgress && (
            <button type="button" onClick={onFreshStart} className="welcome-reset"><RotateCcw size={13} aria-hidden="true" /> 학습 기록 지우고 처음부터 시작하기</button>
          )}

          <details className="welcome-guidance">
            <summary>실습 범위와 사용 안내</summary>
            <p>Windows 11 26H2의 바탕화면·창·파일·빠른 설정을 연습하고, 한글·Microsoft 365 스타일의 엑셀·파워포인트·Edge 학습 화면에서 자료를 만듭니다. 프로그램 안의 실습 안내를 따라 완성해 보세요.</p>
            <p>컴퓨터 전체를 실행하는 운영체제는 아닙니다. Wi-Fi·볼륨·종료는 이 프로그램 안에서 연습하며, 실제 컴퓨터 설정은 바뀌지 않습니다. 한글·엑셀·파워포인트의 모든 기능이나 전용 파일 형식을 지원하지는 않습니다.</p>
            <p>학습 기록과 연습 문서는 현재 브라우저에 저장됩니다. 여러 사람이 같은 기기를 쓰면 시작 전에 기록을 확인해 주세요. 실제 비밀번호나 개인정보는 입력하지 않습니다.</p>
          </details>
        </div>

        <footer className="welcome-footer">
          <span className="welcome-profile"><span><UserRound size={16} aria-hidden="true" /></span>PC·AI 실습 교실</span>
          <a href={`${import.meta.env.BASE_URL}guide.html`} target="_blank" rel="noopener noreferrer"><BookOpen size={15} aria-hidden="true" /> 강사용 실습 안내<span className="sr-only"> 열기 (새 창)</span></a>
        </footer>
      </section>
      <p className="welcome-caption">한 번에 한 주제씩, 내 속도에 맞춰 진행하세요.</p>
    </main>
  );
};

export default StartScreen;
