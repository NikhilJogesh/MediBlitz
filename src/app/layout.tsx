import './globals.css';
import type { Metadata } from 'next';
import { AppBar, Toolbar, Typography, Button, Container } from '@mui/material';
import Link from 'next/link';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: 'MediBlitz',
  description: 'Healthcare Management and Analysis Platform',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <AppBar position="static">
            <Toolbar>
              <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                MediBlitz
              </Typography>
              <Link href="/" passHref style={{ textDecoration: 'none' }}>
                <Button color="inherit">Home</Button>
              </Link>
              <Link href="/database" passHref style={{ textDecoration: 'none' }}>
                <Button color="inherit">Database</Button>
              </Link>
              <Link href="/cancer-predictor" passHref style={{ textDecoration: 'none' }}>
                <Button color="inherit">Cancer Predictor</Button>
              </Link>
              <Link href="/insulin-tracker" passHref style={{ textDecoration: 'none' }}>
                <Button color="inherit">Insulin Tracker</Button>
              </Link>
            </Toolbar>
          </AppBar>
          <Container sx={{ mt: 4 }}>{children}</Container>
        </Providers>
      </body>
    </html>
  );
}
