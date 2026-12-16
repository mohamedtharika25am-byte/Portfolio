import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceEducationSection } from './components/ExperienceEducationSection';
import { ProjectsSection } from './components/ProjectsSection';
import { GitHubActivitySection } from './components/GitHubActivitySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { usePortfolioData } from './hooks/usePortfolioData';

type Theme = 'dark' | 'light';

export function App() {
  const { data } = usePortfolioData();
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem('portfolio-theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleSelectTech = (tech: string) => {
    setSelectedTech((prev) => {
      const next = prev?.toLowerCase() === tech.toLowerCase() ? null : tech;
      if (next) {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      }
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-[var(--dt-bg)] text-[var(--dt-text)] transition-colors duration-200">
      <Navbar theme={theme} onToggleTheme={toggleTheme} profile={data.profile} />
      <main id="main-content">
        <Hero profile={data.profile} projectCount={data.featuredProjects.length} />
        <AboutSection profile={data.profile} />
        <SkillsSection
          foundations={data.programmingFoundations}
          toolGroups={data.projectToolGroups}
          selectedTech={selectedTech}
          onSelectTech={handleSelectTech}
        />
        <ExperienceEducationSection
          profile={data.profile}
          experiencePoints={data.experiencePoints}
        />
        <ProjectsSection
          projects={data.featuredProjects}
          selectedTech={selectedTech}
          onClearTech={() => setSelectedTech(null)}
        />
        <GitHubActivitySection
          profile={data.profile}
          highlights={data.githubHighlights}
        />
        <ContactSection profile={data.profile} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
