import ArchiveGallery from "../ArchiveGallery";
import styles from "./Heroimage.module.scss";

const images = ["/galery/malir1.png", "/malir2.png", "/malir3.png", "/malir4.png", "/malir5.png", "/malir6.png", "/galery/malir7.png", "/malir8.png"];

export default function ProjectGallery() {
  return <ArchiveGallery title="Malířství Růžička" images={images} styles={styles} video />;
}
