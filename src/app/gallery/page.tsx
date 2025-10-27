'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AuthenticatedPageWrapper } from '@/components/layout/authenticated-page-wrapper';
import { Card, CardContent } from '@/components/ui/card';
import { galleryImages } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);

  const imagePlaceholders = galleryImages.map(g => ({
    ...g,
    placeholder: PlaceHolderImages.find(p => p.id === g.imageId)
  }));
  
  return (
    <AuthenticatedPageWrapper>
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-4xl font-bold font-headline">Gallery</h1>
          <p className="text-muted-foreground mt-2">A visual history of The Only Band That Matters.</p>
        </div>

        <Dialog>
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {imagePlaceholders.map(({ id, description, placeholder }) =>
              placeholder ? (
                <DialogTrigger asChild key={id} onClick={() => setSelectedImage({id, description, imageId: placeholder.id})}>
                  <div className="break-inside-avoid cursor-pointer group">
                    <Image
                      src={placeholder.imageUrl}
                      alt={description}
                      width={600}
                      height={400}
                      className="w-full h-auto rounded-lg object-cover transition-all duration-300 group-hover:opacity-80 shadow-lg"
                      data-ai-hint={placeholder.imageHint}
                    />
                  </div>
                </DialogTrigger>
              ) : null
            )}
          </div>
          
          {selectedImage && PlaceHolderImages.find(p => p.id === selectedImage.imageId) && (
            <DialogContent className="max-w-4xl p-2">
              <DialogHeader className="sr-only">
                <DialogTitle>Image Viewer</DialogTitle>
                <DialogDescription>{selectedImage.description}</DialogDescription>
              </DialogHeader>
                <Image
                    src={PlaceHolderImages.find(p => p.id === selectedImage.imageId)!.imageUrl}
                    alt={selectedImage.description}
                    width={1920}
                    height={1080}
                    className="w-full h-auto max-h-[80vh] object-contain rounded-md"
                />
            </DialogContent>
          )}

        </Dialog>
      </div>
    </AuthenticatedPageWrapper>
  );
}
