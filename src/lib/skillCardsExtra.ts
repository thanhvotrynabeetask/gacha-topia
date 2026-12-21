// Tự động sinh bởi scripts/generate-roster-75.mjs (bộ 3 thẻ kỹ năng cho 75 loài mở rộng)
import type { SkillCardDef } from "@/types/game";

export const CREATURE_SKILL_DECKS_EXTRA: Record<string, SkillCardDef[]> = {
  "kim_de": [
    {
      "id": "kim_de_c1",
      "name": "Phản Thiết",
      "manaCost": 4,
      "kind": "damage",
      "damageMult": 1.8,
      "healMult": 0,
      "fxId": "parry",
      "fxPalette": "metal",
      "desc": "Đánh kèm phản đòn sắc. (180% ATK)"
    },
    {
      "id": "kim_de_c2",
      "name": "Tia Tê Liệt",
      "manaCost": 6,
      "kind": "debuff",
      "damageMult": 1.65,
      "healMult": 0,
      "fxId": "zapHit",
      "fxPalette": "volt",
      "effect": {
        "kind": "atk_down",
        "target": "enemy",
        "value": 0.3,
        "turns": 2,
        "label": "Tê -30%"
      },
      "desc": "Gây ST và giảm 30% ATK quái."
    },
    {
      "id": "kim_de_c3",
      "name": "Kim Quang Trụ",
      "manaCost": 9,
      "kind": "damage",
      "damageMult": 3.85,
      "healMult": 0,
      "fxId": "holyPillar",
      "fxPalette": "gold",
      "effect": {
        "kind": "shield",
        "target": "team",
        "value": 0.45,
        "turns": 2,
        "label": "Thánh Giáp"
      },
      "desc": "Tuyệt chiêu gây 385% ATK kèm hiệu ứng tối thượng!"
    }
  ],
  "kim_long_vuong": [
    {
      "id": "kim_long_vuong_c1",
      "name": "Tia Kiếm",
      "manaCost": 4,
      "kind": "damage",
      "damageMult": 1.8,
      "healMult": 0,
      "fxId": "doubleSlash",
      "fxPalette": "metal",
      "desc": "Chém tia thép nhanh. (180% ATK)"
    },
    {
      "id": "kim_long_vuong_c2",
      "name": "Tia Tê Liệt",
      "manaCost": 6,
      "kind": "debuff",
      "damageMult": 1.65,
      "healMult": 0,
      "fxId": "zapHit",
      "fxPalette": "volt",
      "effect": {
        "kind": "atk_down",
        "target": "enemy",
        "value": 0.3,
        "turns": 2,
        "label": "Tê -30%"
      },
      "desc": "Gây ST và giảm 30% ATK quái."
    },
    {
      "id": "kim_long_vuong_c3",
      "name": "Thiên Lôi Phạt",
      "manaCost": 9,
      "kind": "damage",
      "damageMult": 3.85,
      "healMult": 0,
      "fxId": "lightningStrike",
      "fxPalette": "volt",
      "effect": {
        "kind": "shield",
        "target": "team",
        "value": 0.45,
        "turns": 2,
        "label": "Thánh Giáp"
      },
      "desc": "Tuyệt chiêu gây 385% ATK kèm hiệu ứng tối thượng!"
    }
  ],
  "moc_than": [
    {
      "id": "moc_than_c1",
      "name": "Gai Phóng",
      "manaCost": 4,
      "kind": "damage",
      "damageMult": 1.8,
      "healMult": 0,
      "fxId": "thorns",
      "fxPalette": "leaf",
      "desc": "Phóng gai rừng nhanh. (180% ATK)"
    },
    {
      "id": "moc_than_c2",
      "name": "Dây Trói Rừng",
      "manaCost": 6,
      "kind": "debuff",
      "damageMult": 1.5,
      "healMult": 0,
      "fxId": "thorns",
      "fxPalette": "leaf",
      "effect": {
        "kind": "atk_down",
        "target": "enemy",
        "value": 0.28,
        "turns": 2,
        "label": "Trói -28%"
      },
      "desc": "Trói chân làm giảm 28% ATK quái."
    },
    {
      "id": "moc_than_c3",
      "name": "Bão Bào Tử",
      "manaCost": 9,
      "kind": "damage",
      "damageMult": 3.85,
      "healMult": 0,
      "fxId": "leafStorm",
      "fxPalette": "leaf",
      "effect": {
        "kind": "poison",
        "target": "enemy",
        "value": 0.9,
        "turns": 2,
        "label": "Kịch Độc"
      },
      "desc": "Tuyệt chiêu gây 385% ATK kèm hiệu ứng tối thượng!"
    }
  ],
  "moc_phung": [
    {
      "id": "moc_phung_c1",
      "name": "Gai Phóng",
      "manaCost": 4,
      "kind": "damage",
      "damageMult": 1.8,
      "healMult": 0,
      "fxId": "thorns",
      "fxPalette": "leaf",
      "desc": "Phóng gai rừng nhanh. (180% ATK)"
    },
    {
      "id": "moc_phung_c2",
      "name": "Sương Hồi Sinh",
      "manaCost": 6,
      "kind": "heal",
      "damageMult": 0,
      "healMult": 1.7,
      "fxId": "heal",
      "fxPalette": "heal",
      "effect": {
        "kind": "regen",
        "target": "team",
        "value": 0.65,
        "turns": 2,
        "label": "Hồi Phục"
      },
      "desc": "Hồi máu lớn và tự hồi thêm 2 lượt."
    },
    {
      "id": "moc_phung_c3",
      "name": "Bão Bào Tử",
      "manaCost": 9,
      "kind": "damage",
      "damageMult": 3.85,
      "healMult": 0,
      "fxId": "leafStorm",
      "fxPalette": "leaf",
      "effect": {
        "kind": "poison",
        "target": "enemy",
        "value": 0.9,
        "turns": 2,
        "label": "Kịch Độc"
      },
      "desc": "Tuyệt chiêu gây 385% ATK kèm hiệu ứng tối thượng!"
    }
  ],
  "thuy_de": [
    {
      "id": "thuy_de_c1",
      "name": "Tuyết Rơi",
      "manaCost": 4,
      "kind": "damage",
      "damageMult": 1.8,
      "healMult": 0,
      "fxId": "snowflakeBurst",
      "fxPalette": "ice",
      "desc": "Nổ hoa tuyết lạnh. (180% ATK)"
    },
    {
      "id": "thuy_de_c2",
      "name": "Suối Pha Lê",
      "manaCost": 6,
      "kind": "heal",
      "damageMult": 0,
      "healMult": 1.6,
      "fxId": "heal",
      "fxPalette": "water",
      "effect": {
        "kind": "regen",
        "target": "team",
        "value": 0.6,
        "turns": 2,
        "label": "Thủy Hồi"
      },
      "desc": "Hồi máu dịu mát + Hồi Phục 2 lượt."
    },
    {
      "id": "thuy_de_c3",
      "name": "Bão Băng Vĩnh Cửu",
      "manaCost": 9,
      "kind": "damage",
      "damageMult": 3.85,
      "healMult": 0,
      "fxId": "frostNova",
      "fxPalette": "ice",
      "effect": {
        "kind": "freeze",
        "target": "enemy",
        "value": 1,
        "turns": 1,
        "label": "Đóng Băng"
      },
      "desc": "Tuyệt chiêu gây 385% ATK kèm hiệu ứng tối thượng!"
    }
  ],
  "thuy_ky_lan": [
    {
      "id": "thuy_ky_lan_c1",
      "name": "Sóng Tạt",
      "manaCost": 4,
      "kind": "damage",
      "damageMult": 1.8,
      "healMult": 0,
      "fxId": "splash",
      "fxPalette": "water",
      "desc": "Tạt nước áp suất. (180% ATK)"
    },
    {
      "id": "thuy_ky_lan_c2",
      "name": "Hàn Băng Trói",
      "manaCost": 6,
      "kind": "debuff",
      "damageMult": 1.55,
      "healMult": 0,
      "fxId": "frostNova",
      "fxPalette": "ice",
      "effect": {
        "kind": "freeze",
        "target": "enemy",
        "value": 1,
        "turns": 1,
        "label": "Đóng Băng"
      },
      "desc": "Đóng Băng khiến quái MẤT 1 lượt!"
    },
    {
      "id": "thuy_ky_lan_c3",
      "name": "Sóng Thần Cuộn",
      "manaCost": 9,
      "kind": "damage",
      "damageMult": 3.85,
      "healMult": 0,
      "fxId": "waveCrash",
      "fxPalette": "water",
      "effect": {
        "kind": "freeze",
        "target": "enemy",
        "value": 1,
        "turns": 1,
        "label": "Đóng Băng"
      },
      "desc": "Tuyệt chiêu gây 385% ATK kèm hiệu ứng tối thượng!"
    }
  ],
  "hoa_long_chua": [
    {
      "id": "hoa_long_chua_c1",
      "name": "Ấn Lửa",
      "manaCost": 4,
      "kind": "damage",
      "damageMult": 1.8,
      "healMult": 0,
      "fxId": "hexSigil",
      "fxPalette": "fire",
      "desc": "Khắc hỏa ấn nhanh. (180% ATK)"
    },
    {
      "id": "hoa_long_chua_c2",
      "name": "Kích Hỏa Trận",
      "manaCost": 6,
      "kind": "buff",
      "damageMult": 1.25,
      "healMult": 0,
      "fxId": "magicCircle",
      "fxPalette": "fire",
      "effect": {
        "kind": "atk_up",
        "target": "team",
        "value": 0.35,
        "turns": 2,
        "label": "ATK +35%"
      },
      "desc": "Đánh kèm tăng 35% ATK đội (2 lượt)."
    },
    {
      "id": "hoa_long_chua_c3",
      "name": "Đại Bộc Phá",
      "manaCost": 9,
      "kind": "damage",
      "damageMult": 3.85,
      "healMult": 0,
      "fxId": "fireworkBurst",
      "fxPalette": "fire",
      "effect": {
        "kind": "burn",
        "target": "enemy",
        "value": 0.9,
        "turns": 2,
        "label": "Hỏa Ngục"
      },
      "desc": "Tuyệt chiêu gây 385% ATK kèm hiệu ứng tối thượng!"
    }
  ],
  "hoa_ky_lan": [
    {
      "id": "hoa_ky_lan_c1",
      "name": "Tàn Tro Nổ",
      "manaCost": 4,
      "kind": "damage",
      "damageMult": 1.8,
      "healMult": 0,
      "fxId": "darkExplosion",
      "fxPalette": "fire",
      "desc": "Bùng hỏa đậm. (180% ATK)"
    },
    {
      "id": "hoa_ky_lan_c2",
      "name": "Lửa Thiêu Đốt",
      "manaCost": 6,
      "kind": "debuff",
      "damageMult": 1.55,
      "healMult": 0,
      "fxId": "flamePillar",
      "fxPalette": "fire",
      "effect": {
        "kind": "burn",
        "target": "enemy",
        "value": 0.8,
        "turns": 3,
        "label": "Đốt 3L"
      },
      "desc": "Gây ST và Thiêu Đốt 3 lượt."
    },
    {
      "id": "hoa_ky_lan_c3",
      "name": "Thiên Thạch Viêm",
      "manaCost": 9,
      "kind": "damage",
      "damageMult": 3.85,
      "healMult": 0,
      "fxId": "meteor",
      "fxPalette": "fire",
      "effect": {
        "kind": "burn",
        "target": "enemy",
        "value": 0.9,
        "turns": 2,
        "label": "Hỏa Ngục"
      },
      "desc": "Tuyệt chiêu gây 385% ATK kèm hiệu ứng tối thượng!"
    }
  ],
  "tho_than": [
    {
      "id": "tho_than_c1",
      "name": "Mũi Đá",
      "manaCost": 4,
      "kind": "damage",
      "damageMult": 1.8,
      "healMult": 0,
      "fxId": "earthSpike",
      "fxPalette": "earth",
      "desc": "Trồi mũi nham sắc. (180% ATK)"
    },
    {
      "id": "tho_than_c2",
      "name": "Rung Chấn Mạnh",
      "manaCost": 6,
      "kind": "debuff",
      "damageMult": 1.6,
      "healMult": 0,
      "fxId": "groundSlam",
      "fxPalette": "earth",
      "effect": {
        "kind": "atk_down",
        "target": "enemy",
        "value": 0.32,
        "turns": 2,
        "label": "Choáng -32%"
      },
      "desc": "Làm choáng giảm 32% ATK quái."
    },
    {
      "id": "tho_than_c3",
      "name": "Địa Chấn Tối Thượng",
      "manaCost": 9,
      "kind": "damage",
      "damageMult": 3.85,
      "healMult": 0,
      "fxId": "quake",
      "fxPalette": "earth",
      "effect": {
        "kind": "shield",
        "target": "team",
        "value": 0.45,
        "turns": 2,
        "label": "Thánh Giáp"
      },
      "desc": "Tuyệt chiêu gây 385% ATK kèm hiệu ứng tối thượng!"
    }
  ],
  "tho_huyen_vu": [
    {
      "id": "tho_huyen_vu_c1",
      "name": "Dậm Nền",
      "manaCost": 4,
      "kind": "damage",
      "damageMult": 1.8,
      "healMult": 0,
      "fxId": "groundSlam",
      "fxPalette": "earth",
      "desc": "Rung đất gây ST. (180% ATK)"
    },
    {
      "id": "tho_huyen_vu_c2",
      "name": "Trọng Lực Trận",
      "manaCost": 6,
      "kind": "hybrid",
      "damageMult": 1.45,
      "healMult": 0,
      "fxId": "boulder",
      "fxPalette": "dust",
      "effect": {
        "kind": "atk_up",
        "target": "team",
        "value": 0.28,
        "turns": 2,
        "label": "ATK +28%"
      },
      "desc": "Nghiền đá và tăng 28% ATK đội."
    },
    {
      "id": "tho_huyen_vu_c3",
      "name": "Bá Vương Nghiền Đá",
      "manaCost": 9,
      "kind": "damage",
      "damageMult": 3.85,
      "healMult": 0,
      "fxId": "groundSlam",
      "fxPalette": "lava",
      "effect": {
        "kind": "shield",
        "target": "team",
        "value": 0.45,
        "turns": 2,
        "label": "Thánh Giáp"
      },
      "desc": "Tuyệt chiêu gây 385% ATK kèm hiệu ứng tối thượng!"
    }
  ],
  "kim_ho": [
    {
      "id": "kim_ho_c1",
      "name": "Tĩnh Điện",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.55,
      "healMult": 0,
      "fxId": "zapHit",
      "fxPalette": "volt",
      "desc": "Phóng tia sét kim loại. (155% ATK)"
    },
    {
      "id": "kim_ho_c2",
      "name": "Tia Tê Liệt",
      "manaCost": 5,
      "kind": "debuff",
      "damageMult": 1.65,
      "healMult": 0,
      "fxId": "zapHit",
      "fxPalette": "volt",
      "effect": {
        "kind": "atk_down",
        "target": "enemy",
        "value": 0.3,
        "turns": 2,
        "label": "Tê -30%"
      },
      "desc": "Gây ST và giảm 30% ATK quái."
    },
    {
      "id": "kim_ho_c3",
      "name": "Mưa Sao Bạch Kim",
      "manaCost": 8,
      "kind": "damage",
      "damageMult": 3.05,
      "healMult": 0,
      "fxId": "starFall",
      "fxPalette": "gold",
      "desc": "Tuyệt chiêu gây 305% ATK."
    }
  ],
  "kim_giap_tuong": [
    {
      "id": "kim_giap_tuong_c1",
      "name": "Phản Thiết",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.55,
      "healMult": 0,
      "fxId": "parry",
      "fxPalette": "metal",
      "desc": "Đánh kèm phản đòn sắc. (155% ATK)"
    },
    {
      "id": "kim_giap_tuong_c2",
      "name": "Khiên Bạch Kim",
      "manaCost": 5,
      "kind": "buff",
      "damageMult": 0,
      "healMult": 1,
      "fxId": "parry",
      "fxPalette": "metal",
      "effect": {
        "kind": "shield",
        "target": "team",
        "value": 0.4,
        "turns": 2,
        "label": "Khiên -40%"
      },
      "desc": "Tạo khiên giảm 40% ST và hồi HP."
    },
    {
      "id": "kim_giap_tuong_c3",
      "name": "Thiên Lôi Phạt",
      "manaCost": 8,
      "kind": "damage",
      "damageMult": 3.05,
      "healMult": 0,
      "fxId": "lightningStrike",
      "fxPalette": "volt",
      "desc": "Tuyệt chiêu gây 305% ATK."
    }
  ],
  "kim_kiet": [
    {
      "id": "kim_kiet_c1",
      "name": "Tia Kiếm",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.55,
      "healMult": 0,
      "fxId": "doubleSlash",
      "fxPalette": "metal",
      "desc": "Chém tia thép nhanh. (155% ATK)"
    },
    {
      "id": "kim_kiet_c2",
      "name": "Quang Kiếm Ấn",
      "manaCost": 5,
      "kind": "hybrid",
      "damageMult": 1.5,
      "healMult": 0,
      "fxId": "starFall",
      "fxPalette": "gold",
      "effect": {
        "kind": "atk_up",
        "target": "team",
        "value": 0.3,
        "turns": 2,
        "label": "ATK +30%"
      },
      "desc": "Đánh sáng và tăng 30% ATK đội."
    },
    {
      "id": "kim_kiet_c3",
      "name": "Thiên Lôi Phạt",
      "manaCost": 8,
      "kind": "damage",
      "damageMult": 3.05,
      "healMult": 0,
      "fxId": "lightningStrike",
      "fxPalette": "volt",
      "desc": "Tuyệt chiêu gây 305% ATK."
    }
  ],
  "moc_long": [
    {
      "id": "moc_long_c1",
      "name": "Nhựa Độc",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.55,
      "healMult": 0,
      "fxId": "acidSplash",
      "fxPalette": "poison",
      "desc": "Tạt nhựa cây cay. (155% ATK)"
    },
    {
      "id": "moc_long_c2",
      "name": "Dây Trói Rừng",
      "manaCost": 5,
      "kind": "debuff",
      "damageMult": 1.5,
      "healMult": 0,
      "fxId": "thorns",
      "fxPalette": "leaf",
      "effect": {
        "kind": "atk_down",
        "target": "enemy",
        "value": 0.28,
        "turns": 2,
        "label": "Trói -28%"
      },
      "desc": "Trói chân làm giảm 28% ATK quái."
    },
    {
      "id": "moc_long_c3",
      "name": "Phước Lành Đại Ngàn",
      "manaCost": 8,
      "kind": "heal",
      "damageMult": 1.1,
      "healMult": 2.2,
      "fxId": "healAoe",
      "fxPalette": "heal",
      "desc": "Hồi 220% ATK HP và gây 110% ATK sát thương."
    }
  ],
  "moc_chien_binh": [
    {
      "id": "moc_chien_binh_c1",
      "name": "Gai Phóng",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.55,
      "healMult": 0,
      "fxId": "thorns",
      "fxPalette": "leaf",
      "desc": "Phóng gai rừng nhanh. (155% ATK)"
    },
    {
      "id": "moc_chien_binh_c2",
      "name": "Sương Hồi Sinh",
      "manaCost": 5,
      "kind": "heal",
      "damageMult": 0,
      "healMult": 1.7,
      "fxId": "heal",
      "fxPalette": "heal",
      "effect": {
        "kind": "regen",
        "target": "team",
        "value": 0.65,
        "turns": 2,
        "label": "Hồi Phục"
      },
      "desc": "Hồi máu lớn và tự hồi thêm 2 lượt."
    },
    {
      "id": "moc_chien_binh_c3",
      "name": "Màn Độc Cổ Thụ",
      "manaCost": 8,
      "kind": "damage",
      "damageMult": 3.05,
      "healMult": 0,
      "fxId": "poisonCloud",
      "fxPalette": "poison",
      "desc": "Tuyệt chiêu gây 305% ATK."
    }
  ],
  "moc_diep": [
    {
      "id": "moc_diep_c1",
      "name": "Nhựa Độc",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.55,
      "healMult": 0,
      "fxId": "acidSplash",
      "fxPalette": "poison",
      "desc": "Tạt nhựa cây cay. (155% ATK)"
    },
    {
      "id": "moc_diep_c2",
      "name": "Sương Độc",
      "manaCost": 5,
      "kind": "debuff",
      "damageMult": 1.25,
      "healMult": 0,
      "fxId": "poisonCloud",
      "fxPalette": "poison",
      "effect": {
        "kind": "poison",
        "target": "enemy",
        "value": 0.7,
        "turns": 3,
        "label": "Độc 3L"
      },
      "desc": "Gây ST và Trúng Độc 3 lượt."
    },
    {
      "id": "moc_diep_c3",
      "name": "Phước Lành Đại Ngàn",
      "manaCost": 8,
      "kind": "heal",
      "damageMult": 1.1,
      "healMult": 2.2,
      "fxId": "healAoe",
      "fxPalette": "heal",
      "desc": "Hồi 220% ATK HP và gây 110% ATK sát thương."
    }
  ],
  "thuy_huyen": [
    {
      "id": "thuy_huyen_c1",
      "name": "Sóng Tạt",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.55,
      "healMult": 0,
      "fxId": "splash",
      "fxPalette": "water",
      "desc": "Tạt nước áp suất. (155% ATK)"
    },
    {
      "id": "thuy_huyen_c2",
      "name": "Suối Pha Lê",
      "manaCost": 5,
      "kind": "heal",
      "damageMult": 0,
      "healMult": 1.6,
      "fxId": "heal",
      "fxPalette": "water",
      "effect": {
        "kind": "regen",
        "target": "team",
        "value": 0.6,
        "turns": 2,
        "label": "Thủy Hồi"
      },
      "desc": "Hồi máu dịu mát + Hồi Phục 2 lượt."
    },
    {
      "id": "thuy_huyen_c3",
      "name": "Sóng Thần Cuộn",
      "manaCost": 8,
      "kind": "damage",
      "damageMult": 3.05,
      "healMult": 0,
      "fxId": "waveCrash",
      "fxPalette": "water",
      "desc": "Tuyệt chiêu gây 305% ATK."
    }
  ],
  "thuy_bach_tuoc": [
    {
      "id": "thuy_bach_tuoc_c1",
      "name": "Tuyết Rơi",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.55,
      "healMult": 0,
      "fxId": "snowflakeBurst",
      "fxPalette": "ice",
      "desc": "Nổ hoa tuyết lạnh. (155% ATK)"
    },
    {
      "id": "thuy_bach_tuoc_c2",
      "name": "Hàn Băng Trói",
      "manaCost": 5,
      "kind": "debuff",
      "damageMult": 1.55,
      "healMult": 0,
      "fxId": "frostNova",
      "fxPalette": "ice",
      "effect": {
        "kind": "freeze",
        "target": "enemy",
        "value": 1,
        "turns": 1,
        "label": "Đóng Băng"
      },
      "desc": "Đóng Băng khiến quái MẤT 1 lượt!"
    },
    {
      "id": "thuy_bach_tuoc_c3",
      "name": "Bão Băng Vĩnh Cửu",
      "manaCost": 8,
      "kind": "damage",
      "damageMult": 3.05,
      "healMult": 0,
      "fxId": "frostNova",
      "fxPalette": "ice",
      "desc": "Tuyệt chiêu gây 305% ATK."
    }
  ],
  "thuy_bang_hau": [
    {
      "id": "thuy_bang_hau_c1",
      "name": "Tuyết Rơi",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.55,
      "healMult": 0,
      "fxId": "snowflakeBurst",
      "fxPalette": "ice",
      "desc": "Nổ hoa tuyết lạnh. (155% ATK)"
    },
    {
      "id": "thuy_bang_hau_c2",
      "name": "Suối Pha Lê",
      "manaCost": 5,
      "kind": "heal",
      "damageMult": 0,
      "healMult": 1.6,
      "fxId": "heal",
      "fxPalette": "water",
      "effect": {
        "kind": "regen",
        "target": "team",
        "value": 0.6,
        "turns": 2,
        "label": "Thủy Hồi"
      },
      "desc": "Hồi máu dịu mát + Hồi Phục 2 lượt."
    },
    {
      "id": "thuy_bang_hau_c3",
      "name": "Bão Băng Vĩnh Cửu",
      "manaCost": 8,
      "kind": "damage",
      "damageMult": 3.05,
      "healMult": 0,
      "fxId": "frostNova",
      "fxPalette": "ice",
      "desc": "Tuyệt chiêu gây 305% ATK."
    }
  ],
  "hoa_kiem_si": [
    {
      "id": "hoa_kiem_si_c1",
      "name": "Ấn Lửa",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.55,
      "healMult": 0,
      "fxId": "hexSigil",
      "fxPalette": "fire",
      "desc": "Khắc hỏa ấn nhanh. (155% ATK)"
    },
    {
      "id": "hoa_kiem_si_c2",
      "name": "Hắc Hỏa Xoáy",
      "manaCost": 5,
      "kind": "debuff",
      "damageMult": 1.7,
      "healMult": 0,
      "fxId": "blackHole",
      "fxPalette": "shadow",
      "effect": {
        "kind": "atk_down",
        "target": "enemy",
        "value": 0.32,
        "turns": 2,
        "label": "Hút -32%"
      },
      "desc": "Hút suy yếu 32% ATK quái."
    },
    {
      "id": "hoa_kiem_si_c3",
      "name": "Cột Lửa Địa Ngục",
      "manaCost": 8,
      "kind": "damage",
      "damageMult": 3.05,
      "healMult": 0,
      "fxId": "flamePillar",
      "fxPalette": "lava",
      "desc": "Tuyệt chiêu gây 305% ATK."
    }
  ],
  "hoa_bo_cap": [
    {
      "id": "hoa_bo_cap_c1",
      "name": "Đốm Nổ",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.55,
      "healMult": 0,
      "fxId": "smallExplosion",
      "fxPalette": "fire",
      "desc": "Nổ lửa nhanh. (155% ATK)"
    },
    {
      "id": "hoa_bo_cap_c2",
      "name": "Lửa Thiêu Đốt",
      "manaCost": 5,
      "kind": "debuff",
      "damageMult": 1.55,
      "healMult": 0,
      "fxId": "flamePillar",
      "fxPalette": "fire",
      "effect": {
        "kind": "burn",
        "target": "enemy",
        "value": 0.8,
        "turns": 3,
        "label": "Đốt 3L"
      },
      "desc": "Gây ST và Thiêu Đốt 3 lượt."
    },
    {
      "id": "hoa_bo_cap_c3",
      "name": "Thiên Thạch Viêm",
      "manaCost": 8,
      "kind": "damage",
      "damageMult": 3.05,
      "healMult": 0,
      "fxId": "meteor",
      "fxPalette": "fire",
      "desc": "Tuyệt chiêu gây 305% ATK."
    }
  ],
  "hoa_te_giac": [
    {
      "id": "hoa_te_giac_c1",
      "name": "Đốm Nổ",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.55,
      "healMult": 0,
      "fxId": "smallExplosion",
      "fxPalette": "fire",
      "desc": "Nổ lửa nhanh. (155% ATK)"
    },
    {
      "id": "hoa_te_giac_c2",
      "name": "Kích Hỏa Trận",
      "manaCost": 5,
      "kind": "buff",
      "damageMult": 1.25,
      "healMult": 0,
      "fxId": "magicCircle",
      "fxPalette": "fire",
      "effect": {
        "kind": "atk_up",
        "target": "team",
        "value": 0.35,
        "turns": 2,
        "label": "ATK +35%"
      },
      "desc": "Đánh kèm tăng 35% ATK đội (2 lượt)."
    },
    {
      "id": "hoa_te_giac_c3",
      "name": "Cột Lửa Địa Ngục",
      "manaCost": 8,
      "kind": "damage",
      "damageMult": 3.05,
      "healMult": 0,
      "fxId": "flamePillar",
      "fxPalette": "lava",
      "desc": "Tuyệt chiêu gây 305% ATK."
    }
  ],
  "tho_su_tu": [
    {
      "id": "tho_su_tu_c1",
      "name": "Dậm Nền",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.55,
      "healMult": 0,
      "fxId": "groundSlam",
      "fxPalette": "earth",
      "desc": "Rung đất gây ST. (155% ATK)"
    },
    {
      "id": "tho_su_tu_c2",
      "name": "Thành Đá Cổ",
      "manaCost": 5,
      "kind": "buff",
      "damageMult": 0,
      "healMult": 1.25,
      "fxId": "magicCircle",
      "fxPalette": "earth",
      "effect": {
        "kind": "shield",
        "target": "team",
        "value": 0.45,
        "turns": 2,
        "label": "Khiên -45%"
      },
      "desc": "Hồi HP và tạo Khiên giảm 45% ST."
    },
    {
      "id": "tho_su_tu_c3",
      "name": "Bá Vương Nghiền Đá",
      "manaCost": 8,
      "kind": "damage",
      "damageMult": 3.05,
      "healMult": 0,
      "fxId": "groundSlam",
      "fxPalette": "lava",
      "desc": "Tuyệt chiêu gây 305% ATK."
    }
  ],
  "tho_ma_thuat": [
    {
      "id": "tho_ma_thuat_c1",
      "name": "Mũi Đá",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.55,
      "healMult": 0,
      "fxId": "earthSpike",
      "fxPalette": "earth",
      "desc": "Trồi mũi nham sắc. (155% ATK)"
    },
    {
      "id": "tho_ma_thuat_c2",
      "name": "Rung Chấn Mạnh",
      "manaCost": 5,
      "kind": "debuff",
      "damageMult": 1.6,
      "healMult": 0,
      "fxId": "groundSlam",
      "fxPalette": "earth",
      "effect": {
        "kind": "atk_down",
        "target": "enemy",
        "value": 0.32,
        "turns": 2,
        "label": "Choáng -32%"
      },
      "desc": "Làm choáng giảm 32% ATK quái."
    },
    {
      "id": "tho_ma_thuat_c3",
      "name": "Địa Chấn Tối Thượng",
      "manaCost": 8,
      "kind": "damage",
      "damageMult": 3.05,
      "healMult": 0,
      "fxId": "quake",
      "fxPalette": "earth",
      "desc": "Tuyệt chiêu gây 305% ATK."
    }
  ],
  "tho_chim_da": [
    {
      "id": "tho_chim_da_c1",
      "name": "Mũi Đá",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.55,
      "healMult": 0,
      "fxId": "earthSpike",
      "fxPalette": "earth",
      "desc": "Trồi mũi nham sắc. (155% ATK)"
    },
    {
      "id": "tho_chim_da_c2",
      "name": "Trọng Lực Trận",
      "manaCost": 5,
      "kind": "hybrid",
      "damageMult": 1.45,
      "healMult": 0,
      "fxId": "boulder",
      "fxPalette": "dust",
      "effect": {
        "kind": "atk_up",
        "target": "team",
        "value": 0.28,
        "turns": 2,
        "label": "ATK +28%"
      },
      "desc": "Nghiền đá và tăng 28% ATK đội."
    },
    {
      "id": "tho_chim_da_c3",
      "name": "Thiên Nham Gai",
      "manaCost": 8,
      "kind": "damage",
      "damageMult": 3.05,
      "healMult": 0,
      "fxId": "earthSpike",
      "fxPalette": "earth",
      "desc": "Tuyệt chiêu gây 305% ATK."
    }
  ],
  "kim_kiem_nho": [
    {
      "id": "kim_kiem_nho_c1",
      "name": "Tĩnh Điện",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.4,
      "healMult": 0,
      "fxId": "zapHit",
      "fxPalette": "volt",
      "desc": "Phóng tia sét kim loại. (140% ATK)"
    },
    {
      "id": "kim_kiem_nho_c2",
      "name": "Quang Kiếm Ấn",
      "manaCost": 5,
      "kind": "hybrid",
      "damageMult": 1.5,
      "healMult": 0,
      "fxId": "starFall",
      "fxPalette": "gold",
      "effect": {
        "kind": "atk_up",
        "target": "team",
        "value": 0.3,
        "turns": 2,
        "label": "ATK +30%"
      },
      "desc": "Đánh sáng và tăng 30% ATK đội."
    },
    {
      "id": "kim_kiem_nho_c3",
      "name": "Thiên Lôi Phạt",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.5,
      "healMult": 0,
      "fxId": "lightningStrike",
      "fxPalette": "volt",
      "desc": "Tuyệt chiêu gây 250% ATK."
    }
  ],
  "kim_nhen": [
    {
      "id": "kim_nhen_c1",
      "name": "Phản Thiết",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.4,
      "healMult": 0,
      "fxId": "parry",
      "fxPalette": "metal",
      "desc": "Đánh kèm phản đòn sắc. (140% ATK)"
    },
    {
      "id": "kim_nhen_c2",
      "name": "Tia Tê Liệt",
      "manaCost": 5,
      "kind": "debuff",
      "damageMult": 1.65,
      "healMult": 0,
      "fxId": "zapHit",
      "fxPalette": "volt",
      "effect": {
        "kind": "atk_down",
        "target": "enemy",
        "value": 0.3,
        "turns": 2,
        "label": "Tê -30%"
      },
      "desc": "Gây ST và giảm 30% ATK quái."
    },
    {
      "id": "kim_nhen_c3",
      "name": "Mưa Sao Bạch Kim",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.5,
      "healMult": 0,
      "fxId": "starFall",
      "fxPalette": "gold",
      "desc": "Tuyệt chiêu gây 250% ATK."
    }
  ],
  "kim_slime": [
    {
      "id": "kim_slime_c1",
      "name": "Tĩnh Điện",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.4,
      "healMult": 0,
      "fxId": "zapHit",
      "fxPalette": "volt",
      "desc": "Phóng tia sét kim loại. (140% ATK)"
    },
    {
      "id": "kim_slime_c2",
      "name": "Tia Tê Liệt",
      "manaCost": 5,
      "kind": "debuff",
      "damageMult": 1.65,
      "healMult": 0,
      "fxId": "zapHit",
      "fxPalette": "volt",
      "effect": {
        "kind": "atk_down",
        "target": "enemy",
        "value": 0.3,
        "turns": 2,
        "label": "Tê -30%"
      },
      "desc": "Gây ST và giảm 30% ATK quái."
    },
    {
      "id": "kim_slime_c3",
      "name": "Kim Quang Trụ",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.5,
      "healMult": 0,
      "fxId": "holyPillar",
      "fxPalette": "gold",
      "desc": "Tuyệt chiêu gây 250% ATK."
    }
  ],
  "kim_bo_hung": [
    {
      "id": "kim_bo_hung_c1",
      "name": "Phản Thiết",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.4,
      "healMult": 0,
      "fxId": "parry",
      "fxPalette": "metal",
      "desc": "Đánh kèm phản đòn sắc. (140% ATK)"
    },
    {
      "id": "kim_bo_hung_c2",
      "name": "Khiên Bạch Kim",
      "manaCost": 5,
      "kind": "buff",
      "damageMult": 0,
      "healMult": 1,
      "fxId": "parry",
      "fxPalette": "metal",
      "effect": {
        "kind": "shield",
        "target": "team",
        "value": 0.4,
        "turns": 2,
        "label": "Khiên -40%"
      },
      "desc": "Tạo khiên giảm 40% ST và hồi HP."
    },
    {
      "id": "kim_bo_hung_c3",
      "name": "Kim Quang Trụ",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.5,
      "healMult": 0,
      "fxId": "holyPillar",
      "fxPalette": "gold",
      "desc": "Tuyệt chiêu gây 250% ATK."
    }
  ],
  "moc_sau": [
    {
      "id": "moc_sau_c1",
      "name": "Roi Dây Gai",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.4,
      "healMult": 0,
      "fxId": "vineWhip",
      "fxPalette": "leaf",
      "desc": "Quất dây leo sắc. (140% ATK)"
    },
    {
      "id": "moc_sau_c2",
      "name": "Sương Độc",
      "manaCost": 5,
      "kind": "debuff",
      "damageMult": 1.25,
      "healMult": 0,
      "fxId": "poisonCloud",
      "fxPalette": "poison",
      "effect": {
        "kind": "poison",
        "target": "enemy",
        "value": 0.7,
        "turns": 3,
        "label": "Độc 3L"
      },
      "desc": "Gây ST và Trúng Độc 3 lượt."
    },
    {
      "id": "moc_sau_c3",
      "name": "Bão Bào Tử",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.5,
      "healMult": 0,
      "fxId": "leafStorm",
      "fxPalette": "leaf",
      "desc": "Tuyệt chiêu gây 250% ATK."
    }
  ],
  "moc_ong": [
    {
      "id": "moc_ong_c1",
      "name": "Gai Phóng",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.4,
      "healMult": 0,
      "fxId": "thorns",
      "fxPalette": "leaf",
      "desc": "Phóng gai rừng nhanh. (140% ATK)"
    },
    {
      "id": "moc_ong_c2",
      "name": "Sương Độc",
      "manaCost": 5,
      "kind": "debuff",
      "damageMult": 1.25,
      "healMult": 0,
      "fxId": "poisonCloud",
      "fxPalette": "poison",
      "effect": {
        "kind": "poison",
        "target": "enemy",
        "value": 0.7,
        "turns": 3,
        "label": "Độc 3L"
      },
      "desc": "Gây ST và Trúng Độc 3 lượt."
    },
    {
      "id": "moc_ong_c3",
      "name": "Bão Bào Tử",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.5,
      "healMult": 0,
      "fxId": "leafStorm",
      "fxPalette": "leaf",
      "desc": "Tuyệt chiêu gây 250% ATK."
    }
  ],
  "moc_rua": [
    {
      "id": "moc_rua_c1",
      "name": "Nhựa Độc",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.4,
      "healMult": 0,
      "fxId": "acidSplash",
      "fxPalette": "poison",
      "desc": "Tạt nhựa cây cay. (140% ATK)"
    },
    {
      "id": "moc_rua_c2",
      "name": "Sương Độc",
      "manaCost": 5,
      "kind": "debuff",
      "damageMult": 1.25,
      "healMult": 0,
      "fxId": "poisonCloud",
      "fxPalette": "poison",
      "effect": {
        "kind": "poison",
        "target": "enemy",
        "value": 0.7,
        "turns": 3,
        "label": "Độc 3L"
      },
      "desc": "Gây ST và Trúng Độc 3 lượt."
    },
    {
      "id": "moc_rua_c3",
      "name": "Bão Bào Tử",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.5,
      "healMult": 0,
      "fxId": "leafStorm",
      "fxPalette": "leaf",
      "desc": "Tuyệt chiêu gây 250% ATK."
    }
  ],
  "moc_ran": [
    {
      "id": "moc_ran_c1",
      "name": "Roi Dây Gai",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.4,
      "healMult": 0,
      "fxId": "vineWhip",
      "fxPalette": "leaf",
      "desc": "Quất dây leo sắc. (140% ATK)"
    },
    {
      "id": "moc_ran_c2",
      "name": "Sương Hồi Sinh",
      "manaCost": 5,
      "kind": "heal",
      "damageMult": 0,
      "healMult": 1.7,
      "fxId": "heal",
      "fxPalette": "heal",
      "effect": {
        "kind": "regen",
        "target": "team",
        "value": 0.65,
        "turns": 2,
        "label": "Hồi Phục"
      },
      "desc": "Hồi máu lớn và tự hồi thêm 2 lượt."
    },
    {
      "id": "moc_ran_c3",
      "name": "Phước Lành Đại Ngàn",
      "manaCost": 7,
      "kind": "heal",
      "damageMult": 1.1,
      "healMult": 2.2,
      "fxId": "healAoe",
      "fxPalette": "heal",
      "desc": "Hồi 220% ATK HP và gây 110% ATK sát thương."
    }
  ],
  "thuy_cua": [
    {
      "id": "thuy_cua_c1",
      "name": "Sóng Tạt",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.4,
      "healMult": 0,
      "fxId": "splash",
      "fxPalette": "water",
      "desc": "Tạt nước áp suất. (140% ATK)"
    },
    {
      "id": "thuy_cua_c2",
      "name": "Suối Pha Lê",
      "manaCost": 5,
      "kind": "heal",
      "damageMult": 0,
      "healMult": 1.6,
      "fxId": "heal",
      "fxPalette": "water",
      "effect": {
        "kind": "regen",
        "target": "team",
        "value": 0.6,
        "turns": 2,
        "label": "Thủy Hồi"
      },
      "desc": "Hồi máu dịu mát + Hồi Phục 2 lượt."
    },
    {
      "id": "thuy_cua_c3",
      "name": "Hải Trụ Phun Trào",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.5,
      "healMult": 0,
      "fxId": "geyser",
      "fxPalette": "water",
      "desc": "Tuyệt chiêu gây 250% ATK."
    }
  ],
  "thuy_ech": [
    {
      "id": "thuy_ech_c1",
      "name": "Sóng Tạt",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.4,
      "healMult": 0,
      "fxId": "splash",
      "fxPalette": "water",
      "desc": "Tạt nước áp suất. (140% ATK)"
    },
    {
      "id": "thuy_ech_c2",
      "name": "Suối Pha Lê",
      "manaCost": 5,
      "kind": "heal",
      "damageMult": 0,
      "healMult": 1.6,
      "fxId": "heal",
      "fxPalette": "water",
      "effect": {
        "kind": "regen",
        "target": "team",
        "value": 0.6,
        "turns": 2,
        "label": "Thủy Hồi"
      },
      "desc": "Hồi máu dịu mát + Hồi Phục 2 lượt."
    },
    {
      "id": "thuy_ech_c3",
      "name": "Bão Băng Vĩnh Cửu",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.5,
      "healMult": 0,
      "fxId": "frostNova",
      "fxPalette": "ice",
      "desc": "Tuyệt chiêu gây 250% ATK."
    }
  ],
  "thuy_chim_canh_cut": [
    {
      "id": "thuy_chim_canh_cut_c1",
      "name": "Mảnh Băng",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.4,
      "healMult": 0,
      "fxId": "iceShatter",
      "fxPalette": "ice",
      "desc": "Phá băng gây ST. (140% ATK)"
    },
    {
      "id": "thuy_chim_canh_cut_c2",
      "name": "Sương Giá",
      "manaCost": 5,
      "kind": "debuff",
      "damageMult": 1.5,
      "healMult": 0,
      "fxId": "snowflakeBurst",
      "fxPalette": "ice",
      "effect": {
        "kind": "atk_down",
        "target": "enemy",
        "value": 0.3,
        "turns": 2,
        "label": "Lạnh -30%"
      },
      "desc": "Giảm 30% ATK quái trong 2 lượt."
    },
    {
      "id": "thuy_chim_canh_cut_c3",
      "name": "Bão Băng Vĩnh Cửu",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.5,
      "healMult": 0,
      "fxId": "frostNova",
      "fxPalette": "ice",
      "desc": "Tuyệt chiêu gây 250% ATK."
    }
  ],
  "thuy_ca_map": [
    {
      "id": "thuy_ca_map_c1",
      "name": "Sóng Tạt",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.4,
      "healMult": 0,
      "fxId": "splash",
      "fxPalette": "water",
      "desc": "Tạt nước áp suất. (140% ATK)"
    },
    {
      "id": "thuy_ca_map_c2",
      "name": "Suối Pha Lê",
      "manaCost": 5,
      "kind": "heal",
      "damageMult": 0,
      "healMult": 1.6,
      "fxId": "heal",
      "fxPalette": "water",
      "effect": {
        "kind": "regen",
        "target": "team",
        "value": 0.6,
        "turns": 2,
        "label": "Thủy Hồi"
      },
      "desc": "Hồi máu dịu mát + Hồi Phục 2 lượt."
    },
    {
      "id": "thuy_ca_map_c3",
      "name": "Bão Băng Vĩnh Cửu",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.5,
      "healMult": 0,
      "fxId": "frostNova",
      "fxPalette": "ice",
      "desc": "Tuyệt chiêu gây 250% ATK."
    }
  ],
  "hoa_doi": [
    {
      "id": "hoa_doi_c1",
      "name": "Tàn Tro Nổ",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.4,
      "healMult": 0,
      "fxId": "darkExplosion",
      "fxPalette": "fire",
      "desc": "Bùng hỏa đậm. (140% ATK)"
    },
    {
      "id": "hoa_doi_c2",
      "name": "Lửa Thiêu Đốt",
      "manaCost": 5,
      "kind": "debuff",
      "damageMult": 1.55,
      "healMult": 0,
      "fxId": "flamePillar",
      "fxPalette": "fire",
      "effect": {
        "kind": "burn",
        "target": "enemy",
        "value": 0.8,
        "turns": 3,
        "label": "Đốt 3L"
      },
      "desc": "Gây ST và Thiêu Đốt 3 lượt."
    },
    {
      "id": "hoa_doi_c3",
      "name": "Thiên Thạch Viêm",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.5,
      "healMult": 0,
      "fxId": "meteor",
      "fxPalette": "fire",
      "desc": "Tuyệt chiêu gây 250% ATK."
    }
  ],
  "hoa_ky_nhong": [
    {
      "id": "hoa_ky_nhong_c1",
      "name": "Tàn Tro Nổ",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.4,
      "healMult": 0,
      "fxId": "darkExplosion",
      "fxPalette": "fire",
      "desc": "Bùng hỏa đậm. (140% ATK)"
    },
    {
      "id": "hoa_ky_nhong_c2",
      "name": "Lửa Thiêu Đốt",
      "manaCost": 5,
      "kind": "debuff",
      "damageMult": 1.55,
      "healMult": 0,
      "fxId": "flamePillar",
      "fxPalette": "fire",
      "effect": {
        "kind": "burn",
        "target": "enemy",
        "value": 0.8,
        "turns": 3,
        "label": "Đốt 3L"
      },
      "desc": "Gây ST và Thiêu Đốt 3 lượt."
    },
    {
      "id": "hoa_ky_nhong_c3",
      "name": "Đại Bộc Phá",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.5,
      "healMult": 0,
      "fxId": "fireworkBurst",
      "fxPalette": "fire",
      "desc": "Tuyệt chiêu gây 250% ATK."
    }
  ],
  "hoa_slime": [
    {
      "id": "hoa_slime_c1",
      "name": "Đốm Nổ",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.4,
      "healMult": 0,
      "fxId": "smallExplosion",
      "fxPalette": "fire",
      "desc": "Nổ lửa nhanh. (140% ATK)"
    },
    {
      "id": "hoa_slime_c2",
      "name": "Kích Hỏa Trận",
      "manaCost": 5,
      "kind": "buff",
      "damageMult": 1.25,
      "healMult": 0,
      "fxId": "magicCircle",
      "fxPalette": "fire",
      "effect": {
        "kind": "atk_up",
        "target": "team",
        "value": 0.35,
        "turns": 2,
        "label": "ATK +35%"
      },
      "desc": "Đánh kèm tăng 35% ATK đội (2 lượt)."
    },
    {
      "id": "hoa_slime_c3",
      "name": "Đại Bộc Phá",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.5,
      "healMult": 0,
      "fxId": "fireworkBurst",
      "fxPalette": "fire",
      "desc": "Tuyệt chiêu gây 250% ATK."
    }
  ],
  "hoa_khi": [
    {
      "id": "hoa_khi_c1",
      "name": "Đốm Nổ",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.4,
      "healMult": 0,
      "fxId": "smallExplosion",
      "fxPalette": "fire",
      "desc": "Nổ lửa nhanh. (140% ATK)"
    },
    {
      "id": "hoa_khi_c2",
      "name": "Hắc Hỏa Xoáy",
      "manaCost": 5,
      "kind": "debuff",
      "damageMult": 1.7,
      "healMult": 0,
      "fxId": "blackHole",
      "fxPalette": "shadow",
      "effect": {
        "kind": "atk_down",
        "target": "enemy",
        "value": 0.32,
        "turns": 2,
        "label": "Hút -32%"
      },
      "desc": "Hút suy yếu 32% ATK quái."
    },
    {
      "id": "hoa_khi_c3",
      "name": "Thiên Thạch Viêm",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.5,
      "healMult": 0,
      "fxId": "meteor",
      "fxPalette": "fire",
      "desc": "Tuyệt chiêu gây 250% ATK."
    }
  ],
  "tho_oc_sen": [
    {
      "id": "tho_oc_sen_c1",
      "name": "Dậm Nền",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.4,
      "healMult": 0,
      "fxId": "groundSlam",
      "fxPalette": "earth",
      "desc": "Rung đất gây ST. (140% ATK)"
    },
    {
      "id": "tho_oc_sen_c2",
      "name": "Thành Đá Cổ",
      "manaCost": 5,
      "kind": "buff",
      "damageMult": 0,
      "healMult": 1.25,
      "fxId": "magicCircle",
      "fxPalette": "earth",
      "effect": {
        "kind": "shield",
        "target": "team",
        "value": 0.45,
        "turns": 2,
        "label": "Khiên -45%"
      },
      "desc": "Hồi HP và tạo Khiên giảm 45% ST."
    },
    {
      "id": "tho_oc_sen_c3",
      "name": "Địa Chấn Tối Thượng",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.5,
      "healMult": 0,
      "fxId": "quake",
      "fxPalette": "earth",
      "desc": "Tuyệt chiêu gây 250% ATK."
    }
  ],
  "tho_chuot": [
    {
      "id": "tho_chuot_c1",
      "name": "Lăn Đá",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.4,
      "healMult": 0,
      "fxId": "boulder",
      "fxPalette": "earth",
      "desc": "Phóng tảng đá nhỏ. (140% ATK)"
    },
    {
      "id": "tho_chuot_c2",
      "name": "Thành Đá Cổ",
      "manaCost": 5,
      "kind": "buff",
      "damageMult": 0,
      "healMult": 1.25,
      "fxId": "magicCircle",
      "fxPalette": "earth",
      "effect": {
        "kind": "shield",
        "target": "team",
        "value": 0.45,
        "turns": 2,
        "label": "Khiên -45%"
      },
      "desc": "Hồi HP và tạo Khiên giảm 45% ST."
    },
    {
      "id": "tho_chuot_c3",
      "name": "Thiên Nham Gai",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.5,
      "healMult": 0,
      "fxId": "earthSpike",
      "fxPalette": "earth",
      "desc": "Tuyệt chiêu gây 250% ATK."
    }
  ],
  "tho_cu": [
    {
      "id": "tho_cu_c1",
      "name": "Dậm Nền",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.4,
      "healMult": 0,
      "fxId": "groundSlam",
      "fxPalette": "earth",
      "desc": "Rung đất gây ST. (140% ATK)"
    },
    {
      "id": "tho_cu_c2",
      "name": "Trọng Lực Trận",
      "manaCost": 5,
      "kind": "hybrid",
      "damageMult": 1.45,
      "healMult": 0,
      "fxId": "boulder",
      "fxPalette": "dust",
      "effect": {
        "kind": "atk_up",
        "target": "team",
        "value": 0.28,
        "turns": 2,
        "label": "ATK +28%"
      },
      "desc": "Nghiền đá và tăng 28% ATK đội."
    },
    {
      "id": "tho_cu_c3",
      "name": "Địa Chấn Tối Thượng",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.5,
      "healMult": 0,
      "fxId": "quake",
      "fxPalette": "earth",
      "desc": "Tuyệt chiêu gây 250% ATK."
    }
  ],
  "tho_ca_sau": [
    {
      "id": "tho_ca_sau_c1",
      "name": "Lăn Đá",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.4,
      "healMult": 0,
      "fxId": "boulder",
      "fxPalette": "earth",
      "desc": "Phóng tảng đá nhỏ. (140% ATK)"
    },
    {
      "id": "tho_ca_sau_c2",
      "name": "Rung Chấn Mạnh",
      "manaCost": 5,
      "kind": "debuff",
      "damageMult": 1.6,
      "healMult": 0,
      "fxId": "groundSlam",
      "fxPalette": "earth",
      "effect": {
        "kind": "atk_down",
        "target": "enemy",
        "value": 0.32,
        "turns": 2,
        "label": "Choáng -32%"
      },
      "desc": "Làm choáng giảm 32% ATK quái."
    },
    {
      "id": "tho_ca_sau_c3",
      "name": "Bá Vương Nghiền Đá",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.5,
      "healMult": 0,
      "fxId": "groundSlam",
      "fxPalette": "lava",
      "desc": "Tuyệt chiêu gây 250% ATK."
    }
  ],
  "kim_oc_vit": [
    {
      "id": "kim_oc_vit_c1",
      "name": "Tĩnh Điện",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.3,
      "healMult": 0,
      "fxId": "zapHit",
      "fxPalette": "volt",
      "desc": "Phóng tia sét kim loại. (130% ATK)"
    },
    {
      "id": "kim_oc_vit_c2",
      "name": "Quang Kiếm Ấn",
      "manaCost": 5,
      "kind": "hybrid",
      "damageMult": 1.5,
      "healMult": 0,
      "fxId": "starFall",
      "fxPalette": "gold",
      "effect": {
        "kind": "atk_up",
        "target": "team",
        "value": 0.3,
        "turns": 2,
        "label": "ATK +30%"
      },
      "desc": "Đánh sáng và tăng 30% ATK đội."
    },
    {
      "id": "kim_oc_vit_c3",
      "name": "Thiên Lôi Phạt",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.2,
      "healMult": 0,
      "fxId": "lightningStrike",
      "fxPalette": "volt",
      "desc": "Tuyệt chiêu gây 220% ATK."
    }
  ],
  "kim_chot": [
    {
      "id": "kim_chot_c1",
      "name": "Tĩnh Điện",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.3,
      "healMult": 0,
      "fxId": "zapHit",
      "fxPalette": "volt",
      "desc": "Phóng tia sét kim loại. (130% ATK)"
    },
    {
      "id": "kim_chot_c2",
      "name": "Tia Tê Liệt",
      "manaCost": 5,
      "kind": "debuff",
      "damageMult": 1.65,
      "healMult": 0,
      "fxId": "zapHit",
      "fxPalette": "volt",
      "effect": {
        "kind": "atk_down",
        "target": "enemy",
        "value": 0.3,
        "turns": 2,
        "label": "Tê -30%"
      },
      "desc": "Gây ST và giảm 30% ATK quái."
    },
    {
      "id": "kim_chot_c3",
      "name": "Mưa Sao Bạch Kim",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.2,
      "healMult": 0,
      "fxId": "starFall",
      "fxPalette": "gold",
      "desc": "Tuyệt chiêu gây 220% ATK."
    }
  ],
  "kim_se": [
    {
      "id": "kim_se_c1",
      "name": "Tĩnh Điện",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.3,
      "healMult": 0,
      "fxId": "zapHit",
      "fxPalette": "volt",
      "desc": "Phóng tia sét kim loại. (130% ATK)"
    },
    {
      "id": "kim_se_c2",
      "name": "Tia Tê Liệt",
      "manaCost": 5,
      "kind": "debuff",
      "damageMult": 1.65,
      "healMult": 0,
      "fxId": "zapHit",
      "fxPalette": "volt",
      "effect": {
        "kind": "atk_down",
        "target": "enemy",
        "value": 0.3,
        "turns": 2,
        "label": "Tê -30%"
      },
      "desc": "Gây ST và giảm 30% ATK quái."
    },
    {
      "id": "kim_se_c3",
      "name": "Mưa Sao Bạch Kim",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.2,
      "healMult": 0,
      "fxId": "starFall",
      "fxPalette": "gold",
      "desc": "Tuyệt chiêu gây 220% ATK."
    }
  ],
  "kim_cao_con": [
    {
      "id": "kim_cao_con_c1",
      "name": "Phản Thiết",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.3,
      "healMult": 0,
      "fxId": "parry",
      "fxPalette": "metal",
      "desc": "Đánh kèm phản đòn sắc. (130% ATK)"
    },
    {
      "id": "kim_cao_con_c2",
      "name": "Khiên Bạch Kim",
      "manaCost": 5,
      "kind": "buff",
      "damageMult": 0,
      "healMult": 1,
      "fxId": "parry",
      "fxPalette": "metal",
      "effect": {
        "kind": "shield",
        "target": "team",
        "value": 0.4,
        "turns": 2,
        "label": "Khiên -40%"
      },
      "desc": "Tạo khiên giảm 40% ST và hồi HP."
    },
    {
      "id": "kim_cao_con_c3",
      "name": "Kim Quang Trụ",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.2,
      "healMult": 0,
      "fxId": "holyPillar",
      "fxPalette": "gold",
      "desc": "Tuyệt chiêu gây 220% ATK."
    }
  ],
  "kim_cuc": [
    {
      "id": "kim_cuc_c1",
      "name": "Phản Thiết",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.3,
      "healMult": 0,
      "fxId": "parry",
      "fxPalette": "metal",
      "desc": "Đánh kèm phản đòn sắc. (130% ATK)"
    },
    {
      "id": "kim_cuc_c2",
      "name": "Tia Tê Liệt",
      "manaCost": 5,
      "kind": "debuff",
      "damageMult": 1.65,
      "healMult": 0,
      "fxId": "zapHit",
      "fxPalette": "volt",
      "effect": {
        "kind": "atk_down",
        "target": "enemy",
        "value": 0.3,
        "turns": 2,
        "label": "Tê -30%"
      },
      "desc": "Gây ST và giảm 30% ATK quái."
    },
    {
      "id": "kim_cuc_c3",
      "name": "Mưa Sao Bạch Kim",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.2,
      "healMult": 0,
      "fxId": "starFall",
      "fxPalette": "gold",
      "desc": "Tuyệt chiêu gây 220% ATK."
    }
  ],
  "kim_trung": [
    {
      "id": "kim_trung_c1",
      "name": "Phản Thiết",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.3,
      "healMult": 0,
      "fxId": "parry",
      "fxPalette": "metal",
      "desc": "Đánh kèm phản đòn sắc. (130% ATK)"
    },
    {
      "id": "kim_trung_c2",
      "name": "Quang Kiếm Ấn",
      "manaCost": 5,
      "kind": "hybrid",
      "damageMult": 1.5,
      "healMult": 0,
      "fxId": "starFall",
      "fxPalette": "gold",
      "effect": {
        "kind": "atk_up",
        "target": "team",
        "value": 0.3,
        "turns": 2,
        "label": "ATK +30%"
      },
      "desc": "Đánh sáng và tăng 30% ATK đội."
    },
    {
      "id": "kim_trung_c3",
      "name": "Mưa Sao Bạch Kim",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.2,
      "healMult": 0,
      "fxId": "starFall",
      "fxPalette": "gold",
      "desc": "Tuyệt chiêu gây 220% ATK."
    }
  ],
  "moc_nam": [
    {
      "id": "moc_nam_c1",
      "name": "Roi Dây Gai",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.3,
      "healMult": 0,
      "fxId": "vineWhip",
      "fxPalette": "leaf",
      "desc": "Quất dây leo sắc. (130% ATK)"
    },
    {
      "id": "moc_nam_c2",
      "name": "Sương Hồi Sinh",
      "manaCost": 5,
      "kind": "heal",
      "damageMult": 0,
      "healMult": 1.7,
      "fxId": "heal",
      "fxPalette": "heal",
      "effect": {
        "kind": "regen",
        "target": "team",
        "value": 0.65,
        "turns": 2,
        "label": "Hồi Phục"
      },
      "desc": "Hồi máu lớn và tự hồi thêm 2 lượt."
    },
    {
      "id": "moc_nam_c3",
      "name": "Bão Bào Tử",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.2,
      "healMult": 0,
      "fxId": "leafStorm",
      "fxPalette": "leaf",
      "desc": "Tuyệt chiêu gây 220% ATK."
    }
  ],
  "moc_la": [
    {
      "id": "moc_la_c1",
      "name": "Roi Dây Gai",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.3,
      "healMult": 0,
      "fxId": "vineWhip",
      "fxPalette": "leaf",
      "desc": "Quất dây leo sắc. (130% ATK)"
    },
    {
      "id": "moc_la_c2",
      "name": "Sương Độc",
      "manaCost": 5,
      "kind": "debuff",
      "damageMult": 1.25,
      "healMult": 0,
      "fxId": "poisonCloud",
      "fxPalette": "poison",
      "effect": {
        "kind": "poison",
        "target": "enemy",
        "value": 0.7,
        "turns": 3,
        "label": "Độc 3L"
      },
      "desc": "Gây ST và Trúng Độc 3 lượt."
    },
    {
      "id": "moc_la_c3",
      "name": "Bão Bào Tử",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.2,
      "healMult": 0,
      "fxId": "leafStorm",
      "fxPalette": "leaf",
      "desc": "Tuyệt chiêu gây 220% ATK."
    }
  ],
  "moc_co_nho": [
    {
      "id": "moc_co_nho_c1",
      "name": "Roi Dây Gai",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.3,
      "healMult": 0,
      "fxId": "vineWhip",
      "fxPalette": "leaf",
      "desc": "Quất dây leo sắc. (130% ATK)"
    },
    {
      "id": "moc_co_nho_c2",
      "name": "Sương Hồi Sinh",
      "manaCost": 5,
      "kind": "heal",
      "damageMult": 0,
      "healMult": 1.7,
      "fxId": "heal",
      "fxPalette": "heal",
      "effect": {
        "kind": "regen",
        "target": "team",
        "value": 0.65,
        "turns": 2,
        "label": "Hồi Phục"
      },
      "desc": "Hồi máu lớn và tự hồi thêm 2 lượt."
    },
    {
      "id": "moc_co_nho_c3",
      "name": "Bão Bào Tử",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.2,
      "healMult": 0,
      "fxId": "leafStorm",
      "fxPalette": "leaf",
      "desc": "Tuyệt chiêu gây 220% ATK."
    }
  ],
  "moc_hat_de": [
    {
      "id": "moc_hat_de_c1",
      "name": "Nhựa Độc",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.3,
      "healMult": 0,
      "fxId": "acidSplash",
      "fxPalette": "poison",
      "desc": "Tạt nhựa cây cay. (130% ATK)"
    },
    {
      "id": "moc_hat_de_c2",
      "name": "Sương Độc",
      "manaCost": 5,
      "kind": "debuff",
      "damageMult": 1.25,
      "healMult": 0,
      "fxId": "poisonCloud",
      "fxPalette": "poison",
      "effect": {
        "kind": "poison",
        "target": "enemy",
        "value": 0.7,
        "turns": 3,
        "label": "Độc 3L"
      },
      "desc": "Gây ST và Trúng Độc 3 lượt."
    },
    {
      "id": "moc_hat_de_c3",
      "name": "Phước Lành Đại Ngàn",
      "manaCost": 7,
      "kind": "heal",
      "damageMult": 1.1,
      "healMult": 2.2,
      "fxId": "healAoe",
      "fxPalette": "heal",
      "desc": "Hồi 220% ATK HP và gây 110% ATK sát thương."
    }
  ],
  "moc_bo_que": [
    {
      "id": "moc_bo_que_c1",
      "name": "Nhựa Độc",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.3,
      "healMult": 0,
      "fxId": "acidSplash",
      "fxPalette": "poison",
      "desc": "Tạt nhựa cây cay. (130% ATK)"
    },
    {
      "id": "moc_bo_que_c2",
      "name": "Sương Độc",
      "manaCost": 5,
      "kind": "debuff",
      "damageMult": 1.25,
      "healMult": 0,
      "fxId": "poisonCloud",
      "fxPalette": "poison",
      "effect": {
        "kind": "poison",
        "target": "enemy",
        "value": 0.7,
        "turns": 3,
        "label": "Độc 3L"
      },
      "desc": "Gây ST và Trúng Độc 3 lượt."
    },
    {
      "id": "moc_bo_que_c3",
      "name": "Màn Độc Cổ Thụ",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.2,
      "healMult": 0,
      "fxId": "poisonCloud",
      "fxPalette": "poison",
      "desc": "Tuyệt chiêu gây 220% ATK."
    }
  ],
  "moc_ech_co": [
    {
      "id": "moc_ech_co_c1",
      "name": "Roi Dây Gai",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.3,
      "healMult": 0,
      "fxId": "vineWhip",
      "fxPalette": "leaf",
      "desc": "Quất dây leo sắc. (130% ATK)"
    },
    {
      "id": "moc_ech_co_c2",
      "name": "Sương Độc",
      "manaCost": 5,
      "kind": "debuff",
      "damageMult": 1.25,
      "healMult": 0,
      "fxId": "poisonCloud",
      "fxPalette": "poison",
      "effect": {
        "kind": "poison",
        "target": "enemy",
        "value": 0.7,
        "turns": 3,
        "label": "Độc 3L"
      },
      "desc": "Gây ST và Trúng Độc 3 lượt."
    },
    {
      "id": "moc_ech_co_c3",
      "name": "Phước Lành Đại Ngàn",
      "manaCost": 7,
      "kind": "heal",
      "damageMult": 1.1,
      "healMult": 2.2,
      "fxId": "healAoe",
      "fxPalette": "heal",
      "desc": "Hồi 220% ATK HP và gây 110% ATK sát thương."
    }
  ],
  "thuy_giot": [
    {
      "id": "thuy_giot_c1",
      "name": "Sóng Tạt",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.3,
      "healMult": 0,
      "fxId": "splash",
      "fxPalette": "water",
      "desc": "Tạt nước áp suất. (130% ATK)"
    },
    {
      "id": "thuy_giot_c2",
      "name": "Suối Pha Lê",
      "manaCost": 5,
      "kind": "heal",
      "damageMult": 0,
      "healMult": 1.6,
      "fxId": "heal",
      "fxPalette": "water",
      "effect": {
        "kind": "regen",
        "target": "team",
        "value": 0.6,
        "turns": 2,
        "label": "Thủy Hồi"
      },
      "desc": "Hồi máu dịu mát + Hồi Phục 2 lượt."
    },
    {
      "id": "thuy_giot_c3",
      "name": "Sóng Thần Cuộn",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.2,
      "healMult": 0,
      "fxId": "waveCrash",
      "fxPalette": "water",
      "desc": "Tuyệt chiêu gây 220% ATK."
    }
  ],
  "thuy_ca_vang": [
    {
      "id": "thuy_ca_vang_c1",
      "name": "Mảnh Băng",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.3,
      "healMult": 0,
      "fxId": "iceShatter",
      "fxPalette": "ice",
      "desc": "Phá băng gây ST. (130% ATK)"
    },
    {
      "id": "thuy_ca_vang_c2",
      "name": "Hàn Băng Trói",
      "manaCost": 5,
      "kind": "debuff",
      "damageMult": 1.55,
      "healMult": 0,
      "fxId": "frostNova",
      "fxPalette": "ice",
      "effect": {
        "kind": "freeze",
        "target": "enemy",
        "value": 1,
        "turns": 1,
        "label": "Đóng Băng"
      },
      "desc": "Đóng Băng khiến quái MẤT 1 lượt!"
    },
    {
      "id": "thuy_ca_vang_c3",
      "name": "Sóng Thần Cuộn",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.2,
      "healMult": 0,
      "fxId": "waveCrash",
      "fxPalette": "water",
      "desc": "Tuyệt chiêu gây 220% ATK."
    }
  ],
  "thuy_so": [
    {
      "id": "thuy_so_c1",
      "name": "Tuyết Rơi",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.3,
      "healMult": 0,
      "fxId": "snowflakeBurst",
      "fxPalette": "ice",
      "desc": "Nổ hoa tuyết lạnh. (130% ATK)"
    },
    {
      "id": "thuy_so_c2",
      "name": "Hàn Băng Trói",
      "manaCost": 5,
      "kind": "debuff",
      "damageMult": 1.55,
      "healMult": 0,
      "fxId": "frostNova",
      "fxPalette": "ice",
      "effect": {
        "kind": "freeze",
        "target": "enemy",
        "value": 1,
        "turns": 1,
        "label": "Đóng Băng"
      },
      "desc": "Đóng Băng khiến quái MẤT 1 lượt!"
    },
    {
      "id": "thuy_so_c3",
      "name": "Hải Trụ Phun Trào",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.2,
      "healMult": 0,
      "fxId": "geyser",
      "fxPalette": "water",
      "desc": "Tuyệt chiêu gây 220% ATK."
    }
  ],
  "thuy_su": [
    {
      "id": "thuy_su_c1",
      "name": "Sóng Tạt",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.3,
      "healMult": 0,
      "fxId": "splash",
      "fxPalette": "water",
      "desc": "Tạt nước áp suất. (130% ATK)"
    },
    {
      "id": "thuy_su_c2",
      "name": "Suối Pha Lê",
      "manaCost": 5,
      "kind": "heal",
      "damageMult": 0,
      "healMult": 1.6,
      "fxId": "heal",
      "fxPalette": "water",
      "effect": {
        "kind": "regen",
        "target": "team",
        "value": 0.6,
        "turns": 2,
        "label": "Thủy Hồi"
      },
      "desc": "Hồi máu dịu mát + Hồi Phục 2 lượt."
    },
    {
      "id": "thuy_su_c3",
      "name": "Sóng Thần Cuộn",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.2,
      "healMult": 0,
      "fxId": "waveCrash",
      "fxPalette": "water",
      "desc": "Tuyệt chiêu gây 220% ATK."
    }
  ],
  "thuy_vit": [
    {
      "id": "thuy_vit_c1",
      "name": "Sóng Tạt",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.3,
      "healMult": 0,
      "fxId": "splash",
      "fxPalette": "water",
      "desc": "Tạt nước áp suất. (130% ATK)"
    },
    {
      "id": "thuy_vit_c2",
      "name": "Suối Pha Lê",
      "manaCost": 5,
      "kind": "heal",
      "damageMult": 0,
      "healMult": 1.6,
      "fxId": "heal",
      "fxPalette": "water",
      "effect": {
        "kind": "regen",
        "target": "team",
        "value": 0.6,
        "turns": 2,
        "label": "Thủy Hồi"
      },
      "desc": "Hồi máu dịu mát + Hồi Phục 2 lượt."
    },
    {
      "id": "thuy_vit_c3",
      "name": "Hải Trụ Phun Trào",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.2,
      "healMult": 0,
      "fxId": "geyser",
      "fxPalette": "water",
      "desc": "Tuyệt chiêu gây 220% ATK."
    }
  ],
  "thuy_tuyet": [
    {
      "id": "thuy_tuyet_c1",
      "name": "Tuyết Rơi",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.3,
      "healMult": 0,
      "fxId": "snowflakeBurst",
      "fxPalette": "ice",
      "desc": "Nổ hoa tuyết lạnh. (130% ATK)"
    },
    {
      "id": "thuy_tuyet_c2",
      "name": "Sương Giá",
      "manaCost": 5,
      "kind": "debuff",
      "damageMult": 1.5,
      "healMult": 0,
      "fxId": "snowflakeBurst",
      "fxPalette": "ice",
      "effect": {
        "kind": "atk_down",
        "target": "enemy",
        "value": 0.3,
        "turns": 2,
        "label": "Lạnh -30%"
      },
      "desc": "Giảm 30% ATK quái trong 2 lượt."
    },
    {
      "id": "thuy_tuyet_c3",
      "name": "Hải Trụ Phun Trào",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.2,
      "healMult": 0,
      "fxId": "geyser",
      "fxPalette": "water",
      "desc": "Tuyệt chiêu gây 220% ATK."
    }
  ],
  "hoa_dom": [
    {
      "id": "hoa_dom_c1",
      "name": "Ấn Lửa",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.3,
      "healMult": 0,
      "fxId": "hexSigil",
      "fxPalette": "fire",
      "desc": "Khắc hỏa ấn nhanh. (130% ATK)"
    },
    {
      "id": "hoa_dom_c2",
      "name": "Kích Hỏa Trận",
      "manaCost": 5,
      "kind": "buff",
      "damageMult": 1.25,
      "healMult": 0,
      "fxId": "magicCircle",
      "fxPalette": "fire",
      "effect": {
        "kind": "atk_up",
        "target": "team",
        "value": 0.35,
        "turns": 2,
        "label": "ATK +35%"
      },
      "desc": "Đánh kèm tăng 35% ATK đội (2 lượt)."
    },
    {
      "id": "hoa_dom_c3",
      "name": "Thiên Thạch Viêm",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.2,
      "healMult": 0,
      "fxId": "meteor",
      "fxPalette": "fire",
      "desc": "Tuyệt chiêu gây 220% ATK."
    }
  ],
  "hoa_ga": [
    {
      "id": "hoa_ga_c1",
      "name": "Ấn Lửa",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.3,
      "healMult": 0,
      "fxId": "hexSigil",
      "fxPalette": "fire",
      "desc": "Khắc hỏa ấn nhanh. (130% ATK)"
    },
    {
      "id": "hoa_ga_c2",
      "name": "Kích Hỏa Trận",
      "manaCost": 5,
      "kind": "buff",
      "damageMult": 1.25,
      "healMult": 0,
      "fxId": "magicCircle",
      "fxPalette": "fire",
      "effect": {
        "kind": "atk_up",
        "target": "team",
        "value": 0.35,
        "turns": 2,
        "label": "ATK +35%"
      },
      "desc": "Đánh kèm tăng 35% ATK đội (2 lượt)."
    },
    {
      "id": "hoa_ga_c3",
      "name": "Đại Bộc Phá",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.2,
      "healMult": 0,
      "fxId": "fireworkBurst",
      "fxPalette": "fire",
      "desc": "Tuyệt chiêu gây 220% ATK."
    }
  ],
  "hoa_bo": [
    {
      "id": "hoa_bo_c1",
      "name": "Tàn Tro Nổ",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.3,
      "healMult": 0,
      "fxId": "darkExplosion",
      "fxPalette": "fire",
      "desc": "Bùng hỏa đậm. (130% ATK)"
    },
    {
      "id": "hoa_bo_c2",
      "name": "Lửa Thiêu Đốt",
      "manaCost": 5,
      "kind": "debuff",
      "damageMult": 1.55,
      "healMult": 0,
      "fxId": "flamePillar",
      "fxPalette": "fire",
      "effect": {
        "kind": "burn",
        "target": "enemy",
        "value": 0.8,
        "turns": 3,
        "label": "Đốt 3L"
      },
      "desc": "Gây ST và Thiêu Đốt 3 lượt."
    },
    {
      "id": "hoa_bo_c3",
      "name": "Đại Bộc Phá",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.2,
      "healMult": 0,
      "fxId": "fireworkBurst",
      "fxPalette": "fire",
      "desc": "Tuyệt chiêu gây 220% ATK."
    }
  ],
  "hoa_soc": [
    {
      "id": "hoa_soc_c1",
      "name": "Ấn Lửa",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.3,
      "healMult": 0,
      "fxId": "hexSigil",
      "fxPalette": "fire",
      "desc": "Khắc hỏa ấn nhanh. (130% ATK)"
    },
    {
      "id": "hoa_soc_c2",
      "name": "Hắc Hỏa Xoáy",
      "manaCost": 5,
      "kind": "debuff",
      "damageMult": 1.7,
      "healMult": 0,
      "fxId": "blackHole",
      "fxPalette": "shadow",
      "effect": {
        "kind": "atk_down",
        "target": "enemy",
        "value": 0.32,
        "turns": 2,
        "label": "Hút -32%"
      },
      "desc": "Hút suy yếu 32% ATK quái."
    },
    {
      "id": "hoa_soc_c3",
      "name": "Thiên Thạch Viêm",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.2,
      "healMult": 0,
      "fxId": "meteor",
      "fxPalette": "fire",
      "desc": "Tuyệt chiêu gây 220% ATK."
    }
  ],
  "hoa_than": [
    {
      "id": "hoa_than_c1",
      "name": "Tàn Tro Nổ",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.3,
      "healMult": 0,
      "fxId": "darkExplosion",
      "fxPalette": "fire",
      "desc": "Bùng hỏa đậm. (130% ATK)"
    },
    {
      "id": "hoa_than_c2",
      "name": "Lửa Thiêu Đốt",
      "manaCost": 5,
      "kind": "debuff",
      "damageMult": 1.55,
      "healMult": 0,
      "fxId": "flamePillar",
      "fxPalette": "fire",
      "effect": {
        "kind": "burn",
        "target": "enemy",
        "value": 0.8,
        "turns": 3,
        "label": "Đốt 3L"
      },
      "desc": "Gây ST và Thiêu Đốt 3 lượt."
    },
    {
      "id": "hoa_than_c3",
      "name": "Đại Bộc Phá",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.2,
      "healMult": 0,
      "fxId": "fireworkBurst",
      "fxPalette": "fire",
      "desc": "Tuyệt chiêu gây 220% ATK."
    }
  ],
  "hoa_ran_con": [
    {
      "id": "hoa_ran_con_c1",
      "name": "Ấn Lửa",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.3,
      "healMult": 0,
      "fxId": "hexSigil",
      "fxPalette": "fire",
      "desc": "Khắc hỏa ấn nhanh. (130% ATK)"
    },
    {
      "id": "hoa_ran_con_c2",
      "name": "Lửa Thiêu Đốt",
      "manaCost": 5,
      "kind": "debuff",
      "damageMult": 1.55,
      "healMult": 0,
      "fxId": "flamePillar",
      "fxPalette": "fire",
      "effect": {
        "kind": "burn",
        "target": "enemy",
        "value": 0.8,
        "turns": 3,
        "label": "Đốt 3L"
      },
      "desc": "Gây ST và Thiêu Đốt 3 lượt."
    },
    {
      "id": "hoa_ran_con_c3",
      "name": "Cột Lửa Địa Ngục",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.2,
      "healMult": 0,
      "fxId": "flamePillar",
      "fxPalette": "lava",
      "desc": "Tuyệt chiêu gây 220% ATK."
    }
  ],
  "tho_cat": [
    {
      "id": "tho_cat_c1",
      "name": "Mũi Đá",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.3,
      "healMult": 0,
      "fxId": "earthSpike",
      "fxPalette": "earth",
      "desc": "Trồi mũi nham sắc. (130% ATK)"
    },
    {
      "id": "tho_cat_c2",
      "name": "Trọng Lực Trận",
      "manaCost": 5,
      "kind": "hybrid",
      "damageMult": 1.45,
      "healMult": 0,
      "fxId": "boulder",
      "fxPalette": "dust",
      "effect": {
        "kind": "atk_up",
        "target": "team",
        "value": 0.28,
        "turns": 2,
        "label": "ATK +28%"
      },
      "desc": "Nghiền đá và tăng 28% ATK đội."
    },
    {
      "id": "tho_cat_c3",
      "name": "Bá Vương Nghiền Đá",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.2,
      "healMult": 0,
      "fxId": "groundSlam",
      "fxPalette": "lava",
      "desc": "Tuyệt chiêu gây 220% ATK."
    }
  ],
  "tho_kien": [
    {
      "id": "tho_kien_c1",
      "name": "Dậm Nền",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.3,
      "healMult": 0,
      "fxId": "groundSlam",
      "fxPalette": "earth",
      "desc": "Rung đất gây ST. (130% ATK)"
    },
    {
      "id": "tho_kien_c2",
      "name": "Trọng Lực Trận",
      "manaCost": 5,
      "kind": "hybrid",
      "damageMult": 1.45,
      "healMult": 0,
      "fxId": "boulder",
      "fxPalette": "dust",
      "effect": {
        "kind": "atk_up",
        "target": "team",
        "value": 0.28,
        "turns": 2,
        "label": "ATK +28%"
      },
      "desc": "Nghiền đá và tăng 28% ATK đội."
    },
    {
      "id": "tho_kien_c3",
      "name": "Thiên Nham Gai",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.2,
      "healMult": 0,
      "fxId": "earthSpike",
      "fxPalette": "earth",
      "desc": "Tuyệt chiêu gây 220% ATK."
    }
  ],
  "tho_cuc_dat": [
    {
      "id": "tho_cuc_dat_c1",
      "name": "Lăn Đá",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.3,
      "healMult": 0,
      "fxId": "boulder",
      "fxPalette": "earth",
      "desc": "Phóng tảng đá nhỏ. (130% ATK)"
    },
    {
      "id": "tho_cuc_dat_c2",
      "name": "Thành Đá Cổ",
      "manaCost": 5,
      "kind": "buff",
      "damageMult": 0,
      "healMult": 1.25,
      "fxId": "magicCircle",
      "fxPalette": "earth",
      "effect": {
        "kind": "shield",
        "target": "team",
        "value": 0.45,
        "turns": 2,
        "label": "Khiên -45%"
      },
      "desc": "Hồi HP và tạo Khiên giảm 45% ST."
    },
    {
      "id": "tho_cuc_dat_c3",
      "name": "Bá Vương Nghiền Đá",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.2,
      "healMult": 0,
      "fxId": "groundSlam",
      "fxPalette": "lava",
      "desc": "Tuyệt chiêu gây 220% ATK."
    }
  ],
  "tho_chim_dat": [
    {
      "id": "tho_chim_dat_c1",
      "name": "Lăn Đá",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.3,
      "healMult": 0,
      "fxId": "boulder",
      "fxPalette": "earth",
      "desc": "Phóng tảng đá nhỏ. (130% ATK)"
    },
    {
      "id": "tho_chim_dat_c2",
      "name": "Thành Đá Cổ",
      "manaCost": 5,
      "kind": "buff",
      "damageMult": 0,
      "healMult": 1.25,
      "fxId": "magicCircle",
      "fxPalette": "earth",
      "effect": {
        "kind": "shield",
        "target": "team",
        "value": 0.45,
        "turns": 2,
        "label": "Khiên -45%"
      },
      "desc": "Hồi HP và tạo Khiên giảm 45% ST."
    },
    {
      "id": "tho_chim_dat_c3",
      "name": "Thiên Nham Gai",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.2,
      "healMult": 0,
      "fxId": "earthSpike",
      "fxPalette": "earth",
      "desc": "Tuyệt chiêu gây 220% ATK."
    }
  ],
  "tho_te_con": [
    {
      "id": "tho_te_con_c1",
      "name": "Lăn Đá",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.3,
      "healMult": 0,
      "fxId": "boulder",
      "fxPalette": "earth",
      "desc": "Phóng tảng đá nhỏ. (130% ATK)"
    },
    {
      "id": "tho_te_con_c2",
      "name": "Rung Chấn Mạnh",
      "manaCost": 5,
      "kind": "debuff",
      "damageMult": 1.6,
      "healMult": 0,
      "fxId": "groundSlam",
      "fxPalette": "earth",
      "effect": {
        "kind": "atk_down",
        "target": "enemy",
        "value": 0.32,
        "turns": 2,
        "label": "Choáng -32%"
      },
      "desc": "Làm choáng giảm 32% ATK quái."
    },
    {
      "id": "tho_te_con_c3",
      "name": "Địa Chấn Tối Thượng",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.2,
      "healMult": 0,
      "fxId": "quake",
      "fxPalette": "earth",
      "desc": "Tuyệt chiêu gây 220% ATK."
    }
  ],
  "tho_cao_cat": [
    {
      "id": "tho_cao_cat_c1",
      "name": "Lăn Đá",
      "manaCost": 3,
      "kind": "damage",
      "damageMult": 1.3,
      "healMult": 0,
      "fxId": "boulder",
      "fxPalette": "earth",
      "desc": "Phóng tảng đá nhỏ. (130% ATK)"
    },
    {
      "id": "tho_cao_cat_c2",
      "name": "Rung Chấn Mạnh",
      "manaCost": 5,
      "kind": "debuff",
      "damageMult": 1.6,
      "healMult": 0,
      "fxId": "groundSlam",
      "fxPalette": "earth",
      "effect": {
        "kind": "atk_down",
        "target": "enemy",
        "value": 0.32,
        "turns": 2,
        "label": "Choáng -32%"
      },
      "desc": "Làm choáng giảm 32% ATK quái."
    },
    {
      "id": "tho_cao_cat_c3",
      "name": "Bá Vương Nghiền Đá",
      "manaCost": 7,
      "kind": "damage",
      "damageMult": 2.2,
      "healMult": 0,
      "fxId": "groundSlam",
      "fxPalette": "lava",
      "desc": "Tuyệt chiêu gây 220% ATK."
    }
  ]
};
