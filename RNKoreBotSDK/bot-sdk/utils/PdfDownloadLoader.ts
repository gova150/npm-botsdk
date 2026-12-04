/**
 * ownerId: id of the PdfDownloadTemplate whose button started the download.
 * null/undefined means "no specific owner" (legacy/host-app call): every
 * template reacts, as before.
 */
type LoaderListener = (
  loading: boolean,
  success?: boolean,
  ownerId?: string | null,
) => void;

class PdfDownloadLoaderManager {
  private static instance: PdfDownloadLoaderManager;
  private listeners: Set<LoaderListener> = new Set();
  private isLoading: boolean = false;
  private timeoutId: any = null;
  private ownerId: string | null = null;

  private constructor() {}

  public static getInstance(): PdfDownloadLoaderManager {
    if (!PdfDownloadLoaderManager.instance) {
      PdfDownloadLoaderManager.instance = new PdfDownloadLoaderManager();
    }
    return PdfDownloadLoaderManager.instance;
  }

  public showLoader(timeoutMs: number = 25000, ownerId?: string | null): void {
    this.isLoading = true;
    this.ownerId = ownerId ?? null;
    const owner = this.ownerId;
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
    // Safety auto-dismiss: if bot or network never responds, clear spinner after 25s
    // Not able to download -> success is false
    this.timeoutId = setTimeout(() => {
      this.hideLoader(false);
    }, timeoutMs);

    this.listeners.forEach(listener => {
      try {
        listener(true, undefined, owner);
      } catch (e) {
        console.warn('PdfDownloadLoader listener error:', e);
      }
    });
  }

  public hideLoader(success: boolean = false): void {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
    this.isLoading = false;
    const owner = this.ownerId;
    this.ownerId = null;
    this.listeners.forEach(listener => {
      try {
        listener(false, success, owner);
      } catch (e) {
        console.warn('PdfDownloadLoader listener error:', e);
      }
    });
  }

  public getIsLoading(): boolean {
    return this.isLoading;
  }

  public getOwnerId(): string | null {
    return this.ownerId;
  }

  public subscribe(listener: LoaderListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }
}

/**
 * Show the PDF download loader. Pass ownerId to limit it to one template;
 * without it every PdfDownloadTemplate shows the loader.
 */
export const showPdfDownloadLoader = (ownerId?: string): void => {
  PdfDownloadLoaderManager.getInstance().showLoader(undefined, ownerId);
};

export const hidePdfDownloadLoader = (success: boolean = false): void => {
  PdfDownloadLoaderManager.getInstance().hideLoader(success);
};

export default PdfDownloadLoaderManager;

