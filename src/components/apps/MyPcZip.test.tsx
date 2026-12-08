import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import MyPcWindow from "./MyPcWindow";
import { loadPracticeFiles } from "@/lib/browserPractice";
import { isZip, readZip } from "@/lib/practiceZip";
import type { LearningEvent } from "@/features/quests/questEvents";

const { emit } = vi.hoisted(() => ({ emit: vi.fn((_event: unknown) => "ignore") }));
vi.mock("@/features/quests/useQuestEngine", () => ({ useQuestEmit: () => emit }));
vi.mock("./WindowFrame", () => ({ default: ({ children, title }: { children: React.ReactNode; title: string }) => <div><h1>{title}</h1>{children}</div> }));

beforeEach(() => { cleanup(); localStorage.clear(); emit.mockClear(); });
afterEach(() => { cleanup(); });

const list = () => within(screen.getByRole("listbox", { name: "파일과 폴더" }));
const events = (type: string) => emit.mock.calls.map(c => c[0] as LearningEvent).filter(e => e.type === type);

describe("ZIP practice", () => {
  it("compresses two selected files into one zip and keeps the originals", () => {
    render(<MyPcWindow onClose={() => {}} currentQuestType="zip-compress" />);
    const a = list().getByRole("option", { name: /01_업무 메모/ });
    const b = list().getByRole("option", { name: /02_업무 메모/ });
    fireEvent.click(a);
    fireEvent.click(b, { ctrlKey: true });
    fireEvent.contextMenu(b);
    fireEvent.click(screen.getByRole("button", { name: "ZIP 파일로 압축" }));
    const zip = loadPracticeFiles().find(f => isZip(f) && !f.deleted)!;
    expect(zip.parent).toBe("documents");
    expect(readZip(zip).map(e => e.name).sort()).toEqual(["01_업무 메모.txt", "02_업무 메모.txt"]);
    expect(loadPracticeFiles().filter(f => /0[12]_업무 메모/.test(f.name) && !isZip(f))).toHaveLength(2);
    expect(events("ZIP_CREATED").at(-1)).toMatchObject({ count: 2 });
  });

  it("extracts the received zip into a new folder and opens it", () => {
    render(<MyPcWindow onClose={() => {}} currentQuestType="zip-extract" />);
    const zip = list().getByRole("option", { name: /받은 공문 첨부\.zip/ });
    fireEvent.click(zip);
    fireEvent.contextMenu(zip);
    fireEvent.click(screen.getByRole("button", { name: "모두 압축 풀기…" }));
    fireEvent.click(screen.getByRole("button", { name: "압축 풀기" }));
    expect(screen.getByRole("heading", { name: "받은 공문 첨부" })).toBeInTheDocument();
    expect(list().getByRole("option", { name: /1\. 안내 공문\.txt/ })).toBeInTheDocument();
    expect(events("ZIP_EXTRACTED")).toHaveLength(1);
  });
});
