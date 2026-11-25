import ArchiveGallery from "../ArchiveGallery";
import styles from "./Heroimage.module.scss";

const images = ["/galery/dd1.png", "/dd2.png", "/dd3.png", "/dd4.png", "/dd5.png", "/dd6.png", "/dd7.png", "/dd8.png", "/dd9.png", "/dd10.png", "/dd11.png", "/dd12.png", "/dd13.png", "/galery/dd14.PNG", "/dd15.PNG", "/dd16.PNG", "/dd17.PNG"];

export default function ProjectGallery() {
  return <ArchiveGallery title="Dear Diary" images={images} styles={styles} />;
}
