import { NextRequest, NextResponse } from 'next/server';
import { getORM } from '@/lib/db';
import { Request as RequestEntity } from '@/lib/entities/Request';

const ITEMS_PER_PAGE = 20;

export async function GET(request: NextRequest) {
  try {
    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get('page') || '1');
    const offset = (page - 1) * ITEMS_PER_PAGE;

    const orm = await getORM();
    const em = orm.em.fork();

    const [requests, total] = await em.findAndCount(
      RequestEntity,
      {},
      {
        orderBy: { timestamp: 'DESC' },
        limit: ITEMS_PER_PAGE,
        offset,
      }
    );

    return NextResponse.json({
      requests: requests.map((req) => ({
        id: req.id,
        method: req.method,
        url: req.url,
        statusCode: req.statusCode,
        responseTime: req.responseTime,
        timestamp: req.timestamp,
        name: req.name,
      })),
      pagination: {
        page,
        pageSize: ITEMS_PER_PAGE,
        total,
        totalPages: Math.ceil(total / ITEMS_PER_PAGE),
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to fetch history' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const url = new URL(request.url);
    const id = url.searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'ID is required' },
        { status: 400 }
      );
    }

    const orm = await getORM();
    const em = orm.em.fork();

    const requestRecord = await em.findOne(RequestEntity, parseInt(id));
    if (!requestRecord) {
      return NextResponse.json(
        { error: 'Request not found' },
        { status: 404 }
      );
    }

    await em.removeAndFlush(requestRecord);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to delete request' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, name } = body;

    if (!id) {
      return NextResponse.json(
        { error: 'ID is required' },
        { status: 400 }
      );
    }

    const orm = await getORM();
    const em = orm.em.fork();

    const requestRecord = await em.findOne(RequestEntity, parseInt(id));
    if (!requestRecord) {
      return NextResponse.json(
        { error: 'Request not found' },
        { status: 404 }
      );
    }

    requestRecord.name = name;
    await em.persistAndFlush(requestRecord);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to update request' },
      { status: 500 }
    );
  }
}
