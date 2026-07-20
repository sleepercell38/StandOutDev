import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export async function GET(request, { params }) {
  const { path: parts = [] } = await params;
  const route = '/' + (Array.isArray(parts) ? parts.join('/') : '');

  if (route === '/download' || route === '/download-code') {
    try {
      const filePath = path.join(process.cwd(), 'public', 'standoutdev-source.zip');
      const data = await fs.readFile(filePath);
      return new NextResponse(data, {
        headers: {
          'Content-Type': 'application/zip',
          'Content-Disposition': 'attachment; filename="standoutdev-source.zip"',
        },
      });
    } catch (e) {
      return NextResponse.json({ error: 'Source zip not yet generated' }, { status: 404 });
    }
  }

  return NextResponse.json({ ok: true, service: 'standoutdev-api' });
}
