/**
 * Script sinh thêm 75 chiến thú mới (tổng 87 loài):
 *   - 10 S, 15 A, 20 B, 30 C (rải đều 5 hệ Ngũ hành: 15 mỗi hệ)
 * Xuất trực tiếp:
 *   1. Cập nhật `src/data/creatures.json` (giữ nguyên 12 con gốc, nối thêm 75 con mới)
 *   2. Sinh 75 file PNG Sprite Sheet 128x64 (2 frame 64x64 ngang) vào `public/sprites/`
 *   3. Sinh `src/lib/fieldNotesExtra.ts` (bối cảnh & ghi chú nghiên cứu riêng)
 *   4. Sinh `src/lib/skillCardsExtra.ts` (bộ 3 thẻ kỹ năng riêng gắn pixelfx cho từng con)
 *
 * Chạy: node scripts/generate-roster-75.mjs
 */
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const ROOT = process.cwd();
const CREATURES_PATH = path.join(ROOT, "src", "data", "creatures.json");
const SPRITES_DIR = path.join(ROOT, "public", "sprites");
const FIELD_NOTES_EXTRA_PATH = path.join(ROOT, "src", "lib", "fieldNotesExtra.ts");
const SKILL_CARDS_EXTRA_PATH = path.join(ROOT, "src", "lib", "skillCardsExtra.ts");

fs.mkdirSync(SPRITES_DIR, { recursive: true });

