import { useEffect, useMemo, useState } from 'react';
import { useAuth } from './useAuth';
import { Buckets } from '@uipath/uipath-typescript/buckets';
export function usePdfUrl(bucketName: string | null, fileName: string | null): string | null {
  const { sdk, isAuthenticated } = useAuth();
  const buckets = useMemo(() => sdk ? new Buckets(sdk) : null, [sdk]);
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    if (!isAuthenticated || !buckets || !bucketName || !fileName) {
      setUrl(null);
      return;
    }
    const load = async () => {
      try {
        const allBuckets = await buckets.getAll({ folderId: 0 });
        const items = 'items' in allBuckets ? allBuckets.items : allBuckets;
        const bucket = items.find(b => b.name === bucketName);
        if (!bucket) {
          console.error(`Bucket ${bucketName} not found`);
          setUrl(null);
          return;
        }
        const result = await buckets.getReadUri({
          bucketId: bucket.id,
          folderId: 0,
          path: fileName,
          expiryInMinutes: 60,
        });
        setUrl(result.uri);
      } catch (err) {
        console.error('Failed to get PDF URL:', err);
        setUrl(null);
      }
    };
    load();
  }, [isAuthenticated, buckets, bucketName, fileName]);
  return url;
}