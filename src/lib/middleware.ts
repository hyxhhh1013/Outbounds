import { NextRequest, NextResponse } from 'next/server';
import { ZodSchema, ZodError } from 'zod';

export function validateBody<T>(schema: ZodSchema<T>) {
  return (handler: (body: T, request: NextRequest, ...args: unknown[]) => Promise<NextResponse>) => {
    return async (request: NextRequest, ...args: unknown[]) => {
      try {
        const json = await request.json();
        const parsed = schema.safeParse(json);
        if (!parsed.success) {
          const zodError = parsed.error as ZodError;
          return NextResponse.json(
            {
              success: false,
              error: zodError.issues.map(e => `${e.path.join('.')}: ${e.message}`).join('; '),
            },
            { status: 400 }
          );
        }
        return handler(parsed.data, request, ...args);
      } catch {
        return NextResponse.json(
          { success: false, error: 'Invalid JSON' },
          { status: 400 }
        );
      }
    };
  };
}

export function validateQuery<T>(schema: ZodSchema<T>) {
  return (handler: (query: T, request: NextRequest) => Promise<NextResponse>) => {
    return async (request: NextRequest) => {
      const { searchParams } = new URL(request.url);
      const params: Record<string, string> = {};
      searchParams.forEach((value, key) => {
        params[key] = value;
      });

      const parsed = schema.safeParse(params);
      if (!parsed.success) {
        const zodError = parsed.error as ZodError;
        return NextResponse.json(
          {
            success: false,
            error: zodError.issues.map(e => `${e.path.join('.')}: ${e.message}`).join('; '),
          },
          { status: 400 }
        );
      }
      return handler(parsed.data, request);
    };
  };
}

export function apiError(error: unknown): NextResponse {
  const message = error instanceof Error ? error.message : 'An unexpected error occurred';
  return NextResponse.json({ success: false, error: message }, { status: 500 });
}