// ---- Exact 75 new creatures: 10 S (2/el), 15 A (3/el), 20 B (4/el), 30 C (6/el) ----
// Format: [id, name, evo2Name, evo3Name, element, rarity, archetype, habitat, temperament, lore, marginNote]
const NEW_ROSTER = [
  // ==================== 10 LEGENDARY (S) — 2 per element ====================
  ["kim_de", "Thánh Kiếm Đế", "Thiên Kiếm Thần", "Vô Thượng Kiếm Tôn", "kim", "S", "sovereign", "Đỉnh Thánh Kiếm", "Uy nghiêm • Công minh", "Hóa thân của thanh kiếm cổ xẻ đôi tầng mây để bảo vệ lục địa.", "Chữ cổ trên lưỡi kiếm tự phát sáng khi có trận chiến lớn."],
  ["kim_long_vuong", "Bạch Kim Thần Long", "Thánh Long Tề Thiên", "Vĩnh Hằng Kim Long", "kim", "S", "dragon", "Cung Điện Bạch Kim", "Cao quý • Bất khả xâm phạm", "Rồng cổ đại có vảy rèn từ ánh sao và quặng trời.", "Mỗi lần vỗ cánh để lại bụi kim cương lấp lánh suốt cả đêm."],
  ["moc_than", "Cổ Thụ Thần Vương", "Lâm Giới Đại Đế", "Sinh Mệnh Chí Tôn", "moc", "S", "golem", "Trái Tim Đại Ngàn", "Bao dung • Trầm mặc", "Cây thần nghìn năm hóa hình, nuôi dưỡng mọi sinh linh rừng xanh.", "Ghi nhận 3 vòng sáng xanh quanh rễ — càng giận càng nở hoa rực."],
  ["moc_phung", "Thanh Phượng Rừng Thiêng", "Bích Vũ Tiên Điểu", "Thiên Mộc Phượng Hoàng", "moc", "S", "bird", "Tán Mây Ngọc Bích", "Thanh tao • Nhanh nhạy", "Phượng hoàng mang hạt giống vĩnh cửu đi qua những vùng đất cằn cỗi.", "Một giọt sương từ cánh đủ hồi sinh cả vườn thảo dược héo."],
  ["thuy_de", "Hải Hoàng Poseidon", "Thương Hải Đại Đế", "Vô Tận Triều Vương", "thuy", "S", "sovereign", "Cung Điện Đáy Sâu", "Lạnh lùng • Uy lực", "Người thống trị dòng hải lưu, ra lệnh cho cả sóng thần lẫn băng giá.", "La bàn luôn quay loạn khi đi qua bán kính 1 km quanh nó."],
  ["thuy_ky_lan", "Huyền Thủy Kỳ Lân", "Băng Triều Thần Lân", "Lam Hải Chí Tôn", "thuy", "S", "rhino", "Vực Sương Tuyết", "Điềm đạm • Bí ẩn", "Kỳ lân bước trên mặt biển đóng băng, nơi đi qua kết tinh thành pha lê.", "Nước mắt của nó trong suốt như thủy tinh và lạnh đến tê tay."],
  ["hoa_long_chua", "Xích Long Mặt Trời", "Thái Dương Viêm Long", "Hồng Liên Long Đế", "hoa", "S", "dragon", "Thung Lũng Nhật Thực", "Bùng cháy • Ngạo nghễ", "Con rồng mang trái tim ngôi sao, bay qua đâu bầu trời rực đỏ tới đó.", "Nhiệt độ thân lên tới mức không thiết bị kim loại nào đo nổi."],
  ["hoa_ky_lan", "Viêm Hoàng Kỳ Lân", "Cửu Hỏa Thần Lân", "Chí Hỏa Thiên Tôn", "hoa", "S", "fox", "Đền Lửa Bất Diệt", "Nhiệt huyết • Dũng mãnh", "Thần thú chín đuôi lửa bảo vệ ngọn đuốc khởi nguyên.", "Bóng của nó dưới mặt đất lúc nào cũng bập bùng như than hồng."],
  ["tho_than", "Cự Nham Thái Tổ", "Sơn Hà Thần Tượng", "Hoang Địa Chí Tôn", "tho", "S", "golem", "Hẻm Núi Thiên Trụ", "Vững chãi • Trầm hùng", "Người khổng lồ bằng đá núi, chỉ một bước chân làm biến dạng cả bản đồ.", "Đoàn khảo sát từng nhầm vai của nó là một cao nguyên đá."],
  ["tho_huyen_vu", "Hoàng Thổ Huyền Vũ", "Địa Linh Thần Quy", "Vĩnh Cửu Quy Đế", "tho", "S", "beetle", "Đầm Đá Cổ Đại", "Bền bỉ • Thông thái", "Thần rùa gánh cả ngôi đền đá cổ trên mai suốt hàng ngàn năm.", "Cỏ rêu mọc trên lưng nó còn cổ hơn cả bản đồ của vương quốc."],

  // ==================== 15 EPIC (A) — 3 per element ====================
  ["kim_ho", "Bạch Hổ Kiếm", "Ngân Hổ Chiến", "Thiên Sát Bạch Hổ", "kim", "A", "fox", "Hẻm Gió Bạc", "Sắc lạnh • Quả quyết", "Hổ trắng với móng vuốt thép sắc như dao rèn nghìn lần.", "Dấu vuốt trên vách đá sâu gần nửa tấc mà không hề mẻ."],
  ["kim_giap_tuong", "Chiến Tướng Quang Kim", "Hoàng Giáp Hiệp Sĩ", "Thánh Quang Nguyên Soái", "kim", "A", "sovereign", "Pháo Đài Thiên Kim", "Chính trực • Kỷ luật", "Hiệp sĩ bọc giáp vàng canh giữ cổng đền cổ.", "Vũ khí phát âm vang thanh thoát khi gặp chiến thú cùng hệ."],
  ["kim_kiet", "Lôi Ưng Tốc Đạn", "Điện Ưng Vô Ảnh", "Bão Sét Thiên Ưng", "kim", "A", "bird", "Đỉnh Sấm Sét", "Tốc độ • Sắc sảo", "Chú chim săn mồi mang điện tích thép, bổ nhào nhanh hơn tia chớp.", "Cẩn thận tĩnh điện khi đứng gần lông vũ của nó."],
  ["moc_long", "Mộc Long Cổ Tự", "Thanh Đằng Giao Long", "Đại Ngàn Long Vương", "moc", "A", "dragon", "Rừng Ngàn Năm", "Hiền triết • Bí ẩn", "Rồng thân gỗ quấn đầy hoa dạ quang ngủ sâu dưới tán rừng.", "Nhịp thở tạo thành làn gió mát có mùi nhựa thông dịu nhẹ."],
  ["moc_chien_binh", "Kỵ Sĩ Gai Xanh", "Thảo Mộc Thống Lĩnh", "Vương Giả Rừng Xanh", "moc", "A", "sovereign", "Thành Lũy Dây Leo", "Kiên cường • Trọng nghĩa", "Chiến binh mang khiên lá cổ và trường giáo gai độc.", "Khiên của nó tự vá lại vết chém sau chỉ vài phút phơi nắng."],
  ["moc_diep", "Tiên Bướm Dạ Quang", "Linh Điệp Bảy Sắc", "Mộng Điệp Nữ Hoàng", "moc", "A", "bird", "Vườn Hoa Đêm", "Mộng mơ • Khó lường", "Bướm khổng lồ rải phấn sáng ru ngủ kẻ thù giữa màn đêm.", "Mỗi chấm sáng trên cánh ghi lại một mùa hoa nở."],
  ["thuy_huyen", "Hải Xà Bóng Đêm", "Giao Xà U Thủy", "Vực Thẳm Hải Vương", "thuy", "A", "dragon", "Rãnh Biển Đen", "Lặng lẽ • Tàn bạo", "Rắn biển khổng lồ bơi giữa dòng nước lạnh áp suất cực đại.", "Mắt phát ánh lam yếu giúp nó săn mồi trong bóng tối tuyệt đối."],
  ["thuy_bach_tuoc", "Bạch Tuộc Tinh Quang", "Thủy Quái Tám Tay", "Hải Ma Triều Tối", "thuy", "A", "slime", "Hang San Hô Tối", "Tinh ranh • Linh hoạt", "Sinh vật đại dương biết phun mực băng đóng cứng mọi thứ.", "Có thể mở nút chai thủy tinh của đoàn nghiên cứu chỉ bằng 1 xúc tu."],
  ["thuy_bang_hau", "Tuyết Lang Băng Giá", "Hàn Lang Chúa Tể", "Bắc Cực Lang Vương", "thuy", "A", "fox", "Đồng Băng Trắng", "Cô độc • Nhanh nhẹn", "Sói tuyết săn theo ánh cực quang với bộ lông phản xạ băng.", "Tiếng hú khiến nhiệt độ quanh trại tụt ngay 5 độ."],
  ["hoa_kiem_si", "Hỏa Kiếm Hiệp Khách", "Viêm Sĩ Bộc Phá", "Xích Viêm Kiếm Thánh", "hoa", "A", "sovereign", "Lò Rèn Dung Nham", "Nóng bỏng • Hào hiệp", "Kiếm khách vung thanh đao nung đỏ để lại vòng lửa sau mỗi nhát chém.", "Đá đứng cạnh lưỡi kiếm của nó lập tức tách đôi vì nóng."],
  ["hoa_bo_cap", "Bọ Cạp Hỏa Diệm", "Xích Hạt Chiến Tướng", "Địa Ngục Hạt Vương", "hoa", "A", "beetle", "Sa Mạc Cháy", "Hung dữ • Nhạy bén", "Bọ cạp có đuôi chứa nọc lửa thiêu đốt cả giáp sắt.", "Vỏ sáng rực lên khi mặt trời đứng bóng."],
  ["hoa_te_giac", "Tê Giác Nham Thạch", "Dung Nham Cự Giác", "Hỏa Sơn Bá Vương", "hoa", "A", "rhino", "Miệng Núi Đỏ", "Bộc trực • Bất khuất", "Tê giác sống giữa hồ dung nham với chiếc sừng nóng chảy.", "Mỗi lần húc để lại vệt đất cháy đen dài cả chục mét."],
  ["tho_su_tu", "Sư Tử Sa Mạc", "Hoàng Nham Sư Vương", "Đại Mạc Chí Tôn", "tho", "A", "fox", "Bình Nguyên Cát Vàng", "Oai vệ • Dũng cảm", "Sư tử bờm đá gầm vang như bão cát đổ bộ.", "Lớp cát quanh chân nó tự xoáy thành khiên bảo vệ."],
  ["tho_ma_thuat", "Phù Thủy Cổ Địa", "Thạch Sư Pháp Vương", "Địa Tâm Hiền Triết", "tho", "A", "sovereign", "Thư Viện Dưới Đất", "Thông thái • Khó đoán", "Sinh linh đá biết vẽ trận pháp trọng lực nghiền nát đối thủ.", "Thích sưu tầm các viên sỏi có hình dạng kỳ lạ."],
  ["tho_chim_da", "Điểu Đá Thiên Niên", "Cự Điểu Hộ Sơn", "Bão Cát Thần Điểu", "tho", "A", "bird", "Hẻm Núi Đá Bay", "Kiên nhẫn • Trầm lặng", "Chim khổng lồ ghép từ các mảnh đá bay lơ lửng nhờ từ trường đất.", "Cân nặng như tảng núi nhưng hạ cánh không phát một tiếng động."],

  // ==================== 20 RARE (B) — 4 per element ====================
  ["kim_kiem_nho", "Kiếm Sĩ Chì", "Thiết Kiếm Khách", "Bạch Kiếm Tinh Anh", "kim", "B", "sovereign", "Bãi Đá Sắt", "Nghiêm túc • Chăm chỉ", "Chú hiệp sĩ nhỏ cầm thanh kiếm gỉ tự đánh bóng mỗi sáng.", "Rất thích thi đấu tốc độ vung kiếm với Thiết Giáp Bé."],
  ["kim_nhen", "Nhện Thép Bạc", "Cơ Khí Tri Chu", "Kim Tơ Nhện Chúa", "kim", "B", "beetle", "Mỏ Quặng Bỏ Hoang", "Kiên nhẫn • Tính toán", "Nhện đan mạng bằng sợi thép mỏng cực bền.", "Tơ của nó chịu lực kéo gấp 5 lần dây thừng thường."],
  ["kim_slime", "Slime Thủy Ngân", "Kim Lỏng Tinh", "Ngân Cầu Vương", "kim", "B", "slime", "Hang Kim Loại Lỏng", "Lém lỉnh • Biến hóa", "Slime kim loại sáng bóng có thể trượt xuyên khe giáp.", "Phản chiếu khuôn mặt người nghiên cứu như gương thật."],
  ["kim_bo_hung", "Bọ Hung Đồng Thau", "Giáp Đồng Xung Kích", "Đại Giáp Hoàng Kim", "kim", "B", "beetle", "Đồi Đồng Cổ", "Cứng đầu • Hăng hái", "Bọ giáp bóng loáng chuyên húc đổ chướng ngại.", "Càng đánh nhau càng thích khoe lớp vỏ vừa được đánh bóng."],
  ["moc_sau", "Sâu Gai Bích", "Bướm Lục Tinh", "Thanh Diệp Tiên", "moc", "B", "sprout", "Đồng Cỏ Cao", "Dễ thương • Tham ăn", "Chú sâu xanh mang chùm gai mềm để tự vệ trước chim.", "Ăn hết cả 3 chiếc lá mẫu trong hộp quan sát!" ],
  ["moc_ong", "Ong Rừng Mật Vàng", "Chiến Ong Kim Châm", "Ong Chúa Rừng Xanh", "moc", "B", "bird", "Tổ Ong Cổ Thụ", "Siêng năng • Can đảm", "Ong rừng bảo vệ tổ bằng những cú phóng kim nhanh thoăn thoắt.", "Mật do loài này làm có mùi bạc hà the mát."],
  ["moc_rua", "Rùa Rêu Lục", "Thảo Giáp Quy", "Cổ Mộc Đại Quy", "moc", "B", "beetle", "Bờ Ao Sen", "Chậm rãi • Vững vàng", "Rùa mang thảm rêu tươi trên lưng, bơi cực êm.", "Hay ngủ gật dưới bóng sen suốt cả buổi trưa."],
  ["moc_ran", "Rắn Cỏ Xanh", "Thanh Xà Rừng Sâu", "Lục Mộc Mãnh Xà", "moc", "B", "dragon", "Bụi Tre Non", "Tinh mắt • Uyển chuyển", "Rắn xanh hòa lẫn hoàn hảo vào lá tre non.", "Chỉ lộ mắt vàng khi phát hiện con mồi đi qua."],
  ["thuy_cua", "Cua Càng Băng", "Giáp Cua Thủy Triều", "Cự Giải Băng Vương", "thuy", "B", "beetle", "Bãi Đá Sóng Vỗ", "Nóng tính • Gan dạ", "Cua xanh sở hữu chiếc càng kẹp vỡ cả vỏ sò cứng.", "Thích đi ngang qua đống bút lông để trêu đoàn thám hiểm."],
  ["thuy_ech", "Ếch Sương Lam", "Hàn Oa Nhảy Cao", "Lam Triều Oa Vương", "thuy", "B", "slime", "Đầm Lầy Xanh", "Vui tính • Hoạt bát", "Ếch xanh biết phóng lưỡi nước kéo đối thủ lại gần.", "Tiếng kêu báo trước trời sắp đổ mưa to."],
  ["thuy_chim_canh_cut", "Chim Cánh Cụt Băng", "Hải Băng Hiệp Sĩ", "Đế Vương Tuyết Trắng", "thuy", "B", "bird", "Bờ Băng Nam", "Đáng yêu • Kiên trì", "Trượt trên băng nhanh hơn cả ngựa chạy trên đồng.", "Hay mang tặng sỏi đẹp cho người chăm sóc."],
  ["thuy_ca_map", "Cá Mập Sóng Nhỏ", "Lam Ngư Chiến Binh", "Cuồng Sa Ngư Vương", "thuy", "B", "dragon", "Vịnh San Hô", "Hiếu chiến • Bền bỉ", "Cá mập con tinh nghịch thích lao xuyên các vòng sóng.", "Vây lưng sắc nét phát sáng nhẹ dưới ánh trăng."],
  ["hoa_doi", "Dơi Than Hồng", "Hỏa Dực Ma Dơi", "Dạ Viêm Vương Dơi", "hoa", "B", "bird", "Hang Núi Nóng", "Nhanh nhẹn • Quậy phá", "Dơi vỗ cánh thả bụi than ấm áp giữa đêm lạnh.", "Cả đàn bay ra như một dải pháo hoa đỏ."],
  ["hoa_ky_nhong", "Kỳ Nhông Lửa", "Hỏa Tích Thạch", "Dung Nham Kỳ Nhông", "hoa", "B", "dragon", "Bãi Đá Nắng", "Điềm tĩnh • Tò mò", "Kỳ nhông tích nhiệt mặt trời trên sống lưng đỏ.", "Chạy vòng quanh ngọn đèn bão vì tưởng đó là bạn."],
  ["hoa_slime", "Slime Dung Nham", "Nhiệt Cầu Tinh", "Hỏa Hồn Ma Vương", "hoa", "B", "slime", "Suối Nước Nóng", "Nồng nhiệt • Dễ mến", "Slime ấm như chiếc lò sưởi di động vào mùa đông.", "Không nên chạm trực tiếp bằng găng vải thường!"],
  ["hoa_khi", "Khỉ Lửa Tinh Nghịch", "Viêm Hầu Võ Sĩ", "Tề Thiên Hỏa Hầu", "hoa", "B", "fox", "Rừng Đá Nóng", "Thông minh • Nghịch ngợm", "Chú khỉ đuôi lửa thích nhảy múa trên cành cây khô.", "Từng lấy cắp la bàn để soi ánh lửa chơi."],
  ["tho_oc_sen", "Ốc Sên Đá Cuội", "Thạch Oa Giáp", "Nham Giáp Ốc Vương", "tho", "B", "slime", "Hang Đá Ẩm", "Hiền lành • Kiên nhẫn", "Ốc sên mang vỏ đá vôi cực cứng bảo vệ thân mềm.", "Vết nhớt khô lại thành lớp phấn trắng lấp lánh."],
  ["tho_chuot", "Chuột Chũi Đào Hầm", "Địa Thử Khai Phá", "Đại Địa Thử Vương", "tho", "B", "fox", "Đồi Đất Đỏ", "Chăm chỉ • Nhanh tay", "Đào được cả đường hầm dài trong vài giây nhờ móng đá.", "Đội chiếc mũ bảo hộ bằng vỏ hạt dẻ nhìn rất hài."],
  ["tho_cu", "Cú Đá Cổ Thụ", "Huyền Điểu Nham", "Thạch Điểu Tri Thức", "tho", "B", "bird", "Tháp Đá Cũ", "Trầm tính • Tinh tường", "Con cú màu đất ngồi bất động như tượng điêu khắc.", "Chỉ chớp mắt 1 lần mỗi 10 phút khi rình mồi."],
  ["tho_ca_sau", "Cá Sấu Bùn Đá", "Nham Ngạc Săn Mồi", "Hoang Đầm Cự Ngạc", "tho", "B", "rhino", "Sông Bùn Đỏ", "Kiên nhẫn • Mạnh mẽ", "Nằm im dưới bùn giống hệt một dải đá ngầm.", "Lực cắn có thể bẻ đôi cả cành cây lớn."],

  // ==================== 30 COMMON (C) — 6 per element ====================
  ["kim_oc_vit", "Ốc Vít Tí Hon", "Đinh Thép Nhanh", "Bu Lông Đại Ca", "kim", "C", "slime", "Xưởng Cơ Khí Cũ", "Tăng động • Tò mò", "Sinh vật kim loại nhỏ xíu hay lăn tròn khắp sàn nhà.", "Thường tìm thấy trong túi đồ nghề bị bỏ quên."],
  ["kim_chot", "Chốt Giáp Nhỏ", "Đội Trưởng Thép", "Thủ Vệ Bạc", "kim", "C", "beetle", "Kho Khiên Cổ", "Trung thành • Cẩn trọng", "Tập làm lính canh từ nhỏ với chiếc nón sắt quá khổ.", "Chào cờ rất nghiêm trang mỗi khi bình minh."],
  ["kim_se", "Chim Sẻ Thép", "Én Bạc Sắc", "Phi Yến Quang", "kim", "C", "bird", "Mái Nhà Sắt", "Nhanh nhẩu • Thân thiện", "Sẻ nhỏ có đôi cánh lấp lánh như giấy bạc.", "Hót thành tiếng leng keng vui tai buổi sáng."],
  ["kim_cao_con", "Cáo Chì Tinh", "Cáo Thép Bóng", "Ngân Hồ Chiến", "kim", "C", "fox", "Bãi Phế Liệu Cổ", "Lanh lợi • Vui vẻ", "Cáo con có chiếc đuôi giống cây ăng-ten bắt tín hiệu.", "Rất thích đuổi theo tia sáng phản chiếu từ đồng hồ."],
  ["kim_cuc", "Cục Nam Châm", "Từ Trường Tinh", "Nam Châm Đại Sư", "kim", "C", "golem", "Đồi Từ Trường", "Bám người • Hài hước", "Sinh linh đá sắt tự hút thìa và đồng xu gần đó.", "Từng gom mất 12 chiếc ghim giấy trên bàn nghiên cứu."],
  ["kim_trung", "Trùng Ánh Bạc", "Giáp Trùng Sắt", "Ngân Giáp Vương", "kim", "C", "beetle", "Khe Đá Quặng", "Cần cù • Bền bỉ", "Bọ cánh bạc bò thẳng đứng trên mặt phẳng kim loại.", "Vỏ lấp lánh dễ nhận ra giữa bụi rậm."],

  ["moc_nam", "Nấm Nhỏ Đỏ Chấm", "Nấm Rừng Tươi", "Nấm Hoàng Đế", "moc", "C", "sprout", "Gốc Cây Ẩm", "Nhút nhát • Dễ thương", "Chiếc nấm di động thích núp dưới lá rụng khi trời nắng.", "Mùi thơm như súp nấm ấm áp."],
  ["moc_la", "Lá Non Biết Bay", "Phong Điệp Tinh", "Cổ Diệp Thần", "moc", "C", "bird", "Hàng Cây Dọc Suối", "Vô tư • Nhẹ nhàng", "Chiếc lá bé xíu tự lượn theo gió mùa thu.", "Có thể làm quạt mát vào những trưa oi bức."],
  ["moc_co_nho", "Cỏ Ba Lá", "Cỏ May Mắn", "Lộc Thảo Tinh", "moc", "C", "sprout", "Đồng Cỏ May Mắn", "May mắn • Vui tươi", "Người gặp được nó thường quay Gacha hên hơn chút xíu!", "Cộng tác rất ăn ý với các đồng đội hồi máu."],
  ["moc_hat_de", "Hạt Dẻ Lăn", "Đấu Sĩ Hạt Dẻ", "Đại Mộc Quả", "moc", "C", "slime", "Rừng Thu Vàng", "Hồn nhiên • Bật nhảy", "Hạt dẻ tròn vo bật nảy như quả bóng mỗi khi giật mình.", "Lăn nhanh xuống dốc hơn cả xe trượt."],
  ["moc_bo_que", "Bọ Que Ngụy Trang", "Chiến Bọ Cành", "Mộc Ảnh Bọ", "moc", "C", "beetle", "Bụi Cây Khô", "Trầm lặng • Kiên nhẫn", "Đứng im một chỗ khiến ai cũng tưởng chỉ là nhánh cây.", "Đừng vô tình bẻ gãy khi đi nhặt củi!"],
  ["moc_ech_co", "Ếch Lá Non", "Thanh Oa Nhảy", "Thảo Oa Vương", "moc", "C", "slime", "Bụi Lau Sậy", "Hồn nhiên • Ca hát", "Ếch bé màu xanh cốm hay ngồi lên lá sen làm thuyền.", "Tạo hợp xướng rộn ràng mỗi tối mưa phùn."],

  ["thuy_giot", "Bong Bóng Nhỏ", "Thủy Cầu Mượt", "Lam Bào Vương", "thuy", "C", "slime", "Vũng Nước Mưa", "Vô tư • Mềm mại", "Bong bóng nước nảy nhẹ không vỡ khi chạm cỏ.", "Sáng lấp lánh cầu vồng dưới nắng sớm."],
  ["thuy_ca_vang", "Cá Vàng Bé", "Lý Ngư Xanh", "Thủy Long Ngư", "thuy", "C", "dragon", "Suối Nhỏ Trong", "Hiền lành • Tươi vui", "Cá con thích bơi ngược dòng tập luyện mỗi ngày.", "Truyền thuyết kể cá vượt thác sẽ hóa thành rồng!"],
  ["thuy_so", "Sò Ngọc Bé", "Bối Giáp Xanh", "Hải Châu Vương", "thuy", "C", "beetle", "Bãi Cát Mịn", "E thẹn • Trung thành", "Đóng chặt vỏ khi ngại và mở ra khoe viên ngọc nhỏ.", "Viên ngọc phát sáng dịu làm đèn ngủ tốt."],
  ["thuy_su", "Sứa Trôi Sương", "Sứa Pha Lê", "Lam Hải Mẫu", "thuy", "C", "slime", "Vịnh Sóng Êm", "Êm đềm • Lơ lửng", "Sứa trong suốt trôi dạt như chiếc ô bé xíu.", "Xúc tu mềm không gây ngứa khi vuốt nhẹ."],
  ["thuy_vit", "Vịt Mưa Vàng", "Hải Âu Xanh", "Thủy Điểu Vương", "thuy", "C", "bird", "Hồ Sen Sớm", "Tinh nghịch • Ồn ào", "Vịt con thích vẫy nước làm ướt cả sổ tay nghiên cứu.", "Quàng chiếc khăn xanh mỏng nhìn cực ngầu."],
  ["thuy_tuyet", "Bông Tuyết Sống", "Tuyết Tinh Linh", "Hàn Tinh Vương", "thuy", "C", "sprout", "Đồi Tuyết Đầu Mùa", "Trong trẻo • Nhẹ nhàng", "Hạt tuyết có hai mắt đen tròn lơ lửng giữa trời lạnh.", "Chạm vào hơi mát dịu như kem đá bào."],

  ["hoa_dom", "Đốm Lửa Nhỏ", "Ngọn Nến Sống", "Hỏa Đăng Vương", "hoa", "C", "sprout", "Bếp Lửa Trại", "Ấm áp • Ngoan ngoãn", "Tàn lửa nhảy nhót vui vẻ khi nghe tiếng củi nổ lách tách.", "Luôn thắp sáng đường về cho khách lạc rừng."],
  ["hoa_ga", "Gà Chíp Lửa", "Kê Chiến Đỏ", "Phượng Kê Vương", "hoa", "C", "bird", "Đồi Nắng Ấm", "Dũng cảm • Hăng hái", "Chú gà lông cam đỏ gáy to gọi bình minh rực rỡ.", "Ước mơ lớn nhất là bay cao như Xích Hỏa Điểu."],
  ["hoa_bo", "Bọ Than Đỏ", "Thiết Giáp Tro", "Viêm Giáp Vương", "hoa", "C", "beetle", "Hố Than Cổ", "Bướng bỉnh • Khỏe mạnh", "Lưng đỏ như hòn than nóng mỗi khi chạy nhanh.", "Ăn mảnh gỗ khô để tích năng lượng chiến đấu."],
  ["hoa_soc", "Sóc Hạt Lửa", "Viêm Thử Nhanh", "Xích Sóc Đại Ca", "hoa", "C", "fox", "Rừng Thông Khô", "Nhanh nhẹn • Lá lỉnh", "Ôm hạt thông cháy ấm trên tay suốt mùa đông.", "Để lại dấu chân ấm nhỏ li ti trên tuyết."],
  ["hoa_than", "Cục Than Biết Cười", "Hỏa Khối Lớn", "Nham Lửa Đại Nhân", "hoa", "C", "golem", "Mỏ Than Đỏ", "Hiền lành • Nhiệt tình", "Trông lem luốc nhưng lúc nào cũng mỉm cười tươi rói.", "Thổi gió vào người nó là mặt đỏ bừng ngay."],
  ["hoa_ran_con", "Rắn Tro Nhỏ", "Xích Xà Nhanh", "Viêm Xà Chúa", "hoa", "C", "dragon", "Cát Nóng Đỏ", "Uyển chuyển • Nhạy cảm", "Uốn lượn mềm mại qua từng vệt nắng cháy.", "Lưỡi thè nhanh hơn cả đốm lửa bùng lên."],

  ["tho_cat", "Cục Cát Bé", "Bão Cát Nhỏ", "Sa Mạc Tinh", "tho", "C", "slime", "Cồn Cát Trắng", "Dễ dãi • Thích lăn", "Cục cát tròn vo rất khoái được gió đẩy đi dạo.", "Mỗi khi trời mưa lại ngồi im sợ bị tan."],
  ["tho_kien", "Kiến Đất Chăm Chỉ", "Kiến Chiến Đỏ", "Nghị Vương Đất", "tho", "C", "beetle", "Ổ Đất Đỏ", "Kỷ luật • Đoàn kết", "Nhỏ bé nhưng nâng được viên sỏi nặng gấp 10 lần thân.", "Luôn xếp hàng thẳng tắp khi di chuyển."],
  ["tho_cuc_dat", "Củ Khoai Đá", "Địa Nhục Tinh", "Thổ Linh Cổ", "tho", "C", "sprout", "Nương Rẫy Cổ", "Ngây thơ • Chắc nịch", "Nhìn giống củ khoai mọc mắt, ngủ vùi trong luống đất.", "Thỉnh thoảng tự trồi lên tắm nắng rồi chui xuống lại."],
  ["tho_chim_dat", "Chim Đất Nâu", "Ưng Nâu Gió", "Địa Ưng Vương", "tho", "C", "bird", "Thảo Nguyên Khô", "Nhanh nhẹn • Cẩn thận", "Lông màu đất giúp ẩn mình cực giỏi giữa bụi cỏ vàng.", "Tiếng kêu ngắn gọn báo hiệu đồng đội cảnh giác."],
  ["tho_te_con", "Tê Giác Con", "Giác Thạch Nhỏ", "Địa Giác Chiến", "tho", "C", "rhino", "Đồng Đá Phẳng", "Hăng say • Thẳng thắn", "Chưa mọc đủ sừng nhưng rất thích tập húc bao cát.", "Cố gắng phấn đấu lớn lên khỏe như Tê Giác Đá."],
  ["tho_cao_cat", "Cáo Cát Nhỏ", "Sa Hồ Nhanh", "Hoàng Sa Linh Hồ", "tho", "C", "fox", "Ốc Đảo Cát", "Tinh anh • Thân thiện", "Đôi tai to vểnh giúp nghe tiếng bước chân từ xa.", "Rất thích đào hố nhỏ để trốn nóng buổi trưa."],
];

