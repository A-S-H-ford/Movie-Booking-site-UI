import { useState, useEffect } from 'react';
import { PopcornBucketLogo } from './PopcornBucketLogo';

interface SplashScreenProps {
  onFinish: () => void;
}

export function SplashScreen({ onFinish }: SplashScreenProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [animationPhase, setAnimationPhase] = useState<'initial' | 'logo' | 'text'>('initial');

  console.log('SplashScreen component mounted, isVisible:', isVisible, 'animationPhase:', animationPhase);

  useEffect(() => {
    const phase1 = setTimeout(() => setAnimationPhase('logo'), 500);
    const phase2 = setTimeout(() => setAnimationPhase('text'), 2000);
    const finish = setTimeout(() => {
      setIsVisible(false);
      onFinish();
    }, 5000);

    return () => {
      clearTimeout(phase1);
      clearTimeout(phase2);
      clearTimeout(finish);
    };
  }, [onFinish]);

  if (!isVisible) return null;

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center bg-black`}>
      {/* Background with fade-out */}
      <div className={`absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black transition-opacity duration-1000 ease-out ${
        isVisible ? 'opacity-90' : 'opacity-0'
      }`} />
      
      {/* Animated particles background */}
      <div className={`absolute inset-0 overflow-hidden transition-opacity duration-1000 ease-out ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}>
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-yellow-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `twinkle ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
              animationFillMode: 'both'
            }}
          />
        ))}
      </div>

      {/* Add custom animation to head */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes twinkle {
            0%, 100% { 
              opacity: 0;
              transform: scale(0.5);
            }
            50% { 
              opacity: 1;
              transform: scale(1);
            }
          }
        `
      }} />

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Logo container with animation */}
        <div 
          className={`transition-all duration-2000 ease-out ${
            animationPhase === 'initial' ? 'scale-0 opacity-0' : 
            'scale-100 opacity-100'
          }`}
        >
          {/* Logo */}
          <div className="relative w-32 h-32 flex items-center justify-center">
            <PopcornBucketLogo 
              className={`w-20 h-20 text-yellow-400 transition-all duration-1000 ease-out ${
                animationPhase === 'logo' ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
            />
          </div>
        </div>

        {/* Text animation */}
        <div 
          className={`mt-8 text-center transition-all duration-1200 ease-out ${
            animationPhase === 'initial' || animationPhase === 'logo' ? 
            'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
          }`}
        >
          <h1 className="text-4xl font-bold text-yellow-400 mb-2 tracking-wider">
            BLOCKSTAR
          </h1>
          <p className="text-gray-300 text-lg tracking-wide">
            Your Premium Movie Experience
          </p>
        </div>
      </div>

    </div>
  );
}
