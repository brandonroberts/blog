import { youtubeVideos, YouTubeFeedVideo } from 'virtual:youtube-videos';

export type ContentType = 'talk' | 'video' | 'podcast' | 'stream' | 'workshop';

export interface ContentItem {
  id: string;
  title: string;
  event?: string;
  year: number;
  date?: string;
  type: ContentType;
  url: string;
  description?: string;
  tags: string[];
  upcoming?: boolean;
}

export const CONTENT_TYPES: ContentType[] = [
  'talk',
  'video',
  'podcast',
  'stream',
  'workshop',
];

export const CONTENT_TYPE_LABELS: Record<ContentType, string> = {
  talk: 'Conference Talk',
  video: 'YouTube Video',
  podcast: 'Podcast',
  stream: 'Livestream',
  workshop: 'Workshop',
};

export const CONTENT_TYPE_PLURALS: Record<ContentType, string> = {
  talk: 'Talks',
  video: 'Videos',
  podcast: 'Podcasts',
  stream: 'Livestreams',
  workshop: 'Workshops',
};

const STATIC_CONTENT_ITEMS: ContentItem[] = [
  // 2026
  {
    id: 'ng-belgrade-2026-vite-ecosystem',
    title: 'Embracing the Vite ecosystem with Angular and Analog',
    event: 'NG Belgrade Conf 2026',
    year: 2026,
    date: '2026',
    type: 'talk',
    url: 'https://www.youtube.com/watch?v=OAEDMlJ5NRc',
    description:
      'Using Analog and Angular to tap deeper into Vite-first tooling like Vitest, Storybook, and more for better performance and developer experience.',
    tags: ['Angular', 'Analog', 'Vite'],
  },
  {
    id: 'yt-jev-ai-model-2026',
    title: 'Jev is an AI Model Unlike The Others',
    event: 'YouTube',
    year: 2026,
    date: 'September 2026',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=kIzTllUn0mk',
    description:
      'Exploring TypeSafe AI and the Jev model for structured, confidence-scored decisions and actions in applications.',
    tags: ['AI', 'TypeScript'],
  },
  {
    id: 'nick-taylor-2026-oss-and-ai',
    title: 'OSS & AI',
    event: "Nick Taylor's Streams",
    year: 2026,
    date: 'September 2026',
    type: 'stream',
    url: 'https://www.nickyt.co/videos/oss-and-ai-brandon-roberts/',
    description:
      'Joining Nick Taylor to discuss maintaining open source projects like Analog in the age of AI.',
    tags: ['Open Source', 'AI', 'Analog'],
  },
  {
    id: 'yt-they-finally-fixed-the-router-2026',
    title: 'They Finally Fixed The Router',
    event: 'YouTube',
    year: 2026,
    date: 'September 2026',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=5rdQCTiBvH0',
    description:
      "Walkthrough of Angular's new router resources API and how it simplifies route-level data loading compared to traditional resolvers.",
    tags: ['Angular'],
  },
  {
    id: 'yt-solid-2-meta-frameworks-2026',
    title: 'Does Solid 2 signal the end of meta-frameworks?',
    event: 'YouTube',
    year: 2026,
    date: 'September 2026',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=EoS2I0UpHJw',
    description:
      'Looking at Solid 2.0 primitives, Remix, and what framework-level server capabilities mean for the future of meta-frameworks.',
    tags: ['Web Frameworks', 'Analog'],
  },
  {
    id: 'talking-with-francesco-2026-ai',
    title: 'Building with AI in 2026',
    event: 'Talking with Francesco',
    year: 2026,
    date: 'August 2026',
    type: 'podcast',
    url: 'https://www.youtube.com/watch?v=AQiZ6kHHm7c',
    description:
      'Discussing building real applications with AI, where frameworks like Analog fit in the AI era, and modern AI agent developer workflows.',
    tags: ['AI', 'Analog', 'Open Source'],
  },

  // 2025
  {
    id: 'react-miami-2025-environmental-frameworks',
    title: 'Environmental Frameworks with Vite and React',
    event: 'React Miami 2025',
    year: 2025,
    date: '2025',
    type: 'talk',
    url: 'https://www.youtube.com/watch?v=WGRUu5jvJ5k',
    description:
      'Exploring Vite plugins, build architecture, Nitro, and the Vite Environment API for building fullstack frameworks with React.',
    tags: ['Vite', 'React', 'Nitro'],
  },
  {
    id: 'yt-vite-rolldown-2025',
    title: 'Vite + Rolldown: Embarrassingly fast build times!',
    event: 'YouTube',
    year: 2025,
    date: 'January 2025',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=XtmuQeuOMeM',
    description:
      'Testing Vite with Rolldown and benchmarking dramatic build-time speedups across modern web builds.',
    tags: ['Vite', 'Build Tools'],
  },

  // 2024
  {
    id: 'yt-react-19-for-angular-devs-2024',
    title: 'React 19: What every Angular Developer Needs to Know!',
    event: 'YouTube',
    year: 2024,
    date: 'December 2024',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=0aHHGdxAmF4',
    description:
      'Breaking down the React 19 release, React Server Components, and how its features compare from an Angular developer perspective.',
    tags: ['React', 'Angular', 'Web Frameworks'],
  },
  {
    id: 'yt-analog-form-server-actions-2024',
    title: 'Building Fullstack Angular forms with Analog Form Server Actions',
    event: 'YouTube',
    year: 2024,
    date: 'December 2024',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=4pFPO1OpD4Q',
    description:
      'Handling HTML form submissions, server validation, and redirects directly on the server using Analog Form Server Actions.',
    tags: ['Angular', 'Analog'],
  },
  {
    id: 'yt-angular-v19-releases-2024',
    title: 'How to keep up with Angular v19 features and releases',
    event: 'YouTube',
    year: 2024,
    date: 'November 2024',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=q4jOfQ7TbRg',
    description:
      'Tips and resources for staying on top of Angular v19 features, RFCs, and rapid release cycles.',
    tags: ['Angular'],
  },
  {
    id: 'ng-rome-2024-analog',
    title: 'Building the Next Meta-Framework for Angular with Analog',
    event: 'NG Rome 2024',
    year: 2024,
    date: '2024',
    type: 'talk',
    url: 'https://www.youtube.com/watch?v=NQ47qQ06hUI',
    description:
      'How Vite and Analog bring file-based routing, SSR, API routes, and modern web tooling to the Angular ecosystem.',
    tags: ['Angular', 'Analog', 'Vite'],
  },
  {
    id: 'viteconf-2024-analog',
    title: 'Building the Next Meta-Framework for Angular with Analog',
    event: 'ViteConf 2024',
    year: 2024,
    date: 'October 2024',
    type: 'talk',
    url: 'https://www.youtube.com/watch?v=bJsAPzmn7CU',
    description:
      'Announcing AnalogJS 1.8 and exploring Vite, Nitro, file-based routing, SSR/SSG, API routes, and experimental Analog SFCs.',
    tags: ['Angular', 'Analog', 'Vite', 'Nitro'],
  },
  {
    id: 'yt-sst-component-aws-2024',
    title: 'Building a custom SST Component to deploy a Fullstack application to AWS',
    event: 'YouTube',
    year: 2024,
    date: '2024',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=ajLSYfe9CuU',
    description:
      'Creating a custom SST component to deploy a fullstack web application to AWS.',
    tags: ['Analog', 'Cloud'],
  },
  {
    id: 'devtools-fm-2024',
    title: 'Angular, Front-End Frameworks, and OpenSauced',
    event: 'devtools.fm',
    year: 2024,
    date: 'August 2024',
    type: 'podcast',
    url: 'https://www.youtube.com/watch?v=mX5oEf_wy7k',
    description:
      'Deep dive into Angular, AnalogJS, front-end meta-frameworks, open source communities, and OpenSauced.',
    tags: ['Angular', 'Analog', 'Open Source'],
  },
  {
    id: 'yt-analog-1-7-filesystem-routing-2024',
    title: 'AnalogJS 1.7 is out! Filesystem routing for all Angular apps?!',
    event: 'YouTube',
    year: 2024,
    date: 'August 2024',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=sWSIw1oVccQ',
    description:
      'Bringing the AnalogJS filesystem router and markdown routes to any Angular application in AnalogJS 1.7.',
    tags: ['Angular', 'Analog'],
  },
  {
    id: 'web-rush-290-analog',
    title: 'The Next.js for Angular - Analog',
    event: 'Web Rush (Episode 290)',
    year: 2024,
    date: 'July 2024',
    type: 'podcast',
    url: 'https://webrush.io/episodes/episode-290-the-nextjs-for-angular-analog',
    description:
      'Chatting with John Papa, Ward Bell, and Craig Shoemaker about how meta-frameworks have evolved and what Analog brings to Angular.',
    tags: ['Angular', 'Analog', 'SSR'],
  },
  {
    id: 'yt-version-of-angular-live-forever-2024',
    title: 'This version of Angular will live forever ...',
    event: 'YouTube',
    year: 2024,
    date: 'June 2024',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=fQGDZzrIPRg',
    description:
      'Digging into npm download numbers, legacy packages like codelyzer, and why old Angular versions linger in stats.',
    tags: ['Angular', 'Open Source'],
  },
  {
    id: 'learn-with-jason-2024-analog',
    title: 'AnalogJS is the full-stack meta-framework for Angular',
    event: 'Learn With Jason',
    year: 2024,
    date: 'May 2024',
    type: 'stream',
    url: 'https://codetv.dev/series/learn-with-jason/s7/analogjs-is-the-full-stack-meta-framework-for-angular',
    description:
      'Hands-on walkthrough with Jason Lengstorf building with AnalogJS, file-based routing, and .analog single-file components.',
    tags: ['Angular', 'Analog', 'Vite'],
  },
  {
    id: 'ng-conf-2024-analog',
    title: 'Building the next meta-framework for Angular with Analog',
    event: 'ng-conf 2024',
    year: 2024,
    date: 'March 2024',
    type: 'talk',
    url: 'https://www.youtube.com/watch?v=uG-6TOhPybY',
    description:
      "Sharing Analog's journey, Vite's impact on the broader web ecosystem, and how developers can contribute to Analog.",
    tags: ['Angular', 'Analog', 'Vite'],
  },

  // 2023
  {
    id: 'nx-conf-2023-oss-plugins',
    title: 'Optimizing your OSS infrastructure with Nx Plugins',
    event: 'Nx Conf 2023',
    year: 2023,
    date: 'October 2023',
    type: 'talk',
    url: 'https://www.youtube.com/watch?v=bNuXH25CTO0',
    description:
      'Using Nx plugins—generators, executors, automated migrations, and presets—to build and maintain open-source ecosystems like Analog.',
    tags: ['Nx', 'Analog', 'Open Source'],
  },
  {
    id: 'yt-bun-1-0-2023',
    title: 'Bun 1.0 is here to bring the speed for JavaScript development!',
    event: 'YouTube',
    year: 2023,
    date: 'September 2023',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=cMavMovEWTw',
    description:
      'Trying out Bun 1.0, its key features, and spinning up an Analog app with Bun.',
    tags: ['Build Tools', 'Analog', 'Angular'],
  },
  {
    id: 'yt-build-blog-analog-10-min-2023',
    title: 'How to Build a Blog with Analog and Angular in Under 10 Minutes',
    event: 'YouTube',
    year: 2023,
    date: 'August 2023',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=H4U6udLcM-Q',
    description:
      'Step-by-step tutorial building and pre-rendering a markdown blog with Analog and Angular.',
    tags: ['Angular', 'Analog', 'Vite'],
  },
  {
    id: 'ryan-carniato-2023-first-look-analog',
    title: 'First Look at Analog',
    event: 'Stream with Ryan Carniato',
    year: 2023,
    date: 'July 2023',
    type: 'stream',
    url: 'https://www.youtube.com/watch?v=7hpUcRGgxq8',
    description:
      "Exploring AnalogJS, Angular's evolution, and how meta-frameworks push the web ecosystem forward.",
    tags: ['Angular', 'Analog', 'Vite'],
  },
  {
    id: 'yt-alternative-to-google-domains-2023',
    title: 'This is THE alternative to Google Domains!',
    event: 'YouTube',
    year: 2023,
    date: 'June 2023',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=HzvwFsLz-Ic',
    description:
      'Reacting to the Google Domains shutdown and looking at domain registrar alternatives.',
    tags: ['Angular'],
  },
  {
    id: 'ng-conf-2023-angular-across-the-stack',
    title: 'Angular Across the Stack with Analog',
    event: 'ng-conf 2023',
    year: 2023,
    date: 'June 2023',
    type: 'talk',
    url: 'https://www.youtube.com/watch?v=sbiONrVyHY4',
    description:
      'Expanding Angular into the Vite ecosystem with file-based routing, server-side rendering, and fullstack capabilities.',
    tags: ['Angular', 'Analog', 'Vite'],
  },
  {
    id: 'angular-plus-show-2023-analog',
    title: 'Pushing the Boundaries of Angular',
    event: 'The Angular Plus Show (S5 E16)',
    year: 2023,
    date: 'June 2023',
    type: 'podcast',
    url: 'https://dev.to/angularshow/s5-e16-pushing-the-boundaries-of-angular-with-brandon-roberts',
    description:
      'Discussing AnalogJS and all the pieces that came together to build a fullstack Angular meta-framework.',
    tags: ['Angular', 'Analog'],
  },
  {
    id: 'ajcwebdev-2023-analog',
    title: 'AnalogJS: Fullstack Angular',
    event: 'ajcwebdev Stream',
    year: 2023,
    date: 'June 2023',
    type: 'stream',
    url: 'https://www.youtube.com/watch?v=xrrouMasFPU',
    description:
      'Live coding walkthrough of setting up and building a fullstack Angular application with AnalogJS.',
    tags: ['Angular', 'Analog', 'Vite'],
  },
  {
    id: 'js-drops-2023-intro-analog',
    title: 'Introduction to AnalogJS',
    event: 'JS Drops (This Dot Media)',
    year: 2023,
    date: 'April 2023',
    type: 'talk',
    url: 'https://www.youtube.com/watch?v=k_i6Ana5MBk',
    description:
      'Focused introduction to AnalogJS covering Vite integration, file-based routing, API routes, and built-in SSR.',
    tags: ['Angular', 'Analog', 'Vite'],
  },
  {
    id: 'yt-angular-needed-this-2023',
    title: 'Angular needed this to happen',
    event: 'YouTube',
    year: 2023,
    date: 'March 2023',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=opO20X0DBrI',
    description:
      'The backstory behind AnalogJS, its branding, and why Angular needed a Vite-powered meta-framework.',
    tags: ['Angular', 'Analog'],
  },
  {
    id: 'open-source-friday-2023-analog',
    title: 'The fullstack Angular meta-framework',
    event: 'GitHub Open Source Friday',
    year: 2023,
    date: 'February 2023',
    type: 'stream',
    url: 'https://www.youtube.com/watch?v=7qmNaRTzi88',
    description:
      'Showcasing AnalogJS, SSR and pre-rendering configuration, and open-source Angular tooling on Open Source Friday.',
    tags: ['Angular', 'Analog', 'Open Source'],
  },
  {
    id: 'yt-ngrx-state-one-file-2023',
    title: 'You can now put all of your NgRx State where?!',
    event: 'YouTube',
    year: 2023,
    date: 'February 2023',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=KjpzdzH7-Lg',
    description:
      'Exploring NgRx extra selectors with createFeature, functional effects, and streamlined state management.',
    tags: ['Angular', 'NgRx', 'Analog'],
  },
  {
    id: 'angular-ngrx-analog-oss-2023',
    title: 'Angular, NgRx, Analog & Open Source',
    event: 'Livestream Interview',
    year: 2023,
    date: 'January 2023',
    type: 'stream',
    url: 'https://www.youtube.com/watch?v=BSy2mv4RG9w',
    description:
      'Walkthrough of Angular, NgRx, AnalogJS file-based routing and SSR, and maintaining open source projects.',
    tags: ['Angular', 'NgRx', 'Analog', 'Open Source'],
  },
  {
    id: 'yt-angular-state-of-js-2022',
    title: 'Angular and the State of JavaScript 2022 is ... complicated',
    event: 'YouTube',
    year: 2023,
    date: 'January 2023',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=NixN-es6-tc',
    description:
      'Reacting to the State of JS 2022 survey results and where Angular and modern web frameworks are headed.',
    tags: ['Angular', 'Web Frameworks'],
  },
  {
    id: 'yt-angular-react-feature-2023',
    title: "Angular now has one of React's BIGGEST features ...",
    event: 'YouTube',
    year: 2023,
    date: 'January 2023',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=gDVdG18Pzfo',
    description:
      'Exploring new Angular features inspired by the wider web framework ecosystem.',
    tags: ['Angular', 'React'],
  },

  // 2022
  {
    id: 'yt-delete-constructors-angular-2022',
    title: 'Ready to delete all your constructors in Angular?',
    event: 'YouTube',
    year: 2022,
    date: 'December 2022',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=RAxTDKMoe9o',
    description:
      'Using Angular’s inject() function for cleaner, optional, and composable dependency injection without constructors.',
    tags: ['Angular'],
  },
  {
    id: 'yt-angular-v15-release-2022',
    title: "Angular v15 is out and its a BIG release. What's new?",
    event: 'YouTube',
    year: 2022,
    date: 'November 2022',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=NhBdqnYEIMg',
    description:
      'Touring the highlights of Angular v15, including stable standalone APIs, directive composition, and developer experience improvements.',
    tags: ['Angular'],
  },
  {
    id: 'viteconf-2022-angular',
    title: 'Vite, Meta Frameworks, and Angular',
    event: 'ViteConf 2022',
    year: 2022,
    date: 'October 2022',
    type: 'talk',
    url: 'https://www.youtube.com/watch?v=IlUssKC3Mt4',
    description:
      'How Vite reshaped the web ecosystem, where Angular fits into modern meta-frameworks, and introducing Analog.',
    tags: ['Angular', 'Analog', 'Vite'],
  },
  {
    id: 'ng-conf-2022-ngrx-scale',
    title: 'State Management at Scale w/NgRx',
    event: 'ng-conf 2022',
    year: 2022,
    date: 'September 2022',
    type: 'talk',
    url: 'https://www.youtube.com/watch?v=o5iHh6cBPsU',
    description:
      'Lessons for scaling state management in Angular applications with NgRx—plus an early look at Analog.',
    tags: ['Angular', 'NgRx', 'Analog'],
  },
  {
    id: 'syntax-502-2022-appwrite',
    title: 'Supper Club × Self Hosted Backend-as-a-service',
    event: 'Syntax Podcast (Episode 502)',
    year: 2022,
    date: 'August 2022',
    type: 'podcast',
    url: 'https://syntax.fm/show/502/supper-club-self-hosted-backend-as-a-service-with-brandon-roberts',
    description:
      'Joining Wes Bos and Scott Tolinski to discuss Appwrite, self-hosted backend-as-a-service, and web development.',
    tags: ['Open Source', 'Backend'],
  },
  {
    id: 'yt-this-week-in-angular-reactivity-2022',
    title: 'This Week In Angular Podcast: Reactivity in Angular',
    event: 'YouTube',
    year: 2022,
    date: '2022',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=jLdsHsAc09Q',
    description:
      'Discussing reactivity patterns and the future of reactive primitives in Angular.',
    tags: ['Angular'],
  },
  {
    id: 'jsnation-2022-byojs',
    title: 'The Next Wave of Web Frameworks is BYOJS',
    event: 'JSNation 2022',
    year: 2022,
    date: 'June 2022',
    type: 'talk',
    url: 'https://www.youtube.com/watch?v=RvkSjouLsCk',
    description:
      'Exploring the evolution of web frameworks, islands architecture, partial hydration, and Astro.',
    tags: ['Astro', 'Vite', 'Web Frameworks'],
  },
  {
    id: 'yt-ngrx-create-action-group-2022',
    title: 'Creating Actions with NgRx Just Got Even Easier',
    event: 'YouTube',
    year: 2022,
    date: 'June 2022',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=rk83ZMqEDV4',
    description:
      'Walkthrough of createActionGroup in NgRx 13.2 to cut boilerplate when defining related actions.',
    tags: ['Angular', 'NgRx'],
  },
  {
    id: 'yt-ngrx-component-store-entity-2022',
    title: 'Managing collections in Angular with NgRx ComponentStore and Entity',
    event: 'YouTube',
    year: 2022,
    date: 'April 2022',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=vFxmVpU1y6U',
    description:
      'Combining NgRx Entity adapters with NgRx ComponentStore to manage local collections cleanly and immutably.',
    tags: ['Angular', 'NgRx'],
  },
  {
    id: 'yt-ngrx-component-store-side-effects-2022',
    title: 'Keeping Side Effects out of your Angular Components with NgRx ComponentStore',
    event: 'YouTube',
    year: 2022,
    date: 'April 2022',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=qRAhe06UhM4',
    description:
      'Isolating API calls and asynchronous side effects inside NgRx ComponentStore effects.',
    tags: ['Angular', 'NgRx'],
  },
  {
    id: 'yt-ngrx-component-store-tutorial-2022',
    title: 'Angular State Management Tutorial with NgRx Component Store',
    event: 'YouTube',
    year: 2022,
    date: 'April 2022',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=r0Rzt4lQ0T0',
    description:
      'Hands-on tutorial covering reading, writing, and updating local reactive state with NgRx ComponentStore.',
    tags: ['Angular', 'NgRx'],
  },
  {
    id: 'yt-angular-demand-jobs-2022',
    title: 'Is Angular Still in Demand for Jobs?',
    event: 'YouTube',
    year: 2022,
    date: '2022',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=wsJD4OMONAE',
    description:
      'Looking at enterprise adoption, hiring trends, and career opportunities for Angular developers.',
    tags: ['Angular'],
  },

  // 2021
  {
    id: 'yt-future-of-angular-standalone-2021',
    title: 'Is the Future of Angular Standalone?',
    event: 'YouTube',
    year: 2021,
    date: 'October 2021',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=H7ujja2TxEo',
    description:
      'Reviewing the standalone components RFC and what optional NgModules could mean for the Angular ecosystem.',
    tags: ['Angular'],
  },
  {
    id: 'yt-migrate-ngrx-store-to-component-store-2021',
    title: 'How to migrate state from NgRx Store to NgRx ComponentStore',
    event: 'YouTube',
    year: 2021,
    date: '2021',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=3Y16WVam3Zw',
    description:
      'Step-by-step guide for moving local feature state from global NgRx Store into NgRx ComponentStore.',
    tags: ['Angular', 'NgRx'],
  },
  {
    id: 'lwj-2021-ngrx-angular',
    title: 'Reactive State Management using NgRx and Angular',
    event: 'Learn With Jason',
    year: 2021,
    type: 'stream',
    url: 'https://www.youtube.com/watch?v=gVOwffv4_hA',
    tags: ['Angular', 'NgRx'],
  },
  {
    id: 'frontend-heroes-2021-angular',
    title: 'Agents of A.N.G.U.L.A.R.',
    event: 'Frontend Heroes',
    year: 2021,
    type: 'podcast',
    url: 'https://www.youtube.com/watch?v=dKMyx4KJYCg',
    tags: ['Angular'],
  },
  {
    id: 'nx-capacitor-2021',
    title: 'Nx + Capacitor = Cross-platform Plugin Development',
    year: 2021,
    type: 'talk',
    url: 'https://www.youtube.com/watch?v=0E1l2UgXh5k',
    tags: ['Nx', 'Capacitor'],
  },
  {
    id: 'global-maintainer-summit-2021',
    title: "All PR's welcome! ... for now",
    event: 'Global Maintainer Summit 2021',
    year: 2021,
    type: 'talk',
    url: 'https://youtu.be/FbGbU0I9izs',
    tags: ['Open Source'],
  },
  {
    id: 'ng-conf-2021-friday-keynote',
    title: 'ng-conf 2021 Friday Keynote',
    event: 'ng-conf 2021',
    year: 2021,
    type: 'talk',
    url: 'https://youtu.be/8ZZmkJnfb54?t=3540',
    tags: ['Angular', 'NgRx'],
  },
  {
    id: 'web-rush-129-2021',
    title: 'Shipping What You Use - Open Source Chronicles',
    event: 'Web Rush (Episode 129)',
    year: 2021,
    date: 'April 2021',
    type: 'podcast',
    url: 'https://webrush.simplecast.com/episodes/episode-129-shipping-what-you-use-open-source-chronicles-with-brandon-roberts',
    description:
      'Chatting with John Papa and Ward Bell about developer relations at Nrwl, NgRx, and open source.',
    tags: ['Angular', 'NgRx', 'Nx', 'Open Source'],
  },

  // 2020
  {
    id: 'thisdot-2020-state-of-ngrx',
    title: 'State of NgRx',
    event: 'This Dot Media',
    year: 2020,
    type: 'stream',
    url: 'https://www.youtube.com/watch?v=w_Ar4DAYS9o',
    tags: ['Angular', 'NgRx'],
  },
  {
    id: 'facade-of-ngrx-facades-2020',
    title: 'The Facade of NgRx Facades',
    year: 2020,
    type: 'talk',
    url: 'https://youtu.be/OZam9fNNwSE',
    tags: ['Angular', 'NgRx'],
  },
  {
    id: 'ng-conf-2020-reactive-router-ivy',
    title: 'Revisiting a Reactive Router with Ivy',
    event: 'ng-conf 2020',
    year: 2020,
    type: 'talk',
    url: 'https://www.ng-conf.org/2020/sessions/revisiting-a-reactive-router-with-ivy/',
    tags: ['Angular'],
  },
  {
    id: 'collaborative-code-nx-nextjs-2020',
    title: 'Collaborative Code w/Nx and Next.js',
    year: 2020,
    type: 'talk',
    url: 'https://www.youtube.com/watch?v=mENsDLq1znU',
    tags: ['Nx', 'React'],
  },

  // 2019
  {
    id: 'sub-states-ngrx-selectors-2019',
    title: 'Building Sub-States with NgRx Selectors',
    year: 2019,
    type: 'talk',
    url: 'https://www.youtube.com/watch?v=RXuSDiLmcN0',
    tags: ['Angular', 'NgRx'],
  },
  {
    id: 'managing-complexity-ngrx-2019',
    title: 'Managing Complexity with NgRx',
    year: 2019,
    type: 'talk',
    url: 'https://www.recallact.com/presentation/managing-complexity-ngrx',
    tags: ['Angular', 'NgRx'],
  },
  {
    id: 'contributing-rxjs-ngrx-docs-2019',
    title: 'Contributing to RxJS and NgRx Docs',
    year: 2019,
    type: 'talk',
    url: 'https://www.youtube.com/watch?v=ug0c1tUegm4',
    tags: ['Angular', 'NgRx', 'Open Source'],
  },
  {
    id: 'ng-conf-2019-ngrx-workshop-day-1',
    title: 'NgRx Workshop: A Reactive State of Mind, Day 1 (Subscription Required)',
    event: 'ng-conf 2019 / Pluralsight',
    year: 2019,
    type: 'workshop',
    url: 'https://www.pluralsight.com/courses/ng-conf-19-ngrx-reactive-day-1',
    tags: ['Angular', 'NgRx'],
  },
  {
    id: 'ng-conf-2019-ngrx-workshop-day-2',
    title: 'NgRx Workshop: A Reactive State of Mind, Day 2 (Subscription Required)',
    event: 'ng-conf 2019 / Pluralsight',
    year: 2019,
    type: 'workshop',
    url: 'https://www.pluralsight.com/courses/ng-conf-19-ngrx-reactive-day-2',
    tags: ['Angular', 'NgRx'],
  },
  {
    id: 'automating-angular-schematics-2019',
    title: 'Automating your Angular projects with Schematics',
    year: 2019,
    type: 'talk',
    url: 'https://www.youtube.com/watch?v=bdCYZoB_Su4',
    tags: ['Angular'],
  },
  {
    id: 'connect-tech-2019-reactive-angular',
    title: 'Building Reactive Applications in Angular',
    event: 'Connect.Tech 2019',
    year: 2019,
    type: 'talk',
    url: 'https://connect.tech/',
    tags: ['Angular', 'NgRx'],
  },

  // 2018
  {
    id: 'secret-sauce-state-management-2018',
    title: 'The Secret Sauce of State Management',
    year: 2018,
    type: 'talk',
    url: 'https://www.youtube.com/watch?v=meIlUZ2TMs8',
    tags: ['Angular', 'NgRx'],
  },
  {
    id: 'authentication-with-ngrx-2018',
    title: 'Authentication with NgRx',
    year: 2018,
    type: 'talk',
    url: 'https://www.youtube.com/watch?v=46IRQgNtCGw',
    tags: ['Angular', 'NgRx'],
  },
  {
    id: 'ng-conf-2018-reducing-boilerplate-ngrx',
    title: 'Reducing the Boilerplate with NgRx',
    event: 'ng-conf 2018',
    year: 2018,
    type: 'talk',
    url: 'https://www.youtube.com/watch?v=t3jx0EC-Y3c',
    tags: ['Angular', 'NgRx'],
  },
  {
    id: 'reactive-testing-strategies-ngrx-2018',
    title: 'Reactive Testing Strategies with NgRx',
    year: 2018,
    type: 'talk',
    url: 'https://www.youtube.com/watch?v=MTZprd9tI6c',
    tags: ['Angular', 'NgRx'],
  },
  {
    id: 'modern-testing-strategies-2018',
    title: 'Modern Testing Strategies for Reactive Applications',
    year: 2018,
    type: 'talk',
    url: 'https://www.youtube.com/watch?v=qEKVzz9kifE',
    tags: ['Angular', 'NgRx'],
  },

  // 2017
  {
    id: 'ng-conf-2017-inactive-to-reactive',
    title: 'From Inactive to Reactive with NgRx',
    event: 'ng-conf 2017',
    year: 2017,
    type: 'talk',
    url: 'https://www.youtube.com/watch?v=cyaAhXHhxgk',
    tags: ['Angular', 'NgRx'],
  },
];

