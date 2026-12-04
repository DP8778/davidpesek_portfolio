import ArchiveGallery from "../ArchiveGallery";
import styles from "./Heroimage.module.scss";

const images = ["/galery/port-1.png", "/galery/port-2.png", "/galery/port-3.png", "/galery/port-4.png", "/galery/port-5.png", "/galery/port-6.png"];

export default function ProjectGallery() {
  return <ArchiveGallery title="IntertazPlus" images={images} styles={styles} />;
}
