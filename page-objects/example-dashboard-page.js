import BasePage from '../lib/basepage.js';

export class ExampleDashboardPage extends BasePage {
  constructor(page) {
    super(page);

    this.dashboardHeading = page.getByRole('heading', { name: /dashboard|home|welcome/i });
    this.homeLink = page.getByRole('link', { name: /home/i });
    this.profileLink = page.getByRole('link', { name: /profile|account/i });
    this.settingsLink = page.getByRole('link', { name: /settings|preferences/i });
    this.logoutButton = page.getByRole('button', { name: /log out|sign out/i });

    this.welcomeMessage = page.getByText(/welcome|hello|greetings/i);
    this.userGreeting = page.getByText(/hi|hello/i).first();
    this.statsCard = page.locator('[data-testid="stats-card"]').first();
    this.recentActivitySection = page.getByRole('region', { name: /recent activity|activity/i });
    this.notificationsBadge = page.locator('[data-testid="notifications-badge"]');

    this.widgetTitle = page.getByRole('heading', { name: /widget|card/i });
    this.widgetContent = page.locator('[class*="widget"], [class*="card"]');
    this.actionButton = page.getByRole('button', { name: /action|view|more/i });
  }

  async navigateToDashboard() {
    await this.page.goto('/dashboard');
    await this.page.waitForLoadState('networkidle');
  }

  async clickHomeLink() {
    await this.click(this.homeLink);
  }

  async clickProfileLink() {
    await this.click(this.profileLink);
  }

  async clickSettingsLink() {
    await this.click(this.settingsLink);
  }

  async clickLogout() {
    await this.click(this.logoutButton);
  }

  async getWelcomeMessage() {
    return await this.getText(this.welcomeMessage);
  }

  async getUserGreeting() {
    return await this.getText(this.userGreeting);
  }

  async isDashboardHeadingVisible() {
    return await this.isElementVisible(this.dashboardHeading);
  }

  async isHomeLinkVisible() {
    return await this.isElementVisible(this.homeLink);
  }

  async isProfileLinkVisible() {
    return await this.isElementVisible(this.profileLink);
  }

  async isSettingsLinkVisible() {
    return await this.isElementVisible(this.settingsLink);
  }

  async isStatsCardVisible() {
    return await this.isElementVisible(this.statsCard);
  }

  async isRecentActivityVisible() {
    return await this.isElementVisible(this.recentActivitySection);
  }

  async getNotificationCount() {
    const badgeText = await this.getText(this.notificationsBadge);
    const count = parseInt(badgeText.replace(/\D/g, ''), 10);
    return isNaN(count) ? 0 : count;
  }

  async waitForDashboardLoad() {
    await this.waitForElementToBeVisible(this.dashboardHeading);
    await this.page.waitForLoadState('networkidle');
  }

  async verifyNavigationLinks() {
    const homeVisible = await this.isHomeLinkVisible();
    const profileVisible = await this.isProfileLinkVisible();
    const settingsVisible = await this.isSettingsLinkVisible();
    return homeVisible && profileVisible && settingsVisible;
  }
}
