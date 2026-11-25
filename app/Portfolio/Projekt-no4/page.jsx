'use client'

import ArchiveLanguageNav from "../../i18n/ArchiveLanguageNav";
import Heroimage from "../components/HeroimageD"
import Footer from '../components/Footer-project'
import styles from './Projekt3.module.scss'
import useArchiveScroll from "../useArchiveScroll";

import Image from 'next/image'
import Link from 'next/link'
import { Localized as I18nElement } from "../../i18n/Text";

const Page = () => {
  const { heroRef, showArrow } = useArchiveScroll();

  return (
    <main className={styles.background}>
      <h1 className="sr-only">Dear Diary</h1>
      <ArchiveLanguageNav />
      <div ref={heroRef}>
        <Heroimage />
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

      

      
      <div id="project-details"><Footer /></div>
    </main>
  )
};

export default Page;
