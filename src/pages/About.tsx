import React, { useEffect } from 'react';

const About: React.FC = () => {
  useEffect(() => {
    // Micro-interactions and subtle effects
    const interactables = document.querySelectorAll('a, button');
    
    const handleMouseDown = (e: Event) => {
      (e.currentTarget as HTMLElement).style.transform = 'scale(0.95)';
    };
    const handleMouseUp = (e: Event) => {
      (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
    };
    const handleMouseLeave = (e: Event) => {
      (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
    };

    interactables.forEach(el => {
      el.addEventListener('mousedown', handleMouseDown);
      el.addEventListener('mouseup', handleMouseUp);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    return () => {
      interactables.forEach(el => {
        el.removeEventListener('mousedown', handleMouseDown);
        el.removeEventListener('mouseup', handleMouseUp);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  return (
    <div className="bg-background text-on-surface selection:bg-primary selection:text-on-primary">
      <main>
        {/* Hero Section */}
        <section className="relative h-[614px] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              className="w-full h-full object-cover opacity-40 filter grayscale" 
              alt="A cinematic, high-contrast black and white shot of a modern industrial facility with complex piping and technical equipment." 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7V9itvs50bPrXejnrV6s0NH56ruu85HJiQmnHozDYxaW35ro4Z_IPNinh-U8Ryivq3MpJbdiAVZSdXvL7qBKvPzrGQgfXplTFgcLJG-Gt2KMqtasgJa3aG18xWLYZ9PhMnmhUqdPQTNDeJHO6YxWXqRNknUNI4N5S6FdYV2UI5mqd8ajrL1kl1lgCh66enEj9myLtV7O-3a4NvbUyzPCCX9XqCqDMWw9uS1u_cz6eAAc0RylsY357eSAFM9-KGFLmuI9AvX42QQ"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
          </div>
          <div className="relative z-10 px-margin-desktop">
            <h1 className="font-display-hero text-display-hero uppercase">현장의 흐름을<br/><span className="text-primary">마스터하다</span></h1>
            <p className="mt-md max-w-xl font-body-lg text-body-lg text-silver-mist">누수 탐지를 정예 기술 공예로 재정의합니다. 세계 최고의 정밀 기술자들에게 수력학적 무결성의 예술을 전수합니다.</p>
          </div>
        </section>

        {/* Greeting Section */}
        <section className="px-margin-desktop py-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-xl items-center">
            <div className="relative group">
              <div className="absolute -inset-base bg-secondary-fixed rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
              <img 
                className="relative rounded-xl w-full h-[500px] object-cover cinematic-shadow" 
                alt="A professional portrait of a senior technical instructor in a dark, moody environment." 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2yltzWXOKfiWPKFe_OlhMA4gNZK1kmnazHiPLbP5I4aOw9mSuqFHf6r1DVbQY0dZ6xWLATOaVMmLHqgSqK7u7JLjILiJWdD02oyLtIxpJj0SHJrn6dKV1bqnLy_eynNLlP_RBs5QJLJYh0kSAXJcxJ3rqcv-kF9d_3B7U3Tm_aQuxBvxT01fKC-jrlQdEC8zjqo5jB0EZq4f0goV-C5Kv-_k7PhOMkV0C7TRY6PEjSfzdeYWaxghB7EwMPTJJGFcfAJarmxIe_Q"
              />
            </div>
            <div className="space-y-md">
              <span className="font-label-caps text-label-caps text-primary tracking-widest uppercase">디렉터 메시지</span>
              <h2 className="font-headline-lg text-headline-lg">정밀함은 행위가 아니라 습관입니다.</h2>
              <p className="font-serif-quote text-serif-quote italic text-secondary-container">"바로공크루 아카데미에서는 단순한 배관 기술을 가르치지 않습니다. 우리의 사명은 엄격한 방법론과 시네마틱한 정밀함을 통해 이 직업을 기술적 예술의 형태로 변화시키는 것입니다."</p>
              <p className="font-body-md text-body-md text-on-surface-variant">기술적 탁월함이 무대의 주인공이 되어야 한다는 원칙 아래 설립되었습니다. 우리는 고급 초음파 이론과 결합된 커리큘럼을 개발했습니다. 모든 졸업생은 단순한 자격증이 아닌, 숙련의 유산을 가지고 현장으로 나갑니다.</p>
              <div className="pt-sm">
                <p className="font-body-lg text-body-lg font-bold">아서 V. 바로</p>
                <p className="font-label-caps text-label-caps text-silver-mist">설립자 겸 최고 기술 책임자</p>
              </div>
            </div>
          </div>
        </section>

        {/* History & Certification Timeline */}
        <section className="bg-subtle-ash py-xl px-margin-desktop border-y border-outline-variant">
          <div className="text-center mb-xl">
            <h2 className="font-headline-lg text-headline-lg mb-xs">엘리트 교수진</h2>
            <p className="font-body-md text-body-md text-silver-mist">기술적 탁월함이 무대의 주인공이 되어야 한다는 원칙 아래 설립되었습니다. 우리는 고급 초음파 이론과 결합된 커리큘럼을 개발했습니다. 모든 졸업생은 단순한 자격증이 아닌, 숙련의 유산을 가지고 현장으로 나갑니다.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-md relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-[1px] bg-iron-gray -translate-y-1/2 z-0"></div>
            
            {/* Event 1 */}
            <div className="relative z-10 bg-charcoal-canvas p-md rounded-lg cinematic-shadow border border-deep-slate spotlight-hover">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center mb-sm">
                <span className="material-symbols-outlined text-on-primary">foundation</span>
              </div>
              <span className="font-label-caps text-label-caps text-primary">2014</span>
              <h3 className="font-headline-sm text-headline-sm mt-xs">설립</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-sm">고압 산업 시스템을 위한 전문 컨설팅 업체로 설립되었습니다.</p>
            </div>
            
            {/* Event 2 */}
            <div className="relative z-10 bg-charcoal-canvas p-md rounded-lg cinematic-shadow border border-deep-slate spotlight-hover">
              <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center mb-sm">
                <span className="material-symbols-outlined text-on-secondary-container">verified</span>
              </div>
              <span className="font-label-caps text-label-caps text-secondary-container">2017</span>
              <h3 className="font-headline-sm text-headline-sm mt-xs">ISO 인증</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-sm">초음파 누수 탐지 표준에 대한 글로벌 인지도를 확보했습니다.</p>
            </div>
            
            {/* Event 3 */}
            <div className="relative z-10 bg-charcoal-canvas p-md rounded-lg cinematic-shadow border border-deep-slate spotlight-hover">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center mb-sm">
                <span className="material-symbols-outlined text-on-primary">school</span>
              </div>
              <span className="font-label-caps text-label-caps text-primary">2020</span>
              <h3 className="font-headline-sm text-headline-sm mt-xs">아카데미 개교</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-sm">기술자를 위한 최초의 '마스터클래스' 커리큘럼으로 교육을 공식화했습니다.</p>
            </div>
            
            {/* Event 4 */}
            <div className="relative z-10 bg-charcoal-canvas p-md rounded-lg cinematic-shadow border border-deep-slate spotlight-hover">
              <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center mb-sm">
                <span className="material-symbols-outlined text-on-secondary-container">public</span>
              </div>
              <span className="font-label-caps text-label-caps text-secondary-container">현재</span>
              <h3 className="font-headline-sm text-headline-sm mt-xs">글로벌 확장</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-sm">5개 대륙에 걸쳐 인증된 '엘리트 크루'를 배치하고 있습니다.</p>
            </div>
          </div>
        </section>

        {/* Instructors Section */}
        <section className="px-margin-desktop py-xl">
          <div className="flex flex-col md:flex-row justify-between items-end mb-xl gap-md">
            <div className="max-w-2xl">
              <h2 className="font-headline-lg text-headline-lg">정밀함은 행위가 아니라 습관입니다.</h2>
              <p className="font-body-lg text-body-lg text-silver-mist mt-xs">Taught by the masters who wrote the protocols. Our instructors aren't just teachers; they are active field legends.</p>
            </div>
            <button className="border border-outline px-md py-xs rounded-lg hover:bg-on-surface hover:text-background transition-all">View Full Faculty</button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
            {/* Instructor 1 */}
            <div className="group bg-charcoal-canvas rounded-xl overflow-hidden border border-deep-slate cinematic-shadow transition-transform hover:-translate-y-2">
              <div className="h-80 overflow-hidden">
                <img 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
                  alt="A professional male instructor in his late 40s, dressed in a sharp dark technician's uniform." 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqElrV0KTsvrG0WWjTf82pBliJMFZsGRRxaKC7wt8Vuoh4MJpWiFuRN0YBVX2NXstkUL6UFa1oGcrhsqO3ypzqxE6u7BIVeKDYkUGU1dK0bfeHLw5OkAfybCo9CCQiguSqFfw3Y0cROFb7521_tFUKe7FYyPw73iSd_0wTnnIgsTEv7O4AgPL_0-kXFKtfdEXn4r-ZRPbzfcs4L39PnuoTyaCwL7rBxQeHiH4A_uUs0MOdCW1zSZ77xzqivyQNyvecVVp-E-zzeg"
                />
              </div>
              <div className="p-md relative">
                <div className="absolute top-0 right-md -translate-y-1/2 bg-primary px-sm py-1 rounded-full text-on-primary font-label-caps text-[10px]">초음파 부문장</div>
                <h4 className="font-headline-sm text-headline-sm">마커스 스털링</h4>
                <p className="text-primary font-label-caps text-[12px] mb-sm">20년 이상의 경력</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">지표 하부 이상 징후에 대한 열화상 및 음향 상관 분석 전문</p>
              </div>
            </div>
            
            {/* Instructor 2 */}
            <div className="group bg-charcoal-canvas rounded-xl overflow-hidden border border-deep-slate cinematic-shadow transition-transform hover:-translate-y-2">
              <div className="h-80 overflow-hidden">
                <img 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
                  alt="A high-end professional female instructor standing confidently in a technical control room." 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOOxB9CoPwxg-YHNjEXBCTuBFyQ11MfeCZIIthOMp9JPuRlGuONBIxWJJQCth5o9m00axkb7FssRyyYgroU_1xM7HNXsmRv3x8PgFae0AtheMsisArpENN_FRc3esyJa_Q5xRQf7jonisxf7zFlPO3Eq-lKgBkxH7ExkvU114rAebCnf5MLvttH-da7bev3Aq1sg8EOyT30gNIRUjzoNg4ubAJiLI1TJldZt4eIH3hR_rQszWY1kSQmhNR7UloM4-DGf_wFYUHWA"
                />
              </div>
              <div className="p-md relative">
                <div className="absolute top-0 right-md -translate-y-1/2 bg-secondary-container px-sm py-1 rounded-full text-on-secondary-container font-label-caps text-[10px]">유압 분석가</div>
                <h4 className="font-headline-sm text-headline-sm">엘레나 볼코프 박사</h4>
                <p className="text-primary font-label-caps text-[12px] mb-sm">유체역학 박사</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">압력파 분석 및 누수 패턴 모델링 분야의 업계 최고 전문가</p>
              </div>
            </div>
            
            {/* Instructor 3 */}
            <div className="group bg-charcoal-canvas rounded-xl overflow-hidden border border-deep-slate cinematic-shadow transition-transform hover:-translate-y-2">
              <div className="h-80 overflow-hidden">
                <img 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
                  alt="A portrait of a male technical master in a dark workshop environment filled with precision tools." 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcpOvXh6kswICgCZkdEQrbyk4iJ3QaGVglvCyHJc_YfEv8EPyQtmmoRuSfbYgDViOnu8ZR7ddB9u6yWgLNW1NMixn3jz5_NkIQPi7hAGqbZ0fJy5ohvcwgQpTrx_1XEJFkOme6KocusEUeHBgkFyNboJHjclBEzVbG6-xUFLMvfGiom_d_6KUbbzMYljZOSgqMCSlrnqsRnXRehx8jcyh9ghPc4-dCMt6efNpY-fB326YsiD5i_3GkJOrfhgJiUqNi0-bvk9EqgQ"
                />
              </div>
              <div className="p-md relative">
                <div className="absolute top-0 right-md -translate-y-1/2 bg-primary px-sm py-1 rounded-full text-on-primary font-label-caps text-[10px]">현장 운영 지휘관</div>
                <h4 className="font-headline-sm text-headline-sm">줄리안 손</h4>
                <p className="text-primary font-label-caps text-[12px] mb-sm">전직 군사 엔지니어</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">고위험 긴급 봉쇄 및 신속 대응 전술 복구 전문가</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default About;
