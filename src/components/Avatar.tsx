'use client';

import Image from 'next/image';

interface AvatarProps {
  src: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizeClasses = {
  sm: 'w-8 h-8',
  md: 'w-10 h-10',
  lg: 'w-12 h-12',
};

export default function Avatar({ src, alt, size = 'md' }: AvatarProps) {
  return (
    <div className={`${sizeClasses[size]} relative rounded-full overflow-hidden flex-shrink-0`}>
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        sizes="48px"
      />
    </div>
  );
}
