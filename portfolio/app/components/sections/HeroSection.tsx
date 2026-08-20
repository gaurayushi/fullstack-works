import React from 'react';
import { Spotlight } from '../ui/Spotlight';
import { TextGenerateEffect } from '../ui/textgenerateeffect';
import SocialOrbit from '../SocialOrbit';

const HeroSection = () => {
  return (
    <div className="pb-4 pt-32 sm:pt-36">
      <div>
        <Spotlight
          className="-top-40 -left-10 md:-left-32 md:-top-20 h-screen"
          fill="#F5F3FF"
        />
        <Spotlight
          className="h-[80vh] w-[50vw] top-10 left-full"
          fill="#C084FC"
        />
        <Spotlight className="left-80 top-28 h-[80vh] w-[50vw]" fill="#7DD3FC" />
      </div>

      <div
        className="h-screen w-full dark:bg-black-100 bg-black-100 dark:bg-grid-white/[0.025] bg-grid-white/[0.025]
       absolute top-0 left-0 flex items-center justify-center"
      >
        <div
          className="absolute pointer-events-none inset-0 flex items-center justify-center dark:bg-black-100
         bg-black-100 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"
        />
      </div>

      <div className="flex justify-center relative mt-16 sm:mt-20 mb-6 z-10">
        <div className="max-w-[92vw] md:max-w-3xl lg:max-w-[68vw] flex flex-col items-center justify-center text-center">
          <p className="mb-3 rounded-full border border-purple/30 bg-white/[0.03] px-4 py-2 text-xs font-medium uppercase text-white-200 backdrop-blur-xl sm:text-sm">
            Associate Software Engineer
          </p>

          <TextGenerateEffect
            words="Hi, I am Ayushi Gaur, an Associate Software Engineer"
            className="text-center text-[34px] md:text-5xl lg:text-6xl font-heading"
            highlightStart={4}
          />

          <p className="mt-4 max-w-2xl text-base leading-7 text-white-200 sm:text-lg">
            I build scalable applications and specialize in the MERN stack,
            Python, and database optimization, with a strong
            foundation in web technologies.
          </p>

          <div className="hero-photo-frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/Ayushi.jpeg"
              alt="Ayushi Gaur"
              className="hero-photo-image"
            />
          </div>

          <SocialOrbit />
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