// Verify exact counts
const countR = { S: 0, A: 0, B: 0, C: 0 };
const countE = { kim: 0, moc: 0, thuy: 0, hoa: 0, tho: 0 };
const seenIds = new Set();
for (const row of NEW_ROSTER) {
  if (seenIds.has(row[0])) throw new Error(`Duplicate id: ${row[0]}`);
  seenIds.add(row[0]);
  countR[row[5]]++;
  countE[row[4]]++;
}
console.log("New roster counts:", NEW_ROSTER.length, "Rarities:", countR, "Elements:", countE);
if (countR.S !== 10 || countR.A !== 15 || countR.B !== 20 || countR.C !== 30) {
  throw new Error("Rarity distribution mismatch!");
}

// ---- Read existing 12 creatures ----
const existing = JSON.parse(fs.readFileSync(CREATURES_PATH, "utf8")).slice(0, 12);

// ---- Stat scaling by rarity + deterministic seed ----
function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const RARITY_BASE = {
  C: { hp: 112, atk: 24, spd: 11, cost: 2, mult: 2.1 },
  B: { hp: 138, atk: 32, spd: 15, cost: 3, mult: 2.45 },
  A: { hp: 170, atk: 44, spd: 20, cost: 4, mult: 3.0 },
  S: { hp: 215, atk: 58, spd: 25, cost: 6, mult: 3.8 },
};

