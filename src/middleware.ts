import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const RATE_LIMIT_WINDOW = 60 * 1000;
const RATE_LIMIT_MAX_API = 100;
const RATE_LIMIT_MAX_AUTH = 20;
const MAX_BUCKETS = 5000;

const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

function getClientIp(request: NextRequest): string {
  const realIp = request.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return 'unknown';
}

function checkRateLimit(key: string, maxRequests: number): boolean {
  const now = Date.now();

  if (rateLimitMap.size >= MAX_BUCKETS) {
    for (const [k, v] of rateLimitMap.entries()) {
      if (now > v.resetTime || rateLimitMap.size >= MAX_BUCKETS) {
        rateLimitMap.delete(k);
        if (rateLimitMap.size < MAX_BUCKETS * 0.8) break;
      }
    }
  }

  const record = rateLimitMap.get(key);
  if (!record || now > record.resetTime) {
    rateLimitMap.set(key, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return true;
  }

  if (record.count >= maxRequests) {
    return false;
  }

  record.count++;
  return true;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith('/api/')) {
    const ip = getClientIp(request);
    const isAuth = pathname.startsWith('/api/auth/');
    const isNeuralAi = pathname.startsWith('/api/neural/chat');
    const key = isAuth ? `auth:${ip}` : isNeuralAi ? `ai:${ip}` : `api:${ip}`;
    const limit = isAuth || isNeuralAi ? RATE_LIMIT_MAX_AUTH : RATE_LIMIT_MAX_API;

    if (!checkRateLimit(key, limit)) {
      return NextResponse.json(
        { success: false, error: 'Too many requests. Please try again later.' },
        { status: 429 },
      );
    }

    const response = NextResponse.next();
    response.headers.set('X-Content-Type-Options', 'nosniff');
    response.headers.set('X-Frame-Options', 'SAMEORIGIN');
    response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/api/:path*'],
};
