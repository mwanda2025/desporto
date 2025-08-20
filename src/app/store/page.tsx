import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Shirt, ShoppingCart } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const storeItems = [
  { name: 'Camisola Principal 24/25', price: '75.00€', imageUrl: 'https://placehold.co/600x600.png', hint: 'soccer jersey blue', new: true },
  { name: 'Camisola Alternativa 24/25', price: '75.00€', imageUrl: 'https://placehold.co/600x600.png', hint: 'soccer jersey white' },
  { name: 'Cachecol do Clube', price: '20.00€', imageUrl: 'https://placehold.co/600x600.png', hint: 'soccer scarf' },
  { name: 'Chapéu', price: '18.00€', imageUrl: 'https://placehold.co/600x600.png', hint: 'baseball cap' },
  { name: 'Camisola de Guarda-Redes', price: '70.00€', imageUrl: 'https://placehold.co/600x600.png', hint: 'soccer goalkeeper jersey' },
  { name: 'Calções de Jogo', price: '35.00€', imageUrl: 'https://placehold.co/600x600.png', hint: 'soccer shorts' },
  { name: 'Meias de Jogo', price: '15.00€', imageUrl: 'https://placehold.co/600x600.png', hint: 'soccer socks' },
  { name: 'Casaco de Treino', price: '90.00€', imageUrl: 'https://placehold.co/600x600.png', hint: 'track jacket' },
];

export default function StorePage() {
  return (
    <div className="container mx-auto py-12 px-4 md:px-6">
      <div className="flex items-center gap-4 mb-8">
        <Shirt className="h-10 w-10 text-primary" />
        <h1 className="text-4xl font-bold font-headline">Loja do Clube</h1>
      </div>
      <p className="text-lg text-muted-foreground mb-12">Mostre o seu apoio e vista as cores do Luanda Clube da Ilha. Encontre aqui os produtos oficiais.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {storeItems.map((item, index) => (
          <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
            <CardHeader className="p-0 relative">
              <Image
                src={item.imageUrl}
                alt={item.name}
                data-ai-hint={item.hint}
                width={600}
                height={600}
                className="aspect-square object-cover"
              />
              {item.new && <Badge className="absolute top-2 right-2 bg-accent text-accent-foreground">Novo</Badge>}
            </CardHeader>
            <CardContent className="p-4 flex-grow">
              <CardTitle className="text-lg font-semibold">{item.name}</CardTitle>
            </CardContent>
            <CardFooter className="p-4 flex justify-between items-center">
              <p className="text-xl font-bold text-primary">{item.price}</p>
              <Button>
                <ShoppingCart className="h-4 w-4 mr-2" />
                Comprar
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
