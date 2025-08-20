import Image from 'next/image';

const sponsors = [
  { name: 'Sponsor 1', logo: 'https://placehold.co/150x60.png', hint: 'brand logo' },
  { name: 'Sponsor 2', logo: 'https://placehold.co/150x60.png', hint: 'brand logo' },
  { name: 'Sponsor 3', logo: 'https://placehold.co/150x60.png', hint: 'brand logo' },
  { name: 'Sponsor 4', logo: 'https://placehold.co/150x60.png', hint: 'brand logo' },
  { name: 'Sponsor 5', logo: 'https://placehold.co/150x60.png', hint: 'brand logo' },
];

export default function Sponsors() {
  return (
    <div className="bg-primary/5">
        <div className="container mx-auto px-4 md:px-6">
            <div className="py-12">
            <h3 className="text-center text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-8">
                Os Nossos Patrocinadores
            </h3>
            <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
                {sponsors.map((sponsor, index) => (
                <Image
                    key={index}
                    src={sponsor.logo}
                    alt={sponsor.name}
                    data-ai-hint={sponsor.hint}
                    width={140}
                    height={50}
                    className="object-contain transition-transform hover:scale-110"
                />
                ))}
            </div>
            </div>
        </div>
    </div>
  );
}
