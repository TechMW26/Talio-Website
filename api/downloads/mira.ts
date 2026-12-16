import { miraInstallers, miraRepo, miraTag } from '../../src/app/lib/miraRelease.js';

type GithubAsset = { name: string; browser_download_url: string; state: string; size: number };
type GithubRelease = { tag_name: string; draft: boolean; prerelease: boolean; published_at: string | null; assets: GithubAsset[] };

export default {
    async fetch(request: Request) {
        if (request.method !== 'GET') return Response.json({ error: 'Method not allowed' }, { status: 405, headers: { Allow: 'GET' } });

        try {
            // Anonymous requests only see published assets, even for the release owner.
            const response = await fetch(`https://api.github.com/repos/${miraRepo}/releases/tags/${miraTag}`, {
                headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'Talio-MIRA-Downloads' },
                signal: AbortSignal.timeout(6000),
            });
            let assets: GithubAsset[] = [];
            if (response.ok) {
                const release: GithubRelease = await response.json();
                if (release.tag_name !== miraTag || !Array.isArray(release.assets)) throw new Error('Invalid release metadata');
                if (release.draft === false && release.prerelease === false && release.published_at) assets = release.assets;
            } else if (response.status !== 404) {
                throw new Error('GitHub release lookup failed');
            }

            const downloads = Object.fromEntries(Object.entries(miraInstallers).map(([platform, url]) => {
                const fileName = url.slice(url.lastIndexOf('/') + 1);
                const isAvailable = assets.some(asset => asset.name === fileName && asset.browser_download_url === url
                    && asset.state === 'uploaded' && asset.size > 0);
                return [platform, { isAvailable }];
            }));
            return Response.json({ tagName: miraTag, downloads }, { headers: { 'Cache-Control': 'public, max-age=30, s-maxage=120' } });
        } catch {
            return Response.json({ error: 'MIRA downloads are temporarily unavailable.' }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
        }
    },
};
