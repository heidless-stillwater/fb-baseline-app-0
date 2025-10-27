import Image from 'next/image';
import { AuthenticatedPageWrapper } from '@/components/layout/authenticated-page-wrapper';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { albums } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function DiscographyPage() {
  return (
    <AuthenticatedPageWrapper>
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-4xl font-bold font-headline">Discography</h1>
          <p className="text-muted-foreground mt-2">Explore the studio albums that defined a generation.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {albums.map((album) => {
            const image = PlaceHolderImages.find((img) => img.id === album.imageId);
            return (
              <Card key={album.id} className="group overflow-hidden border-2 border-transparent hover:border-primary transition-all duration-300">
                <CardHeader className="p-0 relative">
                  {image && (
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      width={300}
                      height={300}
                      className="w-full h-auto aspect-square object-cover transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={image.imageHint}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                </CardHeader>
                <CardContent className="absolute bottom-0 w-full p-4">
                  <CardTitle className="font-headline text-lg text-white group-hover:text-primary transition-colors">{album.title}</CardTitle>
                  <p className="text-sm text-neutral-300">{album.releaseYear}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </AuthenticatedPageWrapper>
  );
}
