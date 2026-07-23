export default function Home() {
  return (
    <main className="flex-grow flex flex-col gap-xl pb-xl">
      {/* 1. Hero Section */}
      <section className="relative w-full h-[80vh] min-h-[600px] bg-black overflow-hidden flex items-center px-margin-mobile md:px-margin-desktop">
        <div className="absolute inset-0 z-0 flex justify-end">
          <div className="w-full md:w-3/5 h-full relative">
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10 md:hidden"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent z-10 hidden md:block"></div>
            <img alt="Professional instructor demonstrating leak detection" className="w-full h-full object-cover object-center opacity-80 mix-blend-luminosity" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDM1rHkjgGXysOLOp_al-aBsxmOZ9pGyAy7oyF-7bzY1_fvGoAO56TO2AUzXA8BTwuz29ZkA2z1Co4nBUThms9_mXrSpZ2ReQw1QR0ekgr7onwW49HKmJxMpVfNzfNUzEUYFMF1DqS6ri_uIvlJSItzP_P35YdvmuDmhBWe5VxmXsBCIMmcNpl_7mUbB-orBX20cDanVe8RuQ_LbQKgnhOQY_JzNNLjTGbAwfWKJmD9Gnyu1F8FxoiVy6MtbB-h3ckakmHuRHgKyw"/>
          </div>
        </div>
        <div className="relative z-20 w-full md:w-1/2 flex flex-col gap-md">
          <h1 className="font-display-hero-mobile md:font-display-hero text-display-hero-mobile md:text-display-hero text-white tracking-tighter leading-tight max-w-2xl">
            대한민국 No.1<br/>
            누수탐지 전문<br/>
            교육기관
          </h1>
          <p className="font-body-lg text-body-lg text-silver-mist max-w-lg mt-4">
            현장에서 배우고, 현장을 이끈다. 실무 중심 교육으로 즉시 전력감 전문가를 양성합니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <button className="bg-primary-container text-on-primary-container px-6 py-3 rounded-lg font-headline-sm hover:opacity-80 transition-opacity">
              교육 신청하기 →
            </button>
            <button className="bg-transparent text-white border border-white px-6 py-3 rounded-lg font-headline-sm hover:bg-white/10 transition-colors">
              커리큘럼 보기
            </button>
          </div>
        </div>
      </section>

      {/* 2. Performance Metrics */}
      <section className="px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* Metric 1 */}
          <div className="bg-deep-slate rounded-lg p-lg inset-border flex flex-col items-center justify-center text-center gap-2">
            <span className="font-display-hero-mobile text-display-hero-mobile text-white border-b-2 border-secondary-container pb-1">500명+</span>
            <span className="font-body-md text-body-md text-silver-mist">누적 수료생</span>
          </div>
          {/* Metric 2 */}
          <div className="bg-deep-slate rounded-lg p-lg inset-border flex flex-col items-center justify-center text-center gap-2">
            <span className="font-display-hero-mobile text-display-hero-mobile text-white border-b-2 border-secondary-container pb-1">98%</span>
            <span className="font-body-md text-body-md text-silver-mist">자격시험 합격률</span>
          </div>
          {/* Metric 3 */}
          <div className="bg-deep-slate rounded-lg p-lg inset-border flex flex-col items-center justify-center text-center gap-2">
            <span className="font-display-hero-mobile text-display-hero-mobile text-white border-b-2 border-secondary-container pb-1">12기</span>
            <span className="font-body-md text-body-md text-silver-mist">현재 모집 기수</span>
          </div>
          {/* Metric 4 */}
          <div className="bg-deep-slate rounded-lg p-lg inset-border flex flex-col items-center justify-center text-center gap-2">
            <span className="font-display-hero-mobile text-display-hero-mobile text-white border-b-2 border-secondary-container pb-1">120시간</span>
            <span className="font-body-md text-body-md text-silver-mist">현장 실습 시간</span>
          </div>
        </div>
      </section>

      {/* 3. Current Batch Admission */}
      <section className="px-margin-mobile md:px-margin-desktop">
        <div className="bg-deep-slate rounded-lg p-lg inset-border flex flex-col md:flex-row items-center justify-between gap-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container rounded-full blur-[100px] opacity-20 -mr-32 -mt-32"></div>
          <div className="flex flex-col gap-4 z-10 w-full md:w-auto">
            <div className="flex items-center gap-3 mb-2">
              <span className="bg-white text-black px-3 py-1 rounded-full font-label-caps text-label-caps">모집중</span>
              <h2 className="font-headline-lg text-headline-lg text-white">제 12기 누수탐지 정규과정 모집</h2>
            </div>
            <ul className="flex flex-col gap-2 font-body-md text-body-md text-silver-mist">
              <li className="flex items-center gap-2"><span className="material-symbols-outlined text-sm">calendar_today</span> 2026.05.01 ~ 2026.06.30 (8주)</li>
              <li className="flex items-center gap-2"><span className="material-symbols-outlined text-sm">location_on</span> 본원 교육장 & 수도권 현장</li>
              <li className="flex items-center gap-2"><span className="material-symbols-outlined text-sm">group</span> 선착순 20명 마감</li>
            </ul>
          </div>
          <div className="flex flex-col items-center gap-4 z-10 bg-black/30 p-6 rounded-lg border border-iron-gray w-full md:w-auto min-w-[250px]">
            <span className="font-body-sm text-body-sm text-silver-mist uppercase tracking-widest">마감까지 남은 시간</span>
            <div className="font-display-hero-mobile text-display-hero-mobile text-primary-container leading-none">D-14</div>
            <button className="w-full bg-primary-container text-on-primary-container px-6 py-3 rounded-lg font-headline-sm hover:opacity-80 transition-opacity mt-2">
              지원서 작성하기
            </button>
          </div>
        </div>
      </section>

      {/* 4. Curriculum Overview */}
      <section className="px-margin-mobile md:px-margin-desktop py-xl bg-subtle-ash">
        <div className="flex flex-col gap-xl">
          <div className="flex flex-col gap-2 text-center">
            <h2 className="font-headline-lg text-headline-lg text-white">체계적인 4단계 커리큘럼</h2>
            <p className="font-body-md text-body-md text-silver-mist">기초 이론부터 실전 현장까지, 완벽한 전문가를 만듭니다.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-iron-gray -z-10 -translate-y-1/2"></div>
            {/* Step 1 */}
            <div className="bg-deep-slate rounded-lg p-8 inset-border flex flex-col gap-4 relative z-10 shadow-lg">
              <div className="flex justify-between items-start">
                <span className="font-display-hero-mobile text-display-hero-mobile text-secondary-container leading-none">01</span>
                <span className="bg-white text-black px-3 py-1 rounded-full font-label-caps text-label-caps">이론</span>
              </div>
              <div>
                <h3 className="font-headline-sm text-headline-sm text-white mb-2">이론 교육</h3>
                <p className="font-body-sm text-body-sm text-silver-mist">누수 원리, 관련 법규, 장비 이해 및 기초 진단 이론 확립</p>
              </div>
            </div>
            {/* Step 2 */}
            <div className="bg-deep-slate rounded-lg p-8 inset-border flex flex-col gap-4 relative z-10 shadow-lg mt-0 md:mt-8">
              <div className="flex justify-between items-start">
                <span className="font-display-hero-mobile text-display-hero-mobile text-secondary-container leading-none">02</span>
                <span className="bg-white text-black px-3 py-1 rounded-full font-label-caps text-label-caps">실습</span>
              </div>
              <div>
                <h3 className="font-headline-sm text-headline-sm text-white mb-2">장비 실습</h3>
                <p className="font-body-sm text-body-sm text-silver-mist">음향, 열화상, 가스추적 등 첨단 탐지 장비 운용 숙달</p>
              </div>
            </div>
            {/* Step 3 */}
            <div className="bg-deep-slate rounded-lg p-8 inset-border flex flex-col gap-4 relative z-10 shadow-lg mt-0 md:mt-16">
              <div className="flex justify-between items-start">
                <span className="font-display-hero-mobile text-display-hero-mobile text-secondary-container leading-none">03</span>
                <span className="bg-tertiary-container text-black px-3 py-1 rounded-full font-label-caps text-label-caps">현장</span>
              </div>
              <div>
                <h3 className="font-headline-sm text-headline-sm text-white mb-2">현장 실습</h3>
                <p className="font-body-sm text-body-sm text-silver-mist">실제 누수 현장 동행, 사례 분석 및 진단 보고서 작성</p>
              </div>
            </div>
            {/* Step 4 */}
            <div className="bg-deep-slate rounded-lg p-8 inset-border flex flex-col gap-4 relative z-10 shadow-lg mt-0 md:mt-24">
              <div className="flex justify-between items-start">
                <span className="font-display-hero-mobile text-display-hero-mobile text-secondary-container leading-none">04</span>
                <span className="bg-silver-mist text-white px-3 py-1 rounded-full font-label-caps text-label-caps">평가</span>
              </div>
              <div>
                <h3 className="font-headline-sm text-headline-sm text-white mb-2">자격·수료</h3>
                <p className="font-body-sm text-body-sm text-silver-mist">필기·실기 평가 진행 및 국가공인/협회 자격증 취득 지원</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Final CTA */}
      <section className="w-full bg-black py-24 px-margin-mobile md:px-margin-desktop text-center flex flex-col items-center justify-center gap-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] opacity-30"></div>
        <h2 className="font-headline-lg text-headline-lg text-white max-w-2xl z-10">
          당신의 새로운 커리어를<br/>지금 시작하세요.
        </h2>
        <p className="font-body-lg text-body-lg text-silver-mist z-10">전문 상담사가 친절하게 안내해 드립니다.</p>
        <button className="bg-primary-container text-on-primary-container px-8 py-4 rounded-lg font-headline-sm hover:opacity-80 transition-all transform hover:scale-105 z-10 mt-4 shadow-[0_0_30px_rgba(227,38,82,0.3)]">
          무료 상담 신청하기
        </button>
      </section>
    </main>
  );
}
