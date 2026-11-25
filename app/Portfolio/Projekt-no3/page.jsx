'use client'

import ArchiveLanguageNav from "../../i18n/ArchiveLanguageNav";
import Heroimage from "../components/HeroimageC"
import Videodiv from '../components/Videodiv4'
import Description from '../components/descriptionB'
import Footer from '../components/Footer-project'
import styles from './Projekt3.module.scss'
import useArchiveScroll from "../useArchiveScroll";

import Technicals from '../components/TechnicalsC'
import { filmData } from "./content3.jsx";
import Image from 'next/image'
import Link from 'next/link'
import { Localized as I18nElement } from "../../i18n/Text";

const Page = () => {
  const { heroRef, showArrow } = useArchiveScroll();

  return (
    <main className={styles.background}>
      <h1 className="sr-only">Zámečnictví Dalešický</h1>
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

      <Description
        title={filmData.title}
        content={filmData.content}
        title1={filmData.title1}
        content1={filmData.content1}
        title2={filmData.title2}
        content2={filmData.content2}
        title3={filmData.title3}
        content3={filmData.content3}
        title4={filmData.title4}
        content4={filmData.content4}
      />

      <Technicals
        Tech1={filmData.Tech1}
        Tech2={filmData.Tech2}
        Tech3={filmData.Tech3}
        Tech4={filmData.Tech4}
        Barvy={filmData.Barvy}
        Technologie={filmData.Technologie}
        Font={filmData.Font}
        Link={filmData.Link}
        Rok={filmData.Rok}
        Zákazníci={filmData.Zákazníci}
      />

      <Videodiv />
      <Footer />
    </main>
  )
};

export default Page;
