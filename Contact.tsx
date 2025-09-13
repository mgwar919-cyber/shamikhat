
import React from 'react';
import { PhoneIcon } from './icons/PhoneIcon';
import { EmailIcon } from './icons/EmailIcon';
import { LocationIcon } from './icons/LocationIcon';

const ContactInfoCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md flex items-start space-x-4 space-x-reverse">
      <div className="flex-shrink-0 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center">
        {icon}
      </div>
      <div>
        <h3 className="text-xl font-bold text-dark">{title}</h3>
        <div className="text-gray-600 mt-1">{children}</div>
      </div>
    </div>
  );
};

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-light">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-primary">تواصل معنا</h2>
          <p className="text-lg text-gray-600 mt-4">نحن هنا للإجابة على استفساراتكم والترحيب بكل من يرغب في دعم رسالتنا.</p>
          <div className="w-24 h-1 bg-secondary mx-auto mt-4"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <ContactInfoCard icon={<PhoneIcon className="w-6 h-6" />} title="الهاتف">
            <a href="tel:00249969761886" className="hover:text-primary transition-colors" dir="ltr">
              00249969761886
            </a>
          </ContactInfoCard>
          <ContactInfoCard icon={<EmailIcon className="w-6 h-6" />} title="البريد الإلكتروني">
            <a href="mailto:mgwar919@gmail.com" className="hover:text-primary transition-colors">
              mgwar919@gmail.com
            </a>
          </ContactInfoCard>
          <ContactInfoCard icon={<LocationIcon className="w-6 h-6" />} title="موقعنا">
            <p>السودان - ولاية غرب دارفور</p>
            <p>مدينة الجنينة - محلية اردمتا</p>
          </ContactInfoCard>
        </div>
      </div>
    </section>
  );
};

export default Contact;
