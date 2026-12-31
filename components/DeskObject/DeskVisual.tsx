import type { DeskObjectConfig } from "@/data/deskObjects";

export function DeskVisual({ kind }: { kind: DeskObjectConfig["kind"] }) {
  switch (kind) {
    case "lamp":
      return (
        <div className="relative h-full w-full">
          <div className="absolute top-[8%] left-[18%] h-[38%] w-[58%] -rotate-[18deg] rounded-b-[40px] rounded-t-[14px] border border-[#d8cfc8] bg-[linear-gradient(180deg,#efe7df_0%,#d8cdc3_100%)]" />
          <div className="absolute top-[36%] left-[48%] h-[34%] w-[7%] rotate-[18deg] rounded-full bg-[#d6ccc3]" />
          <div className="absolute bottom-[16%] left-[38%] h-[34%] w-[7%] -rotate-[10deg] rounded-full bg-[#cfc3b8]" />
          <div className="absolute bottom-[8%] left-[24%] h-[10%] w-[44%] rounded-full bg-[#ddd2c8]" />
          <div className="absolute top-[18%] left-[28%] h-[10%] w-[10%] rounded-full bg-[#fff8ee]/70" />
        </div>
      );
    case "plant":
      return (
        <div className="relative h-full w-full">
          <div className="absolute bottom-[10%] left-[28%] h-[34%] w-[44%] rounded-b-[18px] rounded-t-[8px] bg-[linear-gradient(180deg,#e7ddd3_0%,#cfc2b7_100%)]" />
          <div className="absolute bottom-[40%] left-[24%] h-[8%] w-[52%] rounded-full bg-[#d8cdc2]" />
          <div className="absolute bottom-[42%] left-[16%] h-[30%] w-[28%] -rotate-[35deg] rounded-[100%_0_100%_0] bg-[#6ea86a]" />
          <div className="absolute bottom-[48%] left-[34%] h-[38%] w-[24%] -rotate-[8deg] rounded-[100%_0_100%_0] bg-[#7fbc78]" />
          <div className="absolute bottom-[45%] left-[52%] h-[34%] w-[26%] rotate-[28deg] rounded-[0_100%_0_100%] bg-[#5f985d]" />
          <div className="absolute bottom-[56%] left-[44%] h-[28%] w-[18%] rotate-[10deg] rounded-[100%_0_100%_0] bg-[#8fca86]" />
          <div className="absolute top-[8%] left-[56%] h-[24%] w-[18%] rotate-[35deg] rounded-[100%_0_100%_0] bg-[#74ad6d]" />
        </div>
      );
    case "sticky":
      return (
        <div className="relative h-full w-full rotate-[-2deg] rounded-[4px] bg-[linear-gradient(180deg,#f3ead8_0%,#eadfca_100%)] p-4 text-[#6b4f57] paper-shadow">
          <div className="absolute -top-2 left-[38%] h-5 w-10 rotate-[2deg] bg-[#f3d9ea]/80" />
          <p className="font-hand text-[22px] leading-7 italic">Dream</p>
          <p className="font-hand text-[22px] leading-7 italic">Create</p>
          <p className="font-hand text-[22px] leading-7 italic">Innovate <span className="text-[#c98bea]">♡</span></p>
        </div>
      );
    case "frame":
      return (
        <div className="relative h-full w-full rounded-[6px] border-[10px] border-[#d8c6a8] bg-[#caa96a] p-2 paper-shadow">
          <div className="relative h-full w-full overflow-hidden rounded-[2px] bg-[linear-gradient(180deg,#35558f_0%,#5f79a8_35%,#d4b26a_70%,#7a8d58_100%)]">
            <div className="absolute top-[18%] left-[48%] h-10 w-10 rounded-full bg-[#f2df9a] shadow-[0_0_30px_rgba(242,223,154,0.9)]" />
            <div className="absolute bottom-[18%] left-0 h-[45%] w-full rounded-t-[100%] bg-[#263d2a]/70" />
            <div className="absolute top-[10%] left-[10%] text-[#f5e8b8]">✦</div>
            <div className="absolute top-[24%] right-[16%] text-[#f5e8b8]">✧</div>
            <div className="absolute bottom-3 left-3 rounded bg-black/20 px-2 py-1 text-[9px] tracking-wide text-[#f3ead8]">ART PLACEHOLDER</div>
          </div>
        </div>
      );
    case "headphones":
      return (
        <div className="relative h-full w-full">
          <div className="absolute top-[8%] left-[14%] h-[62%] w-[72%] rounded-t-full border-[18px] border-[#cfa0e8] border-b-transparent" />
          <div className="absolute top-[10%] left-[18%] h-[56%] w-[64%] rounded-t-full border-[6px] border-[#e8d4f4]/50 border-b-transparent" />
          <div className="absolute bottom-[14%] left-[8%] h-[38%] w-[28%] rounded-[30px] bg-[linear-gradient(180deg,#d8b4ec_0%,#b988d8_100%)]" />
          <div className="absolute right-[8%] bottom-[14%] h-[38%] w-[28%] rounded-[30px] bg-[linear-gradient(180deg,#d8b4ec_0%,#b988d8_100%)]" />
          <div className="absolute bottom-[20%] left-[14%] h-[26%] w-[16%] rounded-[20px] bg-[#e7c9f5]" />
          <div className="absolute right-[14%] bottom-[20%] h-[26%] w-[16%] rounded-[20px] bg-[#e7c9f5]" />
        </div>
      );
    case "sketchbook":
      return (
        <div className="relative h-full w-full">
          <div className="absolute inset-[8%] rotate-[-2deg] rounded-[8px] bg-[#d9d0c7] paper-shadow" />
          <div className="absolute inset-[8%] left-[10%] rotate-[2deg] rounded-[8px] bg-[#f4eee8] p-4 paper-shadow">
            <div className="mx-auto mt-2 h-[72%] w-[78%] rounded-[4px] border border-[#d8cdc4] bg-[linear-gradient(180deg,#fbf8f5,#efe7df)] p-3">
              <div className="mx-auto mt-2 h-16 w-14 rounded-t-full border-2 border-[#8d8080]" />
              <div className="mx-auto mt-1 h-10 w-20 rounded-t-[30px] border-2 border-[#8d8080]" />
              <p className="mt-3 text-center font-hand text-lg text-[#8f7f84]">art placeholder</p>
            </div>
          </div>
          <div className="absolute right-[12%] bottom-[2%] h-[52%] w-[4%] rotate-[24deg] rounded-full bg-[#d8b07a]" />
          <div className="absolute right-[10%] bottom-[44%] h-[10%] w-[4%] rotate-[24deg] bg-[#f0d7bf]" />
        </div>
      );
    case "book":
      return (
        <div className="relative h-full w-full rounded-[6px] bg-[linear-gradient(180deg,#8d4fae_0%,#6d358f_100%)] p-4 text-[#f2e3fb] paper-shadow">
          <div className="absolute top-0 left-3 h-full w-2 bg-black/10" />
          <p className="mt-5 text-center text-[18px] font-semibold tracking-[0.18em]">DESIGN</p>
          <p className="mt-4 text-center font-hand text-4xl italic">Think</p>
          <p className="mt-4 text-center text-[18px] font-semibold tracking-[0.18em]">CREATE</p>
          <div className="mx-auto mt-4 h-px w-10 bg-[#e7c8f6]/70" />
        </div>
      );
    case "monitor":
      return (
        <div className="relative h-full w-full">
          <div className="absolute top-[4%] left-[6%] h-[72%] w-[88%] rounded-[18px] border border-[#d8d0c8] bg-[linear-gradient(180deg,#efe8e0_0%,#d7cdc2_100%)] p-3 paper-shadow">
            <div className="flex h-full w-full flex-col items-center justify-center rounded-[10px] border border-[#8a7a88] bg-[radial-gradient(circle_at_50%_35%,#3f3440_0%,#1f191c_75%)] px-4 text-center">
              <p className="font-hand text-3xl italic text-[#f2eaf0]">Good Ideas</p>
              <p className="font-hand text-3xl italic text-[#f2eaf0]">Loading... <span className="text-[#d9b0f1]">♡</span></p>
            </div>
          </div>
          <div className="absolute bottom-[10%] left-[40%] h-[10%] w-[20%] rounded-b-[8px] bg-[#d2c8be]" />
          <div className="absolute bottom-[4%] left-[30%] h-[8%] w-[40%] rounded-full bg-[#ddd3c9]" />
        </div>
      );
    case "polaroid":
      return (
        <div className="relative h-full w-full rotate-[-2deg] bg-[#f7f3ef] p-3 pb-5 paper-shadow">
          <div className="relative h-[72%] w-full overflow-hidden bg-[linear-gradient(180deg,#cfc8ba_0%,#a69f95_100%)]">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(90,83,78,0.2),rgba(255,255,255,0.15))]" />
            <div className="absolute bottom-4 left-4 h-16 w-28 border border-[#efe8df]/70 bg-[#8a837d]/50" />
            <div className="absolute top-4 right-4 h-20 w-14 border border-[#efe8df]/60 bg-[#9a928a]/40" />
            <div className="absolute inset-x-0 bottom-0 h-10 bg-[#7b746d]/50" />
            <p className="absolute top-3 left-3 rounded bg-[#211a19]/25 px-2 py-1 text-[9px] tracking-[0.2em] text-[#f5f0ee]">PROJECT PLACEHOLDER</p>
          </div>
          <p className="mt-3 text-center font-hand text-2xl italic text-[#5a4b50]">TS Architecture</p>
          <p className="text-center font-hand text-xl italic text-[#8a6a7c]">Design</p>
        </div>
      );
    case "stamps":
      return (
        <div className="relative h-full w-full">
          <div className="absolute top-[8%] left-[4%] h-[72%] w-[42%] rotate-[-8deg] rounded-[4px] border border-[#d8bfd8] bg-[#f0ddeb] p-2 paper-shadow">
            <div className="flex h-full items-center justify-center rounded-[2px] bg-[#f7edf5] text-3xl text-[#d08ab3]">✿</div>
          </div>
          <div className="absolute top-[18%] right-[4%] h-[72%] w-[42%] rotate-[10deg] rounded-[4px] border border-[#d8bfd8] bg-[#efe0ee] p-2 paper-shadow">
            <div className="flex h-full items-center justify-center rounded-[2px] bg-[#f8f2f7] text-3xl text-[#cf8fb8]">◌</div>
          </div>
        </div>
      );
    case "camera":
      return (
        <div className="relative h-full w-full">
          <div className="absolute inset-x-[6%] top-[18%] h-[62%] rounded-[18px] border border-[#eadfda] bg-[linear-gradient(180deg,#fbf6f2_0%,#eadfd8_100%)] paper-shadow">
            <div className="absolute top-[18%] left-[10%] h-[46%] w-[24%] rounded-[10px] bg-[#f1a8b9]/60" />
            <div className="absolute top-[18%] left-[38%] h-[52%] w-[30%] rounded-full border-[8px] border-[#d8cfca] bg-[radial-gradient(circle_at_35%_35%,#8c9aa8,#34414f_70%)]" />
            <div className="absolute top-[12%] right-[12%] h-[12%] w-[14%] rounded-[4px] bg-[#3d3335]" />
            <div className="absolute bottom-[-10%] left-[18%] h-[16%] w-[55%] rounded-full bg-[#8a6a58]" />
          </div>
        </div>
      );
    case "croissant":
      return (
        <div className="relative h-full w-full">
          <div className="absolute bottom-[8%] left-[5%] h-[42%] w-[90%] rounded-full bg-[#f0e8e0] paper-shadow" />
          <div className="absolute bottom-[22%] left-[12%] h-[44%] w-[76%] rounded-[60%_60%_40%_40%] bg-[linear-gradient(180deg,#e8c27a_0%,#cf9950_100%)]" />
          <div className="absolute bottom-[34%] left-[24%] h-[18%] w-[52%] rounded-full border-t-2 border-[#b77f3f]/40" />
          <div className="absolute bottom-[30%] left-[30%] h-[18%] w-[40%] rounded-full border-t-2 border-[#b77f3f]/35" />
        </div>
      );
    case "coffee":
      return (
        <div className="relative h-full w-full">
          <div className="absolute bottom-[6%] left-[8%] h-[24%] w-[84%] rounded-full bg-[#cdb79a] paper-shadow" />
          <div className="absolute bottom-[16%] left-[18%] h-[52%] w-[56%] rounded-b-[28px] rounded-t-[8px] bg-[linear-gradient(180deg,#f6f1ec_0%,#ddd2c9_100%)]" />
          <div className="absolute right-[10%] bottom-[28%] h-[22%] w-[16%] rounded-r-full border-[5px] border-[#ddd2c9]" />
          <div className="absolute bottom-[56%] left-[28%] h-[18%] w-[36%] rounded-full bg-[radial-gradient(circle_at_35%_35%,#d7b08b,#8b5a3c_75%)]" />
        </div>
      );
    case "journal":
      return (
        <div className="relative h-full w-full rounded-[10px] bg-[linear-gradient(180deg,#8a5a43_0%,#6f432f_100%)] p-5 paper-shadow">
          <div className="absolute top-0 right-7 h-full w-3 bg-[#d8c5a6]/70" />
          <div className="absolute top-4 left-4 h-[calc(100%-2rem)] w-[calc(100%-2rem)] rounded-[6px] border border-[#d8c5a6]/35" />
          <p className="mt-8 text-center font-hand text-4xl italic leading-9 text-[#f1e4ce]">Bigger</p>
          <p className="mt-2 text-center font-hand text-4xl italic leading-9 text-[#f1e4ce]">Dreams <span className="text-[#f0d4ea]">♡</span></p>
        </div>
      );
    case "scrap":
      return <div className="h-full w-full rotate-[10deg] bg-[linear-gradient(180deg,#f1e8dc,#ddd0bf)] paper-shadow [clip-path:polygon(0_0,100%_10%,88%_100%,12%_88%)]" />;
    default:
      return null;
  }
}
