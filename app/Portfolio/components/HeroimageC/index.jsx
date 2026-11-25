import ArchiveGallery from "../ArchiveGallery";
import styles from "./Heroimage.module.scss";

const images = ["/galery/zamek1.png", "/zamek2.png", "/zamek3.png", "/zamek4.png", "/zamek5.png", "/zamek6.png"];

export default function ProjectGallery() {
  return <ArchiveGallery title="Zámečnictví Dalešický" images={images} styles={styles} video />;
}
