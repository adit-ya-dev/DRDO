// app/api/alerts/watched-technologies/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase-alerts';

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();

    const updates: any = {};
    
    if (body.name !== undefined) updates.name = body.name;
    if (body.domain !== undefined) updates.domain = body.domain;
    if (body.alertsEnabled !== undefined) updates.alerts_enabled = body.alertsEnabled;
    if (body.alerts_enabled !== undefined) updates.alerts_enabled = body.alerts_enabled;
    if (body.updateCount !== undefined) updates.update_count = body.updateCount;
    if (body.update_count !== undefined) updates.update_count = body.update_count;
    if (body.recentChanges !== undefined) updates.recent_changes = body.recentChanges;
    if (body.recent_changes !== undefined) updates.recent_changes = body.recent_changes;
    if (body.lastUpdate !== undefined) updates.last_update = body.lastUpdate;
    if (body.last_update !== undefined) updates.last_update = body.last_update;

    const { data, error } = await supabase
      .from('watched_technologies')
      .update(updates)
      .eq('id', params.id)
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { error: 'Failed to update watched technology', details: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ data }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Internal server error', details: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { error } = await supabase
      .from('watched_technologies')
      .delete()
      .eq('id', params.id);

    if (error) {
      return NextResponse.json(
        { error: 'Failed to delete watched technology', details: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: 'Watched technology deleted successfully' },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Internal server error', details: error.message },
      { status: 500 }
    );
  }
}