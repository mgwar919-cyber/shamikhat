
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section 
      id="home" 
      className="relative h-[80vh] bg-cover bg-center flex items-center justify-center text-white"
      style={{ backgroundImage: "url('https://picsum.photos/seed/sudanwomen/1600/900')" }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>
      <div className="relative z-10 text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight animate-fade-in-down">
          شامخات: تمكين المرأة لمستقبل مشرق
        </h1>
        <p className="text-lg md:text-2xl mb-8 max-w-3xl mx-auto animate-fade-in-up">
          نعمل على تنمية ودعم النساء بمشاريع مستدامة لكسب العيش وبناء مجتمع أقوى.
        </p>
        <a 
          href="#support" 
          className="bg-primary hover:bg-secondary text-white font-bold py-3 px-8 rounded-full text-lg transition-transform duration-300 ease-in-out transform hover:scale-105"
        >
          ساهمي في التغيير
        </a>
      </div>
    </section>
  );
};

export default Hero;