const SKILL_POOLS = {
  kim: {
    t1: [
      { fx: "doubleSlash", pal: "metal", name: "Tia Kiếm", desc: "Chém tia thép nhanh." },
      { fx: "parry", pal: "metal", name: "Phản Thiết", desc: "Đánh kèm phản đòn sắc." },
      { fx: "zapHit", pal: "volt", name: "Tĩnh Điện", desc: "Phóng tia sét kim loại." },
    ],
    t2: [
      { fx: "parry", pal: "metal", kind: "buff", eff: { kind: "shield", target: "team", value: 0.4, turns: 2, label: "Khiên -40%" }, heal: 1.0, name: "Khiên Bạch Kim", desc: "Tạo khiên giảm 40% ST và hồi HP." },
      { fx: "starFall", pal: "gold", kind: "hybrid", eff: { kind: "atk_up", target: "team", value: 0.3, turns: 2, label: "ATK +30%" }, dmg: 1.5, name: "Quang Kiếm Ấn", desc: "Đánh sáng và tăng 30% ATK đội." },
      { fx: "zapHit", pal: "volt", kind: "debuff", eff: { kind: "atk_down", target: "enemy", value: 0.3, turns: 2, label: "Tê -30%" }, dmg: 1.65, name: "Tia Tê Liệt", desc: "Gây ST và giảm 30% ATK quái." },
    ],
    t3: [
      { fx: "lightningStrike", pal: "volt", name: "Thiên Lôi Phạt" },
      { fx: "holyPillar", pal: "gold", name: "Kim Quang Trụ" },
      { fx: "starFall", pal: "gold", name: "Mưa Sao Bạch Kim" },
    ],
  },
  moc: {
    t1: [
      { fx: "vineWhip", pal: "leaf", name: "Roi Dây Gai", desc: "Quất dây leo sắc." },
      { fx: "thorns", pal: "leaf", name: "Gai Phóng", desc: "Phóng gai rừng nhanh." },
      { fx: "acidSplash", pal: "poison", name: "Nhựa Độc", desc: "Tạt nhựa cây cay." },
    ],
    t2: [
      { fx: "poisonCloud", pal: "poison", kind: "debuff", eff: { kind: "poison", target: "enemy", value: 0.7, turns: 3, label: "Độc 3L" }, dmg: 1.25, name: "Sương Độc", desc: "Gây ST và Trúng Độc 3 lượt." },
      { fx: "heal", pal: "heal", kind: "heal", eff: { kind: "regen", target: "team", value: 0.65, turns: 2, label: "Hồi Phục" }, heal: 1.7, name: "Sương Hồi Sinh", desc: "Hồi máu lớn và tự hồi thêm 2 lượt." },
      { fx: "thorns", pal: "leaf", kind: "debuff", eff: { kind: "atk_down", target: "enemy", value: 0.28, turns: 2, label: "Trói -28%" }, dmg: 1.5, name: "Dây Trói Rừng", desc: "Trói chân làm giảm 28% ATK quái." },
    ],
    t3: [
      { fx: "leafStorm", pal: "leaf", name: "Bão Bào Tử" },
      { fx: "healAoe", pal: "heal", name: "Phước Lành Đại Ngàn" },
      { fx: "poisonCloud", pal: "poison", name: "Màn Độc Cổ Thụ" },
    ],
  },
  thuy: {
    t1: [
      { fx: "splash", pal: "water", name: "Sóng Tạt", desc: "Tạt nước áp suất." },
      { fx: "iceShatter", pal: "ice", name: "Mảnh Băng", desc: "Phá băng gây ST." },
      { fx: "snowflakeBurst", pal: "ice", name: "Tuyết Rơi", desc: "Nổ hoa tuyết lạnh." },
    ],
    t2: [
      { fx: "frostNova", pal: "ice", kind: "debuff", eff: { kind: "freeze", target: "enemy", value: 1, turns: 1, label: "Đóng Băng" }, dmg: 1.55, name: "Hàn Băng Trói", desc: "Đóng Băng khiến quái MẤT 1 lượt!" },
      { fx: "heal", pal: "water", kind: "heal", eff: { kind: "regen", target: "team", value: 0.6, turns: 2, label: "Thủy Hồi" }, heal: 1.6, name: "Suối Pha Lê", desc: "Hồi máu dịu mát + Hồi Phục 2 lượt." },
      { fx: "snowflakeBurst", pal: "ice", kind: "debuff", eff: { kind: "atk_down", target: "enemy", value: 0.3, turns: 2, label: "Lạnh -30%" }, dmg: 1.5, name: "Sương Giá", desc: "Giảm 30% ATK quái trong 2 lượt." },
    ],
    t3: [
      { fx: "waveCrash", pal: "water", name: "Sóng Thần Cuộn" },
      { fx: "geyser", pal: "water", name: "Hải Trụ Phun Trào" },
      { fx: "frostNova", pal: "ice", name: "Bão Băng Vĩnh Cửu" },
    ],
  },
  hoa: {
    t1: [
      { fx: "smallExplosion", pal: "fire", name: "Đốm Nổ", desc: "Nổ lửa nhanh." },
      { fx: "darkExplosion", pal: "fire", name: "Tàn Tro Nổ", desc: "Bùng hỏa đậm." },
      { fx: "hexSigil", pal: "fire", name: "Ấn Lửa", desc: "Khắc hỏa ấn nhanh." },
    ],
    t2: [
      { fx: "flamePillar", pal: "fire", kind: "debuff", eff: { kind: "burn", target: "enemy", value: 0.8, turns: 3, label: "Đốt 3L" }, dmg: 1.55, name: "Lửa Thiêu Đốt", desc: "Gây ST và Thiêu Đốt 3 lượt." },
      { fx: "magicCircle", pal: "fire", kind: "buff", eff: { kind: "atk_up", target: "team", value: 0.35, turns: 2, label: "ATK +35%" }, dmg: 1.25, name: "Kích Hỏa Trận", desc: "Đánh kèm tăng 35% ATK đội (2 lượt)." },
      { fx: "blackHole", pal: "shadow", kind: "debuff", eff: { kind: "atk_down", target: "enemy", value: 0.32, turns: 2, label: "Hút -32%" }, dmg: 1.7, name: "Hắc Hỏa Xoáy", desc: "Hút suy yếu 32% ATK quái." },
    ],
    t3: [
      { fx: "meteor", pal: "fire", name: "Thiên Thạch Viêm" },
      { fx: "flamePillar", pal: "lava", name: "Cột Lửa Địa Ngục" },
      { fx: "fireworkBurst", pal: "fire", name: "Đại Bộc Phá" },
    ],
  },
  tho: {
    t1: [
      { fx: "boulder", pal: "earth", name: "Lăn Đá", desc: "Phóng tảng đá nhỏ." },
      { fx: "groundSlam", pal: "earth", name: "Dậm Nền", desc: "Rung đất gây ST." },
      { fx: "earthSpike", pal: "earth", name: "Mũi Đá", desc: "Trồi mũi nham sắc." },
    ],
    t2: [
      { fx: "magicCircle", pal: "earth", kind: "buff", eff: { kind: "shield", target: "team", value: 0.45, turns: 2, label: "Khiên -45%" }, heal: 1.25, name: "Thành Đá Cổ", desc: "Hồi HP và tạo Khiên giảm 45% ST." },
      { fx: "groundSlam", pal: "earth", kind: "debuff", eff: { kind: "atk_down", target: "enemy", value: 0.32, turns: 2, label: "Choáng -32%" }, dmg: 1.6, name: "Rung Chấn Mạnh", desc: "Làm choáng giảm 32% ATK quái." },
      { fx: "boulder", pal: "dust", kind: "hybrid", eff: { kind: "atk_up", target: "team", value: 0.28, turns: 2, label: "ATK +28%" }, dmg: 1.45, name: "Trọng Lực Trận", desc: "Nghiền đá và tăng 28% ATK đội." },
    ],
    t3: [
      { fx: "quake", pal: "earth", name: "Địa Chấn Tối Thượng" },
      { fx: "earthSpike", pal: "earth", name: "Thiên Nham Gai" },
      { fx: "groundSlam", pal: "lava", name: "Bá Vương Nghiền Đá" },
    ],
  },
};

