import { AlertCircle, ExternalLink } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { getGoogleSheetUrl } from '@/config/googleSheetCatalog';

interface CatalogLoadErrorProps {
  error: Error | null;
  onRetry?: () => void;
}

export default function CatalogLoadError({ error, onRetry }: CatalogLoadErrorProps) {
  let configuredUrl = 'Not configured';
  try {
    configuredUrl = getGoogleSheetUrl();
  } catch {
    // URL is not configured or is placeholder
  }

  return (
    <Alert variant="destructive" className="mx-auto max-w-3xl">
      <AlertCircle className="h-4 w-4" />
      <AlertTitle className="text-lg font-semibold">Failed to Load Products from Google Sheet</AlertTitle>
      <AlertDescription className="mt-3 space-y-4">
        <div>
          <p className="mb-2 font-medium">Error Details:</p>
          <p className="text-sm">
            {error instanceof Error ? error.message : 'An unknown error occurred while loading the product catalog.'}
          </p>
        </div>

        <div>
          <p className="mb-2 font-medium">Current Configuration:</p>
          <p className="break-all text-sm font-mono">
            {configuredUrl}
          </p>
        </div>

        <div>
          <p className="mb-2 font-medium">Setup Checklist:</p>
          <ul className="list-inside list-disc space-y-1 text-sm">
            <li>Publish your Google Sheet to the web as CSV (File → Share → Publish to web)</li>
            <li>Verify the URL format: <code className="text-xs">https://docs.google.com/spreadsheets/d/e/[SHEET_ID]/pub?output=csv</code></li>
            <li>Ensure the sheet is publicly accessible (no sign-in required)</li>
            <li>Set the <code className="text-xs">VITE_GOOGLE_SHEET_CSV_URL</code> environment variable with your published URL</li>
            <li>Check that your sheet has the required columns: id, name, description, price, category, imageUrl</li>
          </ul>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          {onRetry && (
            <Button onClick={onRetry} variant="outline" size="sm">
              Retry
            </Button>
          )}
          <Button asChild variant="outline" size="sm">
            <a
              href="https://support.google.com/docs/answer/183965"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2"
            >
              Google Sheets Help <ExternalLink className="h-3 w-3" />
            </a>
          </Button>
        </div>
      </AlertDescription>
    </Alert>
  );
}
