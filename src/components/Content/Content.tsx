import { useEffect, useState } from 'react';
import descriptions from '../../descriptions';
import images from '../../images';
import references from '../../references';
import { Project } from '../../types';
import { FeaturedImage, Gallery } from '../Gallery';
import { References } from '../References';
import styles from './Content.module.css';

interface ContentProps {
  project: Project;
}

export function Content({ project }: ContentProps) {
  const [openImageIndex, setOpenImageIndex] = useState<number | null>(null);
  const projectImages = images[project];
  const projectReferences = references[project];

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenImageIndex(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleImageClick = (src: string) => {
    const index = projectImages.findIndex((image) => image.src === src);
    setOpenImageIndex(index === -1 ? 0 : index);
  };

  return (
    <>
      <div className={styles.content}>
        <div className={styles['content__text']}>{descriptions[project]}</div>
        {projectReferences.length > 0 && (
          <div className={styles['content__references']}>
            <References references={projectReferences} />
          </div>
        )}
      </div>
      {projectImages.length > 0 && (
        <FeaturedImage images={projectImages} onClick={handleImageClick} />
      )}
      {openImageIndex !== null && (
        <div
          className="example-container cursor-zoom-out"
          onClick={() => setOpenImageIndex(null)}
        >
          <Gallery images={projectImages} firstImage={openImageIndex} />
        </div>
      )}
    </>
  );
}