const newCreatures = [];
const extraFieldNotes = {};
const extraSkillCards = {};

for (const [id, name, evo2, evo3, el, rarity, archetype, habitat, temperament, lore, marginNote] of NEW_ROSTER) {
  const h = hashStr(id);
  const base = RARITY_BASE[rarity];
  const hp1 = base.hp + (h % 21) - 10;
  const atk1 = base.atk + ((h >>> 5) % 9) - 4;
  const spd1 = base.spd + ((h >>> 9) % 7) - 3;

  const pool = SKILL_POOLS[el];
  const t1 = pool.t1[h % pool.t1.length];
  const t2 = pool.t2[(h >>> 3) % pool.t2.length];
  const t3 = pool.t3[(h >>> 6) % pool.t3.length];

  const t1Cost = rarity === "S" ? 4 : 3;
  const t2Cost = rarity === "S" ? 6 : 5;
  const t3Cost = rarity === "S" ? 9 : rarity === "A" ? 8 : 7;

  const t1Mult = rarity === "S" ? 1.8 : rarity === "A" ? 1.55 : rarity === "B" ? 1.4 : 1.3;
  const t3Mult = rarity === "S" ? 3.85 : rarity === "A" ? 3.05 : rarity === "B" ? 2.5 : 2.2;

  newCreatures.push({
    id,
    name,
    rarity,
    element: el,
    active: true,
    visualType: "spritesheet",
    cost: base.cost,
    frameSize: 64,
    spriteSheet: `/sprites/${id}.png`,
    animations: {
      idle: { row: 0, frames: 2, fps: 4 },
      attack: { row: 0, frames: 2, fps: 8 },
      hit: { row: 0, frames: 2, fps: 6 },
    },
    evolutions: [
      { stage: 1, name, hp: hp1, atk: atk1, spd: spd1, shardsRequired: 0 },
      { stage: 2, name: evo2, hp: Math.round(hp1 * 1.42), atk: Math.round(atk1 * 1.44), spd: spd1 + 3, shardsRequired: 2 },
      { stage: 3, name: evo3, hp: Math.round(hp1 * 1.98), atk: Math.round(atk1 * 2.02), spd: spd1 + 7, shardsRequired: 3 },
    ],
    skill: {
      name: t3.name,
      manaCost: t3Cost,
      type: t3.fx === "healAoe" ? "heal" : "aoe_burst",
      multiplier: t3Mult,
      desc: t3.fx === "healAoe"
        ? `Hồi máu toàn diện bằng ${Math.round(t3Mult * 70)}% ATK và tạo hào quang bảo hộ.`
        : `Phóng tuyệt chiêu ${t3.name} gây ${Math.round(t3Mult * 100)}% ATK hệ ${el.toUpperCase()}.`,
    },
    lore,
  });

  const prefix = { kim: "MT", moc: "WD", thuy: "WT", hoa: "FR", tho: "EA" }[el];
  const idxNum = String(13 + newCreatures.length - 1).padStart(3, "0");
  extraFieldNotes[id] = {
    code: `${rarity === "S" ? "LG" : prefix}-${idxNum}`,
    habitat,
    temperament,
    discoveredAt: rarity === "S" ? "Bản Thảo Cổ Thư" : rarity === "A" ? "Hồ Sơ Đặc Biệt" : `Ghi Chép #${idxNum}`,
    marginNote,
    evolutionNote: `Khi đạt cấp 3 sẽ hóa thành ${evo3}, tăng mạnh uy lực ${t3.name}.`,
  };

  extraSkillCards[id] = [
    {
      id: `${id}_c1`,
      name: t1.name,
      manaCost: t1Cost,
      kind: "damage",
      damageMult: t1Mult,
      healMult: 0,
      fxId: t1.fx,
      fxPalette: t1.pal,
      desc: `${t1.desc} (${Math.round(t1Mult * 100)}% ATK)`,
    },
    {
      id: `${id}_c2`,
      name: t2.name,
      manaCost: t2Cost,
      kind: t2.kind,
      damageMult: t2.dmg ?? 0,
      healMult: t2.heal ?? 0,
      fxId: t2.fx,
      fxPalette: t2.pal,
      effect: t2.eff,
      desc: t2.desc,
    },
    {
      id: `${id}_c3`,
      name: t3.name,
      manaCost: t3Cost,
      kind: t3.fx === "healAoe" ? "heal" : "damage",
      damageMult: t3.fx === "healAoe" ? 1.1 : t3Mult,
      healMult: t3.fx === "healAoe" ? 2.2 : 0,
      fxId: t3.fx,
      fxPalette: t3.pal,
      ...(rarity === "S"
        ? {
            effect: {
              kind: el === "thuy" ? "freeze" : el === "hoa" ? "burn" : el === "moc" ? "poison" : "shield",
              target: el === "kim" || el === "tho" ? "team" : "enemy",
              value: el === "thuy" ? 1 : el === "kim" || el === "tho" ? 0.45 : 0.9,
              turns: el === "thuy" ? 1 : 2,
              label: el === "thuy" ? "Đóng Băng" : el === "hoa" ? "Hỏa Ngục" : el === "moc" ? "Kịch Độc" : "Thánh Giáp",
            },
          }
        : {}),
      desc:
        t3.fx === "healAoe"
          ? `Hồi 220% ATK HP và gây 110% ATK sát thương.`
          : `Tuyệt chiêu gây ${Math.round(t3Mult * 100)}% ATK${rarity === "S" ? " kèm hiệu ứng tối thượng!" : "."}`,
    },
  ];
}

