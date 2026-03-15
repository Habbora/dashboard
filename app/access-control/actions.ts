'use server';

import { db } from '../../lib/db';
import { visitors, accessLogs } from '../../db/schema';
import { eq, desc, and, gte, lt } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

export async function createVisitor(formData: FormData) {
  const name = formData.get('name') as string;
  const cpf = formData.get('cpf') as string;
  const photo = formData.get('photo') as string;

  if (!name || !cpf || !photo) {
    return { success: false, error: 'Missing required fields' };
  }

  try {
    // Check if visitor exists
    const existingVisitors = await db.select().from(visitors).where(eq(visitors.cpf, cpf));
    let visitor = existingVisitors[0];

    if (visitor) {
      // Update photo and name if needed
      await db.update(visitors)
        .set({ name, photo })
        .where(eq(visitors.id, visitor.id));
    } else {
      // Create new visitor
      const newVisitors = await db.insert(visitors).values({
        name,
        cpf,
        photo,
      }).returning();
      visitor = newVisitors[0];
    }

    // Create Access Log
    await db.insert(accessLogs).values({
      visitorId: visitor.id,
    });

    revalidatePath('/access-control');
    return { success: true };
  } catch (error) {
    console.error('Error creating visitor/access log:', error);
    return { success: false, error: 'Failed to process access' };
  }
}

export async function getVisitorByCpf(cpf: string) {
  if (!cpf) return null;
  
  try {
    const results = await db.select().from(visitors).where(eq(visitors.cpf, cpf));
    return results[0] || null;
  } catch (error) {
    console.error('Error fetching visitor:', error);
    return null;
  }
}

export async function getDailyVisitors() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  try {
    const results = await db.select({
      id: accessLogs.id,
      timestamp: accessLogs.timestamp,
      visitor: {
        name: visitors.name,
        cpf: visitors.cpf,
        photo: visitors.photo,
      }
    })
    .from(accessLogs)
    .innerJoin(visitors, eq(accessLogs.visitorId, visitors.id))
    .where(and(
      gte(accessLogs.timestamp, today),
      lt(accessLogs.timestamp, tomorrow)
    ))
    .orderBy(desc(accessLogs.timestamp));
    
    return results;
  } catch (error) {
    console.error('Error fetching daily visitors:', error);
    return [];
  }
}
