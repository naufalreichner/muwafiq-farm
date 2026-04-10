/**
 * Image compression utility
 */
export class ImageCompression {
  private static readonly MAX_FILE_SIZE = 500 * 1024; // 500KB
  private static readonly QUALITY_STEP = 0.1;
  private static readonly MIN_QUALITY = 0.1;
  private static readonly MAX_DIMENSION = 1024;

  /**
   * Compress image to target size (500KB)
   */
  static async compressImage(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();

      img.onload = () => {
        try {
          // Calculate new dimensions while maintaining aspect ratio
          const { width, height } = this.calculateDimensions(img.width, img.height);
          
          canvas.width = width;
          canvas.height = height;

          // Draw and compress image
          ctx?.drawImage(img, 0, 0, width, height);
          
          this.compressToTargetSize(canvas, resolve, reject);
        } catch (error) {
          reject(new Error('Gagal memproses gambar'));
        }
      };

      img.onerror = () => {
        reject(new Error('Gagal memuat gambar'));
      };

      img.src = URL.createObjectURL(file);
    });
  }

  /**
   * Calculate optimal dimensions
   */
  private static calculateDimensions(originalWidth: number, originalHeight: number) {
    let { width, height } = { width: originalWidth, height: originalHeight };

    // Scale down if too large
    if (width > this.MAX_DIMENSION || height > this.MAX_DIMENSION) {
      const ratio = Math.min(this.MAX_DIMENSION / width, this.MAX_DIMENSION / height);
      width = Math.floor(width * ratio);
      height = Math.floor(height * ratio);
    }

    return { width, height };
  }

  /**
   * Compress canvas to target file size
   */
  private static compressToTargetSize(
    canvas: HTMLCanvasElement,
    resolve: (value: string) => void,
    reject: (reason: Error) => void
  ) {
    let quality = 0.9;
    
    const tryCompress = () => {
      const dataUrl = canvas.toDataURL('image/jpeg', quality);
      const sizeInBytes = this.getBase64Size(dataUrl);

      if (sizeInBytes <= this.MAX_FILE_SIZE || quality <= this.MIN_QUALITY) {
        resolve(dataUrl);
      } else {
        quality -= this.QUALITY_STEP;
        setTimeout(tryCompress, 10); // Prevent blocking
      }
    };

    tryCompress();
  }

  /**
   * Calculate base64 string size in bytes
   */
  private static getBase64Size(base64String: string): number {
    const base64Data = base64String.split(',')[1];
    return Math.floor(base64Data.length * 0.75);
  }

  /**
   * Format file size for display
   */
  static formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  /**
   * Validate image file before compression
   */
  static validateImageFile(file: File): void {
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    
    if (!allowedTypes.includes(file.type)) {
      throw new Error('Format file tidak didukung. Gunakan JPG, PNG, atau WebP');
    }

    if (file.size > 10 * 1024 * 1024) { // 10MB limit before compression
      throw new Error('Ukuran file terlalu besar. Maksimal 10MB');
    }
  }
}