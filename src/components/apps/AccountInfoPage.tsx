import { useState } from "react";
import { ExternalLink } from "lucide-react";

export const PROFILE_KEY = "win-practice-profile";
export const AVATARS = ["🙂", "🌷", "🐻", "⛰️"] as const;
export type PracticeProfile = { name: string; avatar: string };
const DEFAULT_PROFILE: PracticeProfile = { name: "탐험대원", avatar: "" };

export function loadProfile(): PracticeProfile {
  try {
    const raw = JSON.parse(localStorage.getItem(PROFILE_KEY) || "{}");
    const name = typeof raw.name === "string" && raw.name.trim() ? raw.name.trim().slice(0, 20) : DEFAULT_PROFILE.name;
    const avatar = AVATARS.includes(raw.avatar) ? raw.avatar : "";
    return { name, avatar };
  } catch { return { ...DEFAULT_PROFILE }; }
}

interface AccountInfoPageProps {
  profile: PracticeProfile;
  onProfile: (next: PracticeProfile, field: "name" | "photo") => void;
  onAccountChecked: (joined: boolean) => void;
}

const SIGNUP_STEPS = [
  "이메일 주소를 입력합니다. 쓰던 개인 메일을 그대로 써도 되고, '새 이메일 주소 만들기' 로 outlook.com 주소를 새로 만들 수도 있습니다.",
  "암호를 정합니다. 다른 사이트와 같은 암호는 쓰지 않습니다.",
  "이름, 나라, 생년월일을 입력합니다.",
  "입력한 메일로 온 확인 코드(숫자)를 넣고, 사람인지 확인하는 간단한 문제를 풉니다.",
];

const AccountInfoPage = ({ profile, onProfile, onAccountChecked }: AccountInfoPageProps) => {
  const [draft, setDraft] = useState(profile.name);
  const [answer, setAnswer] = useState("");
  const [saved, setSaved] = useState("");
  const saveName = () => {
    const name = draft.trim().slice(0, 20);
    if (!name) { setSaved("이름을 한 글자 이상 입력하세요."); return; }
    onProfile({ ...profile, name }, "name");
    setSaved(`표시 이름을 「${name}」 (으)로 바꿨습니다.`);
  };

  return <>
    <div className="ws-device">
      <span className="ws-avatar" style={{ width: 72, height: 72, fontSize: 36 }} aria-label="현재 프로필 사진">{profile.avatar || "👤"}</span>
      <div><h2>{profile.name}</h2><p>로컬 연습 계정 · 관리자</p></div>
    </div>

    <h2>프로필 사진 바꾸기</h2>
    <div className="ws-card ws-stack" style={{ alignItems: "flex-start", gap: 10 }}>
      <p className="ws-muted" style={{ marginTop: 0 }}>실제 Windows 에서는 '파일 찾아보기' 로 내 사진을 고르거나 '카메라 열기' 로 찍습니다. 여기서는 아래 그림 가운데 하나를 고르세요.</p>
      <div className="ws-inline" role="radiogroup" aria-label="프로필 사진">
        {AVATARS.map(a => (
          <button key={a} type="button" role="radio" aria-checked={profile.avatar === a} aria-label={`프로필 사진 ${a}`} onClick={() => { onProfile({ ...profile, avatar: a }, "photo"); setSaved("프로필 사진을 바꿨습니다. 왼쪽 위와 잠금 화면에도 같은 사진이 보입니다."); }}
            className="ws-button" style={{ width: 56, height: 56, outline: profile.avatar === a ? "3px solid var(--ws-accent)" : undefined }}><span aria-hidden="true" style={{ fontSize: 28, lineHeight: 1 }}>{a}</span></button>
        ))}
      </div>
    </div>

    <h2>표시 이름 바꾸기</h2>
    <form className="ws-card ws-inline" onSubmit={e => { e.preventDefault(); saveName(); }}>
      <label className="ws-card-copy"><strong>표시 이름</strong><input aria-label="표시 이름" value={draft} maxLength={20} onChange={e => setDraft(e.target.value)} style={{ marginTop: 6, width: "100%", maxWidth: 240, padding: "6px 8px", border: "1px solid var(--ws-line)", borderRadius: 4, background: "var(--ws-bg)", color: "var(--ws-text)" }} /></label>
      <button type="submit" className="ws-button ws-primary">저장</button>
    </form>
    {saved && <p role="status" className="ws-message"><span>{saved}</span></p>}

    <h2>Microsoft 계정</h2>
    <div className="ws-card ws-stack" style={{ alignItems: "stretch", gap: 10 }}>
      <p style={{ margin: 0, fontSize: ".86em", lineHeight: 1.7 }}>Microsoft 계정이 있으면 Windows 로그인, OneDrive, Outlook, Microsoft 365(Word·Excel 온라인)를 한 계정으로 씁니다. 새 컴퓨터로 바꿔도 설정과 파일을 이어서 쓸 수 있습니다.</p>
      <ol style={{ margin: 0, paddingLeft: 22, listStyle: "decimal", fontSize: ".82em", lineHeight: 1.8 }}>{SIGNUP_STEPS.map(s => <li key={s}>{s}</li>)}</ol>
      <p className="ws-security-note" style={{ margin: 0 }}><span><strong>기관 메일 주의:</strong> 학교·교육청 메일로 가입하기 전에 기관 방침을 먼저 확인하세요. 이 연습 화면에는 실제 암호를 입력하지 않습니다.</span></p>
      <a className="ws-button ws-primary" style={{ alignSelf: "flex-start" }} href="https://signup.live.com/" target="_blank" rel="noopener noreferrer"><ExternalLink size={15} aria-hidden="true" />Microsoft 계정 만들기 (새 창)</a>
      <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
        <legend style={{ fontSize: ".86em", fontWeight: 600, marginBottom: 6 }}>가입을 마쳤나요?</legend>
        {([["done", "가입을 마쳤습니다"], ["already", "이미 계정이 있습니다"], ["later", "나중에 하겠습니다"]] as const).map(([id, label]) => (
          <label key={id} className="ws-inline" style={{ fontSize: ".84em", margin: "4px 0" }}>
            <input type="radio" name="ms-account" checked={answer === id} onChange={() => { setAnswer(id); onAccountChecked(id !== "later"); }} />{label}
          </label>
        ))}
      </fieldset>
    </div>
  </>;
};

export default AccountInfoPage;
