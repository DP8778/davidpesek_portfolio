import ArchiveGallery from "../ArchiveGallery";
import styles from "./Heroimage.module.scss";

const images = ["/galery/portB-2.png", "/galery/portB-3.png", "/galery/portB-4.png", "/galery/portB-5.png", "/galery/portB-6.png", "/galery/portB-7.png", "/galery/portB-8.png", "/galery/portB-9.png"];

export default function ProjectGallery() {
  return <ArchiveGallery title="Teach4Future" images={images} styles={styles} />;
}
