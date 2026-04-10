import { supabase } from '../lib/supabase';

/**
 * Image storage service for handling photo uploads
 */
export class ImageStorageService {
  private static readonly BUCKET_NAME = 'sheep-photos';
  private static readonly MAX_RETRIES = 3;

  /**
   * Upload compressed image to Supabase Storage
   */
  static async uploadImage(
    compressedDataUrl: string, 
    fileName: string,
    sheepId?: number
  ): Promise<string> {
    if (!supabase) {
      // Fallback to localStorage for development
      return this.saveToLocalStorage(compressedDataUrl, fileName);
    }

    try {
      // Convert base64 to blob
      const blob = this.dataUrlToBlob(compressedDataUrl);
      
      // Generate unique filename
      const uniqueFileName = this.generateFileName(fileName, sheepId);
      
      // Upload to Supabase Storage with retry logic
      const publicUrl = await this.uploadWithRetry(blob, uniqueFileName);
      
      return publicUrl;
    } catch (error) {
      console.error('Upload error:', error);
      // Fallback to localStorage if upload fails
      return this.saveToLocalStorage(compressedDataUrl, fileName);
    }
  }

  /**
   * Upload with retry mechanism
   */
  private static async uploadWithRetry(blob: Blob, fileName: string): Promise<string> {
    let lastError: Error;

    for (let attempt = 1; attempt <= this.MAX_RETRIES; attempt++) {
      try {
        // Upload file
        const { data, error } = await supabase!.storage
          .from(this.BUCKET_NAME)
          .upload(fileName, blob, {
            cacheControl: '3600',
            upsert: true
          });

        if (error) {
          throw new Error(`Upload failed: ${error.message}`);
        }

        // Get public URL
        const { data: urlData } = supabase!.storage
          .from(this.BUCKET_NAME)
          .getPublicUrl(fileName);

        return urlData.publicUrl;
      } catch (error) {
        lastError = error as Error;
        console.warn(`Upload attempt ${attempt} failed:`, error);
        
        if (attempt < this.MAX_RETRIES) {
          // Wait before retry (exponential backoff)
          await new Promise(resolve => setTimeout(resolve, Math.pow(2, attempt) * 1000));
        }
      }
    }

    throw lastError!;
  }

  /**
   * Delete image from storage
   */
  static async deleteImage(imageUrl: string): Promise<void> {
    if (!supabase || imageUrl.startsWith('data:')) {
      // Skip deletion for localStorage data URLs
      return;
    }

    try {
      // Extract filename from URL
      const fileName = this.extractFileNameFromUrl(imageUrl);
      
      if (fileName) {
        const { error } = await supabase.storage
          .from(this.BUCKET_NAME)
          .remove([fileName]);

        if (error) {
          console.warn('Failed to delete image:', error);
        }
      }
    } catch (error) {
      console.warn('Error deleting image:', error);
    }
  }

  /**
   * Convert data URL to Blob
   */
  private static dataUrlToBlob(dataUrl: string): Blob {
    const arr = dataUrl.split(',');
    const mime = arr[0].match(/:(.*?);/)![1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    
    return new Blob([u8arr], { type: mime });
  }

  /**
   * Generate unique filename
   */
  private static generateFileName(originalName: string, sheepId?: number): string {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 8);
    const extension = 'jpg'; // Always save as JPG after compression
    
    const prefix = sheepId ? `sheep-${sheepId}` : 'sheep';
    return `${prefix}-${timestamp}-${random}.${extension}`;
  }

  /**
   * Extract filename from Supabase URL
   */
  private static extractFileNameFromUrl(url: string): string | null {
    try {
      const urlParts = url.split('/');
      return urlParts[urlParts.length - 1];
    } catch {
      return null;
    }
  }

  /**
   * Fallback: Save to localStorage
   */
  private static saveToLocalStorage(dataUrl: string, fileName: string): string {
    // For development/fallback, return the data URL directly
    console.warn('Using localStorage fallback for image storage');
    return dataUrl;
  }

  /**
   * Get storage info
   */
  static async getStorageInfo(): Promise<{
    isSupabaseAvailable: boolean;
    bucketName: string;
    fallbackMode: boolean;
  }> {
    return {
      isSupabaseAvailable: !!supabase,
      bucketName: this.BUCKET_NAME,
      fallbackMode: !supabase
    };
  }
}