// ---- Write merged src/data/creatures.json (12 + 75 = 87) ----
const allCreatures = [...existing, ...newCreatures];
fs.writeFileSync(CREATURES_PATH, `${JSON.stringify(allCreatures, null, 2)}\n`, "utf8");
console.log(`Updated creatures.json: ${allCreatures.length} total creatures.`);

// ---- Write src/lib/fieldNotesExtra.ts ----
const fnContent = `// Tự động sinh bởi scripts/generate-roster-75.mjs (75 loài mở rộng)
import type { FieldNote } from "@/lib/fieldNotes";

export const FIELD_NOTES_EXTRA: Record<string, FieldNote> = ${JSON.stringify(extraFieldNotes, null, 2)};
`;
fs.writeFileSync(FIELD_NOTES_EXTRA_PATH, fnContent, "utf8");

// ---- Write src/lib/skillCardsExtra.ts ----
const scContent = `// Tự động sinh bởi scripts/generate-roster-75.mjs (bộ 3 thẻ kỹ năng cho 75 loài mở rộng)
import type { SkillCardDef } from "@/types/game";

export const CREATURE_SKILL_DECKS_EXTRA: Record<string, SkillCardDef[]> = ${JSON.stringify(extraSkillCards, null, 2)};
`;
fs.writeFileSync(SKILL_CARDS_EXTRA_PATH, scContent, "utf8");

