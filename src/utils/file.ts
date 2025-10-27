// Gemini API supported formats
const SUPPORTED_MIME_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];

export async function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

async function convertImageToPNG(file: File): Promise<File> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Failed to get canvas context'));
          return;
        }
        ctx.drawImage(img, 0, 0);
        canvas.toBlob((blob) => {
          if (!blob) {
            reject(new Error('Failed to convert image'));
            return;
          }
          const newFile = new File([blob], file.name.replace(/\.[^.]+$/, '.png'), { type: 'image/png' });
          resolve(newFile);
        }, 'image/png', 0.95);
      };
      img.onerror = () => reject(new Error('Failed to load image'));
      img.src = e.target?.result as string;
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

export async function fileToBase64(file: File): Promise<string> {
  let processedFile = file;
  
  // Convert unsupported formats (like AVIF) to PNG
  const mimeType = file.type.toLowerCase();
  if (mimeType && !SUPPORTED_MIME_TYPES.includes(mimeType)) {
    console.log(`Converting unsupported format ${mimeType} to PNG`);
    processedFile = await convertImageToPNG(file);
  }
  
  const dataUrl = await fileToDataUrl(processedFile);
  const base64 = dataUrl.split(',')[1];
  if (!base64) {
    throw new Error('Failed to convert file to base64');
  }
  return base64;
}

export function detectMimeType(file: File | string | undefined): string {
  if (!file) return 'image/png';
  if (typeof file === 'string') {
    if (file.startsWith('data:')) {
      const match = /^data:([^;]+);/.exec(file);
      return match?.[1] ?? 'image/png';
    }
    return 'image/png';
  }
  
  const mimeType = file.type.toLowerCase();
  // If unsupported format was converted, return PNG
  if (mimeType && !SUPPORTED_MIME_TYPES.includes(mimeType)) {
    return 'image/png';
  }
  
  return file.type || 'image/png';
}
