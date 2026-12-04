import type { NextRequest } from 'next/server';
import { guestbookEnabled, handlers } from '@/lib/auth';

const off = () => new Response('Not found', { status: 404 });
export const GET = (request: NextRequest) => (guestbookEnabled ? handlers.GET(request) : off());
export const POST = (request: NextRequest) => (guestbookEnabled ? handlers.POST(request) : off());
