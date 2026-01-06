"use client";

import Plasma from "../components/Plasma";
import TextPressure from "../components/TextPressure";
import SplitText from "../components/SplitText";
import Image from "next/image";
import { useState, useRef, useMemo } from "react";
import { toast } from "react-hot-toast";

export default function QuantNest() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid email");
      return;
    }

    toast.success("Thanks for signing up!");
    setEmail("");
  };

  // Memoize the SplitText components to prevent re-renders on state changes
  const comingSoonText = useMemo(
    () => (
      <SplitText
        text="Coming Soon"
        className="text-white text-5xl font-light leading-normal"
        splitType="words"
        delay={50}
        duration={0.6}
        ease="power3.out"
        from={{ opacity: 0, y: 40 }}
        to={{ opacity: 1, y: 0 }}
        threshold={0.1}
        rootMargin="-100px"
      />
    ),
    []
  );

  const signUpText = useMemo(
    () => (
      <SplitText
        text="Sign up to be the first to hear about it"
        className="text-gray-300 text-2xl font-light leading-normal"
        splitType="words"
        delay={75}
        duration={0.6}
        ease="power3.out"
        from={{ opacity: 0, y: 40 }}
        to={{ opacity: 1, y: 0 }}
        threshold={0.1}
        rootMargin="-100px"
      />
    ),
    []
  );

  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Plasma
          color="#ffffff"
          speed={0.3}
          direction="forward"
          scale={0.6}
          opacity={0.4}
          mouseInteractive={false}
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 h-screen flex flex-col items-center justify-between py-16 px-16">
        {/* Top - Logo, QuantNest, and Analytics Dashboard */}
        <div className="flex flex-col items-center justify-center mt-8">
          <Image
            src="/quantnest_logo.png"
            alt="QuantNest Logo"
            width={200}
            height={200}
            className="mb-6"
            style={{ filter: "brightness(0) invert(1)" }}
            priority
          />
          <div className="flex flex-col items-center gap-4">
            <div className="bg-black/60 px-6 py-3 rounded-xl">
              <TextPressure
                text="QuantNest"
                flex={true}
                alpha={false}
                stroke={false}
                width={true}
                weight={true}
                italic={true}
                textColor="#ffffff"
                strokeColor="#c90f0fff"
                minFontSize={180}
              />
            </div>
            <div className="text-3xl font-light text-gray-300">
              Analytics Dashboard
            </div>
          </div>
        </div>

        {/* Center - Bottom: Sign Up Block */}
        <div className="flex flex-col items-center max-w-3xl w-full mb-96">
          <div className="mb-8 text-center w-full">{comingSoonText}</div>

          <div className="mb-8 text-center w-full">{signUpText}</div>
          <form onSubmit={handleSubmit} className="flex gap-4 w-full max-w-2xl">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 bg-white/10 border border-white/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-white/60 transition-colors"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-colors"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
