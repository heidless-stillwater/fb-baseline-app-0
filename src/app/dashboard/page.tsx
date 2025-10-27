import Image from 'next/image';
import { AuthenticatedPageWrapper } from '@/components/layout/authenticated-page-wrapper';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { newsArticles, tourDates } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';

export default function DashboardPage() {
  return (
    <AuthenticatedPageWrapper>
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-4xl font-bold font-headline">Latest News</h1>
          <p className="text-muted-foreground mt-2">The latest dispatches from the world of The Clash.</p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {newsArticles.map((article) => {
            const image = PlaceHolderImages.find((img) => img.id === article.imageId);
            return (
              <Card key={article.id} className="flex flex-col overflow-hidden">
                <CardHeader className="p-0">
                  {image && (
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      width={600}
                      height={400}
                      className="w-full h-48 object-cover"
                      data-ai-hint={image.imageHint}
                    />
                  )}
                </CardHeader>
                <CardContent className="flex-grow p-6">
                  <CardTitle className="font-headline text-xl">{article.title}</CardTitle>
                  <p className="text-sm text-muted-foreground mt-2">{article.date}</p>
                  <p className="mt-4 text-sm">{article.excerpt}</p>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <Button variant="outline">Read More</Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        <Separator />

        <div>
          <h2 className="text-3xl font-bold font-headline">Tour Updates</h2>
          <p className="text-muted-foreground mt-2">Catch a tribute show or a special event near you.</p>
        </div>

        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>City</TableHead>
                <TableHead>Venue</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tourDates.map((tourDate) => (
                <TableRow key={tourDate.id}>
                  <TableCell className="font-medium">{tourDate.date}</TableCell>
                  <TableCell>{tourDate.city}</TableCell>
                  <TableCell>{tourDate.venue}</TableCell>
                  <TableCell className="text-right">
                    <Badge
                      variant={
                        tourDate.status === 'Sold Out'
                          ? 'destructive'
                          : tourDate.status === 'On Sale'
                          ? 'default'
                          : 'secondary'
                      }
                      className={tourDate.status === 'On Sale' ? 'bg-accent text-accent-foreground' : ''}
                    >
                      {tourDate.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </AuthenticatedPageWrapper>
  );
}
