import ArchiveGallery from "../ArchiveGallery";
import styles from "./Heroimage.module.scss";

const images = ["/galery/portC-1.png", "/galery/portC-2.png", "/galery/portC-3.png", "/galery/portC-4.png", "/galery/portC-5.png", "/galery/portC-6.png", "/galery/portC-7.png"];

export default function ProjectGallery() {
  return <ArchiveGallery title="BBB Krby" images={images} styles={styles} />;
}
