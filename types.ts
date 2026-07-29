
export enum AppMode {
  ChinhAnh = 'Chỉnh ảnh',
  DuLich = 'Du lịch Online',
  GhepAnh = 'Ghép ảnh',
  TaoMoi = 'Tạo mới',
  PhucChe = 'Phục chế',
  ThayDo = 'Thay đồ',
}

export interface ImageFile {
  base64: string;
  mimeType: string;
  name: string;
}