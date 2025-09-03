'use client';




import './globals.css';
import { AppBar, Toolbar, Typography, Button, Container } from '@mui/material';
import Link from 'next/link';
import { Providers } from './providers';


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {/* Fixed Navbar with white background and red underline for active */}
          <AppBar position="fixed" elevation={0} sx={{ background: '#fff', borderBottom: '3px solid #d32f2f', boxShadow: '0 2px 8px rgba(211,47,47,0.04)' }}>
            <Toolbar sx={{ minHeight: 72, px: { xs: 2, md: 6 } }}>
              <Typography variant="h5" component="div" sx={{ flexGrow: 1, fontWeight: 900, color: '#d32f2f', fontFamily: 'Roboto, Inter, Poppins, sans-serif', letterSpacing: '-1px' }}>
                MediBlitz
              </Typography>
              <Link href="/" passHref style={{ textDecoration: 'none' }}>
                <Button sx={{ color: '#d32f2f', fontWeight: 600, borderBottom: '3px solid transparent', borderRadius: 0, mx: 1, '&.active': { borderBottom: '3px solid #d32f2f' }, fontFamily: 'Roboto, Inter, Poppins, sans-serif' }}>Home</Button>
              </Link>
              <Link href="/database" passHref style={{ textDecoration: 'none' }}>
                <Button sx={{ color: '#d32f2f', fontWeight: 600, borderBottom: '3px solid transparent', borderRadius: 0, mx: 1, '&.active': { borderBottom: '3px solid #d32f2f' }, fontFamily: 'Roboto, Inter, Poppins, sans-serif' }}>Database</Button>
              </Link>
              <Link href="/cancer-predictor" passHref style={{ textDecoration: 'none' }}>
                <Button sx={{ color: '#d32f2f', fontWeight: 600, borderBottom: '3px solid transparent', borderRadius: 0, mx: 1, '&.active': { borderBottom: '3px solid #d32f2f' }, fontFamily: 'Roboto, Inter, Poppins, sans-serif' }}>Cancer Predictor</Button>
              </Link>
              <Link href="/insulin-tracker" passHref style={{ textDecoration: 'none' }}>
                <Button sx={{ color: '#d32f2f', fontWeight: 600, borderBottom: '3px solid transparent', borderRadius: 0, mx: 1, '&.active': { borderBottom: '3px solid #d32f2f' }, fontFamily: 'Roboto, Inter, Poppins, sans-serif' }}>Insulin Tracker</Button>
              </Link>
            </Toolbar>
          </AppBar>
          {/* Main content area with card-based look and generous padding */}
          <div className="bg-white min-h-screen pt-24 pb-12 px-2 md:px-0">
            <Container maxWidth="lg" sx={{ p: { xs: 2, md: 6 }, background: '#f8f8f8', borderRadius: '1.5rem', boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}>
              {children}
            </Container>
          </div>
        </Providers>
      </body>
    </html>
  );
}
