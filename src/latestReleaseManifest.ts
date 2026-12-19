import { latestReleaseManifestUrl } from './siteLinks';

export interface ReleaseFile {
	sha256: string;
	sizeBytes: number;
}

export interface ReleaseManifest {
	version: string;
	androidApk: ReleaseFile;
	tarball: ReleaseFile;
	appImage: ReleaseFile;
	windowsInstaller: ReleaseFile;
}

export async function readLatestReleaseManifest(): Promise<ReleaseManifest> {
	const manifestResponse = await fetch(latestReleaseManifestUrl);
	if (!manifestResponse.ok) {
		throw new Error(`Could not read ${latestReleaseManifestUrl} (status ${manifestResponse.status})`);
	}
	return manifestResponse.json();
}
