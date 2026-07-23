import React, { useEffect } from 'react';

const Curriculum: React.FC = () => {
  useEffect(() => {
    // Micro-interactions
    const cards = document.querySelectorAll('.glass-card, div[class*="bg-charcoal-canvas"]');
    
    const handleMouseEnter = (e: Event) => {
      (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
    };
    
    const handleMouseLeave = (e: Event) => {
      (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
    };

    cards.forEach(card => {
      card.addEventListener('mouseenter', handleMouseEnter);
      card.addEventListener('mouseleave', handleMouseLeave);
    });

    return () => {
      cards.forEach(card => {
        card.removeEventListener('mouseenter', handleMouseEnter);
        card.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  return (
    <div className="bg-background text-on-background font-body-md overflow-x-hidden">
      {/* Hero Section */}
      <header className="relative w-full h-[614px] flex flex-col justify-center items-center text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover opacity-40 grayscale-[0.5]" 
            alt="A professional technician operating high-end infrared thermal imaging equipment in a darkened industrial facility." 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3Li79keYamuQebdo4p7-jLOH0JMaLK6ER948XgPawkks0VCu2u0hUcmgt2fNpvHGu-iTp1TDcfcPS5yGN-X1TmM5hpcNchL3k3nEMyRbdHuwTSXwMbb2nnTynonjpwkZeXrS0KI3zxkFhzF_N7czDQJolgZ4WXDGeF3hF8Aq222JtQDeZ_LIDH-g0otK62j2Ll7kwUKVLolug59Yl__TEFWVvvz7aqvlMYXbwabmHCr0GG92JrcJaPUkR5CZOYmftbDj5KguDvg"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
        </div>
        <div className="relative z-10 px-margin-mobile">
          <span className="font-label-caps text-label-caps text-secondary-fixed mb-sm inline-block uppercase tracking-[0.2em]">마스터클래스 경로</span>
          <h1 className="font-display-hero text-display-hero-mobile md:text-display-hero text-on-primary-container mb-md">엘리트 누수 마스터 과정</h1>
          <p className="font-serif-quote text-serif-quote text-silver-mist max-w-2xl mx-auto italic">철저한 기술 몰입을 통해 단순한 기술을 산업적 권위로 승화시킵니다.</p>
        </div>
      </header>

      {/* 4-step Education Flow */}
      <section className="py-xl px-margin-desktop bg-surface">
        <div className="text-center mb-xl">
          <h2 className="font-headline-lg text-headline-lg text-primary mb-xs">교육 아키텍처</h2>
          <p className="text-silver-mist font-body-md">이론적 깊이에서 현장 장악력으로 이어지는 체계적인 변화.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-lg relative">
          {/* Step 1 */}
          <div className="relative flex flex-col items-center text-center step-connector">
            <div className="w-16 h-16 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed font-display-hero text-headline-md mb-md shadow-[0_0_20px_rgba(208,241,0,0.3)]">1</div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface mb-xs">이론의 핵심</h3>
            <p className="text-body-sm text-silver-mist">음향 물리학, 유체 역학 및 초음파 파동 행동 패턴 학습.</p>
          </div>
          {/* Step 2 */}
          <div className="relative flex flex-col items-center text-center step-connector">
            <div className="w-16 h-16 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed font-display-hero text-headline-md mb-md shadow-[0_0_20px_rgba(208,241,0,0.3)]">2</div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface mb-xs">전술적 실무</h3>
            <p className="text-body-sm text-silver-mist">첨단 열화상 및 음향 탐지 시스템의 실무 교정.</p>
          </div>
          {/* Step 3 */}
          <div className="relative flex flex-col items-center text-center step-connector">
            <div className="w-16 h-16 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed font-display-hero text-headline-md mb-md shadow-[0_0_20px_rgba(208,241,0,0.3)]">3</div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface mb-xs">현장 몰입</h3>
            <p className="text-body-sm text-silver-mist">복합 산업 및 상업 시설에서의 실전 쉐도잉 프로그램.</p>
          </div>
          {/* Step 4 */}
          <div className="relative flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed font-display-hero text-headline-md mb-md shadow-[0_0_20px_rgba(208,241,0,0.3)] border-4 border-primary">4</div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface mb-xs">최종 인증</h3>
            <p className="text-body-sm text-silver-mist">종합 평가 및 바로공크루 마스터 인증서 발급.</p>
          </div>
        </div>
      </section>

      {/* Detailed Weekly Schedule */}
      <section className="py-xl px-margin-desktop bg-surface-container-lowest">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-xl gap-md">
            <div>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">커리큘럼 일정</h2>
              <p className="text-silver-mist font-body-md mt-xs">8주 집중 마스터 프로그램 상세 구성.</p>
            </div>
            <div className="flex gap-sm">
              <span className="bg-subtle-ash border border-deep-slate px-md py-2 rounded-full text-body-sm text-on-surface">2024년 가을 학기</span>
              <span className="bg-primary-container/20 border border-primary/30 px-md py-2 rounded-full text-body-sm text-primary">한정 인원</span>
            </div>
          </div>
          <div className="overflow-x-auto glass-card rounded-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-charcoal-canvas text-on-surface font-label-caps uppercase border-b border-outline-variant">
                  <th className="p-md border-r border-outline-variant">단계</th>
                  <th className="p-md border-r border-outline-variant">중점 분야</th>
                  <th className="p-md">주요 목표</th>
                </tr>
              </thead>
              <tbody className="text-body-md">
                <tr className="border-b border-outline-variant hover:bg-white/5 transition-colors">
                  <td className="p-md font-bold text-primary border-r border-outline-variant">1-2주차</td>
                  <td className="p-md border-r border-outline-variant">음향 공학</td>
                  <td className="p-md text-silver-mist">음향 주파수 필터링 및 데시벨 임계값 분석 마스터.</td>
                </tr>
                <tr className="border-b border-outline-variant hover:bg-white/5 transition-colors">
                  <td className="p-md font-bold text-primary border-r border-outline-variant">3-4주차</td>
                  <td className="p-md border-r border-outline-variant">열역학</td>
                  <td className="p-md text-silver-mist">다층 환경에서의 고감도 적외선 데이터 해석.</td>
                </tr>
                <tr className="border-b border-outline-variant hover:bg-white/5 transition-colors">
                  <td className="p-md font-bold text-primary border-r border-outline-variant">5-6주차</td>
                  <td className="p-md border-r border-outline-variant">구조 분석</td>
                  <td className="p-md text-silver-mist">대규모 배관 및 인프라 시스템의 취약점 식별.</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-md font-bold text-primary border-r border-outline-variant">7-8주차</td>
                  <td className="p-md border-r border-outline-variant">현장 배치</td>
                  <td className="p-md text-silver-mist">최종 프로젝트: 협력 기업의 누수 탐지 작업 주도.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Full-bleed Completion Benefits */}
      <section className="relative w-full py-xl flex flex-col justify-center items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover opacity-20" 
            alt="A futuristic command center with multiple monitors showing technical blueprints, code, and data visualizations." 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-2tp5J0vKyZ2H1cqHXfp-oxagajBEWuo72doWiIrrUDqJAZ6QUYS2D6dlukHN731Wk1Bw97QRz-_wVVyX4SLnZL9PEfPaxaS9qs9XxEzN4vjUZ4j9AAMgAU-uYxFyJIMcFNJ5_wsXKBi6D5ReuU4dpAzw6EJ6zX066wXqH0m2OxIajsXaM1fVtVfF8SjLxX42VjmNJ4jjgrthQKTzQQydLitBA0yY0Gx49Y2lj61Lr5-NeuVCl7hLkAx2nJ3-5N8luy3CVKaYWA"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background"></div>
        </div>
        <div className="relative z-10 px-margin-desktop w-full max-w-7xl">
          <div className="text-center mb-xl">
            <h2 className="font-display-hero text-headline-lg text-secondary-fixed">수료생 혜택</h2>
            <div className="h-1 w-24 bg-primary mx-auto mt-sm"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
            {/* Benefit Card */}
            <div className="p-xl bg-charcoal-canvas/50 border border-primary/20 backdrop-blur-md rounded-xl hover:border-primary transition-all duration-300">
              <span className="material-symbols-outlined text-primary text-5xl mb-md">workspace_premium</span>
              <h4 className="font-headline-sm text-headline-sm text-on-surface mb-sm">마스터 자격증</h4>
              <p className="text-body-sm text-silver-mist">최고 수준의 기술 전문가임을 입증하는 글로벌 공인 자격.</p>
            </div>
            {/* Benefit Card */}
            <div className="p-xl bg-charcoal-canvas/50 border border-primary/20 backdrop-blur-md rounded-xl hover:border-primary transition-all duration-300">
              <span className="material-symbols-outlined text-primary text-5xl mb-md">groups</span>
              <h4 className="font-headline-sm text-headline-sm text-on-surface mb-sm">동문 네트워크</h4>
              <p className="text-body-sm text-silver-mist">업계 리더 및 멘토들로 구성된 독점 커뮤니티 접근 권한.</p>
            </div>
            {/* Benefit Card */}
            <div className="p-xl bg-charcoal-canvas/50 border border-primary/20 backdrop-blur-md rounded-xl hover:border-primary transition-all duration-300">
              <span className="material-symbols-outlined text-primary text-5xl mb-md">rocket_launch</span>
              <h4 className="font-headline-sm text-headline-sm text-on-surface mb-sm">취업 우선권</h4>
              <p className="text-body-sm text-silver-mist">바로공크루의 프리미엄 산업 파트너사 채용 면접 보장.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Curriculum;