// ---- Generate 75 crisp PNG placeholder sprite sheets (128x64, 2 frames 64x64) ----
function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc ^= buf[i];
    for (let j = 0; j < 8; j++) {
      const mask = -(crc & 1);
      crc = (crc >>> 1) ^ (0xedb88320 & mask);
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}
function makeChunk(type, data) {
  const t = Buffer.from(type, "ascii");
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
  return Buffer.concat([len, t, data, crc]);
}
function encodePNG(width, height, rgba) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0;
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, y * stride + stride);
  }
  return Buffer.concat([
    sig,
    makeChunk("IHDR", ihdr),
    makeChunk("IDAT", zlib.deflateSync(raw, { level: 6 })),
    makeChunk("IEND", Buffer.alloc(0)),
  ]);
}
function hexRgba(hex, a = 255) {
  const c = hex.replace("#", "");
  return [parseInt(c.slice(0, 2), 16), parseInt(c.slice(2, 4), 16), parseInt(c.slice(4, 6), 16), a];
}

const TEMPLATES = {
  beetle: ["................","....AA....AA....","...AOOBBBBOOA...","..OBBBBBBBBBBO..","..OBLBBBBBBBLO..",".OOBBBDBBBBDBOO.",".OBBEEBBBBEEBBO.",".OBBWBBBBBBWBBO.",".OOBBLLLLLLBBOO.","..ODDDDDDDDDDO..","..OBBAABBAABBO..","...OOBBBBBBOO...","...OOBO..OBOO...","..OO.OO..OO.OO..","................","................"],
  sprout: [".......AA.......","......AGGA..A...",".....AGAA..AGA..","......OO..AGOA..",".....OBBOOOOA...","...OOBBBBBBBBOO.","..OBBLLLLLLBBBO.","..OBBBBBBBBBBBBO","..OBBEWBBBBWEBO.","..OBBBDDDDDBBBO.","...OBBLLLLLLBO..","...OOBBBBBBBBOO.","....OOOBBBBOOO..","....OBO....OBO..","................","................"],
  slime: [".......OO.......","......OGGO......",".....OBBBBO.....","....OBBWBBBO....","...OBBBBBBBBO...","..OBBLLLLLLBBO..","..OBBBBBBBBBBO..",".OBBBEWBBBWEBBO.",".OBBBBBDDDDDBBO.",".OBBLLLLLLLLBBO.",".OBBBBBBBBBBBBO.","..ODBBBBBBBBDO..","...OOOOOOOOOO...","................","................","................"],
  golem: ["................","....OOOOOOOO....","...ODDDDDDDDO...","..OBBBBBBBBBBO..",".OABBLBBBBBLBAO.",".OOBBEWBBBWEBOO.",".OBBBDDDDDDBBBO.","OOBBBAAOOAABBBBO","OBBBOLLLLLLOBBBO","ODBBOBBBBBBOOBDO",".OO.OOBBBBOO.OO.","....OOBBBBOO....","...OBBO..OBBO...","...OOOO..OOOO...","................","................"],
  fox: ["..OO........OO..",".OAAO..OO..OAAO.",".OGAOOBBBBOOGAO.","..OBBBBBBBBBBO..","..OBLLBBBBLLBO..",".OBBBEWBBBWEBBO.",".OBBBBBBBBBBBBO.","..OBBBLWWLBBBO..","..OOBBDDDDDBBOO.","...OBBBBBBBBBOAA","...OBBLLLLBBBOAG","...OBBBOOBBBOAA.","...OBO.OO.OBO...","...OO..OO..OO...","................","................"],
  bird: [".......OO.......","..OO..OGGO..OO..",".OAAOOBBBBOOAOO.","OABBBBBBBBBBBBAO","OALBBBEWWBBBLBAO",".OABBBBAAABBBAA.",".OOBBLLLLLLBBOO.","..OOBBBBBBBBOO..","...OODDDDDDOO...","....OBOAAOBO....","...OAAO..OAAO...","....OO....OO....","................","................","................","................"],
  rhino: ["................","......OOO...AA..","....OOBBBBOAGA..","...OBBBBBBBBOO..","..OBBLLLLLLBBBO.",".OBBBBBBBBEWBBBO",".OBBDDDDDDDBBBBO",".OOBBAABBBBAABOO",".OBBBOLLLLOBBBBO",".ODBBBBBBBBBBBDO","..OOBBOOOOBBOO..","..OBBO....OBBO..","..OOOO....OOOO..","................","................","................"],
  dragon: ["...AA.....AA....","..OGAO...OAGO...","...OOBBBBBOO....","..OBBGGGGGBBO...","..OBBEWBBWEBO...",".OOBBBBBBBBBOO..",".OABBLAAAALBBAO.","..OOBBBBBBBBOO..","...OODDDDDDOO...","....OOBBBBOO..OO",".....OOBBBBOOGAO","....OOBBBBBBBOO.","...OOBBLLLLBOO..","...OOOOOOOOOO...","................","................"],
  sovereign: ["....G..AA..G....","..AOO.OGGO.OOA..",".OAGAOOBBBOAGAO.","..OOBBGGGGGBBOO.","..OBBLEWWELBBBO.",".OABBBBBBBBBBAO.",".OABBLAAAAALBBAO",".OOBBDDDDDDDBBOO","..OOBBLLLLLLBOO.","..OBBO.OO.OBBO..",".OAAO..OO..OAAO.","..OBO..OO..OBO..","..OOO..OO..OOO..","................","................","................"],
};

