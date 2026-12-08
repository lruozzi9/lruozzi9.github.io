import { packages, type Package } from '../data/profile';

export type PackageWithStats = Package & {
  downloads?: number;
  stars?: number;
};

export type PackagesStats = {
  packages: PackageWithStats[];
  totalDownloads: number;
};

async function fetchStats(pkg: Package): Promise<PackageWithStats> {
  try {
    const response = await fetch(`https://packagist.org/packages/${pkg.packagist}.json`);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = (await response.json()) as {
      package: { downloads: { total: number }; github_stars: number };
    };
    return { ...pkg, downloads: data.package.downloads.total, stars: data.package.github_stars };
  } catch (error) {
    console.warn(`[packagist] no stats for ${pkg.packagist}: ${(error as Error).message}`);
    return pkg;
  }
}

let cached: Promise<PackagesStats> | undefined;

export function getPackagesStats(): Promise<PackagesStats> {
  cached ??= load();
  return cached;
}

async function load(): Promise<PackagesStats> {
  const withStats = await Promise.all(packages.map(fetchStats));
  withStats.sort((a, b) => (b.downloads ?? 0) - (a.downloads ?? 0));
  return {
    packages: withStats,
    totalDownloads: withStats.reduce((sum, pkg) => sum + (pkg.downloads ?? 0), 0),
  };
}

export function formatCount(value: number): string {
  return new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 0 }).format(value);
}
