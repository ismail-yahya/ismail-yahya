import { Octokit } from '@octokit/rest';

import { type Project } from '@/types';

export const REVALIDATE_INTERVAL = 86400; // 24 hours in seconds
export const COVER_IMAGE_PATH =
  'https://raw.githubusercontent.com/{username}/{repoName}/main/.github/assets/cover.png';

const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN || undefined,
});

/**
 * Fetches all public repositories for the configured user from GitHub
 * that have the 'portfolio' topic, and maps them to the Project interface.
 *
 * @returns A promise that resolves to an array of Project items, or empty array on failure.
 */
export async function getPortfolioRepos(): Promise<Project[]> {
  const username = process.env.GITHUB_USERNAME;

  if (!username) {
    console.error(
      '[portfolio/lib/github.ts] GITHUB_USERNAME is missing: GITHUB_USERNAME environment variable is not defined.',
    );
    return [];
  }

  try {
    const { data } = await octokit.repos.listForUser({
      username,
      per_page: 100,
    });

    let portfolioRepos = data.filter((repo) => repo.topics?.includes('portfolio'));

    // Fallback: If no repositories are tagged with the 'portfolio' topic,
    // display the user's most popular public repositories (up to 6) as a fallback
    // so the portfolio doesn't render an empty projects section.
    if (portfolioRepos.length === 0 && data.length > 0) {
      portfolioRepos = [...data]
        .sort((a, b) => {
          const starsA = a.stargazers_count ?? 0;
          const starsB = b.stargazers_count ?? 0;
          if (starsA !== starsB) {
            return starsB - starsA;
          }
          const dateA = a.updated_at ? new Date(a.updated_at).getTime() : 0;
          const dateB = b.updated_at ? new Date(b.updated_at).getTime() : 0;
          return dateB - dateA;
        })
        .slice(0, 6);
    }

    return portfolioRepos.map((repo) => {
      const name = repo.name;
      const description = repo.description ?? '';
      const primaryLanguage = repo.language ?? '';
      const topics = repo.topics ?? [];
      const stargazersCount = repo.stargazers_count ?? 0;
      const repoUrl = repo.html_url;
      const homepageUrl = repo.homepage || null;

      const coverImageUrl = COVER_IMAGE_PATH.replace('{username}', username).replace(
        '{repoName}',
        name,
      );

      return {
        name,
        description,
        primaryLanguage,
        topics,
        stargazersCount,
        coverImageUrl,
        repoUrl,
        homepageUrl,
        hasCoverImage: true,
      };
    });
  } catch (error: unknown) {
    const errMsg = error instanceof Error ? error.message : String(error);
    console.error(`[portfolio/lib/github.ts] Failed to fetch repositories: ${errMsg}`);
    return [];
  }
}
