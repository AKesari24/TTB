import { useState, useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { WhyUsSection } from "@/components/WhyUsSection";
import { SolutionsSection } from "@/components/SolutionsSection";
import { ContactSection } from "@/components/ContactSection";

const Index = () => {
  const [videoEnded, setVideoEnded] = useState(false);

  useEffect(() => {
    // Safety fallback if video fails to play
    const timer = setTimeout(() => setVideoEnded(true), 10000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen relative">
      {/* Fullscreen video overlay */}
      {!videoEnded && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
          <video
            src="/src/assets/intro.webp" // <-- put your video file in the public/ folder
            autoPlay
            muted
            playsInline
            onEnded={() => setVideoEnded(true)}
            className="w-full h-full object-cover"
          />
          {/* Optional “Skip Intro” button */}
          <button
            onClick={() => setVideoEnded(true)}
            className="absolute bottom-10 right-10 px-4 py-2 bg-white/20 hover:bg-white/40 text-white rounded-lg backdrop-blur-md transition"
          >
            Skip Intro
          </button>
        </div>
      )}

      {/* Main Page Content */}
      <div
        className={`transition-opacity duration-1000 ease-in-out ${
          videoEnded ? "opacity-100" : "opacity-0"
        }`}
      >
        <Navigation />
        <HeroSection />
        <AboutSection />
        <SolutionsSection />
        <WhyUsSection />
        <ContactSection />

        {/* Footer */}
        <footer className="bg-tech-gray-dark text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-8">
              <div className="md:col-span-2">
                <div className="text-2xl font-agency font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
                  The Tech Business
                </div>
                <p className="text-gray-300 mb-4 max-w-md">
                  We transform bold ideas into powerful digital realities through innovative technology solutions that empower businesses to grow, compete, and succeed in a rapidly evolving world. Our expertise bridges creativity and technology to deliver impactful digital experiences that drive measurable results and long-term success.
                </p>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Services</h4>
                <ul className="space-y-2 text-gray-300">
                  <li>Automation & AI</li>
                  <li>Resource & Cost Optimization Strategy</li>
                  <li>Process Mapping & Reengineering</li>
                  <li>Mentoring Startups</li>
                </ul>
              </div>

              <div>
                
                <h4 className="font-semibold mb-4">Company</h4>
                <ul className="space-y-2 text-gray-300">
                  <li>
                    <a
                      href="#about"
                      className="hover:text-yellow-400 transition-colors duration-300"
                    >
                      About Us
                    </a>
                  </li>
                  <li>
                    <a
                      href="#solutions"
                      className="hover:text-yellow-400 transition-colors duration-300"
                    >
                      Offerings
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://trimbakinfotech.com/career.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-yellow-400 transition-colors duration-300"
                    >
                      Careers
                    </a>
                  </li>
                  <li>
                    <a
                      href="#why-us"
                      
                      className="hover:text-yellow-400 transition-colors duration-300"
                    >
                      Why Us
                    </a>
                  </li>
                  <li>
                    <a
                      href="#contact"
                      className="hover:text-yellow-400 transition-colors duration-300"
                    >
                      Contact
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-gray-600 mt-8 pt-8 text-center text-gray-400">
              <p>&copy; 2025 The Tech Business. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;
