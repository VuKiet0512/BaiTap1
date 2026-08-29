export interface DanhSachModel {
  index?: number;
  maNhanVien: string;
  hoTen: string;
  boPhan: string;
  onEdit?: () => void;
  onDelete?: () => void;
}
