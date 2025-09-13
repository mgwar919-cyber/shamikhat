import React from 'react';

interface ProjectCardProps {
  image: string;
  title: string;
  description: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ image, title, description }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
      <img src={image} alt={title} className="w-full h-56 object-cover" />
      <div className="p-6">
        <h3 className="text-2xl font-bold text-primary mb-2">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

const Projects: React.FC = () => {
  const projectData = [
    {
      image: "https://picsum.photos/seed/sewing/400/300",
      title: "ورشة الخياطة والتفصيل",
      description: "تتعلم النساء مهارات الخياطة من الأساسيات إلى تصميم الملابس، مما يفتح لهن أبواباً للعمل من المنزل أو إطلاق مشاريعهن الخاصة."
    },
    {
      image: "https://picsum.photos/seed/sweets/400/300",
      title: "فن صناعة الحلويات",
      description: "نقدم ورش عمل متخصصة في صناعة الحلويات والمخبوزات، لتمكين النساء من بدء مشاريع غذائية صغيرة تلبي احتياجات المجتمع."
    },
    {
      image: "https://picsum.photos/seed/stoves/400/300",
      title: "صناعة الكوانين المحسنة",
      description: "تدريب النساء على صناعة كوانين الطهي المحسنة، وهي صديقة للبيئة وأكثر كفاءة، مما يوفر لهن مصدر دخل ويحافظ على البيئة."
    }
  ];

  return (
    <section id="projects" className="py-20 bg-light">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-primary">مشاريعنا الداعمة</h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">نركز على المشاريع التي توفر للمرأة استقلالية اقتصادية وفرصاً للنمو من خلال ورش عمل متخصصة.</p>
          <div className="w-24 h-1 bg-secondary mx-auto mt-4"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectData.map((project, index) => (
            <ProjectCard 
              key={index} 
              image={project.image} 
              title={project.title} 
              description={project.description} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;