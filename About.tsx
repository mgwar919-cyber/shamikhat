
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-primary">من نحن؟</h2>
          <div className="w-24 h-1 bg-secondary mx-auto mt-4"></div>
        </div>
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <img 
              src="https://picsum.photos/seed/community/600/400" 
              alt="نساء يعملن معاً" 
              className="rounded-lg shadow-2xl w-full"
            />
          </div>
          <div className="md:w-1/2 text-lg text-gray-700 leading-relaxed">
            <h3 className="text-3xl font-bold text-dark mb-4">رسالتنا</h3>
            <p className="mb-6">
              منظمة شامخات هي منظمة طوعية غير ربحية، ملتزمة بدعم وتنمية قدرات المرأة في السودان، وتحديداً في ولاية غرب دارفور. نحن نؤمن بأن تمكين المرأة هو أساس بناء مجتمع مزدهر ومستقر.
            </p>
            <h3 className="text-3xl font-bold text-dark mb-4">رؤيتنا</h3>
            <p>
              نسعى لخلق بيئة تستطيع فيها كل امرأة تحقيق إمكانياتها الكاملة، والمساهمة بفعالية في التنمية الاقتصادية والاجتماعية لأسرتها ومجتمعها. نعمل على توفير الدعم اللازم من خلال مشاريع مدرة للدخل تضمن لهن سبل كسب العيش الكريم.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
