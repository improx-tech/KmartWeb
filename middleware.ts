import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Immediately ignore all Next.js internal routes, HMR, APIs, and static assets
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api/') ||
    pathname === '/favicon.ico' ||
    pathname === '/favicon.svg'
  ) {
    return NextResponse.next();
  }

  // BUG 8 FIX: Do NOT use hardcoded fallback credentials.
  // The application should fail clearly if environment variables are missing.
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    console.error('[middleware] Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY');
    return NextResponse.next();
  }

  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet: { name: string; value: string; options: CookieOptions }[]) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({
          request,
        });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options)
        );
      },
    },
  });

  const isAuthRoute =
    pathname === '/login' ||
    pathname.startsWith('/login/') ||
    pathname === '/otp' ||
    pathname.startsWith('/otp/') ||
    (pathname.startsWith('/auth/') && pathname !== '/auth/callback');

  const isProtectedRoute =
    pathname.startsWith('/profile') ||
    pathname.startsWith('/account');

  const hasAuthCookie = request.cookies
    .getAll()
    .some((c) => c.name.startsWith('sb-') && c.name.includes('auth-token'));

  // Fast path: skip remote Supabase getUser() round-trip for public pages when no auth cookie is present
  if (!hasAuthCookie && !isProtectedRoute) {
    return NextResponse.next();
  }

  // Only call remote getUser() when on auth/protected routes; otherwise use fast local getSession()
  let user = null;
  if (isAuthRoute || isProtectedRoute) {
    const { data } = await supabase.auth.getUser();
    user = data.user;
  } else {
    const { data } = await supabase.auth.getSession();
    user = data.session?.user ?? null;
  }

  // If user is already authenticated and visits /login or /otp, redirect to home page
  if (user && isAuthRoute) {
    const homeUrl = new URL('/', request.url);
    const redirectResponse = NextResponse.redirect(homeUrl);
    response.cookies.getAll().forEach((c) => {
      redirectResponse.cookies.set(c.name, c.value, c);
    });
    return redirectResponse;
  }

  if (!user && isProtectedRoute) {
    const authUrl = new URL('/?open=auth', request.url);
    const redirectResponse = NextResponse.redirect(authUrl);
    response.cookies.getAll().forEach((c) => {
      redirectResponse.cookies.set(c.name, c.value, c);
    });
    return redirectResponse;
  }

  return response;
}

export const config = {
  matcher: [
    '/((?!_next|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|woff|woff2|ico)$).*)',
  ],
};
