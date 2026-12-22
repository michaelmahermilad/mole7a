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


      <div dir='rtl' className="w-[96%] m-auto mt-5  mx-auto lg:p-6 pb-8 text-right ">
        <div className="flex flex-col-reverse self-start lg:flex-col lg:contents gap-6">
 

<Whats/>
        
        </div>


      </div>


<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3452.2292390385837!2d31.280128100000002!3d30.0876204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14583feb8bfc7ce3%3A0xfabeae994fb512!2z2YPZhtmK2LPYqSDYp9mE2LPZitiv2Kkg2KfZhNi52LDYsdin2KEg2YXYsdmK2YUg2KjYp9mE2YXZj9mE2ZHZitit2Kk!5e0!3m2!1sar!2seg!4v1757675651980!5m2!1sar!2seg" width="100%" height="700px" style={{border:"0px" ,borderTop:"6px white solid"}}    loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
 
 
    </div>
  );
}

