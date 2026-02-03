import { useRef, useState } from 'react';
import type { Route } from "./+types/home";
import Orb from '../components/Orb';
import GlitchText from '../components/GlitchText';
import LiquidEther from '../components/LiquidEther';
import CircularGallery from '../components/CircularGallery';
import ElectricBorder from '../components/ElectricBorder';
import FuzzyText from '../components/FuzzyText';
import GradientText from '../components/GradientText'

import { MY_PROJECTS } from '../constants.js';



import '../styles/index.scss';
import { Link } from 'react-router';

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  const containerRef = useRef(null);

  const [infos] = useState([
    '6 years of front-end development experience, proficient in web and mobile development.',
    'Proficient in front-end technologies such as React.js, React Native, Vue.js, and TypeScript, familiar with the source code of React.js and Vue.js.',
    'Experienced with technologies including Java, PHP, Python, AWS, Kafka, MySQL, PostgreSQL, Redis, and microservices.',
    'Experienced in leading teams both during university studies and in actual work.',
    'Active learner, Whether at work or in study, proactively seek solutions to problems through learning.',
    `First Class Honours of the Higher Diploma of Science in Computing. Upper Second Class Honours of Master's Degree of Science in Computing.`
  ])

  const [currentProject, setCurrentProject] = useState(0);

  const getImg = (url: string): string => {
    return `/app/assets/${url}`;
  };

  const myProjects = MY_PROJECTS.map((v: any) => ({ text: v.name, image: getImg(v.img) }));
  const projectDetail = MY_PROJECTS[currentProject];

  return (
    <div className="index page-container">
      {/* <SplashCursor /> */}
      <div className='bg'>
        <LiquidEther
          colors={['#c966ff', '#39d9f9', '#B19EEF']}
          mouseForce={20}
          cursorSize={100}
          isViscous
          viscous={30}
          iterationsViscous={32}
          iterationsPoisson={32}
          resolution={0.5}
          isBounce={false}
          autoDemo
          autoSpeed={0.5}
          autoIntensity={2.2}
          takeoverDuration={0.25}
          autoResumeDelay={3000}
          autoRampDuration={0.6}
        />
      </div>
      <div className="orb-wrapper">
        <Orb
          hoverIntensity={2}
          rotateOnHover
          hue={0}
          forceHoverState={false}
          backgroundColor="#000000"
        />
        <div className="my-info d-flex flex-direction-column align-items-center justify-content-center">
          <p className="fs-4 fw-1">Hello, I'm</p>
          {/* <GlitchText
            speed={5}
            enableShadows
            enableOnHover={false}
            className='custom-class'
          >
            Tian Chen
          </GlitchText> */}
          <GradientText
            colors={["#4ee9f4", "#FF9FFC", "#B19EEF"]}
            animationSpeed={8}
            showBorder={false}
            className="fs-8 my-name"
          >
            Tian Chen
          </GradientText>
          <p className="fs-1 fw-1">Software Developer</p>
        </div>

      </div>


      <div
        ref={containerRef}
        className='mb-4'
        style={{ position: 'relative' }}
      >
        <ul>
          {
            infos.map((val, index) => (
              <li className='intro-item mb-2' key={index}>{val}</li>
            ))
          }
        </ul>
      </div>

      <h1 className='fs-4'>My Projects</h1>
      <div style={{ height: '300px', position: 'relative' }}>
        <CircularGallery bend={3} textColor="#ffffff" borderRadius={0.05} scrollEase={0.02}
          bend={1}
          borderRadius={0.05}
          scrollSpeed={2}
          scrollEase={0.05}
          items={myProjects}
        />
      </div>
      

      <ElectricBorder
        color="#7df9ff"
        speed={0.2}
        chaos={0.1}
        thickness={2}
        className='elec-card mb-4'
      >
        <div
          className="project-detail"
          style={{
            backgroundImage: `url(${getImg(projectDetail.img)})`,
          }}
        >
          <div className="detail-content">
            <h3 className="mt-0 mb-4 fs-4 content-item text-white">
              &lt;{projectDetail.name}&gt;
            </h3>

            <span
              className="d-inline-block item-desc ellipsis overflow-hidden mb-4 content-item text-white"
              title={projectDetail.desc}
            >
              {projectDetail.desc}
            </span>

            <div className="tags content-item">
              {projectDetail.keywords.map((v, i) => (
                <span
                  key={i}
                  className="keyword fs-0"
                >
                  {v}
                </span>
              ))}
            </div>

            <Link
              to={projectDetail.link}
              className="text-decoration-none content-item view-detail mt-4 fw-7"
            >
              View Detail
            </Link>
          </div>
        </div>
      </ElectricBorder>
    </div>
  )
}
