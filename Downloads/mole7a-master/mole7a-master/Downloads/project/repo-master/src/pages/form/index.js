import React, { useEffect, useState } from 'react';
import Image from 'next/image'
import Whats from '@/Components/Whats';
export default function About() {
  const phrases = [
    "وَلْيَمْلَأْكُمْ إِلَهُ الرَّجَاءِ كُلَّ سُرُورٍ وَسَلاَمٍ فِي الإِيمَانِ، لِتَزْدَادُوا فِي الرَّجَاءِ بِقُوَّةِ الرُّوحِ الْقُدُسِ. ",
    "أَيْضًا إِذَا سِرْتُ فِي وَادِي ظِلِّ الْمَوْتِ لاَ أَخَافُ شَرًّا، لأَنَّكَ أَنْتَ مَعِي.",
    "سَلاَمًا أَتْرُكُ لَكُمْ. سَلاَمِي أُعْطِيكُمْ. لَيْسَ كَمَا يُعْطِي الْعَالَمُ أُعْطِيكُمْ أَنَا. ",
    ' عِيشُوا بِالسَّلاَمِ، وَإِلهُ الْمَحَبَّةِ وَالسَّلاَمِ سَيَكُونُ مَعَكُمْ." ',
    "وَسَلاَمُ ٱللهِ ٱلَّذِي يَفُوقُ كُلَّ عَقْلٍ، يَحْفَظُ قُلُوبَكُمْ وَأَفْكَارَكُمْ فِي ٱلْمَسِيحِ يَسُوعَ. "
  ];
  const [quote, setQuote] = useState(phrases[0]);
  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    const interval = setInterval(() => {
      const random = Math.floor(Math.random() * phrases.length);
      setQuote(phrases[random]);

      // Retrigger animation
      setAnimate(false);
      requestAnimationFrame(() => {
        setAnimate(true);
      });
    }, 25000);

    return () => clearInterval(interval);
  }, []);
  return (
    <div>


      <div dir='rtl' className="grid grid-cols-1 lg:grid-cols-[1fr_3fr] gap-8 mx-auto p-5 lg:p-6 pb-8 text-right ">
        <div className="flex flex-col-reverse self-start lg:flex-col lg:contents gap-6">
  <section className="">
            <div className='rounded-xl shadow p-6 space-y-4 border border-dashed h-fit  mb-5 text-[14px]  text-justify  border-gray-300 bg-white/30 opacity-77 backdrop-blur-sm>'>
            <div dir="rtl" class="max-w-lg mx-auto    text-right font-sans">
  
<div dir="rtl" class="max-w-lg mx-auto p-3 sm:p-3  rounded-2xl text-right font-sans">
  
 
  <div class="flex items-center gap-3.5 mb-10">
    <span class="w-10 h-[3px] rounded-full bg-[#7e1215] inline-block"></span>
    <h2 class="text-3xl sm:text-4xl font-extrabold text-[#7e1215] tracking-tight">إتصل بنا</h2>
  </div>

   
  <div class="space-y-8">

   
    <div class="group flex items-start justify-between gap-4 p-4 rounded-xl transition-all duration-200 hover:bg-white hover:shadow-sm">
      <div class="space-y-1 text-[#5A5A6E] text-sm sm:text-base leading-relaxed">
        <h3 class="text-lg font-bold text-[#7e1215] mb-1.5">العنوان</h3>
        <p class="font-medium text-gray-800">شارع الكنيسة - منطقة المليحة</p>
        <p>حدائق القبة، القاهرة</p>
        <p class="text-xs sm:text-sm text-gray-400">جمهورية مصر العربية</p>
      </div>
      
      <div class="w-12 h-12 rounded-full bg-[#7e1215]/10 text-[#7e1215] flex items-center justify-center shrink-0 transition-colors duration-200 group-hover:bg-[#7e1215] group-hover:text-white">
        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z"/>
        </svg>
      </div>
    </div>

 
    <div class="group flex items-start justify-between gap-4 p-4 rounded-xl transition-all duration-200 hover:bg-white hover:shadow-sm">
      <div class="space-y-1 text-[#5A5A6E] text-sm sm:text-base">
        <h3 class="text-lg font-bold text-[#7e1215] mb-1.5">أقرب محطة للمترو</h3>
        <p class="font-medium text-gray-800">محطة منشية الصدر</p>
      </div>

      <div class="w-12 h-12 rounded-full bg-[#7e1215]/10 text-[#7e1215] flex items-center justify-center shrink-0 transition-colors duration-200 group-hover:bg-[#7e1215] group-hover:text-white">
        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2c-4 0-8 .5-8 4v9.5C4 17.43 5.57 19 7.5 19L6 20.5v.5h2l2-2h4l2 2h2v-.5L16.5 19c1.93 0 3.5-1.57 3.5-3.5V6c0-3.5-4-4-8-4zM7.5 17c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm3.5-7H6V6h5v4zm5.5 7c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm1.5-7h-5V6h5v4z"/>
        </svg>
      </div>
    </div>

   
    <div class="group flex items-start justify-between gap-4 p-4 rounded-xl transition-all duration-200 hover:bg-white hover:shadow-sm">
      <div class="space-y-1.5 text-[#5A5A6E] text-sm sm:text-base">
        <h3 class="text-lg font-bold text-[#7e1215] mb-1.5">تليفون</h3>
        <div class="flex flex-col items-start gap-1">
          <a href="tel:+288805890903" dir="ltr" class="font-medium text-gray-800 hover:text-[#7e1215] transition-colors">
            +288805890903
          </a>
          <a href="tel:+8805890903" dir="ltr" class="font-medium text-gray-800 hover:text-[#7e1215] transition-colors">
            +8805890903
          </a>
        </div>
      </div>

       <div class="w-12 h-12 rounded-full bg-[#7e1215]/10 text-[#7e1215] flex items-center justify-center shrink-0 transition-colors duration-200 group-hover:bg-[#7e1215] group-hover:text-white">
        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
        </svg>
      </div>
    </div>

  </div>
</div>

</div>
 
 
            


         

           

            </div>



     



          </section>

<Whats/>
        
        </div>


      </div>


<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3452.2292390385837!2d31.280128100000002!3d30.0876204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14583feb8bfc7ce3%3A0xfabeae994fb512!2z2YPZhtmK2LPYqSDYp9mE2LPZitiv2Kkg2KfZhNi52LDYsdin2KEg2YXYsdmK2YUg2KjYp9mE2YXZj9mE2ZHZitit2Kk!5e0!3m2!1sar!2seg!4v1757675651980!5m2!1sar!2seg" width="100%" height="700px" style={{border:"0px" ,borderTop:"6px white solid"}}    loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
 
 
    </div>
  );
}

