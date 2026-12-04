import ArchiveGallery from "../ArchiveGallery";
import styles from "./Heroimage.module.scss";

const images = ["/fan-pic2.png", "/ff1.png", "/ff2.png", "/ff4.png", "/ff5.png"];

export default function ProjectGallery() {
  return <ArchiveGallery title="František Nevřala" images={images} styles={styles} video lightArrows />;
}
