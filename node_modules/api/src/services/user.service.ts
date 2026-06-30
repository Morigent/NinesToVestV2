import { db } from '../db/index.js';
import { users } from '../db/schema/auth.js';
import { eq } from 'drizzle-orm';

export class UserService {
  async getProfile(userId: string) {
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);

    if (!user) {
      throw Object.assign(new Error('User not found'), { statusCode: 404 });
    }

    return user;
  }

  async updateProfile(userId: string, data: { name?: string; image?: string }) {
    const [updated] = await db
      .update(users)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(users.id, userId))
      .returning();

    if (!updated) {
      throw Object.assign(new Error('User not found'), { statusCode: 404 });
    }

    return updated;
  }
}

export const userService = new UserService();
