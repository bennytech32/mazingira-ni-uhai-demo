"use client";
import React, { useState } from 'react';

// === KAMUSI YA LUGHA (BILINGUAL DICTIONARY) ===
const taarifa = {
  sw: {
    nav: { nyumbani: "Nyumbani", kuhusu: "Kuhusu", kazi: "Miradi", habari: "Habari", tusaidie: "Tusaidie", badili: "🇬🇧 English" },
    hero: {
      eneo: "📍 Kilwa Masoko, Lindi",
      kichwa1: "Kilimo Bora,",
      kichwa2: "Mazingira Salama.",
      maelezo: "Tunajenga jamii inayonufaika na kilimo endelevu huku tukilinda na kutunza rasilimali za asili na mazingira yetu.",
      kitufe: "Gundua Miradi Yetu",
      picha: "/header-bg.jpg"
    },
    takwimu: {
      miti: "50,000+", mitiMaelezo: "Miti & Mikoko Iliyopandwa",
      wakulima: "1,200+", wakulimaMaelezo: "Wakulima Waliofikiwa",
      vijiji: "15+", vijijiMaelezo: "Vijiji Vinavyonufaika",
      miaka: "10+", miakaMaelezo: "Miaka ya Uzoefu"
    },
    kuhusu: {
      kichwa: "Sisi Ni Nani?",
      kichwaNdogo: "Kujenga Mustakabali wa Kijani kwa Jamii ya Kilwa",
      maelezo1: "Mazingira ni Uhai ni shirika lisilo la kiserikali linalofanya kazi bega kwa bega na wananchi wa Kilwa Masoko. Tunaamini kuwa uhai wa mwanadamu unategemea sana afya ya mazingira yanayomzunguka.",
      maelezo2: "Lengo letu kuu ni kutoa elimu, rasilimali, na mbinu za kisasa za kilimo ambazo zinainua uchumi wa mkulima bila kuharibu ikolojia ya asili na uoto wa asili.",
      kitufe: "Soma Historia Yetu",
      picha: "/kuhusu-sisi.jpg"
    },
    huduma: {
      kichwa: "Miradi Yetu Mikubwa",
      h1: "Kilimo cha Kisasa", m1: "Tunatoa elimu kwa wakulima kuhusu mbegu bora zinazohimili ukame ili kuongeza mavuno.", p1: "/mradi-kilimo.jpg",
      h2: "Utunzaji wa Mazingira", m2: "Kulinda ikolojia yetu kwa kupanda miti, kuhifadhi vyanzo vya maji na kudhibiti uharibifu.", p2: "/mradi-mazingira.jpg",
      h3: "Elimu kwa Jamii", m3: "Kuendesha semina vijijini na mashuleni kujenga uelewa juu ya mabadiliko ya tabianchi.", p3: "/mradi-elimu.jpg"
    },
    habari: {
      kichwa: "Matukio ya Hivi Karibuni",
      h1: "Zoezi la Upandaji Mikoko Pwani ya Masoko", tarehe1: "15 Feb, 2026", p1: "/habari-1.jpg",
      h2: "Mafunzo ya Kilimo cha Umwagiliaji Vijijini", tarehe2: "02 Feb, 2026", p2: "/habari-2.jpg",
      h3: "Utoaji wa Mbegu Bora kwa Wakulima 500", tarehe3: "28 Jan, 2026", p3: "/habari-3.jpg",
      soma: "Soma Zaidi ➔"
    },
    timu: {
      kichwa: "Viongozi Wetu",
      maelezo: "Watu waliojitolea kuhakikisha maono ya shirika yanatimia.",
      t1: "Mkurugenzi Mtendaji", j1: "Jina la Kiongozi",
      t2: "Afisa Mazingira Mkuu", j2: "Jina la Kiongozi",
      t3: "Mratibu wa Miradi", j3: "Jina la Kiongozi"
    },
    wabia: {
      kichwa: "Wadau Wanaotuamini",
      logo1: "/logo-wizara.png",
      logo2: "/logo-unicef.png",
      logo3: "/logo-usaid.png",
      logo4: "/logo-halmashauri.png"
    },
    mawasiliano: {
      kichwa: "Tuungane Kuokoa Mazingira",
      maelezo: "Tunakaribisha wadau kwa ushauri, ufadhili, au kujitolea. Pia unaweza kuchangia kupitia njia zifuatazo:",
      benki: "Akaunti ya Benki (CRDB): 015XXXXXXXXXX",
      simu: "Lipa Namba (M-Pesa): 5XXXXX",
      jina: "Jina lako", email: "Barua pepe", ujumbe: "Ujumbe wako...", tuma: "Tuma Ujumbe"
    },
    footer: { 
      maelezo: "Shirika linalopigania ustawi wa jamii na utunzaji wa mazingira kwa kizazi cha sasa na kijacho.",
      viungo: "Viungo Muhimu",
      wasiliana: "Wasiliana Nasi",
      haki: "Haki zote zimehifadhiwa." 
    }
  },
  en: {
    nav: { nyumbani: "Home", kuhusu: "About Us", kazi: "Projects", habari: "News", tusaidie: "Support Us", badili: "🇹🇿 Swahili" },
    hero: {
      eneo: "📍 Kilwa Masoko, Lindi",
      kichwa1: "Better Farming,",
      kichwa2: "Safe Environment.",
      maelezo: "We build a community that benefits from sustainable agriculture while protecting and conserving our natural resources and environment.",
      kitufe: "Discover Our Projects",
      picha: "/header-bg.jpg"
    },
    takwimu: {
      miti: "50,000+", mitiMaelezo: "Trees & Mangroves Planted",
      wakulima: "1,200+", wakulimaMaelezo: "Farmers Reached",
      vijiji: "15+", vijijiMaelezo: "Benefiting Villages",
      miaka: "10+", miakaMaelezo: "Years of Experience"
    },
    kuhusu: {
      kichwa: "Who We Are",
      kichwaNdogo: "Building a Greener Future for the Kilwa Community",
      maelezo1: "Mazingira ni Uhai is a non-governmental organization working hand in hand with the citizens of Kilwa Masoko. We believe that human life heavily depends on the health of the surrounding environment.",
      maelezo2: "Our main goal is to provide education, resources, and modern agricultural techniques that uplift the farmer's economy without destroying the natural ecology and vegetation.",
      kitufe: "Read Our Story",
      picha: "/kuhusu-sisi.jpg"
    },
    huduma: {
      kichwa: "Our Key Initiatives",
      h1: "Smart Agriculture", m1: "We educate farmers on drought-resistant seeds to increase crop yields.", p1: "/mradi-kilimo.jpg",
      h2: "Environmental Conservation", m2: "Protecting our ecology by planting trees, conserving water sources, and controlling degradation.", p2: "/mradi-mazingira.jpg",
      h3: "Community Education", m3: "Conducting seminars in villages and schools to build awareness on climate change.", p3: "/mradi-elimu.jpg"
    },
    habari: {
      kichwa: "Recent News & Events",
      h1: "Mangrove Planting Exercise at Masoko Coast", tarehe1: "Feb 15, 2026", p1: "/habari-1.jpg",
      h2: "Irrigation Farming Training in Villages", tarehe2: "Feb 02, 2026", p2: "/habari-2.jpg",
      h3: "Distribution of Quality Seeds to 500 Farmers", tarehe3: "Jan 28, 2026", p3: "/habari-3.jpg",
      soma: "Read More ➔"
    },
    timu: {
      kichwa: "Our Leadership",
      maelezo: "Dedicated individuals ensuring the organization's vision becomes a reality.",
      t1: "Executive Director", j1: "Leader's Name",
      t2: "Chief Environmental Officer", j2: "Leader's Name",
      t3: "Project Coordinator", j3: "Leader's Name"
    },
    wabia: {
      kichwa: "Our Trusted Partners",
      logo1: "/logo-wizara.png",
      logo2: "/logo-unicef.png",
      logo3: "/logo-usaid.png",
      logo4: "/logo-halmashauri.png"
    },
    mawasiliano: {
      kichwa: "Join Us in Saving Nature",
      maelezo: "We welcome stakeholders for advice, funding, or volunteering. You can also donate via:",
      benki: "Bank Account (CRDB): 015XXXXXXXXXX",
      simu: "Lipa Namba (M-Pesa): 5XXXXX",
      jina: "Your Name", email: "Email Address", ujumbe: "Your Message...", tuma: "Send Message"
    },
    footer: { 
      maelezo: "An organization striving for community welfare and environmental conservation for current and future generations.",
      viungo: "Quick Links",
      wasiliana: "Contact Us",
      haki: "All rights reserved." 
    }
  }
};

