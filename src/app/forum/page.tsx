import { AuthenticatedPageWrapper } from '@/components/layout/authenticated-page-wrapper';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { forumThreads } from '@/lib/data';
import { PlusCircle } from 'lucide-react';

export default function ForumPage() {
  return (
    <AuthenticatedPageWrapper>
      <div className="flex flex-col gap-8">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold font-headline">Community Forum</h1>
            <p className="text-muted-foreground mt-2">Connect with other fans and discuss all things Clash.</p>
          </div>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            New Thread
          </Button>
        </div>

        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[60%]">Topic</TableHead>
                <TableHead>Author</TableHead>
                <TableHead>Replies</TableHead>
                <TableHead className="text-right">Last Post</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {forumThreads.map((thread) => (
                <TableRow key={thread.id} className="cursor-pointer hover:bg-muted/50">
                  <TableCell>
                    <div className="font-medium hover:underline">{thread.title}</div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{thread.author}</TableCell>
                  <TableCell className="text-muted-foreground">{thread.replies}</TableCell>
                  <TableCell className="text-right text-muted-foreground">{thread.lastPost}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </AuthenticatedPageWrapper>
  );
}
