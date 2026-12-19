// Reads the latest release's version, file sizes and checksums from the downloads server at build time.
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

const releaseFileNames = ['androidApk', 'tarball', 'appImage', 'windowsInstaller'] as const;
const versionPattern = /^\d+\.\d+\.\d+$/;
const sha256Pattern = /^[0-9a-f]{64}$/i;

/** Fetches latest.json and stops the build when it can't be read or lacks what the pages show. */
export async function readLatestReleaseManifest(): Promise<ReleaseManifest> {
	const manifestResponse = await fetch(latestReleaseManifestUrl);
	if (!manifestResponse.ok) {
		throw new Error(`Could not read ${latestReleaseManifestUrl} (status ${manifestResponse.status})`);
	}
	const manifest: unknown = await manifestResponse.json();
	checkReleaseManifest(manifest);
	return manifest;
}

/** Throws an error naming the first part of latest.json that is missing or malformed. */
function checkReleaseManifest(manifest: unknown): asserts manifest is ReleaseManifest {
	if (!isJsonObject(manifest)) {
		throw manifestError('the file is not a JSON object');
	}
	if (typeof manifest.version !== 'string' || !versionPattern.test(manifest.version)) {
		throw manifestError('"version" is not a version like 1.2.3');
	}
	for (const fileName of releaseFileNames) {
		checkReleaseFile(manifest[fileName], fileName);
	}
}

/** Throws an error when one file's entry lacks a valid SHA-256 or size. */
function checkReleaseFile(releaseFile: unknown, fileName: string) {
	if (!isJsonObject(releaseFile)) {
		throw manifestError(`"${fileName}" is missing`);
	}
	if (typeof releaseFile.sha256 !== 'string' || !sha256Pattern.test(releaseFile.sha256)) {
		throw manifestError(`"${fileName}.sha256" is not a SHA-256 checksum`);
	}
	const sizeBytes = releaseFile.sizeBytes;
	if (typeof sizeBytes !== 'number' || !Number.isInteger(sizeBytes) || sizeBytes <= 0) {
		throw manifestError(`"${fileName}.sizeBytes" is not a size in bytes`);
	}
}

/** Returns true for a JSON object, whose fields can then be read by name. */
function isJsonObject(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null;
}

/** Builds the error that stops the build when latest.json can't be used. */
function manifestError(problem: string): Error {
	return new Error(`${latestReleaseManifestUrl} can't be used: ${problem}.`);
}