export default function LandingPage() {
  const [lang, setLang] = useState<'sw' | 'en'>('sw');
  const t = taarifa[lang];

  // Component ya Icon ya Mtu kwa ajili ya Viongozi
  const UserIcon = () => (
    <svg className="w-full h-full text-slate-400 bg-slate-100 p-6" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
    </svg>
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-green-200">
      
      {/* 1. Navbar */}
      <nav className="bg-white/95 backdrop-blur-md shadow-sm fixed w-full z-50 top-0 border-b border-green-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="bg-green-600 text-white p-2 rounded-lg text-xl shadow-md">🌱</div>
              <span className="font-bold text-xl md:text-2xl text-green-800 tracking-tight hidden sm:block">Mazingira ni Uhai</span>
            </div>
            <div className="hidden lg:flex space-x-6 items-center">
              <a href="#nyumbani" className="text-slate-600 hover:text-green-600 font-medium transition-colors">{t.nav.nyumbani}</a>
              <a href="#kuhusu" className="text-slate-600 hover:text-green-600 font-medium transition-colors">{t.nav.kuhusu}</a>
              <a href="#miradi" className="text-slate-600 hover:text-green-600 font-medium transition-colors">{t.nav.kazi}</a>
              <a href="#habari" className="text-slate-600 hover:text-green-600 font-medium transition-colors">{t.nav.habari}</a>
              
              <button onClick={() => setLang(lang === 'sw' ? 'en' : 'sw')} className="ml-2 border border-slate-300 text-slate-700 hover:bg-slate-100 px-4 py-1.5 rounded-full font-medium transition-colors text-sm">
                {t.nav.badili}
              </button>

              <a href="#wasiliana" className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-full font-semibold transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
                {t.nav.tusaidie}
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* 2. Hero Section */}
      <section id="nyumbani" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 flex items-center justify-center min-h-[90vh] overflow-hidden bg-green-900">
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-green-900 via-green-800 to-green-950">
          <img src={t.hero.picha} alt="Header Background" className="w-full h-full object-cover opacity-40 mix-blend-overlay" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-10">
          <span className="inline-block py-1 px-3 rounded-full bg-green-500/30 text-green-100 border border-green-400/30 font-medium text-sm mb-6 backdrop-blur-sm shadow-sm">
            {t.hero.eneo}
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 drop-shadow-2xl leading-tight">
            {t.hero.kichwa1}<br/><span className="text-green-400">{t.hero.kichwa2}</span>
          </h1>
          <p className="text-lg md:text-2xl text-green-50 mb-10 max-w-2xl mx-auto font-light drop-shadow-md">
            {t.hero.maelezo}
          </p>
          <div className="flex justify-center">
            <a href="#miradi" className="bg-white text-green-800 hover:bg-green-50 px-8 py-4 rounded-full font-bold text-lg transition-all shadow-xl hover:scale-105">
              {t.hero.kitufe}
            </a>
          </div>
        </div>
      </section>

      {/* 3. Takwimu */}
      <section className="bg-green-600 py-10 relative z-20 -mt-8 mx-4 md:mx-auto max-w-6xl rounded-2xl shadow-2xl overflow-hidden border border-green-500">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center px-6">
          <div><h3 className="text-4xl font-extrabold text-white mb-1">{t.takwimu.miti}</h3><p className="text-green-100 text-sm font-medium">{t.takwimu.mitiMaelezo}</p></div>
          <div><h3 className="text-4xl font-extrabold text-white mb-1">{t.takwimu.wakulima}</h3><p className="text-green-100 text-sm font-medium">{t.takwimu.wakulimaMaelezo}</p></div>
          <div><h3 className="text-4xl font-extrabold text-white mb-1">{t.takwimu.vijiji}</h3><p className="text-green-100 text-sm font-medium">{t.takwimu.vijijiMaelezo}</p></div>
          <div><h3 className="text-4xl font-extrabold text-white mb-1">{t.takwimu.miaka}</h3><p className="text-green-100 text-sm font-medium">{t.takwimu.miakaMaelezo}</p></div>
        </div>
      </section>

      {/* 4. Kuhusu Sisi */}
      <section id="kuhusu" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative">
              <div className="absolute -inset-4 bg-green-100 rounded-3xl transform -rotate-3 z-0"></div>
              <div className="relative z-10 rounded-2xl shadow-2xl overflow-hidden bg-slate-200 w-full h-[500px] flex items-center justify-center">
                <img src={t.kuhusu.picha} alt="Kuhusu Sisi" className="object-cover w-full h-full" />
              </div>
            </div>
            <div className="lg:w-1/2">
              <span className="text-green-600 font-bold tracking-wider uppercase text-sm">{t.kuhusu.kichwa}</span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mt-2 mb-6 leading-tight">{t.kuhusu.kichwaNdogo}</h2>
              <p className="text-slate-600 text-lg mb-6 leading-relaxed">{t.kuhusu.maelezo1}</p>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed">{t.kuhusu.maelezo2}</p>
              <button className="bg-green-100 text-green-800 hover:bg-green-200 px-6 py-3 rounded-full font-semibold transition-colors">
                {t.kuhusu.kitufe} &rarr;
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Miradi Yetu */}
      <section id="miradi" className="py-24 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-green-900 mb-4">{t.huduma.kichwa}</h2>
            <div className="h-1.5 w-24 bg-green-500 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[ 
              { title: t.huduma.h1, desc: t.huduma.m1, img: t.huduma.p1 },
              { title: t.huduma.h2, desc: t.huduma.m2, img: t.huduma.p2 },
              { title: t.huduma.h3, desc: t.huduma.m3, img: t.huduma.p3 }
            ].map((mradi, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 overflow-hidden group border border-slate-100">
                <div className="h-60 bg-slate-200 overflow-hidden relative">
                  <img src={mradi.img} alt={mradi.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <h3 className="absolute bottom-4 left-6 text-2xl font-bold text-white drop-shadow-md">{mradi.title}</h3>
                </div>
                <div className="p-8"><p className="text-slate-600 leading-relaxed">{mradi.desc}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Habari na Matukio (Picha za Manual zinasubiriwa hapa) */}
      <section id="habari" className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-green-900 mb-4">{t.habari.kichwa}</h2>
              <div className="h-1.5 w-24 bg-orange-500 rounded-full"></div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[ 
              { title: t.habari.h1, date: t.habari.tarehe1, img: t.habari.p1 },
              { title: t.habari.h2, date: t.habari.tarehe2, img: t.habari.p2 },
              { title: t.habari.h3, date: t.habari.tarehe3, img: t.habari.p3 }
            ].map((habari, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="h-48 bg-slate-200 rounded-2xl overflow-hidden mb-4 relative flex items-center justify-center">
                  <span className="text-slate-400 absolute z-0 text-sm">Weka picha ({habari.img})</span>
                  <img src={habari.img} alt={habari.title} className="w-full h-full object-cover relative z-10 group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute top-4 left-4 bg-white text-green-800 text-xs font-bold px-3 py-1 rounded-full z-20 shadow-sm">{habari.date}</div>
                </div>
                <h3 className="text-xl font-bold text-slate-800 group-hover:text-green-600 transition-colors mb-2">{habari.title}</h3>
                <p className="text-green-600 font-semibold text-sm">{t.habari.soma}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Timu Yetu (Kwa kutumia Icons badala ya Picha) */}
      <section className="py-24 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-green-900 mb-4">{t.timu.kichwa}</h2>
          <p className="text-slate-600 mb-12 max-w-2xl mx-auto">{t.timu.maelezo}</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 max-w-4xl mx-auto">
            {[ 
              { name: t.timu.j1, title: t.timu.t1 },
              { name: t.timu.j2, title: t.timu.t2 },
              { name: t.timu.j3, title: t.timu.t3 }
            ].map((leader, i) => (
              <div key={i} className="text-center">
                <div className="w-32 h-32 mx-auto rounded-full border-4 border-white shadow-xl overflow-hidden mb-4 bg-white">
                  <UserIcon />
                </div>
                <h4 className="font-bold text-lg text-slate-800">{leader.name}</h4>
                <p className="text-green-600 text-sm">{leader.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Wadau Wanaotuamini (Na Logo za Manual) */}
      <section className="py-12 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-8">{t.wabia.kichwa}</p>
          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Logo zitasoma hapa ukiziweka kwenye folder la public */}
            <div className="h-16 w-32 bg-slate-100 rounded flex items-center justify-center text-xs text-slate-400 overflow-hidden relative">
              Logo 1
              <img src={t.wabia.logo1} alt="Partner 1" className="absolute inset-0 w-full h-full object-contain p-2" />
            </div>
            <div className="h-16 w-32 bg-slate-100 rounded flex items-center justify-center text-xs text-slate-400 overflow-hidden relative">
              Logo 2
              <img src={t.wabia.logo2} alt="Partner 2" className="absolute inset-0 w-full h-full object-contain p-2" />
            </div>
            <div className="h-16 w-32 bg-slate-100 rounded flex items-center justify-center text-xs text-slate-400 overflow-hidden relative">
              Logo 3
              <img src={t.wabia.logo3} alt="Partner 3" className="absolute inset-0 w-full h-full object-contain p-2" />
            </div>
            <div className="h-16 w-32 bg-slate-100 rounded flex items-center justify-center text-xs text-slate-400 overflow-hidden relative">
              Logo 4
              <img src={t.wabia.logo4} alt="Partner 4" className="absolute inset-0 w-full h-full object-contain p-2" />
            </div>
          </div>
        </div>
      </section>

      {/* 9. Mawasiliano & Michango */}
      <section id="wasiliana" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-green-900 rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
            <div className="p-10 md:p-16 lg:w-5/12 flex flex-col justify-center relative overflow-hidden bg-green-900">
              <div className="absolute top-0 left-0 w-full h-full bg-green-800 opacity-50 z-0"></div>
              <div className="relative z-10">
                <h2 className="text-3xl font-bold text-white mb-4">{t.mawasiliano.kichwa}</h2>
                <p className="text-green-100 mb-8 text-lg">{t.mawasiliano.maelezo}</p>
                <div className="bg-green-950/50 rounded-xl p-5 mb-8 border border-green-700/50">
                  <h4 className="text-orange-400 font-bold mb-3 flex items-center gap-2"><span>💳</span> Tusaidie Kufikia Malengo:</h4>
                  <p className="text-green-50 text-sm mb-2 font-mono">{t.mawasiliano.benki}</p>
                  <p className="text-green-50 text-sm font-mono">{t.mawasiliano.simu}</p>
                </div>
              </div>
            </div>
            <div className="p-10 md:p-16 lg:w-7/12 bg-white">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div><input type="text" placeholder={t.mawasiliano.jina} className="w-full px-5 py-4 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-green-500" /></div>
                  <div><input type="email" placeholder={t.mawasiliano.email} className="w-full px-5 py-4 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-green-500" /></div>
                </div>
                <div><textarea rows={5} placeholder={t.mawasiliano.ujumbe} className="w-full px-5 py-4 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-green-500"></textarea></div>
                <button type="button" className="w-full md:w-auto bg-green-600 text-white font-bold py-4 px-10 rounded-xl hover:bg-green-700 transition-colors shadow-lg">
                  {t.mawasiliano.tuma}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Footer ya Kisasa (Modern Footer) */}
      <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            
            {/* Column 1: Brand */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-green-600 text-white p-2 rounded-lg text-lg">🌱</div>
                <span className="font-bold text-2xl text-white tracking-tight">Mazingira ni Uhai</span>
              </div>
              <p className="text-slate-400 leading-relaxed text-sm pr-4">
                {t.footer.maelezo}
              </p>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6">{t.footer.viungo}</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li><a href="#nyumbani" className="hover:text-green-500 transition-colors">➔ {t.nav.nyumbani}</a></li>
                <li><a href="#kuhusu" className="hover:text-green-500 transition-colors">➔ {t.nav.kuhusu}</a></li>
                <li><a href="#miradi" className="hover:text-green-500 transition-colors">➔ {t.nav.kazi}</a></li>
                <li><a href="#habari" className="hover:text-green-500 transition-colors">➔ {t.nav.habari}</a></li>
              </ul>
            </div>

            {/* Column 3: Contact Info */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6">{t.footer.wasiliana}</h4>
              <ul className="space-y-4 text-sm text-slate-400">
                <li className="flex items-start gap-3">
                  <span className="text-green-500 text-lg">📍</span> 
                  <span>Kilwa Masoko, Lindi<br/>Tanzania</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-green-500 text-lg">📧</span> 
                  <span>info@mazingiranuhai.or.tz</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-green-500 text-lg">📞</span> 
                  <span>+255 XXX XXX XXX</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar & Developer Credit */}
          <div className="border-t border-slate-800/80 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
            <p>&copy; {new Date().getFullYear()} Mazingira ni Uhai. {t.footer.haki}</p>
            <p className="text-center md:text-right">
              System Designed & Developed by <br className="md:hidden" />
              <a href="mailto:info@b-techgroup.co.tz" className="text-green-500 font-bold tracking-widest ml-1 text-base hover:text-green-400 transition-colors">
                B-TECH GROUP
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}