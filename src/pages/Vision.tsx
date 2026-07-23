import { useEffect } from 'react';

export default function Vision() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('opacity-0', 'translate-y-10');
          entry.target.classList.add('opacity-100', 'translate-y-0');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.group, blockquote, .max-w-2xl').forEach(el => {
      el.classList.add('transition-all', 'duration-700', 'opacity-0', 'translate-y-10');
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main>
      {/* Cinematic Hero Section */}
      <section className="relative h-[921px] flex items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0 z-0">
          <img className="w-full h-full object-cover opacity-50" alt="A professional technician in high-contrast cinematic lighting working on industrial pipes. The scene is dominated by deep blacks and cool charcoal tones, with a sharp focused light source illuminating the precise technical details of the equipment. The aesthetic is authoritative and elite, echoing a premium masterclass atmosphere." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDBBpMmEJiqT7vUXb4tfo3UyinrWRpBaMjudfpQRGyau6wXLCHOBHt4sDIi36JEZmne9tyq8bS1gYzEVT_LWqac2VeINWBB3gLSF3rRdzFDavAsP6mt4Q3J4j_X6BbL7pcBO7OaEUhTXEEK4uH8UzndkyuQhU3jqwpdsEunjHIpSW5FH1OEygqlUv_Om6CdNps9DQPwAQLot7gCg9F8_83wFgA1SLfouGePhHkI-TMS1WjBC_ohgh7pUf0YcIuYn_ZdTFSrEq1sg"/>
          <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_20%,#000000_100%)]"></div>
        </div>
        <div className="relative z-10 text-center px-margin-mobile">
          <span className="inline-block font-label-caps text-primary tracking-[0.3em] mb-sm animate-pulse uppercase">기술적 숙련도</span>
          <h1 className="font-display-hero text-display-hero-mobile md:text-display-hero uppercase mb-md leading-tight text-white drop-shadow-2xl">
            현장에서 배우고,<br/>현장을 이끈다
          </h1>
          <p className="font-serif-quote text-silver-mist max-w-2xl mx-auto italic">"진정한 전문성은 책에 있지 않습니다. 실제 현장의 흐름 속에서 단련됩니다."</p>
          <div className="mt-xl flex flex-col md:flex-row gap-md justify-center">
            <button className="px-xl py-md bg-primary text-on-primary font-label-caps rounded-lg hover:brightness-110 transition-all">지금 등록하기</button>
            <button className="px-xl py-md border border-outline text-white font-label-caps rounded-lg hover:bg-white/10 transition-all backdrop-blur-sm">교육 철학</button>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-xl bg-background px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
          <div className="md:col-span-5">
            <h2 className="font-display-hero text-headline-lg-mobile md:text-headline-lg uppercase mb-md">흐름을 지배하라</h2>
            <div className="w-20 h-1 bg-tertiary mb-md"></div>
            <p className="font-body-lg text-on-surface mb-lg">
              우리는 단순한 기술 전수를 넘어, 산업 현장의 해결사(Problem Solver)를 양성합니다. 
              초격차 기술력과 장인 정신이 결합된 교육 커리큘럼은 여러분을 업계 최정상의 전문가로 안내할 것입니다.
            </p>
          </div>
          <div className="md:col-span-7 grid grid-cols-2 gap-sm">
            <div className="aspect-square bg-charcoal-canvas border border-deep-slate rounded-xl p-md flex flex-col justify-end shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.05)] group hover:border-tertiary transition-colors">
              <span className="material-symbols-outlined text-tertiary mb-xs text-4xl">precision_manufacturing</span>
              <h3 className="font-headline-sm text-white">엘리트 기술</h3>
            </div>
            <div className="aspect-square bg-charcoal-canvas border border-deep-slate rounded-xl p-md flex flex-col justify-end shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.05)] mt-lg group hover:border-tertiary transition-colors">
              <span className="material-symbols-outlined text-tertiary mb-xs text-4xl">groups</span>
              <h3 className="font-headline-sm text-white">팀워크</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section (4-column Bento) */}
      <section className="py-xl bg-graphite-base px-margin-mobile md:px-margin-desktop border-y border-outline-variant/30">
        <div className="text-center mb-xl">
          <h2 className="font-display-hero text-headline-lg uppercase mb-xs">핵심 가치</h2>
          <p className="font-body-md text-silver-mist">바로크루 아카데미의 정체성을 지탱하는 기둥</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {/* Value 1: Professionalism */}
          <div className="group relative bg-deep-slate p-lg rounded-xl border border-outline-variant/20 hover:border-tertiary transition-all duration-500 overflow-hidden shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.05)]">
            <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <span className="material-symbols-outlined text-9xl">verified</span>
            </div>
            <span className="font-label-caps text-tertiary mb-md block tracking-widest">01 / 진실성</span>
            <h4 className="font-headline-md text-white mb-sm">전문가 정신</h4>
            <p className="font-body-sm text-silver-mist mb-md">최고의 기술적 완성도와 직업 윤리를 통해 고객의 신뢰를 확보하고 업계의 표준을 정립합니다.</p>
            <div className="w-full h-px bg-outline-variant group-hover:bg-tertiary transition-colors"></div>
          </div>
          {/* Value 2: Trust */}
          <div className="group relative bg-deep-slate p-lg rounded-xl border border-outline-variant/20 hover:border-tertiary transition-all duration-500 overflow-hidden shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.05)]">
            <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <span className="material-symbols-outlined text-9xl">handshake</span>
            </div>
            <span className="font-label-caps text-tertiary mb-md block tracking-widest">02 / 헌신</span>
            <h4 className="font-headline-md text-white mb-sm">신뢰</h4>
            <p className="font-body-sm text-silver-mist mb-md">투명한 소통과 정직한 실력을 바탕으로 파트너십의 가치를 실현하며 흔들리지 않는 신뢰를 쌓습니다.</p>
            <div className="w-full h-px bg-outline-variant group-hover:bg-tertiary transition-colors"></div>
          </div>
          {/* Value 3: Growth */}
          <div className="group relative bg-deep-slate p-lg rounded-xl border border-outline-variant/20 hover:border-tertiary transition-all duration-500 overflow-hidden shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.05)]">
            <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <span className="material-symbols-outlined text-9xl">trending_up</span>
            </div>
            <span className="font-label-caps text-tertiary mb-md block tracking-widest">03 / 진화</span>
            <h4 className="font-headline-md text-white mb-sm">성장</h4>
            <p className="font-body-sm text-silver-mist mb-md">안주하지 않는 혁신과 지속적인 자기 계발을 통해 개인과 조직이 함께 성장하는 선순환을 만듭니다.</p>
            <div className="w-full h-px bg-outline-variant group-hover:bg-tertiary transition-colors"></div>
          </div>
          {/* Value 4: Network */}
          <div className="group relative bg-deep-slate p-lg rounded-xl border border-outline-variant/20 hover:border-tertiary transition-all duration-500 overflow-hidden shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.05)]">
            <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <span className="material-symbols-outlined text-9xl">hub</span>
            </div>
            <span className="font-label-caps text-tertiary mb-md block tracking-widest">04 / 시너지</span>
            <h4 className="font-headline-md text-white mb-sm">네트워크</h4>
            <p className="font-body-sm text-silver-mist mb-md">전국의 전문가들과 강력한 유대감을 형성하고 실시간 정보를 공유하는 협력 생태계를 구축합니다.</p>
            <div className="w-full h-px bg-outline-variant group-hover:bg-tertiary transition-colors"></div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-xl bg-black px-margin-mobile flex items-center justify-center text-center">
        <div className="max-w-4xl">
          <span className="material-symbols-outlined text-primary text-6xl mb-md">format_quote</span>
          <blockquote className="font-serif-quote text-headline-md md:text-headline-lg italic text-white leading-relaxed mb-lg">
            "우리는 단순히 누수를 잡는 것이 아니라,<br className="hidden md:block"/> 산업 현장의 흐름을 정상으로 되돌리는 <span className="text-tertiary">마스터</span>를 육성합니다."
          </blockquote>
          <cite className="font-label-caps text-primary uppercase block not-italic">— 바로크루 아카데미 대표</cite>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-xl px-margin-mobile bg-background">
        <div className="relative rounded-2xl overflow-hidden p-xl border border-outline-variant/20 flex flex-col md:flex-row items-center justify-between gap-lg bg-charcoal-canvas">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-20"></div>
          <div className="relative z-10 text-center md:text-left">
            <h2 className="font-display-hero text-headline-lg-mobile md:text-headline-lg uppercase mb-xs">흐름을 지배하라</h2>
            <p className="font-body-md text-silver-mist">최고의 교육 환경에서 당신의 가치를 증명하십시오.</p>
          </div>
          <div className="relative z-10">
            <button className="bg-primary text-on-primary px-xl py-md rounded-lg font-label-caps hover:scale-105 transition-transform active:scale-95 shadow-lg shadow-primary/20">엘리트 클래스 합류하기</button>
          </div>
        </div>
      </section>
    </main>
  );
}
