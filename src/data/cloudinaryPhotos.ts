export interface CloudinaryPhotoItem {
    id: string;
    publicId: string;
    note?: string;
}

interface CloudinaryListResource {
    public_id: string;
    format?: string;
    version?: number;
}

export const CLOUD_NAME =
    (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_CLOUDINARY_CLOUD_NAME ||
    'bfzkc4tn';

export const DEFAULT_CLOUDINARY_TAG =
    (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_CLOUDINARY_TAG ||
    'memoryCube';

export function getCloudinaryPhotoUrl(publicId: string, maxWidth = 768): string {
    const cleanId = publicId.replace(/^\/+/, '');
    const encodedPath = cleanId
        .split('/')
        .map((segment) => encodeURIComponent(segment))
        .join('/');

    return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/f_auto,q_auto,w_${maxWidth}/${encodedPath}`;
}

export async function fetchPhotosByTag(
    tag: string = DEFAULT_CLOUDINARY_TAG
): Promise<CloudinaryPhotoItem[]> {
    const listUrl = `https://res.cloudinary.com/${CLOUD_NAME}/image/list/${encodeURIComponent(tag)}.json`;
    console.log('[CloudinaryTag] Fetching tag list:', listUrl);

    const res = await fetch(listUrl);
    if (!res.ok) {
        throw new Error(
            `Không lấy được danh sách tag "${tag}" (HTTP ${res.status}). Hãy kiểm tra lại cài đặt Resource list trên Cloudinary.`
        );
    }

    const data = (await res.json()) as { resources?: CloudinaryListResource[] };
    const resources = data.resources ?? [];

    const items: CloudinaryPhotoItem[] = resources.map((item, idx) => ({
        id: item.public_id,
        publicId: item.public_id,
        note: `Ảnh ${idx + 1}`
    }));

    console.log(`[CloudinaryTag] Found ${items.length} photos for tag "${tag}"`);
    return items;
}