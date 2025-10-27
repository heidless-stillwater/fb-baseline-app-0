'use client';

import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, Paperclip } from 'lucide-react';
import Link from 'next/link';

type ContactMessage = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  attachmentUrl?: string;
  submissionDate: {
    seconds: number;
    nanoseconds: number;
  } | null;
};

export function ContactMessagesList() {
  const firestore = useFirestore();

  const messagesQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'dth_contactMessages'), orderBy('submissionDate', 'desc'));
  }, [firestore]);
  
  const { data: messages, isLoading, error } = useCollection<ContactMessage>(messagesQuery);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Submitted Messages</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading && (
          <div className="space-y-2">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
        )}
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>
              Could not load messages. Please try again later.
            </AlertDescription>
          </Alert>
        )}
        {!isLoading && !error && messages && (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Attachment</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {messages.map((msg) => (
                <TableRow key={msg.id}>
                  <TableCell>{msg.submissionDate ? new Date(msg.submissionDate.seconds * 1000).toLocaleString() : 'N/A'}</TableCell>
                  <TableCell>{msg.name}</TableCell>
                  <TableCell>{msg.email}</TableCell>
                  <TableCell>{msg.subject}</TableCell>
                  <TableCell>
                    {msg.attachmentUrl ? (
                      <Link href={msg.attachmentUrl} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                        <Paperclip className="h-4 w-4 inline-block" />
                      </Link>
                    ) : (
                      'None'
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
        {!isLoading && !error && (!messages || messages.length === 0) && (
            <p className="text-muted-foreground text-center">No messages yet.</p>
        )}
      </CardContent>
    </Card>
  );
}
