import React from 'react';
import { TwitterIcon, LinkedInIcon, GithubIcon, FacebookIcon, YouTubeIcon, MediumIcon } from './icons';

const SocialLink: React.FC<{ href: string, children: React.ReactNode }> = ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-[#04A6E7] transition-colors duration-200">
        {children}
    </a>
)

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#000000] text-white border-t border-white/15">
      <div className="max-w-[1440px] mx-auto py-10 px-6 md:px-12">
        <div className="flex justify-between items-center flex-col sm:flex-row gap-4">
          <p className="text-white/60 text-sm">
            &copy; {new Date().getFullYear()} <b>6B Tech</b>. All Rights Reserved.
          </p>
          <div className="flex space-x-6">
            {/* <SocialLink href="https://twitter.com"><TwitterIcon /></SocialLink> */}            
            <SocialLink href="https://www.facebook.com/6btechbd"><FacebookIcon /></SocialLink>
            <SocialLink href="https://www.linkedin.com/in/6btech/"><LinkedInIcon /></SocialLink>
            <SocialLink href="https://www.youtube.com/@6BTech"><YouTubeIcon /></SocialLink>
            <SocialLink href="https://medium.com/@6btech.bd"><MediumIcon /></SocialLink>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;