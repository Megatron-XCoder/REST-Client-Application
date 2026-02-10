import { NextRequest, NextResponse } from 'next/server';
import { getORM } from '@/lib/db';
import { Request as RequestEntity } from '@/lib/entities/Request';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { method, url, headers = {}, body: requestBody, name } = body;

    if (!method || !url) {
      return NextResponse.json(
        { error: 'Method and URL are required' },
        { status: 400 }
      );
    }

    const startTime = performance.now();
    let response: Response | null = null;
    let statusCode: number | null = null;
    let responseText = '';
    let responseTime = 0;

    try {
      const fetchOptions: RequestInit = {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...headers,
        },
      };

      if (requestBody && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
        fetchOptions.body = typeof requestBody === 'string' ? requestBody : JSON.stringify(requestBody);
      }

      response = await fetch(url, fetchOptions);
      statusCode = response.status;

      const contentType = response.headers.get('content-type');
      if (contentType?.includes('application/json')) {
        try {
          const jsonData = await response.json();
          responseText = JSON.stringify(jsonData, null, 2);
        } catch {
          responseText = await response.text();
        }
      } else {
        responseText = await response.text();
      }

      responseTime = performance.now() - startTime;
    } catch (fetchError: any) {
      responseTime = performance.now() - startTime;
      return NextResponse.json(
        {
          error: fetchError.message || 'Failed to make request',
          statusCode: null,
          response: null,
          responseTime,
        },
        { status: 400 }
      );
    }

    // Save to database
    try {
      const orm = await getORM();
      const em = orm.em.fork();

      const requestRecord = em.create(RequestEntity, {
        method,
        url,
        headers: JSON.stringify(headers),
        body: requestBody ? (typeof requestBody === 'string' ? requestBody : JSON.stringify(requestBody)) : null,
        response: responseText,
        statusCode,
        responseTime,
        name: name || url,
        timestamp: new Date(),
      });

      await em.persistAndFlush(requestRecord);
    } catch (dbError) {
      console.error('Failed to save request to database:', dbError);
      // Continue even if database save fails
    }

    return NextResponse.json({
      statusCode,
      response: responseText,
      responseTime,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
