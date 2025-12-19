import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { LessonsHero } from "@/components/lessons/lessons-hero"
import { LessonsIntro } from "@/components/lessons/lessons-intro"
import { LessonsBespoke } from "@/components/lessons/lessons-bespoke"
import { LessonsHowItWorks } from "@/components/lessons/lessons-how-it-works"
import { LessonsPricing } from "@/components/lessons/lessons-pricing"
import { LessonsArtist } from "@/components/lessons/lessons-artist"

export default function MakeupLessonsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <LessonsHero />
      <LessonsIntro />
      <LessonsBespoke />
      <LessonsHowItWorks />
      <LessonsPricing />
      <LessonsArtist />
      <Footer />
    </main>
  )
}
