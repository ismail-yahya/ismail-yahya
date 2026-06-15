import { vi, describe, it, expect, beforeEach, afterEach } from 'vitest';

const { mockListForUser } = vi.hoisted(() => {
  return {
    mockListForUser: vi.fn(),
  };
});

vi.mock('@octokit/rest', () => {
  return {
    Octokit: class {
      repos = {
        listForUser: mockListForUser,
      };
    },
  };
});

import { getPortfolioRepos } from './github';

describe('github client tests', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    vi.resetModules();
    process.env = { ...originalEnv };
    process.env.GITHUB_USERNAME = 'ismail-yahya';
    process.env.GITHUB_TOKEN = 'mock-token';
    mockListForUser.mockReset();
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it('should return mapped repositories with topic "portfolio"', async () => {
    // Arrange
    const mockResponse = {
      data: [
        {
          name: 'repo-with-portfolio',
          description: 'A portfolio project',
          language: 'TypeScript',
          topics: ['portfolio', 'nextjs'],
          stargazers_count: 5,
          html_url: 'https://github.com/ismail-yahya/repo-with-portfolio',
          homepage: 'https://live-site.com',
        },
        {
          name: 'repo-without-portfolio',
          description: 'Another project',
          language: 'JavaScript',
          topics: ['react'],
          stargazers_count: 10,
          html_url: 'https://github.com/ismail-yahya/repo-without-portfolio',
          homepage: '',
        },
      ],
    };
    mockListForUser.mockResolvedValue(mockResponse);

    // Act
    const repos = await getPortfolioRepos();

    // Assert
    expect(repos).toHaveLength(1);
    expect(repos[0]).toEqual({
      name: 'repo-with-portfolio',
      description: 'A portfolio project',
      primaryLanguage: 'TypeScript',
      topics: ['portfolio', 'nextjs'],
      stargazersCount: 5,
      coverImageUrl:
        'https://raw.githubusercontent.com/ismail-yahya/repo-with-portfolio/main/.github/assets/cover.png',
      repoUrl: 'https://github.com/ismail-yahya/repo-with-portfolio',
      homepageUrl: 'https://live-site.com',
      hasCoverImage: true,
    });
  });

  it('should fall back to sorting by stars and dates when no repository has topic "portfolio"', async () => {
    // Arrange
    const mockResponse = {
      data: [
        {
          name: 'least-starred-repo',
          description: 'A repo with 2 stars',
          language: 'JavaScript',
          topics: ['react'],
          stargazers_count: 2,
          updated_at: '2026-06-01T00:00:00Z',
          html_url: 'https://github.com/ismail-yahya/least-starred-repo',
          homepage: '',
        },
        {
          name: 'most-starred-repo',
          description: 'A repo with 10 stars',
          language: 'TypeScript',
          topics: ['nextjs'],
          stargazers_count: 10,
          updated_at: '2026-06-02T00:00:00Z',
          html_url: 'https://github.com/ismail-yahya/most-starred-repo',
          homepage: 'https://live-site.com',
        },
        {
          name: 'equal-starred-newer-repo',
          description: 'A repo with 10 stars but newer',
          language: 'TypeScript',
          topics: ['nextjs'],
          stargazers_count: 10,
          updated_at: '2026-06-03T00:00:00Z',
          html_url: 'https://github.com/ismail-yahya/equal-starred-newer-repo',
          homepage: 'https://live-site.com',
        },
      ],
    };
    mockListForUser.mockResolvedValue(mockResponse);

    // Act
    const repos = await getPortfolioRepos();

    // Assert
    expect(repos).toHaveLength(3);
    // Should be sorted by stars desc, then date desc
    // 1. equal-starred-newer-repo (10 stars, newer date)
    // 2. most-starred-repo (10 stars, older date)
    // 3. least-starred-repo (2 stars)
    expect(repos[0].name).toBe('equal-starred-newer-repo');
    expect(repos[1].name).toBe('most-starred-repo');
    expect(repos[2].name).toBe('least-starred-repo');
  });

  it('should return empty array and log error when API call fails', async () => {
    // Arrange
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    mockListForUser.mockRejectedValue(new Error('GitHub API Error'));

    // Act
    const repos = await getPortfolioRepos();

    // Assert
    expect(repos).toEqual([]);
    expect(consoleErrorSpy).toHaveBeenCalledWith(
      expect.stringContaining(
        '[portfolio/lib/github.ts] Failed to fetch repositories: GitHub API Error',
      ),
    );
    consoleErrorSpy.mockRestore();
  });

  it('should return empty array and log error when GITHUB_USERNAME is missing', async () => {
    // Arrange
    delete process.env.GITHUB_USERNAME;
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    // Act
    const repos = await getPortfolioRepos();

    // Assert
    expect(repos).toEqual([]);
    expect(consoleErrorSpy).toHaveBeenCalledWith(
      expect.stringContaining('[portfolio/lib/github.ts] GITHUB_USERNAME is missing'),
    );
    consoleErrorSpy.mockRestore();
  });
});