const PALETTES = {
  kim: [
    { O: "#0f172a", B: "#94a3b8", L: "#f1f5f9", D: "#475569", A: "#facc15", E: "#020617", W: "#ffffff", G: "#fef08a" },
    { O: "#1e1b4b", B: "#cbd5e1", L: "#ffffff", D: "#64748b", A: "#38bdf8", E: "#0f172a", W: "#fef08a", G: "#7dd3fc" },
    { O: "#27272a", B: "#a1a1aa", L: "#e4e4e7", D: "#52525b", A: "#f59e0b", E: "#09090b", W: "#ffffff", G: "#fde047" },
  ],
  moc: [
    { O: "#052e16", B: "#22c55e", L: "#86efac", D: "#15803d", A: "#4ade80", E: "#052e16", W: "#f0fdf4", G: "#bbf7d0" },
    { O: "#064e3b", B: "#10b981", L: "#a7f3d0", D: "#047857", A: "#f472b6", E: "#022c22", W: "#ffffff", G: "#6ee7b7" },
    { O: "#1a2e05", B: "#65a30d", L: "#bef264", D: "#3f6212", A: "#facc15", E: "#1a2e05", W: "#ffffff", G: "#ecfccb" },
  ],
  thuy: [
    { O: "#082f49", B: "#38bdf8", L: "#bae6fd", D: "#0284c7", A: "#7dd3fc", E: "#082f49", W: "#ffffff", G: "#e0f2fe" },
    { O: "#0c4a6e", B: "#0ea5e9", L: "#a5f3fc", D: "#0369a1", A: "#818cf8", E: "#082f49", W: "#ffffff", G: "#67e8f9" },
    { O: "#172554", B: "#3b82f6", L: "#93c5fd", D: "#1d4ed8", A: "#22d3ee", E: "#0f172a", W: "#ffffff", G: "#cffafe" },
  ],
  hoa: [
    { O: "#431407", B: "#f97316", L: "#fed7aa", D: "#c2410c", A: "#ef4444", E: "#450a0a", W: "#ffffff", G: "#fde047" },
    { O: "#450a0a", B: "#ef4444", L: "#fde047", D: "#b91c1c", A: "#fb923c", E: "#1c0505", W: "#ffffff", G: "#fef08a" },
    { O: "#3b0764", B: "#ea580c", L: "#fef08a", D: "#9a3412", A: "#c084fc", E: "#1c0505", W: "#ffffff", G: "#facc15" },
  ],
  tho: [
    { O: "#291807", B: "#d97706", L: "#fcd34d", D: "#92400e", A: "#f59e0b", E: "#1c1917", W: "#fef3c7", G: "#fde68a" },
    { O: "#271c10", B: "#b45309", L: "#fbbf24", D: "#78350f", A: "#a8a29e", E: "#1c1917", W: "#fef9c3", G: "#fde047" },
    { O: "#1c1917", B: "#a8794c", L: "#e7d3b7", D: "#6b4728", A: "#facc15", E: "#0c0a09", W: "#ffffff", G: "#fef08a" },
  ],
};

const FRAME = 64;
const SCALE = 4;
const SHEET_W = 128;
const SHEET_H = 64;

function setPx(buf, x, y, c) {
  if (x < 0 || y < 0 || x >= SHEET_W || y >= SHEET_H) return;
  const i = (y * SHEET_W + x) * 4;
  buf[i] = c[0]; buf[i + 1] = c[1]; buf[i + 2] = c[2]; buf[i + 3] = c[3];
}

for (const [id, , , , el, rarity, archetype] of NEW_ROSTER) {
  const h = hashStr(id);
  const palSrc = PALETTES[el][h % PALETTES[el].length];
  const palette = {};
  for (const [k, v] of Object.entries(palSrc)) palette[k] = hexRgba(v);
  // Legendary/Epic override glint to bright gold/violet so rarity pops!
  if (rarity === "S") palette.G = hexRgba("#fef08a");
  if (rarity === "A") palette.G = hexRgba("#e9d5ff");

  const grid = TEMPLATES[archetype] ?? TEMPLATES.slime;
  const flip = (h & 1) === 1;
  const buf = Buffer.alloc(SHEET_W * SHEET_H * 4, 0);

  for (let frameIdx = 0; frameIdx < 2; frameIdx++) {
    const ox = frameIdx * FRAME;
    const dyShift = frameIdx === 1 ? 1 : 0;

    // Shadow oval
    const shadow = [10, 14, 28, 120];
    for (let gx = 4; gx < 12; gx++) {
      for (let sy = 0; sy < 2; sy++) {
        for (let i = 0; i < SCALE; i++) setPx(buf, ox + gx * SCALE + i, 14 * SCALE + sy + 2, shadow);
      }
    }

    for (let gy = 0; gy < 16; gy++) {
      for (let gx = 0; gx < 16; gx++) {
        const srcX = flip ? 15 - gx : gx;
        const ch = grid[gy][srcX];
        if (!ch || ch === "." || !palette[ch]) continue;
        const color = palette[ch];
        for (let dy = 0; dy < SCALE; dy++) {
          for (let dx = 0; dx < SCALE; dx++) {
            setPx(buf, ox + gx * SCALE + dx, gy * SCALE + dyShift * SCALE + dy, color);
          }
        }
      }
    }

    // Extra twinkling sparkle pixel on frame 1 (more sparkles for A/S!)
    if (frameIdx === 1) {
      const sx = ((h >>> 2) % 12) + 2;
      const sy = ((h >>> 4) % 4) + 1;
      for (let dy = 0; dy < SCALE; dy++) {
        for (let dx = 0; dx < SCALE; dx++) {
          setPx(buf, ox + sx * SCALE + dx, sy * SCALE + dy, palette.G);
        }
      }
      if (rarity === "S" || rarity === "A") {
        const sx2 = (15 - sx);
        for (let dy = 0; dy < SCALE; dy++) {
          for (let dx = 0; dx < SCALE; dx++) {
            setPx(buf, ox + sx2 * SCALE + dx, (sy + 1) * SCALE + dy, hexRgba(rarity === "S" ? "#ffffff" : "#d8b4fe"));
          }
        }
      }
    }
  }

  fs.writeFileSync(path.join(SPRITES_DIR, `${id}.png`), encodePNG(SHEET_W, SHEET_H, buf));
}

console.log(`Generated ${NEW_ROSTER.length} new PNG sprite sheets in public/sprites/.`);
console.log("ALL DONE! Total creatures:", allCreatures.length);
