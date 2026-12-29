import Image from 'next/image';

// A pair of Blender renders, one per theme. CSS shows the one that matches <html data-theme>; the
// other is display: none and lazy, so browsers do not download it until the visitor switches.
export function ThemedArt({ night, day, width, height, alt = '', className = '' }: { night: string; day: string; width: number; height: number; alt?: string; className?: string }) {
  return (
    <>
      <Image unoptimized loading="lazy" className={'only-night ' + className} src={night} width={width} height={height} alt={alt} draggable={false} />
      <Image unoptimized loading="lazy" className={'only-day ' + className} src={day} width={width} height={height} alt={alt} draggable={false} />
    </>
  );
}
