import React, { useState } from 'react';
import { MenuItem, TakeawayItem, GalleryItem } from './types';
import { IntroAnimation } from './components/IntroAnimation';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SpecialsBoard } from './components/SpecialsBoard';
import { AboutSection } from './components/AboutSection';
import { MenuPreview } from './components/MenuPreview';
import { DogFriendlySection } from './components/DogFriendlySection';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FullMenuPage } from './components/FullMenuPage';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CoffeeQuizModal } from './components/CoffeeQuizModal';
import { TakeawayCalculatorModal } from './components/TakeawayCalculatorModal';
import { LightboxModal } from './components/LightboxModal';
import { toggleAmbience } from './utils/audioAmbience';

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<string>('home');
  const [basket, setBasket] = useState<TakeawayItem[]>([]);
  const [isTakeawayOpen, setIsTakeawayOpen] = useState<boolean>(false);
  const [isQuizOpen, setIsQuizOpen] = useState<boolean>(false);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);

  const handleCompleteIntro = () => {
    setShowIntro(false);
  };

  const handleToggleAudio = () => {
    const newState = toggleAmbience();
    setIsAudioPlaying(newState);
  };

  const handleAddItemToTakeaway = (item: MenuItem) => {
    setBasket((prev) => {
      const existing = prev.find((i) => i.item.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.item.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      } else {
        return [...prev, { item, quantity: 1 }];
      }
    });
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setBasket((prev) =>
      prev
        .map((i) => {
          if (i.item.id === id) {
            const newQty = i.quantity + delta;
            return newQty > 0 ? { ...i, quantity: newQty } : null;
          }
          return i;
        })
        .filter(Boolean) as TakeawayItem[]
    );
  };

  const handleRemoveItem = (id: string) => {
    setBasket((prev) => prev.filter((i) => i.item.id !== id));
  };

  const handleClearBasket = () => {
    setBasket([]);
  };

  const scrollToSection = (id: string) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2C1A14] font-sans selection:bg-[#C85A32] selection:text-[#FAF7F2]">
      {/* Intro Sequence */}
      {showIntro && <IntroAnimation onComplete={handleCompleteIntro} />}

      {/* Main App Layout */}
      {!showIntro && (
        <>
          {/* Main Navigation */}
          <Navbar
            activeTab={activeTab}
            setActiveTab={(tab) => {
              if (tab === 'menu') {
                setActiveTab('menu');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              } else if (tab === 'home') {
                setActiveTab('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              } else {
                setActiveTab('home');
                setTimeout(() => scrollToSection(tab), 100);
              }
            }}
            onOpenTakeaway={() => setIsTakeawayOpen(true)}
            onOpenQuiz={() => setIsQuizOpen(true)}
            isAudioPlaying={isAudioPlaying}
            toggleAudio={handleToggleAudio}
          />

          {/* Main Content Pages */}
          <main className="pt-2">
            {activeTab === 'menu' ? (
              <FullMenuPage
                onAddItemToTakeaway={handleAddItemToTakeaway}
                onOpenTakeaway={() => setIsTakeawayOpen(true)}
              />
            ) : (
              <>
                {/* Hero Section */}
                <Hero
                  onViewMenu={() => setActiveTab('menu')}
                  onFindUs={() => scrollToSection('contact')}
                  onOpenTakeaway={() => setIsTakeawayOpen(true)}
                />

                {/* Daily Specials Board */}
                <SpecialsBoard
                  onOpenTakeaway={() => setIsTakeawayOpen(true)}
                />

                {/* About / Story Section */}
                <AboutSection />

                {/* Homepage Menu Preview Cards */}
                <MenuPreview
                  onFullMenuClick={() => {
                    setActiveTab('menu');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onAddItemToTakeaway={handleAddItemToTakeaway}
                />

                {/* Dog Friendly Spotlight */}
                <DogFriendlySection />

                {/* Gallery Section */}
                <GallerySection
                  onOpenLightbox={(item) => setLightboxItem(item)}
                />

                {/* Testimonials */}
                <TestimonialsSection />

                {/* Contact & Map Section */}
                <ContactSection />
              </>
            )}
          </main>

          {/* Footer */}
          <Footer
            setActiveTab={(tab) => {
              if (tab === 'menu') {
                setActiveTab('menu');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              } else {
                setActiveTab('home');
                setTimeout(() => scrollToSection(tab), 100);
              }
            }}
            onOpenTakeaway={() => setIsTakeawayOpen(true)}
          />

          {/* Modals */}
          {isQuizOpen && (
            <CoffeeQuizModal
              onClose={() => setIsQuizOpen(false)}
              onAddItemToTakeaway={handleAddItemToTakeaway}
            />
          )}

          {isTakeawayOpen && (
            <TakeawayCalculatorModal
              basket={basket}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveItem={handleRemoveItem}
              onClearBasket={handleClearBasket}
              onClose={() => setIsTakeawayOpen(false)}
            />
          )}

          <LightboxModal
            item={lightboxItem}
            onClose={() => setLightboxItem(null)}
          />
        </>
      )}
    </div>
  );
}
