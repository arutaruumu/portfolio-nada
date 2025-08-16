"use client";

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import AnimatedRing from "@/components/animation/ring";
import AnimatedDoubleRing from "@/components/animation/double-ring";
// import { Badge } from "@/components/ui/badge"
// import { Play, Star, TrendingUp, Sparkles } from "lucide-react"
// import SplitText from "@/components/TextAnimations/SplitText";
// import TrueFocus from "@/components/TextAnimations/TrueFocus";
// import Iridescence from '@/components/Backgrounds/Iridescence/Iridescence';

export function HeroSection() {
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        setIsVisible(true)
    }, [])

    const handleAnimationComplete = () => {
        console.log('All letters have animated!');
    };

    return (
        <section className="overflow-hidden relative">
            <div className="absolute inset-0 ">
                <AnimatedDoubleRing
                    size={500}
                    outerStroke="#00f0ff dark:black"
                    innerStroke="#ffffff dark:orange"
                    outerStrokeWidth={1}
                    innerStrokeWidth={3}
                    outerRadius={220}  // radius manual
                    innerRadius={190}  // radius manual
                    outerArcAngle={270} // hanya 135°
                    innerArcAngle={270} // full lingkaran
                    outerSpeed={0.3}
                    innerSpeed={0.15}
                    outerRotationDirection={1}   // searah jarum jam
                    innerRotationDirection={-1} // berlawanan jarum jam
                />


            </div>
            <div className="container min-h-screen relative pt-28 pb-20 max-w-none">

                <div className="w-full px-6 md:px-[10%] text-center md:text-right flex flex-col items-center md:items-end">
                    <div
                        className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                    >
                        {/* <Badge className="mb-6 bg-green-100 text-green-800 hover:bg-green-200 py-2 text-sm font-medium">
              <Sparkles className="w-4 h-4 text-right" />
              Powered by AI • Hemat hingga 40% biaya makanan
            </Badge> */}
                    </div>

                    {/* Main Heading */}
                    <div
                        className={`transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                    >
                        <h1 className="text-5xl md:text-7xl font-bold leading-[1.3]">
                            {/* <span className="inline-block bg-gradient-to-r from-green-700 via-green-600 to-emerald-500 bg-clip-text text-transparent">
                <TrueFocus
                  sentence="Kalana Pantry"
                  manualMode={false}
                  blurAmount={5}
                  borderColor="green"
                  glowColor="rgba(0,255,0,0.6)"
                  textColor="bg-gradient-to-r from-green-800 via-green-700 to-emerald-500 bg-clip-text text-transparent"
                  animationDuration={2}
                  pauseBetweenAnimations={1}
                  className="text-7xl md:text-8xl h-28 gap-4 items-center md:-right-10"
                />

                <SplitText
                  text="Kelola Pantry Cerdas dengan AI"
                  className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent text-xl md:text-5xl h-24"
                  delay={100}
                  duration={0.6}
                  ease="power3.out"
                  splitType="chars"
                  from={{ opacity: 0, y: 40 }}
                  to={{ opacity: 1, y: 0 }}
                  onLetterAnimationComplete={handleAnimationComplete}
                />
              </span> */}

                        </h1>
                    </div>

                    {/* Subtitle */}
                    <div
                        className={`transition-all duration-1000 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                    >
                        <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
                            Kurangi limbah makanan hingga <span className="font-semibold text-green-600">40%</span>, hemat biaya, dan
                            kelola inventaris dengan teknologi OCR dan prediksi AI yang akurat.
                        </p>
                    </div>

                    {/* CTA Buttons */}
                    <div
                        className={`transition-all duration-1000 delay-600 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                    >
                        <div className="flex flex-col sm:flex-row gap-4 justify-right mb-12">
                            <Link href="/register">
                                <Button
                                    //   size="lg"
                                    className=" text-lg px-2 py-2 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                                >
                                    Mulai Gratis Sekarang
                                </Button>
                            </Link>
                            <Button
                                // size="lg"
                                // variant="outline"
                                className="text-lg px-8 py-6 rounded-xl border-2 hover:bg-gray-50 transition-all duration-300 group bg-transparent"
                            >
                                {/* <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" /> */}
                                Lihat Demo
                            </Button>
                        </div>
                    </div>

                    {/* Social Proof */}
                    <div
                        className={`transition-all duration-1000 delay-800 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                    >
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-gray-600">
                            <div className="flex items-center gap-2">
                                <div className="flex -space-x-2">
                                    {[1, 2, 3, 4, 5].map((i) => (
                                        <div
                                            key={i}
                                            className="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full border-2 border-white"
                                        />
                                    ))}
                                </div>
                                <span className="ml-2 font-medium">2,500+ pengguna aktif</span>
                            </div>

                            <div className="flex items-center gap-2">
                                {/* <div className="flex text-yellow-400">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div> */}
                                <span className="font-medium">4.9/5 rating</span>
                            </div>

                            <div className="flex items-center gap-2">
                                {/* <TrendingUp className="w-5 h-5 text-green-500" /> */}
                                <span className="font-medium">40% penghematan rata-rata</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}