function extractYouTubeVideoId(url: string): string | null {
  const watchMatch = url.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
  if (watchMatch) {
    return watchMatch[1];
  }
  const shortMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
  return shortMatch ? shortMatch[1] : null;
}

function inferTagsFromVideo(video: YouTubeFeedVideo): string[] {
  const text = `${video.title} ${video.description ?? ''}`.toLowerCase();
  const tags: string[] = [];

  if (text.includes('angular')) tags.push('Angular');
  if (text.includes('analog')) tags.push('Analog');
  if (text.includes('ngrx')) tags.push('NgRx');
  if (text.includes('vite') || text.includes('rolldown')) tags.push('Vite');
  if (text.includes('react')) tags.push('React');
  if (text.includes('nitro')) tags.push('Nitro');
  if (text.includes('nx')) tags.push('Nx');
  if (/\bai\b|agent|llm|model/.test(text)) tags.push('AI');
  if (text.includes('open source') || text.includes('oss')) {
    tags.push('Open Source');
  }

  return tags.length > 0 ? tags : ['Web Frameworks'];
}

function formatPublishedMonthYear(published: string): {
  year: number;
  date?: string;
} {
  const parsed = new Date(published);
  if (Number.isNaN(parsed.getTime())) {
    return { year: new Date().getFullYear() };
  }
  const year = parsed.getUTCFullYear();
  const month = parsed.toLocaleString('en-US', {
    month: 'long',
    timeZone: 'UTC',
  });
  return { year, date: `${month} ${year}` };
}

function mergeWithYouTubeFeed(
  staticItems: ContentItem[],
  feedVideos: YouTubeFeedVideo[]
): ContentItem[] {
  const knownVideoIds = new Set<string>();
  for (const item of staticItems) {
    const id = extractYouTubeVideoId(item.url);
    if (id) {
      knownVideoIds.add(id);
    }
  }

  const freshVideos: ContentItem[] = [];
  for (const video of feedVideos) {
    if (knownVideoIds.has(video.videoId)) {
      continue;
    }
    const { year, date } = formatPublishedMonthYear(video.published);
    freshVideos.push({
      id: `yt-${video.videoId}`,
      title: video.title,
      event: 'YouTube',
      year,
      date,
      type: 'video',
      url: video.url,
      description: video.description,
      tags: inferTagsFromVideo(video),
    });
  }

  return [...freshVideos, ...staticItems].sort((a, b) => b.year - a.year);
}

export const CONTENT_ITEMS: ContentItem[] = mergeWithYouTubeFeed(
  STATIC_CONTENT_ITEMS,
  youtubeVideos
);
