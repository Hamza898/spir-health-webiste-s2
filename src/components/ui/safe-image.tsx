import React from 'react';
import { assetUrl } from '@/lib/assets';

export interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
}

export const SafeImage = React.forwardRef<HTMLImageElement, SafeImageProps>(
  ({ src, loading = 'lazy', ...rest }, ref) => (
    <img ref={ref} src={assetUrl(src)} loading={loading} {...rest} />
  )
);

SafeImage.displayName = 'SafeImage';

export default SafeImage;
