
import React from 'react';

// Generic Icon Props
interface IconProps {
  className?: string;
}

export const MenuIcon: React.FC<IconProps> = ({ className = "h-6 w-6" }) => (
  <svg className={className} stroke="currentColor" fill="none" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
  </svg>
);

export const XIcon: React.FC<IconProps> = ({ className = "h-6 w-6" }) => (
  <svg className={className} stroke="currentColor" fill="none" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
  </svg>
);

export const WebDevIcon: React.FC<IconProps> = ({ className = "h-8 w-8 text-sky-400" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
);

export const MobileAppIcon: React.FC<IconProps> = ({ className = "h-8 w-8 text-sky-400" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
);

export const UiUxIcon: React.FC<IconProps> = ({ className = "h-8 w-8 text-sky-400" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
);

export const CloudIcon: React.FC<IconProps> = ({ className = "h-8 w-8 text-sky-400" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
    </svg>
);

export const VideoEditingIcon: React.FC<IconProps> = ({ className = "h-8 w-8 text-sky-400" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
);

export const SeoIcon: React.FC<IconProps> = ({ className = "h-8 w-8 text-sky-400" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m4-3h-4" />
    </svg>
);

export const SmmIcon: React.FC<IconProps> = ({ className = "h-8 w-8 text-sky-400" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a2 2 0 01-2-2V7a2 2 0 012-2h4M9 12h6" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12H5.5a1.5 1.5 0 01-1.5-1.5V7.5a1.5 1.5 0 011.5-1.5H8" />
    </svg>
);

export const NetworkingIcon: React.FC<IconProps> = ({ className = "h-8 w-8 text-sky-400" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.86 13.82 9 14.384 9 15c0 2.21-1.79 4-4 4s-4-1.79-4-4 1.79-4 4-4c.616 0 1.18.14 1.658.316m8.684-2.658C18.14 8.18 17.616 8 17 8c-2.21 0-4 1.79-4 4s1.79 4 4 4c.616 0 1.18-.14 1.658-.316M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);


export const TwitterIcon: React.FC<IconProps> = ({ className = "h-6 w-6" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
  </svg>
);

export const LinkedInIcon: React.FC<IconProps> = ({ className = "h-6 w-6" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
  </svg>
);

export const GithubIcon: React.FC<IconProps> = ({ className = "h-6 w-6" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.164 6.839 9.49.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.031-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.03 1.595 1.03 2.688 0 3.848-2.338 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.001 10.001 0 0022 12c0-5.523-4.477-10-10-10z" clipRule="evenodd" />
  </svg>
);

export const FacebookIcon: React.FC<IconProps> = ({ className = "h-6 w-6" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
  </svg>
);

export const YouTubeIcon: React.FC<IconProps> = ({ className = "h-6 w-6" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M21.582,6.186c-0.23-0.854-0.908-1.532-1.762-1.762C18.254,4,12,4,12,4S5.746,4,4.18,4.424c-0.854,0.23-1.532,0.908-1.762,1.762C2,7.752,2,12,2,12s0,4.248,0.418,5.814c0.23,0.854,0.908,1.532,1.762,1.762C5.746,20,12,20,12,20s6.254,0,7.82-0.424c0.854-0.23,1.532-0.908,1.762-1.762C22,16.248,22,12,22,12S22,7.752,21.582,6.186z M10,15.464V8.536L16,12L10,15.464z" />
  </svg>
);

export const MediumIcon: React.FC<IconProps> = ({ className = "h-6 w-6" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5.992 4h4.216c2.316 0 3.792 1.348 3.792 3.696v.192c0 1.488-.72 2.688-1.872 3.312l2.352 5.136h-2.208l-2.064-4.8h-1.632v4.8h-2.592V4zm2.592 2.208v3.6h1.584c1.152 0 1.824-.72 1.824-1.824s-.624-1.776-1.824-1.776H8.584zM18.484 4h2.208c1.152 0 1.824.72 1.824 1.824s-.672 1.824-1.824 1.824h-2.208V4zm0 5.424h2.496c1.44 0 2.256 1.056 2.256 2.448s-.816 2.448-2.256 2.448h-2.496v-4.896z"></path>
  </svg>
);

export const ExternalLinkIcon: React.FC<IconProps> = ({ className = "h-5 w-5" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
);

export const PhoneIcon: React.FC<IconProps> = ({ className = "h-6 w-6" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

export const CheckIcon: React.FC<IconProps> = ({ className = "h-6 w-6" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

export const CodeCorpIcon: React.FC<IconProps> = ({ className = "h-10 w-auto text-slate-300" }) => (
    <svg className={className} viewBox="0 0 120 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M15 5L5 15V25L15 35H25L35 25V15L25 5H15Z M10 16.2L15.2 20L10 23.8V16.2Z M20 10.8L25 13.7V26.3L20 29.2L15 26.3V13.7L20 10.8Z M30 16.2V23.8L24.8 20L30 16.2Z" />
        <text x="45" y="28" fontFamily="Poppins, sans-serif" fontSize="20" fontWeight="600">CodeCorp</text>
    </svg>
);

// export const Green University of Bangladesh: React.FC<IconProps> = ({ className = "h-10 w-auto text-slate-300" }) => (
//     <svg className={className} viewBox="0 0 120 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
//         <path d="M15 5L5 15V25L15 35H25L35 25V15L25 5H15Z M10 16.2L15.2 20L10 23.8V16.2Z M20 10.8L25 13.7V26.3L20 29.2L15 26.3V13.7L20 10.8Z M30 16.2V23.8L24.8 20L30 16.2Z" />
//         <text x="45" y="28" fontFamily="Poppins, sans-serif" fontSize="20" fontWeight="600">CodeCorp</text>
//     </svg>
// );

export const InnovateIOIcon: React.FC<IconProps> = ({ className = "h-10 w-auto text-slate-300" }) => (
    <svg className={className} viewBox="0 0 130 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="20" r="15" fill="none" stroke="currentColor" strokeWidth="3" />
        <circle cx="20" cy="20" r="5" />
        <text x="45" y="28" fontFamily="Poppins, sans-serif" fontSize="20" fontWeight="600">InnovateIO</text>
    </svg>
);

export const DataSysIcon: React.FC<IconProps> = ({ className = "h-10 w-auto text-slate-300" }) => (
    <svg className={className} viewBox="0 0 120 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M5 10H15V30H5V10Z M20 15H30V30H20V15Z M35 5H45V30H35V5Z" />
        <text x="55" y="28" fontFamily="Poppins, sans-s-serif" fontSize="20" fontWeight="600">DataSys</text>
    </svg>
);

export const QuantumLeapIcon: React.FC<IconProps> = ({ className = "h-10 w-auto text-slate-300" }) => (
    <svg className={className} viewBox="0 0 170 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 5 C 35 5, 35 35, 20 35 S 5 35, 5 20 S 5 5, 20 5" fill="none" stroke="currentColor" strokeWidth="3" />
        <path d="M20 5 L 20 35" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
        <text x="45" y="28" fontFamily="Poppins, sans-serif" fontSize="20" fontWeight="600">QuantumLeap</text>
    </svg>
);

export const NextGenIcon: React.FC<IconProps> = ({ className = "h-10 w-auto text-slate-300" }) => (
    <svg className={className} viewBox="0 0 140 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M5 20 L20 5 L35 20 L20 35Z" />
        <path d="M25 20 L40 5 L55 20 L40 35Z" opacity="0.7" />
        <text x="65" y="28" fontFamily="Poppins, sans-serif" fontSize="20" fontWeight="600">NextGen</text>
    </svg>
);

export const VertexIcon: React.FC<IconProps> = ({ className = "h-10 w-auto text-slate-300" }) => (
    <svg className={className} viewBox="0 0 120 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 5 L5 35 H35Z" />
        <text x="45" y="28" fontFamily="Poppins, sans-serif" fontSize="20" fontWeight="600">Vertex</text>
    </svg>
);
