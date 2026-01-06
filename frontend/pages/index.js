// pages/index.js
import LetterGlitch from "../components/LetterGlitch";
import Dock from "../components/Dock";
import TextPressure from "../components/TextPressure";
import SplitText from "../components/SplitText";
import Image from "next/image";
import { toast } from "react-hot-toast";

import {
  VscBook,
  VscGraph,
  VscServer,
  VscCommentDiscussion,
} from "react-icons/vsc";

const items = [
  {
    icon: <VscBook size={64} />,
    label: "Who We Are",
    onClick: () => toast("Coming soon!"),
  },
  {
    icon: (
      <Image
        src="/quantnest_logo.png"
        alt="QuantNest"
        width={96}
        height={96}
        style={{ filter: "brightness(0) invert(1)" }}
      />
    ),
    label: "QuantNest",
    href: "/quantnest",
  },
  ,
  {
    icon: <VscServer size={64} />,
    label: "Business API",
    onClick: () => toast("Coming soon!"),
  },
  {
    icon: <VscCommentDiscussion size={64} />,
    label: "Contact Us",
    onClick: () => toast("Reach us at hello@navumetrics.com"),
  },
];

export default function HomePage() {
  return (
    <>
      <section className="h-screen relative">
        <div className="relative h-screen bg-black overflow-hidden">
          {/* Glitch Background */}
          <LetterGlitch
            glitchSpeed={0}
            centerVignette={true}
            outerVignette={false}
            smooth={true}
          />
          {/* Center text */}
          <div className="absolute inset-0 flex items-center justify-center text-center space-y-8 -translate-y-18">
            <div style={{ position: "relative" }}>
              <div className="flex justify-center -translate-y-30">
                <Image
                  src="/logo.png"
                  alt="NAVuMetrics logo"
                  width={330}
                  height={330}
                  className="object-contain"
                  priority
                />
              </div>
              <div className="bg-black/60 px-6 py-3 rounded-xl inline-block leading-relaxed -mt-32">
                <TextPressure
                  text="NAVuMetrics"
                  flex={true}
                  alpha={false}
                  stroke={false}
                  width={true}
                  weight={true}
                  italic={true}
                  textColor="#ffffff"
                  strokeColor="#c90f0fff"
                  minFontSize={180}
                />{" "}
              </div>
              <div className="mt-8">
                <div className="bg-black/80 px-6 py-4 rounded-xl inline-block leading-relaxed">
                  <SplitText
                    text="Stock Market Insights, Redfined."
                    className="text-white text-5xl font-light text-center leading-normal align-baseline"
                    splitType="chars" // options: "chars" | "words" | "lines"
                    delay={50} // ms between animations
                    duration={0.6}
                    ease="power3.out"
                    from={{ opacity: 0, y: 40 }}
                    to={{ opacity: 1, y: 0 }}
                    threshold={0.1}
                    rootMargin="-100px"
                    textAlign="center"
                  />
                </div>
              </div>
              <div className="mt-10">
                <div className="bg-black/80 px-6 py-4 rounded-xl inline-block leading-relaxed">
                  <SplitText
                    text="Analytics dashboard • Actionable trades • Enterprise-grade API"
                    className="text-white text-3xl font-light text-center leading-normal align-baseline"
                    splitType="words" // options: "chars" | "words" | "lines"
                    delay={175} // ms between animations
                    duration={0.6}
                    ease="power3.out"
                    from={{ opacity: 0, y: 40 }}
                    to={{ opacity: 1, y: 0 }}
                    threshold={0.1}
                    rootMargin="-100px"
                    textAlign="center"
                  />
                </div>
              </div>
            </div>
          </div>
          {/* Fixed Dock at bottom */}
          <div className="fixed bottom-4 left-0 right-0 flex justify-center z-50">
            <Dock
              items={items}
              panelHeight={200}
              baseItemSize={175}
              magnification={225}
            />
          </div>
        </div>
      </section>
    </>
  );
}
