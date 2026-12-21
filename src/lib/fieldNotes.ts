import type { CreatureDef } from "@/types/game";
import { FIELD_NOTES_EXTRA } from "@/lib/fieldNotesExtra";

export interface FieldNote {
  code: string;
  habitat: string;
  temperament: string;
  discoveredAt: string;
  marginNote: string;
  evolutionNote: string;
}

/** Ghi chú nghiên cứu bản thảo cho từng loài chiến thú trong Sổ Tay */
export const FIELD_NOTES: Record<string, FieldNote> = {
  kim_be: {
    code: "MT-001",
    habitat: "Thung Lũng Sắt Cổ",
    temperament: "Trung thành • Kiên định",
    discoveredAt: "Kỷ Nguyên Khởi Nguyên",
    marginNote: "Lớp vỏ phát tiếng keng nhỏ khi gõ nhẹ. Rất thích ngủ cạnh lò rèn ấm.",
    evolutionNote: "Gấp đôi độ dày giáp khi thu đủ mảnh từ máy Gacha.",
  },
  moc_mam: {
    code: "WD-002",
    habitat: "Rừng Sương Mai",
    temperament: "Hiền hòa • Tò mò",
    discoveredAt: "Mùa Mưa Thứ Nhất",
    marginNote: "Chiếc lá trên đỉnh đầu rung rinh mỗi khi phát hiện nguồn nước sạch.",
    evolutionNote: "Cấp 3 có thể tỏa phấn hoa hồi máu cả tiểu đội!",
  },
  thuy_bong: {
    code: "WT-003",
    habitat: "Suối Pha Lê",
    temperament: "Tinh nghịch • Nhanh nhẹn",
    discoveredAt: "Đêm Trăng Xanh",
    marginNote: "Cơ thể trong suốt mát lạnh, để lại vệt sương lấp lánh trên giấy nháp.",
    evolutionNote: "Nén nước thành áp suất cao khi tiến hóa lên Lam Triều Tinh.",
  },
  tho_soi: {
    code: "EA-004",
    habitat: "Vách Đá Gió",
    temperament: "Lì lợm • Bình tĩnh",
    discoveredAt: "Chuyến Khảo Sát #4",
    marginNote: "Nặng gấp 3 lần vẻ bề ngoài. Từng đè gãy cả bàn đo cân nặng!",
    evolutionNote: "Khung xương hóa thạch dần chuyển sang tinh thể nham cứng.",
  },
  hoa_ti: {
    code: "FR-005",
    habitat: "Sườn Núi Tro Tàn",
    temperament: "Hiếu động • Nóng nảy",
    discoveredAt: "Chuyến Khảo Sát #7",
    marginNote: "Cẩn thận cháy mép sổ! Luôn vẫy đuôi tạo ra những đốm than đỏ.",
    evolutionNote: "Cấp 2–3 bắt đầu kéo dài vệt lửa thành hình hồ ly rực cháy.",
  },
  kim_ung: {
    code: "MT-006",
    habitat: "Đỉnh Gió Bạc",
    temperament: "Kiêu hãnh • Sắc bén",
    discoveredAt: "Vùng Mây Cao",
    marginNote: "Mỗi chiếc lông rơi ra có thể cắt đứt giấy da mà không cần dao.",
    evolutionNote: "Đôi cánh mở rộng gấp đôi, tạo sóng điện tĩnh khi lao xuống.",
  },
  moc_ho: {
    code: "WD-007",
    habitat: "Rừng Đom Đóm",
    temperament: "Tinh ranh • Ấm áp",
    discoveredAt: "Đêm Lửa Trại #12",
    marginNote: "Hay trộm trái cây ngọt của đoàn nghiên cứu nhưng bù lại canh gác rất giỏi.",
    evolutionNote: "Đuôi tách thành nhiều nhánh cỏ phát quang ở cấp cao.",
  },
  tho_giap: {
    code: "EA-008",
    habitat: "Hẻm Đá Đỏ",
    temperament: "Trầm ổn • Bảo vệ",
    discoveredAt: "Mùa Khô Thứ Hai",
    marginNote: "Dấu chân để lại rung chấn nhẹ tận 30 giây sau khi bước qua.",
    evolutionNote: "Sừng đá hấp thụ năng lượng mặt đất tạo lớp khiên vững chãi.",
  },
  thuy_long: {
    code: "WT-009",
    habitat: "Vực Băng Thẳm",
    temperament: "Uy nghiêm • Lạnh lùng",
    discoveredAt: "Hồ Sâu Phương Bắc",
    marginNote: "Hơi thở đóng băng mực viết ngay lập tức — phải ghi chép bằng bút chì!",
    evolutionNote: "Kỹ năng Đóng Băng khiến đối thủ hoàn toàn mất 1 lượt trên bàn cờ.",
  },
  hoa_phung: {
    code: "FR-010",
    habitat: "Miệng Núi Lửa Hoàng Hôn",
    temperament: "Rực rỡ • Bất khuất",
    discoveredAt: "Hồ Sơ Tuyệt Mật #19",
    marginNote: "Ánh sáng từ cánh có thể soi sáng cả một khu rừng trong đêm không trăng.",
    evolutionNote: "Thiên Thạch ở cấp 3 vừa gây sát thương khủng vừa buff cả đội.",
  },
  kim_ky_lan: {
    code: "LG-011",
    habitat: "Đền Thờ Hoàng Kim",
    temperament: "Thần thánh • Điềm đạm",
    discoveredAt: "Bản Thảo Cổ Thư",
    marginNote: "★ MẪU VẬT HUYỀN THOẠI — Chỉ hiện hình trước người bền chí nhất.",
    evolutionNote: "Hào quang hoàng kim bảo hộ toàn đội trước đòn Nộ của Boss.",
  },
  hoa_de: {
    code: "LG-012",
    habitat: "Lõi Mặt Trời Cổ",
    temperament: "Áp đảo • Tuyệt đối",
    discoveredAt: "Bản Thảo Niêm Phong",
    marginNote: "★ CẢNH BÁO NHIỆT ĐỘ CỰC ĐẠI — Không để gần các mẫu vật hệ Mộc.",
    evolutionNote: "Kết hợp Lỗ Đen + Siêu Tân Tinh tạo chuỗi thiêu đốt hủy diệt.",
  },
};

export function getFieldNote(creature: CreatureDef): FieldNote {
  return (
    FIELD_NOTES[creature.id] ??
    FIELD_NOTES_EXTRA[creature.id] ?? {
      code: `SP-${creature.id.slice(0, 3).toUpperCase()}`,
      habitat: "Vùng Đất Chưa Khám Phá",
      temperament: "Bí ẩn",
      discoveredAt: "Ghi chép mới",
      marginNote: "Cần quan sát thêm trong các trận đấu Match-3.",
      evolutionNote: "Tích mảnh từ máy Gacha để mở khóa cấp tiến hóa tiếp theo.",
    }
  );
}
