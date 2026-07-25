import { BottomNav } from '@/components/spotvibe/bottom-nav'
import { SpotCard } from '@/components/spotvibe/spot-card'
import { TopBar } from '@/components/spotvibe/top-bar'
import { VibesSheet } from '@/components/spotvibe/vibes-sheet'

export default function Page() {
  return (
    <main className="flex h-dvh items-center justify-center overflow-hidden bg-black p-0 sm:p-6">
      {/* iPhone 15 Pro frame */}
      <div className="relative flex h-dvh w-full max-w-[430px] flex-col overflow-hidden bg-[#09090B] sm:h-[932px] sm:rounded-[3rem] sm:border-8 sm:border-black sm:shadow-2xl">
        {/* ambient neon glows */}
        <div className="pointer-events-none absolute -left-20 top-10 size-64 rounded-full bg-neon-violet/25 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 bottom-32 size-64 rounded-full bg-neon-pink/20 blur-3xl" />

        <TopBar />

        {/* full-bleed focused spot card */}
        <div className="relative z-10 flex-1 px-3 pb-32 pt-[4.75rem]">
          <SpotCard />
        </div>

        <VibesSheet />
        <BottomNav />
      </div>
    </main>
  )
}
