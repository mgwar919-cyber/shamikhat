import React from 'react';
import { HeartIcon } from './icons/HeartIcon';
import { VolunteerIcon } from './icons/VolunteerIcon';
import { LightbulbIcon } from './icons/LightbulbIcon';

const CtaSection: React.FC = () => {
  return (
    <section id="support" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-primary">كوني جزءاً من التغيير</h2>
          <p className="text-lg text-gray-600 mt-4 max-w-3xl mx-auto">دعمك يمكننا من إطلاق ورش عمل تدريبية ومشاريع كسب عيش مستدامة. كل مساهمة تصنع فارقاً.</p>
          <div className="w-24 h-1 bg-secondary mx-auto mt-4"></div>
        </div>
        <div className="flex flex-col lg:flex-row justify-center items-stretch gap-8">
          
          {/* Volunteer Card */}
          <div className="w-full lg:w-1/3 bg-light p-8 rounded-lg shadow-lg text-center flex flex-col items-center hover:shadow-xl transition-shadow duration-300">
            <div className="p-4 bg-primary rounded-full mb-4">
               <VolunteerIcon className="w-12 h-12 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-dark mb-4">تطوعي معنا</h3>
            <p className="text-gray-700 mb-6 flex-grow">
              انضمي لفريقنا وساهمي بوقتك وخبرتك في تمكين أخواتك من خلال برامجنا وورش العمل.
            </p>
            <a href="mailto:mgwar919@gmail.com" className="font-semibold text-primary text-lg hover:underline">
              تواصلي للتطوع
            </a>
          </div>

          {/* Livelihood Projects Card (NEW) */}
          <div className="w-full lg:w-1/3 bg-primary text-white p-8 rounded-lg shadow-2xl text-center flex flex-col items-center transform lg:scale-105 order-first lg:order-none">
            <div className="p-4 bg-white rounded-full mb-4">
              <LightbulbIcon className="w-12 h-12 text-secondary" />
            </div>
            <h3 className="text-3xl font-bold mb-4">مشاريع كسب العيش</h3>
            <p className="mb-6 flex-grow">
              نقيم ورشاً تدريبية لتزويد النساء بالمهارات اللازمة لإطلاق مشاريع مدرة للدخل وتأمين مستقبل أسرهن عبر الورش التدريبية.
            </p>
            <a href="#projects" className="font-bold bg-white text-primary py-3 px-6 rounded-full hover:bg-light transition-colors duration-300">
                اكتشفي مشاريعنا
            </a>
          </div>

          {/* Donate Card */}
          <div className="w-full lg:w-1/3 bg-light p-8 rounded-lg shadow-lg text-center flex flex-col items-center hover:shadow-xl transition-shadow duration-300">
            <div className="p-4 bg-primary rounded-full mb-4">
              <HeartIcon className="w-12 h-12 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-dark mb-4">ادعمينا مادياً</h3>
            <p className="text-gray-700 mb-6 flex-grow">
              تبرعك يمول ورش العمل ويوفر المواد الأولية التي تحتاجها النساء لبدء مشاريعهن وتحقيق استقلالهن المالي.
            </p>
            <p className="font-semibold text-dark text-lg">
              للدعم عبر بنكك:
            </p>
             <p className="mt-2 text-3xl font-bold bg-white text-primary py-2 px-4 rounded-md">
              3401926
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CtaSection;
