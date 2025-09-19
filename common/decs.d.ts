declare module 'vtt.js';
declare module 'lamejs';
declare module 'sanitize-filename';

declare global {
    interface HTMLInputElement {
        webkitdirectory?: boolean | string;
        directory?: boolean | string;
        mozdirectory?: boolean | string;
        msdirectory?: boolean | string;
        odirectory?: boolean | string;
    }

    interface Window {
        showDirectoryPicker?: (options?: any) => Promise<FileSystemDirectoryHandle>;
    }
}
