import { db } from '../db/index.js';
import { userSettings } from '../db/schema/settings.js';
import { fundingSources } from '../db/schema/dca.js';
import { eq, and } from 'drizzle-orm';

export class SettingsService {
  /**
   * Get user settings, creating defaults if not exist.
   * Feeds: Settings page (all cards)
   */
  async getUserSettings(userId: string) {
    const [existing] = await db
      .select()
      .from(userSettings)
      .where(eq(userSettings.userId, userId))
      .limit(1);

    if (existing) return existing;

    // Create default settings
    const [created] = await db
      .insert(userSettings)
      .values({ userId })
      .returning();

    return created;
  }

  /**
   * Update user settings.
   * Feeds: "Save Changes" button
   */
  async updateUserSettings(userId: string, data: Record<string, unknown>) {
    // Ensure settings exist
    await this.getUserSettings(userId);

    const [updated] = await db
      .update(userSettings)
      .set({ ...data, updatedAt: new Date() } as any)
      .where(eq(userSettings.userId, userId))
      .returning();

    return updated;
  }

  /**
   * Update risk profile fields.
   * Feeds: InvestmentPreferences "Retake Quiz"
   */
  async updateRiskProfile(
    userId: string,
    data: { riskProfileName: string; riskProfileDesc?: string; volatilityTolerance: string }
  ) {
    return this.updateUserSettings(userId, {
      riskProfileName: data.riskProfileName,
      riskProfileDesc: data.riskProfileDesc,
      volatilityTolerance: data.volatilityTolerance,
    });
  }

  /**
   * Update notification preferences.
   * Feeds: AlertsReports toggles
   */
  async updateNotificationPrefs(
    userId: string,
    data: {
      driftAlertEnabled?: boolean;
      driftAlertThreshold?: number;
      dcaConfirmations?: boolean;
      dailyBriefingEmail?: boolean;
      browserAlerts?: boolean;
      emailSummary?: boolean;
    }
  ) {
    const updateData: Record<string, unknown> = {};
    if (data.driftAlertEnabled !== undefined) updateData.driftAlertEnabled = data.driftAlertEnabled;
    if (data.driftAlertThreshold !== undefined)
      updateData.driftAlertThreshold = data.driftAlertThreshold.toString();
    if (data.dcaConfirmations !== undefined) updateData.dcaConfirmations = data.dcaConfirmations;
    if (data.dailyBriefingEmail !== undefined) updateData.dailyBriefingEmail = data.dailyBriefingEmail;
    if (data.browserAlerts !== undefined) updateData.browserAlerts = data.browserAlerts;
    if (data.emailSummary !== undefined) updateData.emailSummary = data.emailSummary;

    return this.updateUserSettings(userId, updateData);
  }

  /**
   * Update DCA engine settings.
   * Feeds: DcaEngine settings card
   */
  async updateDcaEngineSettings(
    userId: string,
    data: { autoExecution?: boolean; defaultFrequency?: string }
  ) {
    return this.updateUserSettings(userId, data);
  }

  /**
   * Get all funding sources for a user.
   * Feeds: DcaEngine funding source selector
   */
  async getFundingSources(userId: string) {
    return db
      .select()
      .from(fundingSources)
      .where(eq(fundingSources.userId, userId));
  }

  /**
   * Set a funding source as default (unset others).
   * Feeds: DcaEngine swap button
   */
  async setDefaultFundingSource(userId: string, sourceId: string) {
    await db.transaction(async (tx) => {
      // Unset all defaults for this user
      await tx
        .update(fundingSources)
        .set({ isDefault: false })
        .where(eq(fundingSources.userId, userId));

      // Set the selected one as default
      await tx
        .update(fundingSources)
        .set({ isDefault: true })
        .where(and(eq(fundingSources.id, sourceId), eq(fundingSources.userId, userId)));
    });
  }

  /**
   * Get subscription info from user settings.
   * Feeds: SubscriptionCard
   */
  async getSubscription(userId: string) {
    const settings = await this.getUserSettings(userId);
    return {
      plan: settings.subscriptionPlan,
      status: settings.subscriptionStatus,
    };
  }
}

export const settingsService = new SettingsService();
