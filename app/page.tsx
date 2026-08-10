import { Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function HoldingPage() {
  return (
    <div className="h-dvh w-screen bg-gradient-to-br from-brand-cream to-brand-yellow/20 font-roboto overflow-hidden relative">
      {/* 80s Style Background Elements - 6x6 Grid Distribution */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Row 1 (top) - 0% height */}
        <div className="absolute top-[0%] left-[0%] w-20 h-20 md:w-40 md:h-40 transform rotate-[35deg] drop-shadow-lg">
          <Image
            src="/images/80s-pink-circle.png"
            alt=""
            width={160}
            height={160}
            className="w-full h-full object-contain"
          />
        </div>

        <div className="absolute top-[0%] left-[40%] w-24 h-12 md:w-48 md:h-24 transform rotate-[65deg] drop-shadow-lg">
          <Image
            src="/images/80s-yellow-arch.png"
            alt=""
            width={192}
            height={96}
            className="w-full h-full object-contain"
          />
        </div>

        <div className="absolute top-[0%] left-[80%] w-22 h-22 md:w-44 md:h-44 transform rotate-[-25deg] drop-shadow-lg">
          <Image
            src="/images/80s-orange-semicircle.png"
            alt=""
            width={176}
            height={176}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Row 2 - 20% height */}
        <div className="absolute top-[20%] left-[20%] w-20 h-10 md:w-40 md:h-20 transform rotate-[80deg] drop-shadow-lg">
          <Image
            src="/images/80s-pink-wave.png"
            alt=""
            width={160}
            height={80}
            className="w-full h-full object-contain"
          />
        </div>

        <div className="absolute top-[20%] left-[60%] w-22 h-22 md:w-44 md:h-44 transform rotate-[-45deg] drop-shadow-lg">
          <Image
            src="/images/80s-circle-triangle.png"
            alt=""
            width={176}
            height={176}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Row 3 - 40% height (avoid center where white box is) */}
        <div className="absolute top-[40%] left-[0%] w-24 h-12 md:w-48 md:h-24 transform rotate-[70deg] drop-shadow-lg">
          <Image
            src="/images/80s-yellow-zigzag.png"
            alt=""
            width={192}
            height={96}
            className="w-full h-full object-contain"
          />
        </div>

        <div className="absolute top-[40%] left-[80%] w-20 h-20 md:w-40 md:h-40 transform rotate-[-55deg] drop-shadow-lg">
          <Image
            src="/images/80s-orange-semicircle.png"
            alt=""
            width={160}
            height={160}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Row 4 - 60% height (avoid center where white box is) */}
        <div className="absolute top-[60%] left-[0%] w-22 h-11 md:w-44 md:h-22 transform rotate-[40deg] drop-shadow-lg">
          <Image
            src="/images/80s-pink-circle.png"
            alt=""
            width={176}
            height={88}
            className="w-full h-full object-contain"
          />
        </div>

        <div className="absolute top-[60%] left-[80%] w-24 h-12 md:w-48 md:h-24 transform rotate-[15deg] drop-shadow-lg">
          <Image
            src="/images/80s-yellow-arch.png"
            alt=""
            width={192}
            height={96}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Row 5 - 80% height */}
        <div className="absolute top-[80%] left-[20%] w-20 h-20 md:w-40 md:h-40 transform rotate-[-35deg] drop-shadow-lg">
          <Image
            src="/images/80s-circle-triangle.png"
            alt=""
            width={160}
            height={160}
            className="w-full h-full object-contain"
          />
        </div>

        <div className="absolute top-[80%] left-[60%] w-22 h-11 md:w-44 md:h-22 transform rotate-[85deg] drop-shadow-lg">
          <Image
            src="/images/80s-pink-wave.png"
            alt=""
            width={176}
            height={88}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Row 6 (bottom) - 100% height */}
        <div className="absolute top-[100%] left-[0%] w-24 h-12 md:w-48 md:h-24 transform rotate-[-45deg] drop-shadow-lg">
          <Image
            src="/images/80s-yellow-zigzag.png"
            alt=""
            width={192}
            height={96}
            className="w-full h-full object-contain"
          />
        </div>

        <div className="absolute top-[100%] left-[40%] w-20 h-20 md:w-40 md:h-40 transform rotate-[25deg] drop-shadow-lg">
          <Image
            src="/images/80s-orange-semicircle.png"
            alt=""
            width={160}
            height={160}
            className="w-full h-full object-contain"
          />
        </div>

        <div className="absolute top-[100%] left-[80%] w-22 h-22 md:w-44 md:h-44 transform rotate-[-15deg] drop-shadow-lg">
          <Image
            src="/images/80s-pink-circle.png"
            alt=""
            width={176}
            height={176}
            className="w-full h-full object-contain"
          />
        </div>
      </div>

      {/* Static Ticker Tape - Behind content, near bottom */}
      <div className="absolute inset-0 pointer-events-none z-5">
        <div className="absolute bottom-1/4 -left-32 w-[calc(100%+16rem)] h-12 md:h-16 transform rotate-[12deg] overflow-hidden bg-brand-purple-light border-y-4 border-black shadow-lg">
          <div className="animate-scroll-left-continuous flex items-center whitespace-nowrap text-black font-lucidity-condensed uppercase text-base md:text-lg font-bold py-3 md:py-4 h-full">
            {Array.from({ length: 50 }).map((_, i) => (
              <span key={i} className="flex items-center">
                <span>Let's get intentional</span>
                <span className="mx-2">
                  <Star className="w-3 h-3 md:w-4 md:h-4 fill-current" />
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content - White Box with proper margins and centering */}
      <main className="h-dvh w-screen flex items-center justify-center px-8 md:px-8 relative z-20">
        <div className="bg-white border-4 border-black p-4 md:p-8 lg:p-12 max-w-5xl w-full text-center relative shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] mx-auto">
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-black mb-4 md:mb-6 leading-[1.1] font-lucidity-condensed uppercase tracking-wider text-black">
            Hi, this is a bit awkward...
          </h1>

          <p className="text-base md:text-lg lg:text-xl text-black mb-6 md:mb-8 leading-relaxed font-normal max-w-4xl mx-auto tracking-wide">
            I'm busy updating my website and will be back online shortly. In the meantime, you can reach me on{" "}
            <a
              href="mailto:rachel@rachel.coach"
              className="text-brand-pink hover:text-brand-green font-semibold no-underline transition-all duration-300 hover:drop-shadow-sm tracking-normal"
            >
              rachel@rachel.coach
            </a>{" "}
            or book a 30 minute initial chat here.
          </p>

          <div className="flex justify-center items-center">
            <Button
              asChild
              className="bg-brand-green hover:bg-brand-pink text-black px-6 md:px-8 lg:px-12 py-3 md:py-4 lg:py-6 rounded-none font-black text-sm md:text-base lg:text-lg shadow-[4px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all duration-300 transform hover:scale-105 border-4 border-black font-roboto uppercase tracking-widest"
            >
              <a href="https://calendly.com/rachel_coach/chemistry-call">Book a Chat</a>
            </Button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="absolute bottom-2 left-0 right-0 text-left pl-4 md:pl-6 py-2 text-black font-bold relative z-10">
        <p className="text-xs md:text-sm font-bold drop-shadow-sm tracking-wide">© 2024 Rachel Dawson Coaching</p>
      </footer>
    </div>
  )
}
