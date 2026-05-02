import { NextResponse } from 'next/server';

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8080';

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email y contraseña son requeridos' },
        { status: 400 }
      );
    }

    // Proxy: fetch al backend real desde el servidor Next.js (no CORS)
    const backendResponse = await fetch(`${BACKEND_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    if (!backendResponse.ok) {
      const errorData = await backendResponse.json().catch(() => ({}));
      return NextResponse.json(
        { error: errorData?.message || 'Credenciales inválidas' },
        { status: backendResponse.status }
      );
    }

    const authData = await backendResponse.json();
    return NextResponse.json(authData, { status: 200 });
  } catch (error: any) {
    console.error('Error en login proxy:', error);
    return NextResponse.json(
      { error: 'Error al procesar login. ¿Backend disponible en ' + BACKEND_URL + '?' },
      { status: 500 }
    );
  }
}

