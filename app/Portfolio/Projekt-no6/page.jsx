'use client'

import ArchiveLanguageNav from "../../i18n/ArchiveLanguageNav";
import Heroimage from "../components/HeroimageG"
import TechnicalsG from "../components/TechnicalsG"

import Footer from '../components/Footer-project'
import styles from './Projekt3.module.scss'
import useArchiveScroll from "../useArchiveScroll";

import { filmData } from "./content6.jsx";
import Image from 'next/image'
import Link from 'next/link'
import { Localized as I18nElement } from "../../i18n/Text";

const Page = () => {
  const { heroRef, showArrow } = useArchiveScroll();

  return (
    <main className={styles.background}>
      <h1 className="sr-only">IntertazPlus</h1>
      <ArchiveLanguageNav />
      <div ref={heroRef}>
        <Heroimage />
      </div>
      <div id="project-details">
        <TechnicalsG
        
        Tech1={filmData.Tech1}
                  Tech2={filmData.Tech2}
                          
        
                  Link={filmData.Link}
                  Rok={filmData.Rok}
                  Zákazníci={filmData.Zákazníci}
                  Font={filmData.Font}
        
        />
      </div>
      <div
        style={{
          opacity: showArrow ? 1 : 0,
          transition: 'opacity 0.8s ease-in-out',
        }}
      >
        <I18nElement as={Link} href="/Portfolio" tabIndex={showArrow ? undefined : -1} aria-hidden={!showArrow} style={{ pointerEvents: showArrow ? undefined : "none" }}>
        <I18nElement as={Image}
          className={styles.image}
          src="/ArrowDB.svg"
          alt="Zpět"
          width={60}
          height={60}
        />
        </I18nElement>
      </div>
      
      <Footer />
    </main>
  )
};

export default Page;
