import { ProjectImage } from '../../images';
import { ExpandIcon } from '../icons/ExpandIcon';
import classes from './FeaturedImage.module.css';
import cx from 'clsx';

const hoverClass = 'transition-all duration-250 hover:shadow-md';
const sharedImageClasses = 'h-auto max-w-full rounded-sm cursor-zoom-in';
const largeImageClass = `${sharedImageClasses} hover:scale-[1.01] ${hoverClass} ${classes.image}`;

interface Props {
  images: ProjectImage[];
  onClick: (src: string) => void;
}

interface ImageProps {
  className?: string;
  imageSrc: string;
  description?: string;
  onClick: (src: string) => void;
}

const Image = ({
  className,
  imageSrc,
  description = '',
  onClick,
}: ImageProps) => {
  return (
    <div
      className={cx(
        classes.container,
        'transition-all duration-250 hover:scale-[1.015]',
        className,
        ''
      )}
      onClick={() => onClick(imageSrc)}
    >
      <img
        className={cx(largeImageClass, 'rounded-sm')}
        src={imageSrc}
        alt={description}
      />
      <div className={cx(classes.middle, 'rounded-sm')}>
        <ExpandIcon className={`h-[4rem] w-auto`} />
      </div>
    </div>
  );
};

export const FeaturedImage = ({ images, onClick }: Props) => {
  return (
    <div className="grid gap-4">
      <Image
        onClick={() => onClick(images[0].src)}
        imageSrc={images[0].src}
        description={images[0].description}
        className={images[0].border ? 'border-[1px] border-[#150a5812]' : ''}
      />

      <div className="grid grid-cols-2 gap-4">
        {images.slice(1).map(({ src, border, description }) => (
          <Image
            key={src}
            onClick={() => onClick(src)}
            imageSrc={src}
            description={description}
            className={border ? 'border-[1px] border-[#150a5812]' : ''}
          />
        ))}
      </div>
    </div>
  );
};
