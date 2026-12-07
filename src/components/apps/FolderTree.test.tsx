import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import MyPcWindow from "./MyPcWindow";
import { FILES_KEY, defaultFiles } from "@/lib/browserPractice";
import { validateEvent } from "@/features/quests/questValidators";
import type { LearningEvent } from "@/features/quests/questEvents";

const { emit } = vi.hoisted(() => ({ emit: vi.fn((_event: unknown) => "ignore") }));
vi.mock("@/features/quests/useQuestEngine", () => ({ useQuestEmit: () => emit }));
vi.mock("./WindowFrame", () => ({ default: ({ children, title }: { children: React.ReactNode; title: string }) => <div><h1>{title}</h1>{children}</div> }));

beforeEach(() => { cleanup(); localStorage.clear(); emit.mockClear(); });
afterEach(() => { cleanup(); });

const tree = () => within(screen.getByRole("tree", { name: "폴더 트리" }));
const visits = () => emit.mock.calls.map(c => c[0] as LearningEvent).filter(e => e.type === "FOLDER_VISITED");

describe("folder tree", () => {
  it("shows the path from the drive down to the documents folder", () => {
    render(<MyPcWindow onClose={() => {}} />);
    fireEvent.click(tree().getByLabelText("로컬 디스크 (C:) 펼치기"));
    fireEvent.click(tree().getByLabelText("사용자 (Users) 펼치기"));
    fireEvent.click(tree().getByLabelText("사용자 펼치기"));
    expect(tree().getByText("문서")).toBeInTheDocument();
    expect(tree().getByText(".claude")).toBeInTheDocument();
  });

  it("counts a tree click on 문서 as entering from the user folder", () => {
    render(<MyPcWindow onClose={() => {}} />);
    fireEvent.click(screen.getByRole("button", { name: "문서" }));
    expect(screen.getByRole("heading", { name: "문서" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "다운로드" }));
    fireEvent.click(tree().getByText("문서"));
    const last = visits().at(-1)!;
    expect(last).toMatchObject({ location: "documents", from: "c-userhome" });
    expect(validateEvent("folder-documents", last)).toBe("pass");
  });

  it("expands to the current folder and lists folders the learner made, but not deleted ones", () => {
    localStorage.setItem(FILES_KEY, JSON.stringify([...defaultFiles,
      { id: "mine", name: "우리반 자료", kind: "folder", parent: "documents", modified: 1 },
      { id: "gone", name: "지운 폴더", kind: "folder", parent: "documents", modified: 1, deleted: true },
    ]));
    render(<MyPcWindow onClose={() => {}} />);
    fireEvent.click(screen.getByRole("button", { name: "문서" }));
    expect(tree().getByText("우리반 자료")).toBeInTheDocument();
    expect(tree().queryByText("지운 폴더")).toBeNull();
  });
});
