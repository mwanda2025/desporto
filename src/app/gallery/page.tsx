import Image from 'next/image';
import { Camera } from 'lucide-react';

const galleryImages = [
  { src: 'https://placehold.co/600x400.png', alt: 'Team celebrating a goal', hint: 'soccer goal celebration' },
  { src: 'https://placehold.co/600x400.png', alt: 'Fans in the stadium', hint: 'soccer fans cheering' },
  { src: 'https://placehold.co/600x600.png', alt: 'Player dribbling the ball', hint: 'soccer player action' },
  { src: 'https://placehold.co/600x400.png', alt: 'Aerial view of the stadium', hint: 'soccer stadium aerial' },
  { src: 'https://placehold.co/600x400.png', alt: 'Team photo before a match', hint: 'soccer team photo' },
  { src: 'https://placehold.co/600x600.png', alt: 'Goalkeeper making a save', hint: 'soccer goalkeeper save' },
  { src: 'https://placehold.co/600x400.png', alt: 'Young fans with team mascot', hint: 'soccer mascot children' },
  { src: 'https://placehold.co/600x400.png', alt: 'Players in a training session', hint: 'soccer training' },
  { src: 'https://placehold.co/600x400.png', alt: 'Close-up of the club crest', hint: 'soccer club crest' },
];

export default function GalleryPage() {
  return (
    <div className="container mx-auto py-12 px-4 md:px-6">
      <div className="flex items-center gap-4 mb-8">
        <Camera className="h-10 w-10 text-primary" />
        <h1 className="text-4xl font-bold font-headline">Galeria de Fotos</h1>
      </div>
      <p className="text-lg text-muted-foreground mb-12">Reviva os melhores momentos do nosso clube através de imagens que capturam a paixão e a emoção do jogo.</p>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {galleryImages.map((image, index) => (
          <div key={index} className={`relative overflow-hidden rounded-lg shadow-md ${index === 2 || index === 5 ? 'md:col-span-1 md:row-span-2' : ''}`}>
            <Image
              src={image.src}
              alt={image.alt}
              data-ai-hint={image.hint}
              width={600}
              height={index === 2 || index === 5 ? 600 : 400}
              className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
