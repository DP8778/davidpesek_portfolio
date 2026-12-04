"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { Localized, Text } from "../../i18n/Text";

// Each archive keeps its original images, crop, colours and CSS module.
export default function ArchiveGallery({ title, images, styles, video = false, lightArrows = false }) {
  const [main, setMain] = useState(images[0]);
  const [thumbs, setThumbs] = useState(() => images.slice(1));
  const [start, setStart] = useState(0);
  const mainRef = useRef(null), thumbsRef = useRef(null), navRef = useRef(null);

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ defaults: { opacity: 0, duration: 0.5 } })
        .from(mainRef.current, { y: 50 }, 0)
        .from(thumbsRef.current, { x: -30, y: 10 }, 0)
        .from(navRef.current, { x: 10, y: 40 }, 0);
    });
    return () => media.revert();
  }, []);

  function select(index) {
    const at = start + index;
    setMain(thumbs[at]);
    setThumbs(thumbs.map((image, i) => i === at ? main : image));
    if (index === 2 && start + 3 < thumbs.length) setStart(start + 1);
    if (index === 0 && start > 0) setStart(start - 1);
  }

  return <div className={styles.divize}>
    <div className={styles.showcase}>
      <div ref={mainRef} className={styles.imagediv}><div className={styles.img}>
        <Localized as={Image} src={main} fill sizes="(max-width: 768px) 100vw, 80vw" className={styles.cover} alt={`Ukázka projektu ${title} · ${images.indexOf(main) + 1}`} />
      </div></div>
      <div className={styles.triple}><div ref={thumbsRef} className={styles.tripledown}>
        {thumbs.slice(start, start + 3).map((src, index) => (
          <Localized as="button" key={index} type="button" className={styles.imgbottom} aria-label={`Zobrazit snímek ${images.indexOf(src) + 1}`} onClick={() => select(index)}>
            <Image src={src} fill sizes="(max-width: 768px) 29vw, 22vw" className={styles.cover2 || styles.cover} alt="" />
          </Localized>
        ))}
      </div></div>
    </div>
    <div ref={navRef} className={styles.orientation}>
      <Localized as="a" href="/Portfolio#Web-development" aria-label="Zpět na projekty">
        <div className={styles.toparrowdiv}><div className={styles.toparrow}>
          <Image className={styles.arrow2} src={lightArrows ? "/Arrow5.svg" : "/ArrowDB.svg"} fill sizes="48px" alt="" />
        </div></div>
      </Localized>
      <div className={styles.bottarrow}>
        <Localized as="a" href={video ? "#Video-div" : "#project-details"} aria-label="Pokračovat na další část projektu">
          <div className={styles.linkInner}><div className={styles.vertical}><Text>SCROLL</Text></div>
            <Image className={styles.arrow} src={lightArrows ? "/Arrowdown.svg" : "/ArrowB.svg"} fill sizes="48px" alt="" />
          </div>
        </Localized>
      </div>
    </div>
  </div>;
}
