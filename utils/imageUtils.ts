
import { ImageFile } from '../types';

export const fileToImageFile = (file: File): Promise<ImageFile> => {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
        return reject(new Error('File is not an image.'));
    }
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const base64String = (reader.result as string).split(',')[1];
      resolve({
        base64: base64String,
        mimeType: file.type,
        name: file.name
      });
    };
    reader.onerror = (error) => reject(error);
  });
};

export const downloadImage = (base64Data: string, mimeType: string, filename: string) => {
  const link = document.createElement('a');
  link.href = `data:${mimeType};base64,${base64Data}`;
  const newFilename = filename.substring(0, filename.lastIndexOf('.')) || filename;
  link.download = `edited-${newFilename}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
