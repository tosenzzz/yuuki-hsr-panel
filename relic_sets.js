// Sinh bởi scripts/gen-relic-sets.mjs (nguồn gi.yatta.moe, sr.yatta.moe). RELIC_SETS[game][setId]
export const RELIC_SETS = {
 "1": {
  "10001": {
   "vi": "Trái Tim Hành Giả",
   "en": "Resolution of Sojourner",
   "stars": [
    3,
    4
   ],
   "sort": 10,
   "bonus": [
    {
     "n": 2,
     "en": "ATK +18%.",
     "vi": "Tấn công tăng 18%"
    },
    {
     "n": 4,
     "en": "Increases Charged Attack CRIT Rate by 30%.",
     "vi": "Tỷ lệ bạo kích của trọng kích tăng 30%"
    }
   ]
  },
  "10002": {
   "vi": "Trái Tim Dũng Sĩ",
   "en": "Brave Heart",
   "stars": [
    3,
    4
   ],
   "sort": 16,
   "bonus": [
    {
     "n": 2,
     "en": "ATK +18%.",
     "vi": "Tấn công tăng 18%"
    },
    {
     "n": 4,
     "en": "Increases DMG by 30% against opponents with more than 50% HP.",
     "vi": "Kẻ địch có HP cao hơn 50%, sát thương gây ra tăng 30%."
    }
   ]
  },
  "10003": {
   "vi": "Trái Tim Thủ Hộ",
   "en": "Defender's Will",
   "stars": [
    3,
    4
   ],
   "sort": 15,
   "bonus": [
    {
     "n": 2,
     "en": "DEF +30%",
     "vi": "Phòng ngự tăng 30%."
    },
    {
     "n": 4,
     "en": "For each different element present in your own party, the wearer's Elemental RES to that corresponding element is increased by 30%.",
     "vi": "Cứ mỗi nhân vật của bản thân có 1 nguyên tố khác trong đội thì bản thân sẽ được nhận 30% kháng Nguyên Tố tương ứng."
    }
   ]
  },
  "10004": {
   "vi": "Kỳ Tích",
   "en": "Tiny Miracle",
   "stars": [
    3,
    4
   ],
   "sort": 11,
   "bonus": [
    {
     "n": 2,
     "en": "All Elemental RES increased by 20%.",
     "vi": "Tất cả kháng Nguyên Tố tăng 20%."
    },
    {
     "n": 4,
     "en": "Incoming elemental DMG increases corresponding Elemental RES by 30% for 10s. Can only occur once every 10s.",
     "vi": "Sau khi nhận sát thương Nguyên Tố, kháng tương ứng tăng 30%, kéo dài 10s. Mỗi 10s chỉ thi triển 1 lần."
    }
   ]
  },
  "10005": {
   "vi": "Cuồng Chiến",
   "en": "Berserker",
   "stars": [
    3,
    4
   ],
   "sort": 12,
   "bonus": [
    {
     "n": 2,
     "en": "CRIT Rate +12%",
     "vi": "Tỷ lệ bạo kích tăng 12%."
    },
    {
     "n": 4,
     "en": "When HP is below 70%, CRIT Rate increases by an additional 24%.",
     "vi": "Khi HP dưới 70%, tỷ lệ bạo kích tăng thêm 24%."
    }
   ]
  },
  "10006": {
   "vi": "Võ Nhân",
   "en": "Martial Artist",
   "stars": [
    3,
    4
   ],
   "sort": 17,
   "bonus": [
    {
     "n": 2,
     "en": "Normal and Charged Attack DMG +15%",
     "vi": "Tăng 15% sát thương tấn công thường và trọng kích."
    },
    {
     "n": 4,
     "en": "After using Elemental Skill, increases Normal Attack and Charged Attack DMG by 25% for 8s.",
     "vi": "Trong 8s sau khi sử dụng kỹ năng Nguyên Tố, tấn công thường và trọng kích tăng 25% sát thương."
    }
   ]
  },
  "10007": {
   "vi": "Giáo Quan",
   "en": "Instructor",
   "stars": [
    3,
    4
   ],
   "sort": 13,
   "bonus": [
    {
     "n": 2,
     "en": "Increases Elemental Mastery by 80.",
     "vi": "Tăng 80 điểm tinh thông nguyên tố."
    },
    {
     "n": 4,
     "en": "Upon triggering an Elemental Reaction, increases all party members' Elemental Mastery by 120 for 8s.",
     "vi": "Sau khi kích hoạt phản ứng Nguyên Tố, tinh thông Nguyên Tố tất cả thành viên đội tăng 120 điểm, kéo dài 8s."
    }
   ]
  },
  "10008": {
   "vi": "Con Bạc",
   "en": "Gambler",
   "stars": [
    3,
    4
   ],
   "sort": 18,
   "bonus": [
    {
     "n": 2,
     "en": "Increases Elemental Skill DMG by 20%.",
     "vi": "Sát thương kỹ năng Nguyên Tố tạo thành tăng 20%."
    },
    {
     "n": 4,
     "en": "Defeating an opponent has a 100% chance to remove Elemental Skill CD. Can only occur once every 15s.",
     "vi": "Khi đánh bại kẻ địch, có tỷ lệ 100% xóa CD kỹ năng Nguyên Tố. Mỗi 15s mới có hiệu quả 1 lần."
    }
   ]
  },
  "10009": {
   "vi": "Kẻ Lưu Đày",
   "en": "The Exile",
   "stars": [
    3,
    4
   ],
   "sort": 14,
   "bonus": [
    {
     "n": 2,
     "en": "Energy Recharge +20%",
     "vi": "Hiệu Quả Nạp Nguyên Tố tăng 20%"
    },
    {
     "n": 4,
     "en": "Using an Elemental Burst regenerates 2 Energy for all party members (excluding the wearer) every 2s for 6s. This effect cannot stack.",
     "vi": "Sau khi thi triển kỹ năng nộ, mỗi 2 giây sẽ hồi 2 điểm năng lượng nguyên tố cho tất cả nhân vật trong đội (không bao gồm bản thân). Hiệu quả trong 6 giây, không cộng dồn."
    }
   ]
  },
  "10010": {
   "vi": "Nhà Mạo Hiểm",
   "en": "Adventurer",
   "stars": [
    1,
    2,
    3
   ],
   "sort": 1,
   "bonus": [
    {
     "n": 2,
     "en": "Max HP increased by 1,000.",
     "vi": "HP tối đa tăng 1000 điểm."
    },
    {
     "n": 4,
     "en": "Opening a chest regenerates 30% Max HP over 5s.",
     "vi": "5s sau khi mở các loại rương, duy trì hồi 30% HP."
    }
   ]
  },
  "10011": {
   "vi": "Vật May Mắn",
   "en": "Lucky Dog",
   "stars": [
    1,
    2,
    3
   ],
   "sort": 2,
   "bonus": [
    {
     "n": 2,
     "en": "DEF increased by 100.",
     "vi": "Phòng ngự tăng 100 điểm."
    },
    {
     "n": 4,
     "en": "Picking up Mora restores 300 HP.",
     "vi": "Khi nhặt Mora, hồi 300 điểm HP."
    }
   ]
  },
  "10012": {
   "vi": "Học Sĩ",
   "en": "Scholar",
   "stars": [
    3,
    4
   ],
   "sort": 19,
   "bonus": [
    {
     "n": 2,
     "en": "Energy Recharge +20%",
     "vi": "Hiệu Quả Nạp Nguyên Tố tăng 20%"
    },
    {
     "n": 4,
     "en": "Gaining Elemental Particles or Orbs gives 3 Energy to all party members who have a bow or a catalyst equipped. Can only occur once every 3s.",
     "vi": "Khi nhận Nguyên Tố Hạt Nhân hoặc Nguyên Tố Tinh Cầu, tất cả nhân vật dùng cung tên và Pháp Khí trong đội sẽ hồi thêm 3 Năng Lượng Nguyên Tố. Mỗi 3s mới thi triển 1 lần."
    }
   ]
  },
  "10013": {
   "vi": "Thầy Thuốc",
   "en": "Traveling Doctor",
   "stars": [
    1,
    2,
    3
   ],
   "sort": 3,
   "bonus": [
    {
     "n": 2,
     "en": "Increases incoming healing by 20%.",
     "vi": "Tăng 20% hiệu quả trị liệu nhân vật nhận được."
    },
    {
     "n": 4,
     "en": "Using Elemental Burst restores 20% HP.",
     "vi": "Khi thi triển Kỹ Năng Nộ, hồi 20% HP."
    }
   ]
  },
  "14001": {
   "vi": "Dũng Sĩ Trong Băng Giá",
   "en": "Blizzard Strayer",
   "stars": [
    4,
    5
   ],
   "sort": 38,
   "bonus": [
    {
     "n": 2,
     "en": "Cryo DMG Bonus +15%",
     "vi": "Tăng sát thương nguyên tố Băng 15%"
    },
    {
     "n": 4,
     "en": "When a character attacks an opponent affected by Cryo, their CRIT Rate is increased by 20%. If the opponent is Frozen, CRIT Rate is increased by an additional 20%.",
     "vi": "Khi tấn công kẻ địch đang bị Nguyên Tố Băng ảnh hưởng, sẽ tăng 20% tỷ lệ bạo kích, nếu địch ở trạng thái đóng băng, sẽ tăng thêm 20% tỷ lệ bạo kích."
    }
   ]
  },
  "14002": {
   "vi": "Tôn Giả Trầm Lặng",
   "en": "Thundersoother",
   "stars": [
    4,
    5
   ],
   "sort": 39,
   "bonus": [
    {
     "n": 2,
     "en": "Electro RES increased by 40%.",
     "vi": "Kháng nguyên tố Lôi tăng 40%."
    },
    {
     "n": 4,
     "en": "Increases DMG against opponents affected by Electro by 35%.",
     "vi": "Tăng 35% sát thương tạo thành cho kẻ địch bị ảnh hưởng nguyên tố Lôi."
    }
   ]
  },
  "14003": {
   "vi": "Hiền Nhân Bốc Lửa",
   "en": "Lavawalker",
   "stars": [
    4,
    5
   ],
   "sort": 40,
   "bonus": [
    {
     "n": 2,
     "en": "Pyro RES increased by 40%.",
     "vi": "Kháng nguyên tố Hỏa tăng 40%."
    },
    {
     "n": 4,
     "en": "Increases DMG against opponents affected by Pyro by 35%.",
     "vi": "Tăng 35% sát thương tạo thành cho kẻ địch bị ảnh hưởng nguyên tố Hỏa."
    }
   ]
  },
  "14004": {
   "vi": "Thiếu Nữ Đáng Yêu",
   "en": "Maiden Beloved",
   "stars": [
    4,
    5
   ],
   "sort": 41,
   "bonus": [
    {
     "n": 2,
     "en": "Character Healing Effectiveness +15%",
     "vi": "Hiệu quả trị liệu nhân vật tạo ra tăng 15%."
    },
    {
     "n": 4,
     "en": "Using an Elemental Skill or Burst increases healing received by all party members by 20% for 10s.",
     "vi": "10s sau khi thi triển kỹ năng Nguyên Tố hoặc Kỹ Năng Nộ, hiệu quả trị liệu tất cả nhân vật trong đội nhận được tăng 20%."
    }
   ]
  },
  "15001": {
   "vi": "Lễ Bế Mạc Của Giác Đấu Sĩ",
   "en": "Gladiator's Finale",
   "stars": [
    4,
    5
   ],
   "sort": 42,
   "bonus": [
    {
     "n": 2,
     "en": "ATK +18%.",
     "vi": "Tấn công tăng 18%"
    },
    {
     "n": 4,
     "en": "If the wielder of this artifact set uses a Sword, Claymore or Polearm, increases their Normal Attack DMG by 35%.",
     "vi": "Khi nhân vật trang bị bộ Thánh Di Vật này dùng kiếm đơn, trọng kiếm, vũ khí cán dài, sát thương tấn công thường nhân vật tạo thành tăng 35%."
    }
   ]
  },
  "15002": {
   "vi": "Bóng Hình Màu Xanh",
   "en": "Viridescent Venerer",
   "stars": [
    4,
    5
   ],
   "sort": 43,
   "bonus": [
    {
     "n": 2,
     "en": "Anemo DMG Bonus +15%",
     "vi": "Nhận 15% buff sát thương nguyên tố Phong."
    },
    {
     "n": 4,
     "en": "Increases Swirl reaction DMG dealt by 60%, and Stellar Swirl reaction DMG dealt by 20%. Decreases opponent's Elemental RES to the element infused in the Swirl by 40% for 10s. Upon triggering a Stellar Swirl in the opponent, will also decrease their Cryo RES by 40%. RES debuffs of the same elemental type do not stack.",
     "vi": "Sát thương phản ứng Khuếch Tán tăng 60%, sát thương phản ứng Tinh-Khuếch Tán tăng 20%. Dựa theo loại nguyên tố khuếch tán, giảm 40% Kháng Nguyên Tố tương ứng của kẻ địch bị ảnh hưởng, duy trì 10s. Khi kích hoạt phản ứng Tinh-Khuếch Tán lên kẻ địch, cũng sẽ giảm 40% Kháng Nguyên Tố Băng của mục tiêu. Hiệu quả giảm Kháng Nguyên Tố cùng loại sẽ không thể cộng dồn."
    }
   ]
  },
  "15003": {
   "vi": "Đoàn Hát Lang Thang Đại Lục",
   "en": "Wanderer's Troupe",
   "stars": [
    4,
    5
   ],
   "sort": 44,
   "bonus": [
    {
     "n": 2,
     "en": "Increases Elemental Mastery by 80.",
     "vi": "Tăng 80 điểm tinh thông nguyên tố."
    },
    {
     "n": 4,
     "en": "Increases Charged Attack DMG by 35% if the character uses a Catalyst or a Bow.",
     "vi": "Khi nhân vật trang bị bộ Thánh Di Vật này dùng pháp khí, cung tên, sát thương trọng kích nhân vật tạo thành tăng 35%."
    }
   ]
  },
  "15005": {
   "vi": "Như Sấm Thịnh Nộ",
   "en": "Thundering Fury",
   "stars": [
    4,
    5
   ],
   "sort": 45,
   "bonus": [
    {
     "n": 2,
     "en": "Electro DMG Bonus +15%",
     "vi": "Nhận 15% buff sát thương nguyên tố Lôi"
    },
    {
     "n": 4,
     "en": "Increases the DMG caused by Overloaded, Electro-Charged, Superconduct, and Hyperbloom by 40%, the DMG Bonus conferred by Aggravate by 20%, and the DMG caused by Lunar-Charged and Stellar-Conduct by 20%. When Quicken or the aforementioned Elemental Reactions are triggered, Elemental Skill CD is decreased by 1s. Can only occur once every 0.8s.",
     "vi": "Sát thương gây ra từ phản ứng Quá Tải, Điện Cảm, Siêu Dẫn, Nở Rộ tăng 40%. Sát thương từ phản ứng Tăng Cường tăng 20%. Sát thương từ phản ứng Nguyệt-Điện Cảm, Tinh-Siêu Dẫn tăng 20%. Khi kích hoạt phản ứng Sinh Trưởng hoặc những phản ứng nêu trên, CD Kỹ Năng Nguyên Tố giảm 1s. Hiệu quả này mỗi 0.8s tối đa kích hoạt một lần."
    }
   ]
  },
  "15006": {
   "vi": "Diệm Liệt Ma Nữ Cháy Rực",
   "en": "Crimson Witch of Flames",
   "stars": [
    4,
    5
   ],
   "sort": 46,
   "bonus": [
    {
     "n": 2,
     "en": "Pyro DMG Bonus +15%",
     "vi": "Nhận 15% buff sát thương nguyên tố Hỏa."
    },
    {
     "n": 4,
     "en": "Increases Overloaded, Burning, and Burgeon DMG by 40%. Increases Vaporize and Melt DMG by 15%. Using Elemental Skill increases the 2-Piece Set Bonus by 50% of its starting value for 10s. Max 3 stacks.",
     "vi": "Sát thương phản ứng Quá Tải, Thiêu Đốt, Bung Tỏa gây ra tăng 40%, phản ứng Bốc Hơi, Tan Chảy tăng hệ số buff 15%. 10s sau khi thi triển kỹ năng Nguyên Tố, hiệu quả của 2 món tăng 50%. Hiệu quả này tối đa cộng dồn 3 lần."
    }
   ]
  },
  "15007": {
   "vi": "Nghi Thức Tông Thất Cổ",
   "en": "Noblesse Oblige",
   "stars": [
    4,
    5
   ],
   "sort": 47,
   "bonus": [
    {
     "n": 2,
     "en": "Elemental Burst DMG +20%",
     "vi": "Sát thương Kỹ Năng Nộ tạo thành tăng 20%."
    },
    {
     "n": 4,
     "en": "Using an Elemental Burst increases all party members' ATK by 20% for 12s. This effect cannot stack.",
     "vi": "Sau khi thi triển kỹ năng nộ, tấn công cả đội tăng 20%, kéo dài 12s, hiệu quả này không cộng dồn."
    }
   ]
  },
  "15008": {
   "vi": "Kỵ Sĩ Đạo Nhuốm Máu",
   "en": "Bloodstained Chivalry",
   "stars": [
    4,
    5
   ],
   "sort": 48,
   "bonus": [
    {
     "n": 2,
     "en": "Physical DMG +25%",
     "vi": "Sát thương vật lý tạo thành tăng 25%."
    },
    {
     "n": 4,
     "en": "After defeating an opponent, increases Charged Attack DMG by 50%, and reduces its Stamina cost to 0 for 10s.",
     "vi": "Trong 10s sau khi đánh bại kẻ địch, khi thi triển trọng kích không tiêu hao thể lực, và sát thương trọng kích tạo thành tăng 50%."
    }
   ]
  },
  "15009": {
   "vi": "Người Tế Hỏa",
   "en": "Prayers for Illumination",
   "stars": [
    3,
    4
   ],
   "sort": 20,
   "bonus": [
    {
     "n": 1,
     "en": "Affected by Pyro for 40% less time.",
     "vi": "Thời gian duy trì hiệu quả ấn nguyên tố Hỏa giảm 40%."
    }
   ]
  },
  "15010": {
   "vi": "Người Tế Thủy",
   "en": "Prayers for Destiny",
   "stars": [
    3,
    4
   ],
   "sort": 21,
   "bonus": [
    {
     "n": 1,
     "en": "Affected by Hydro for 40% less time.",
     "vi": "Thời gian duy trì hiệu quả ấn nguyên tố Thủy giảm 40%."
    }
   ]
  },
  "15011": {
   "vi": "Người Tế Lôi",
   "en": "Prayers for Wisdom",
   "stars": [
    3,
    4
   ],
   "sort": 22,
   "bonus": [
    {
     "n": 1,
     "en": "Affected by Electro for 40% less time.",
     "vi": "Thời gian duy trì hiệu quả ấn nguyên tố Lôi giảm 40%."
    }
   ]
  },
  "15013": {
   "vi": "Người Tế Băng",
   "en": "Prayers to Springtime",
   "stars": [
    3,
    4
   ],
   "sort": 23,
   "bonus": [
    {
     "n": 1,
     "en": "Affected by Cryo for 40% less time.",
     "vi": "Thời gian duy trì hiệu quả ấn nguyên tố Băng giảm 40%."
    }
   ]
  },
  "15014": {
   "vi": "Phiến Đá Lâu Đời",
   "en": "Archaic Petra",
   "stars": [
    4,
    5
   ],
   "sort": 49,
   "bonus": [
    {
     "n": 2,
     "en": "Gain a 15% Geo DMG Bonus.",
     "vi": "Nhận 15% buff sát thương nguyên tố Nham."
    },
    {
     "n": 4,
     "en": "Upon obtaining an Elemental Shard created through Crystallize or triggering a Lunar-Crystallize reaction, all party members gain a 35% DMG Bonus for that particular element for 10s. Only one form of Elemental DMG Bonus can be gained in this manner at any one time.",
     "vi": "Khi nhận mảnh tinh thể sinh ra từ phản ứng Kết Tinh hoặc kích hoạt phản ứng Nguyệt-Kết Tinh, tất cả nhân vật trong đội nhận 35% buff sát thương nguyên tố tương ứng, duy trì 10s. Chỉ được nhận một loại buff sát thương nguyên tố cùng lúc."
    }
   ]
  },
  "15015": {
   "vi": "Sao Băng Bay Ngược",
   "en": "Retracing Bolide",
   "stars": [
    4,
    5
   ],
   "sort": 50,
   "bonus": [
    {
     "n": 2,
     "en": "Increases Shield Strength by 35%.",
     "vi": "Hiệu quả khiên tăng 35%"
    },
    {
     "n": 4,
     "en": "While protected by a shield, gain an additional 40% Normal and Charged Attack DMG.",
     "vi": "Khi được khiên bảo vệ, nhận thêm 40% tăng sát thương của tấn công thường và trọng kích."
    }
   ]
  },
  "15016": {
   "vi": "Trái Tim Trầm Luân",
   "en": "Heart of Depth",
   "stars": [
    4,
    5
   ],
   "sort": 51,
   "bonus": [
    {
     "n": 2,
     "en": "Hydro DMG Bonus +15%",
     "vi": "Nhận 15% buff sát thương nguyên tố Thủy."
    },
    {
     "n": 4,
     "en": "After using Elemental Skill, increases Normal Attack and Charged Attack DMG by 30% for 15s.",
     "vi": "Trong 15s sau khi sử dụng kỹ năng Nguyên Tố, tấn công thường và trọng kích tăng 30% sát thương."
    }
   ]
  },
  "15017": {
   "vi": "Thiên Nham Vững Chắc",
   "en": "Tenacity of the Millelith",
   "stars": [
    4,
    5
   ],
   "sort": 52,
   "bonus": [
    {
     "n": 2,
     "en": "HP +20%",
     "vi": "HP tăng 20%"
    },
    {
     "n": 4,
     "en": "When an Elemental Skill hits an opponent, the ATK of all nearby party members is increased by 20% and their Shield Strength is increased by 30% for 3s. This effect can be triggered once every 0.5s. This effect can still be triggered even when the character who is using this artifact set is not on the field.",
     "vi": "Sau khi Kỹ Năng Nguyên Tố đánh trúng địch, sẽ tăng 20% tấn công cho tất cả nhân vật trong đội ở gần, tăng 30% hiệu quả Khiên, kéo dài 3s. Hiệu quả này mỗi 0.5s tối đa kích hoạt 1 lần. Khi nhân vật trang bị bộ Thánh Di Vật này ở trong đội nhưng không ra trận, vẫn có thể kích hoạt hiệu quả này."
    }
   ]
  },
  "15018": {
   "vi": "Lửa Trắng Xám",
   "en": "Pale Flame",
   "stars": [
    4,
    5
   ],
   "sort": 53,
   "bonus": [
    {
     "n": 2,
     "en": "Physical DMG is increased by 25%.",
     "vi": "Sát thương vật lý tạo thành tăng 25%."
    },
    {
     "n": 4,
     "en": "When an Elemental Skill hits an opponent, ATK is increased by 9% for 7s. This effect stacks up to 2 times and can be triggered once every 0.3s. Once 2 stacks are reached, the 2-set effect is increased by 100%.",
     "vi": "Sau khi kỹ năng nguyên tố đánh trúng kẻ địch, tấn công tăng 9%, kéo dài 7s, tối đa cộng dồn 2 tầng. Mỗi 0.3s tối đa kích hoạt 1 lần, sau khi tích đầy 2 tầng, hiệu quả bộ 2 món tăng 100%."
    }
   ]
  },
  "15019": {
   "vi": "Dòng Hồi Ức Bất Tận",
   "en": "Shimenawa's Reminiscence",
   "stars": [
    4,
    5
   ],
   "sort": 70,
   "bonus": [
    {
     "n": 2,
     "en": "ATK +18%.",
     "vi": "Tấn công tăng 18%"
    },
    {
     "n": 4,
     "en": "When casting an Elemental Skill, if the character has 15 or more Energy, they lose 15 Energy and Normal/Charged/Plunging Attack DMG is increased by 50% for 10s. This effect will not trigger again during that duration.",
     "vi": "Khi thi triển Kỹ Năng Nguyên Tố, nhân vật có Năng Lượng Nguyên Tố cao hơn hoặc bằng 15 điểm thì sẽ mất đi 15 điểm để tăng 50% sát thương tấn công thường, trọng kích và tấn công khi đáp trong 10 giây tiếp theo, trong thời gian duy trì, hiệu quả này sẽ không kích hoạt lần nữa."
    }
   ]
  },
  "15020": {
   "vi": "Dấu Ấn Ngăn Cách",
   "en": "Emblem of Severed Fate",
   "stars": [
    4,
    5
   ],
   "sort": 71,
   "bonus": [
    {
     "n": 2,
     "en": "Energy Recharge +20%",
     "vi": "Hiệu Quả Nạp Nguyên Tố tăng 20%"
    },
    {
     "n": 4,
     "en": "Increases Elemental Burst DMG by 25% of Energy Recharge. A maximum of 75% bonus DMG can be obtained in this way.",
     "vi": "Tăng sát thương Kỹ Năng Nộ dựa trên 25% Hiệu Quả Nạp Nguyên Tố. Chỉ có thể tăng tối đa 75% thông qua cách này."
    }
   ]
  },
  "15021": {
   "vi": "Giấc Mộng Phù Hoa",
   "en": "Husk of Opulent Dreams",
   "stars": [
    4,
    5
   ],
   "sort": 74,
   "bonus": [
    {
     "n": 2,
     "en": "DEF +30%",
     "vi": "Phòng ngự tăng 30%."
    },
    {
     "n": 4,
     "en": "A character equipped with this Artifact set will obtain the Curiosity effect in the following conditions: When on the field, the character gains 1 stack after hitting an opponent with a Geo attack, triggering a maximum of once every 0.3s. When off the field, the character gains 1 stack every 3s. Curiosity can stack up to 4 times, each providing 6% DEF and a 6% Geo DMG Bonus. When 6 seconds pass without gaining a Curiosity stack, 1 stack is lost.",
     "vi": "Nhân vật trang bị bộ Thánh Di Vật này sẽ nhận hiệu quả \"Vấn Đáp\" trong các trường hợp sau đây: Sau khi nhân vật trong trận sử dụng tấn công Nguyên Tố Nham đánh trúng kẻ địch sẽ nhận 1 tầng, mỗi 0.3s tối đa kích hoạt 1 lần; trong đội chờ, mỗi 3s nhận 1 tầng. Vấn Đáp cộng dồn tối đa 4 tầng, mỗi tầng sẽ tăng 6% phòng ngự và 6% buff sát thương Nguyên Tố Nham. Mỗi 6s, nếu chưa nhận hiệu quả Vấn Đáp sẽ mất đi 1 tầng."
    }
   ]
  },
  "15022": {
   "vi": "Xà Cừ Đại Dương",
   "en": "Ocean-Hued Clam",
   "stars": [
    4,
    5
   ],
   "sort": 75,
   "bonus": [
    {
     "n": 2,
     "en": "Healing Bonus +15%.",
     "vi": "Tăng Trị Liệu lên 15%."
    },
    {
     "n": 4,
     "en": "When the character equipping this artifact set heals a character in the party, a Sea-Dyed Foam will appear for 3 seconds, accumulating the amount of HP recovered from healing (including overflow healing). At the end of the duration, the Sea-Dyed Foam will explode, dealing DMG to nearby opponents based on 90% of the accumulated healing. (This DMG is calculated similarly to Reactions such as Electro-Charged, and Superconduct, but is not affected by Elemental Mastery, Character Levels, or Reaction DMG Bonuses). Only one Sea-Dyed Foam can be produced every 3.5 seconds. Each Sea-Dyed Foam can accumulate up to 30,000 HP (including overflow healing). There can be no more than one Sea-Dyed Foam active at any given time. This effect can still be triggered even when the character who is using this artifact set is not on the field.",
     "vi": "Khi nhân vật trang bị bộ Thánh Di Vật này thực hiện trị liệu cho nhân vật trong đội, sẽ tạo ra Bọt Biển kéo dài 3s, ghi lại lượng HP hồi phục của việc trị liệu (Bao gồm cả lượng vượt mức). Khi kết thúc thời gian duy trì, Bọt Biển sẽ nổ tung, gây cho kẻ địch xung quanh sát thương bằng 90% lượng hồi phục tích lũy (Cách tính sát thương này giống với các phản ứng nguyên tố như Điện Cảm, Siêu Dẫn...nhưng không bị ảnh hưởng bởi Tinh Thông Nguyên Tố, cấp hoặc buff sát thương phản ứng). Mỗi 3.5s tối đa tạo 1 Bọt Biển; Bọt Biển tối đa ghi lại 30,000 điểm hồi phục, bao gồm cả lượng trị liệu vượt mức; đội của bản thân cùng lúc chỉ được tồn tại tối đa 1 Bọt Biển. Khi nhân vật trang bị bộ Thánh Di Vật này ở trong đội chờ, vẫn có thể kích hoạt hiệu quả này."
    }
   ]
  },
  "15023": {
   "vi": "Thần Sa Vãng Sinh Lục",
   "en": "Vermillion Hereafter",
   "stars": [
    4,
    5
   ],
   "sort": 78,
   "bonus": [
    {
     "n": 2,
     "en": "ATK +18%.",
     "vi": "Tấn công tăng 18%"
    },
    {
     "n": 4,
     "en": "After using an Elemental Burst, this character will gain the Nascent Light effect, increasing their ATK by 8% for 16s. When the character's HP decreases, their ATK will further increase by 10%. This further increase can occur this way a maximum of 4 times. This effect can be triggered once every 0.8s. Nascent Light will be dispelled when the character leaves the field. If an Elemental Burst is used again during the duration of Nascent Light, the original Nascent Light will be dispelled.",
     "vi": "Sau khi thi triển kỹ năng nộ, sẽ sinh ra hiệu quả \"Ánh Sáng Ngầm\" duy trì 16s: Tăng 8% tấn công; đồng thời khi nhân vật bị giảm HP, sẽ tiếp tục tăng 10% tấn công, tối đa tăng 4 lần bằng cách này, mỗi 0.8s tối đa kích hoạt 1 lần. Hiệu quả \"Ánh Sáng Ngầm\" sẽ biến mất khi nhân vật rời trận; thi triển kỹ năng nộ lần nữa khi đang trong thời gian duy trì, sẽ xóa \"Ánh Sáng Ngầm\" đã có."
    }
   ]
  },
  "15024": {
   "vi": "Dư Âm Tế Lễ",
   "en": "Echoes of an Offering",
   "stars": [
    4,
    5
   ],
   "sort": 79,
   "bonus": [
    {
     "n": 2,
     "en": "ATK +18%.",
     "vi": "Tấn công tăng 18%"
    },
    {
     "n": 4,
     "en": "When Normal Attacks hit opponents, there is a 36% chance that it will trigger Valley Rite, which will increase Normal Attack DMG by 70% of ATK. This effect will be dispelled 0.05s after a Normal Attack deals DMG. If a Normal Attack fails to trigger Valley Rite, the odds of it triggering the next time will increase by 20%. This trigger can occur once every 0.2s.",
     "vi": "Khi tấn công thường đánh trúng kẻ địch, sẽ có 36% tỷ lệ kích hoạt \"Nghi Lễ Vực Thẳm\": Tăng sát thương do tấn công thường gây ra, lượng tăng thêm bằng 70% tấn công; 0.05s sau khi tấn công thường gây ra sát thương, hiệu quả này sẽ biến mất. Khi tấn công thường chưa kích hoạt \"Nghi Lễ Vực Thẳm\", sẽ tăng 20% tỷ lệ kích hoạt lần sau, trong 0.2s tối đa kích hoạt 1 lần."
    }
   ]
  },
  "15025": {
   "vi": "Ký Ức Rừng Sâu",
   "en": "Deepwood Memories",
   "stars": [
    4,
    5
   ],
   "sort": 82,
   "bonus": [
    {
     "n": 2,
     "en": "Dendro DMG Bonus +15%.",
     "vi": "Nhận 15% buff sát thương nguyên tố Thảo."
    },
    {
     "n": 4,
     "en": "After Elemental Skills or Bursts hit opponents, the targets' Dendro RES will be decreased by 30% for 8s. This effect can be triggered even if the equipping character is not on the field.",
     "vi": "Kỹ Năng Nguyên Tố hoặc Kỹ Năng Nộ sau khi đánh trúng kẻ địch, Kháng Nguyên Tố Thảo của mục tiêu sẽ giảm 30%, duy trì 8s. Nhân vật trang bị khi không ra trận cũng sẽ kích hoạt hiệu ứng."
    }
   ]
  },
  "15026": {
   "vi": "Giấc Mộng Hoàng Kim",
   "en": "Gilded Dreams",
   "stars": [
    4,
    5
   ],
   "sort": 83,
   "bonus": [
    {
     "n": 2,
     "en": "Increases Elemental Mastery by 80.",
     "vi": "Tăng 80 điểm tinh thông nguyên tố."
    },
    {
     "n": 4,
     "en": "Within 8s of triggering an Elemental Reaction, the character equipping this will obtain buffs based on the Elemental Type of the other party members. ATK is increased by 14% for each party member whose Elemental Type is the same as the equipping character, and Elemental Mastery is increased by 50 for every party member with a different Elemental Type. Each of the aforementioned buffs will count up to 3 characters. This effect can be triggered once every 8s. The character who equips this can still trigger its effects when not on the field.",
     "vi": "Trong 8s sau khi kích hoạt phản ứng nguyên tố, sẽ căn cứ theo loại nguyên tố của các nhân vật khác trong đội để kích hoạt hiệu ứng cho người mang trang bị: Mỗi một nhân vật trong đội có cùng loại nguyên tố với người mang trang bị, sẽ tăng 14% tấn công; mỗi một nhân vật trong đội khác loại nguyên tố với người mang trang bị, sẽ tăng 50 điểm tinh thông nguyên tố. Mỗi loại hiệu ứng bên trên tối đa tính 3 nhân vật. Hiệu quả này mỗi 8s tối đa kích hoạt 1 lần. Khi người trang bị không ra trận, thì vẫn sẽ kích hoạt hiệu ứng này."
    }
   ]
  },
  "15027": {
   "vi": "Sử Ký Đình Đài Cát",
   "en": "Desert Pavilion Chronicle",
   "stars": [
    4,
    5
   ],
   "sort": 86,
   "bonus": [
    {
     "n": 2,
     "en": "Anemo DMG Bonus +15%",
     "vi": "Nhận 15% buff sát thương nguyên tố Phong."
    },
    {
     "n": 4,
     "en": "When Charged Attacks hit opponents, the equipping character's Normal Attack SPD will increase by 10% while Normal, Charged, and Plunging Attack DMG will increase by 40% for 15s.",
     "vi": "Khi trọng kích trúng kẻ địch, tốc độ tấn công thường của nhân vật này tăng 10%; sát thương gây ra từ tấn công thường, trọng kích, tấn công khi đáp tăng 40%, duy trì 15s."
    }
   ]
  },
  "15028": {
   "vi": "Đóa Hoa Trang Viên Thất Lạc",
   "en": "Flower of Paradise Lost",
   "stars": [
    4,
    5
   ],
   "sort": 87,
   "bonus": [
    {
     "n": 2,
     "en": "Increases Elemental Mastery by 80.",
     "vi": "Tăng 80 điểm Tinh Thông Nguyên Tố."
    },
    {
     "n": 4,
     "en": "The equipping character's Bloom, Hyperbloom, and Burgeon reaction DMG are increased by 40%, and their Lunar-Bloom reaction DMG is increased by 10%. Additionally, after the equipping character triggers Bloom, Hyperbloom, Lunar-Bloom, or Burgeon, they will gain another 25% bonus to the effects mentioned prior. Each stack of this lasts 10s. Max 4 stacks simultaneously. This effect can only be triggered once per second. The character who equips this can still trigger its effects when not on the field.",
     "vi": "Người trang bị tăng 40% sát thương gây ra từ phản ứng Sum Suê, Nở Rộ, Bung Tỏa, tăng 10% sát thương gây ra từ phản ứng Nguyệt-Sum Suê. Ngoài ra, người trang bị sau khi kích hoạt phản ứng Sum Suê, Nở Rộ, Bung Tỏa, Nguyệt-Sum Suê sẽ tăng 25% hiệu ứng nêu trên, duy trì 10s, tối đa cộng dồn 4 lần, mỗi 1s tối đa kích hoạt một lần. Người trang bị khi không ra trận vẫn có thể kích hoạt hiệu quả này."
    }
   ]
  },
  "15029": {
   "vi": "Giấc Mộng Thủy Tiên",
   "en": "Nymph's Dream",
   "stars": [
    4,
    5
   ],
   "sort": 90,
   "bonus": [
    {
     "n": 2,
     "en": "Hydro DMG Bonus +15%",
     "vi": "Nhận 15% buff sát thương nguyên tố Thủy."
    },
    {
     "n": 4,
     "en": "After Normal, Charged, and Plunging Attacks, Elemental Skills, and Elemental Bursts hit opponents, 1 stack of Mirrored Nymph will be triggered, lasting 8s. When under the effect of 1, 2, or 3 or more Mirrored Nymph stacks, ATK will be increased by 7%/16%/25%, and Hydro DMG Bonus will be increased by 4%/9%/15%. Mirrored Nymph stacks created by Normal, Charged, and Plunging Attacks, Elemental Skills, and Elemental Bursts exist independently.",
     "vi": "Tấn Công Thường, Trọng Kích, Tấn Công Khi Đáp, Kỹ Năng Nguyên Tố hoặc Kỹ Năng Nộ sau khi trúng kẻ địch sẽ sản sinh 1 tầng \"Thủy Tiên Trong Kính\" duy trì 8s. Khi \"Thủy Tiên Trong Kính\" đạt 1/2/3 tầng và trở lên, tấn công tăng 7%/16%/25%, Sát Thương Nguyên Tố Thủy tăng 4%/9%/15%. Hiệu quả \"Thủy Tiên Trong Kính\" sản sinh từ Tấn Công Thường, Trọng Kích, Tấn Công Khi Đáp, Kỹ Năng Nguyên Tố hoặc Kỹ Năng Nộ sẽ tồn tại độc lập nhau."
    }
   ]
  },
  "15030": {
   "vi": "Vầng Sáng Vourukasha",
   "en": "Vourukasha's Glow",
   "stars": [
    4,
    5
   ],
   "sort": 91,
   "bonus": [
    {
     "n": 2,
     "en": "HP +20%",
     "vi": "HP tăng 20%"
    },
    {
     "n": 4,
     "en": "Elemental Skill and Elemental Burst DMG will be increased by 10%. After the equipping character takes DMG, the aforementioned DMG Bonus is increased by 80% for 5s. This effect increase can have 5 stacks. The duration of each stack is counted independently. These effects can be triggered even when the equipping character is not on the field.",
     "vi": "Sát thương gây ra từ Kỹ Năng Nguyên Tố và Kỹ Năng Nộ tăng 10%. Trong 5s sau khi người trang bị chịu sát thương, hiệu quả tăng sát thương nêu trên tăng 80%, lượng tăng thêm này tối đa cộng dồn 5 tầng, mỗi tầng tính thời gian độc lập nhau. Nhân vật không ra trận cũng có thể kích hoạt hiệu quả này."
    }
   ]
  },
  "15031": {
   "vi": "Thợ Săn Marechaussee",
   "en": "Marechaussee Hunter",
   "stars": [
    4,
    5
   ],
   "sort": 94,
   "bonus": [
    {
     "n": 2,
     "en": "Normal and Charged Attack DMG +15%",
     "vi": "Tăng 15% sát thương tấn công thường và trọng kích."
    },
    {
     "n": 4,
     "en": "When current HP increases or decreases, CRIT Rate will be increased by 12% for 5s. Max 3 stacks.",
     "vi": "Khi HP hiện tại có tăng hoặc giảm, tỉ lệ bạo kích tăng 12%. Hiệu quả này duy trì 5s, tối đa cộng dồn 3 lần."
    }
   ]
  },
  "15032": {
   "vi": "Đoàn Kịch Hoàng Kim",
   "en": "Golden Troupe",
   "stars": [
    4,
    5
   ],
   "sort": 95,
   "bonus": [
    {
     "n": 2,
     "en": "Increases Elemental Skill DMG by 20%.",
     "vi": "Sát thương Kỹ Năng Nguyên Tố gây ra tăng 20%."
    },
    {
     "n": 4,
     "en": "Increases Elemental Skill DMG by 25%. Additionally, when not on the field, Elemental Skill DMG will be further increased by 25%. This effect will be cleared 2s after taking the field.",
     "vi": "Sát thương Kỹ Năng Nguyên Tố gây ra tăng 25%; Ngoài ra, khi không ra trận, sát thương Kỹ Năng Nguyên Tố gây ra tăng thêm 25%. Hiệu quả này sẽ xóa sau khi ra trận 2s."
    }
   ]
  },
  "15033": {
   "vi": "Khúc Ca Ngày Cũ",
   "en": "Song of Days Past",
   "stars": [
    4,
    5
   ],
   "sort": 98,
   "bonus": [
    {
     "n": 2,
     "en": "Healing Bonus +15%.",
     "vi": "Tăng Trị Liệu lên 15%."
    },
    {
     "n": 4,
     "en": "When the equipping character heals a party member, the Yearning effect will be created for 6s, which records the total amount of healing provided (including overflow healing). When the duration expires, the Yearning effect will be transformed into the \"Waves of Days Past\" effect: When your active party member hits an opponent with a Normal Attack, Charged Attack, Plunging Attack, Elemental Skill, or Elemental Burst, the DMG dealt will be increased by 8% of the total healing amount recorded by the Yearning effect. The \"Waves of Days Past\" effect is removed after it has taken effect 5 times or after 10s. A single instance of the Yearning effect can record up to 15,000 healing, and only a single instance can exist at once, but it can record the healing from multiple equipping characters. Equipping characters on standby can still trigger this effect.",
     "vi": "Người trang bị khi trị liệu cho nhân vật trong đội, sẽ sản sinh hiệu quả \"Mong Mỏi\" trong 6s, ghi nhận lượng HP hồi phục khi trị liệu (Bao gồm phần dư ra). Khi thời gian duy trì kết thúc, hiệu quả \"Mong Mỏi\" sẽ chuyển thành hiệu quả \"Làn Sóng Ngày Cũ\": Khi Tấn Công Thường, Trọng Kích, Tấn Công Khi Đáp, Kỹ Năng Nguyên Tố hoặc Kỹ Năng Nộ của nhân vật ra trận trong đội bản thân trúng kẻ địch, sát thương gây ra sẽ tăng dựa vào 8% lượng HP hồi phục được ghi nhận trong hiệu quả \"Mong Mỏi\". Hiệu quả \"Làn Sóng Ngày Cũ\" sẽ xóa khi hiệu lực 5 lần hoặc sau 10s. Một lần hiệu quả \"Mong Mỏi\" tối đa ghi nhớ 15000 điểm hồi phục, tối đa tồn tại một hiệu quả cùng lúc, nhưng có thể ghi nhận lượng hồi phục của nhiều người trang bị. Người trang bị không ra trận cũng có thể kích hoạt hiệu quả."
    }
   ]
  },
  "15034": {
   "vi": "Tiếng Đêm Trong Rừng Vang",
   "en": "Nighttime Whispers in the Echoing Woods",
   "stars": [
    4,
    5
   ],
   "sort": 99,
   "bonus": [
    {
     "n": 2,
     "en": "ATK +18%.",
     "vi": "Tấn công tăng 18%"
    },
    {
     "n": 4,
     "en": "After using an Elemental Skill, gain a 20% Geo DMG Bonus for 10s. When under a shield granted by the Crystallize reaction, or when Moondrifts formed by Lunar-Crystallize reactions are nearby, the above effect is increased by 150%. When these conditions are no longer met, this additional increase disappears after 1s.",
     "vi": "Trong 10s sau khi thi triển Kỹ Năng Nguyên Tố, nhận 20% buff Sát Thương Nguyên Tố Nham. Nếu được khiên sinh ra từ phản ứng Kết Tinh bảo vệ, hoặc xung quanh có Trăng Trôi sinh ra từ phản ứng Nguyệt-Kết Tinh, hiệu quả trên sẽ gia tăng 150%. Hiệu quả tăng thêm này sẽ xóa sau 1s khi không thỏa mãn điều kiện nêu trên."
    }
   ]
  },
  "15035": {
   "vi": "Mảnh Hài Hòa Bất Thường",
   "en": "Fragment of Harmonic Whimsy",
   "stars": [
    4,
    5
   ],
   "sort": 102,
   "bonus": [
    {
     "n": 2,
     "en": "ATK +18%.",
     "vi": "Tấn công tăng 18%"
    },
    {
     "n": 4,
     "en": "When the value of a Bond of Life increases or decreases, this character deals 18% increased DMG for 6s. Max 3 stacks.",
     "vi": "Khi giá trị Khế Ước Sinh Mệnh tăng hoặc giảm, sát thương nhân vật gây ra sẽ tăng 18% trong 6s. Tối đa cộng dồn 3 lần."
    }
   ]
  },
  "15036": {
   "vi": "Ảo Mộng Chưa Hoàn Thành",
   "en": "Unfinished Reverie",
   "stars": [
    4,
    5
   ],
   "sort": 103,
   "bonus": [
    {
     "n": 2,
     "en": "ATK +18%.",
     "vi": "Tấn công tăng 18%"
    },
    {
     "n": 4,
     "en": "After leaving combat for 3s, DMG dealt increased by 50%. In combat, if no Burning opponents are nearby for more than 6s, this DMG Bonus will decrease by 10% per second until it reaches 0%. When a Burning opponent exists, it will increase by 10% instead until it reaches 50%. This effect still triggers if the equipping character is off-field.",
     "vi": "Sau khi rời khỏi chiến đấu 3s, sát thương gây ra tăng 50%. Khi trong trạng thái chiến đấu, nếu trên 6s mà xung quanh không có kẻ địch bị trạng thái Thiêu Đốt, thì hiệu quả tăng sát thương nêu trên sẽ giảm 10% mỗi giây cho đến khi giảm còn 0%; Nếu có kẻ địch bị trạng thái Thiêu Đốt thì mỗi giây sẽ tăng 10% cho đến khi tăng đến 50%. Nhân vật trang bị Thánh Di Vật này khi không ra trận vẫn có thể kích hoạt hiệu quả này."
    }
   ]
  },
  "15037": {
   "vi": "Bức Tranh Dũng Sĩ Thành Tro Tàn",
   "en": "Scroll of the Hero of Cinder City",
   "stars": [
    4,
    5
   ],
   "sort": 106,
   "bonus": [
    {
     "n": 2,
     "en": "When a nearby party member triggers a Nightsoul Burst, the equipping character regenerates 6 Elemental Energy.",
     "vi": "Khi nhân vật trong đội gần đó kích hoạt Dạ Hồn Bùng Nổ, người trang bị sẽ hồi phục 6 điểm Năng Lượng Nguyên Tố."
    },
    {
     "n": 4,
     "en": "After the equipping character triggers a reaction related to their Elemental Type, all nearby party members gain a 12% Elemental DMG Bonus for the Elemental Types involved in the elemental reaction for 15s. If the equipping character is in the Nightsoul's Blessing state when triggering this effect, all nearby party members gain an additional 28% Elemental DMG Bonus for the Elemental Types involved in the elemental reaction for 20s. The equipping character can trigger this effect while off-field, and the DMG bonus from Artifact Sets with the same name do not stack.",
     "vi": "Sau khi người trang bị kích hoạt phản ứng liên quan đến loại nguyên tố của họ, tất cả nhân vật trong đội ở gần tăng 12% buff Sát Thương Nguyên Tố của loại nguyên tố liên quan đến phản ứng đó, duy trì 15s. Nếu người trang bị đang trong trạng thái Dạ Hồn Chúc Phúc khi kích hoạt hiệu quả này, sẽ còn khiến tất cả nhân vật trong đội ở gần tăng thêm 28% buff Sát Thương Nguyên Tố của loại nguyên tố liên quan đến phản ứng đó, duy trì 20s. Người trang bị khi không ra trận cũng có thể kích hoạt hiệu quả nêu trên. Hiệu quả sát thương tăng thêm sản sinh từ bộ Thánh Di Vật cùng tên sẽ không thể cộng dồn."
    }
   ]
  },
  "15038": {
   "vi": "Bí Điển Obsidian",
   "en": "Obsidian Codex",
   "stars": [
    4,
    5
   ],
   "sort": 107,
   "bonus": [
    {
     "n": 2,
     "en": "While the equipping character is in Nightsoul's Blessing and is on the field, their DMG dealt is increased by 15%.",
     "vi": "Khi người trang bị ở trạng thái Dạ Hồn Chúc Phúc và đang ra trận, sát thương gây ra tăng 15%."
    },
    {
     "n": 4,
     "en": "After the equipping character consumes 1 Nightsoul point while on the field, CRIT Rate increases by 40% for 6s. This effect can trigger once every second.",
     "vi": "Người trang bị sau khi tiêu hao 1 điểm Dạ Hồn trong trận, Tỷ Lệ Bạo Kích tăng 40% trong 6s. Hiệu quả này mỗi 1s tối đa kích hoạt một lần."
    }
   ]
  },
  "15039": {
   "vi": "Lời Thề Đêm Dài",
   "en": "Long Night's Oath",
   "stars": [
    4,
    5
   ],
   "sort": 110,
   "bonus": [
    {
     "n": 2,
     "en": "Plunging Attack DMG increased by 25%.",
     "vi": "Tăng 25% sát thương Tấn Công Khi Đáp."
    },
    {
     "n": 4,
     "en": "After the equipping character's Plunging Attack/Charged Attack/Elemental Skill hits an opponent, they will gain 1/2/2 stack(s) of \"Radiance Everlasting.\" Plunging Attacks, Charged Attacks, or Elemental Skills can each trigger this effect once every 1s. Radiance Everlasting: Plunging Attacks deal 15% increased DMG for 6s. Max 5 stacks. Each stack's duration is counted independently.",
     "vi": "Sau khi đòn Tấn Công Khi Đáp/Trọng Kích/Kỹ Năng Nguyên Tố của người trang bị đánh trúng kẻ địch, sẽ nhận được 1/2/2 tầng \"Rạng Rỡ Vĩnh Cửu\". Tấn Công Khi Đáp, Trọng Kích hoặc Kỹ Năng Nguyên Tố mỗi 1s tối đa kích hoạt riêng biệt hiệu quả này một lần. Rạng Rỡ Vĩnh Cửu: Tăng 15% sát thương Tấn Công Khi Đáp trong 6s, tối đa cộng dồn 5 tầng, mỗi tầng tính giờ riêng."
    }
   ]
  },
  "15040": {
   "vi": "Đoạn Kết Hành Lang Sâu",
   "en": "Finale of the Deep Galleries",
   "stars": [
    4,
    5
   ],
   "sort": 111,
   "bonus": [
    {
     "n": 2,
     "en": "Cryo DMG Bonus +15%",
     "vi": "Tăng sát thương nguyên tố Băng 15%"
    },
    {
     "n": 4,
     "en": "When the equipping character has 0 Elemental Energy, Normal Attack DMG is increased by 60% and Elemental Burst DMG is increased by 60%. After the equipping character deals Normal Attack DMG, the aforementioned Elemental Burst effect will stop applying for 6s. After the equipping character deals Elemental Burst DMG, the aforementioned Normal Attack effect will stop applying for 6s. This effect can trigger even if the equipping character is off the field.",
     "vi": "Khi Năng Lượng Nguyên Tố của người trang bị bằng 0, tăng 60% sát thương Tấn Công Thường, tăng 60% sát thương Kỹ Năng Nộ. Sau khi người trang bị gây sát thương Tấn Công Thường, hiệu quả tăng sát thương Kỹ Năng Nộ nêu trên sẽ mất hiệu lực trong 6s. Sau khi người trang bị gây sát thương Kỹ Năng Nộ, hiệu quả tăng sát thương Tấn Công Thường nêu trên sẽ mất hiệu lực trong 6s. Nhân vật đang dự bị cũng có thể kích hoạt hiệu quả này."
    }
   ]
  },
  "15041": {
   "vi": "Đêm Trời Hé Lộ",
   "en": "Night of the Sky's Unveiling",
   "stars": [
    4,
    5
   ],
   "sort": 114,
   "bonus": [
    {
     "n": 2,
     "en": "Increases Elemental Mastery by 80.",
     "vi": "Tăng 80 điểm Tinh Thông Nguyên Tố."
    },
    {
     "n": 4,
     "en": "When nearby party members trigger Lunar Reactions, if the equipping character is on the field, gain the Gleaming Moon: Intent effect for 4s: Increases CRIT Rate by 15%/30% when the party's Moonsign is Nascent Gleam/Ascendant Gleam. All party members' Lunar Reaction DMG is increased by 10% for each different Gleaming Moon effect that party members have. Effects from Gleaming Moon cannot stack.",
     "vi": "Khi nhân vật trong đội ở gần kích hoạt phản ứng Nguyệt, nếu người trang bị trong trận, sẽ nhận được hiệu quả \"Trăng Sáng - Ý Niệm\" trong 4s: Khi Nguyệt Triệu của đội là Hé Sáng/Rực Sáng, sẽ tăng 15%/30% Tỷ Lệ Bạo Kích. Với mỗi hiệu quả \"Trăng Sáng\" khác nhau mà nhân vật trong đội sở hữu, tất cả nhân vật trong đội sẽ tăng 10% sát thương phản ứng Nguyệt. Hiệu quả sản sinh từ \"Trăng Sáng\" sẽ không thể cộng dồn."
    }
   ]
  },
  "15042": {
   "vi": "Khúc Ca Trăng Lụa",
   "en": "Silken Moon's Serenade",
   "stars": [
    4,
    5
   ],
   "sort": 115,
   "bonus": [
    {
     "n": 2,
     "en": "Energy Recharge +20%.",
     "vi": "Hiệu Quả Nạp Nguyên Tố tăng 20%."
    },
    {
     "n": 4,
     "en": "When dealing Elemental DMG, gain the Gleaming Moon: Devotion effect for 8s: Increases all party members' Elemental Mastery by 60/120 when the party's Moonsign is Nascent Gleam/Ascendant Gleam. The equipping character can trigger this effect while off-field. All party members' Lunar Reaction DMG is increased by 10% for each different Gleaming Moon effect that party members have. Effects from Gleaming Moon cannot stack.",
     "vi": "Khi gây sát thương nguyên tố, sẽ nhận hiệu quả \"Trăng Sáng - Tín Ngưỡng\" trong 8s: Khi Nguyệt Triệu của đội là Hé Sáng/Rực Sáng, tất cả nhân vật trong đội sẽ tăng 60/120 điểm Tinh Thông Nguyên Tố. Người trang bị không ra trận cũng có thể kích hoạt hiệu quả nêu trên. Với mỗi hiệu quả \"Trăng Sáng\" khác nhau mà nhân vật trong đội sở hữu, tất cả nhân vật trong đội sẽ tăng 10% sát thương phản ứng Nguyệt. Hiệu quả sản sinh từ \"Trăng Sáng\" sẽ không thể cộng dồn."
    }
   ]
  },
  "15043": {
   "vi": "Khúc Ca Của Trăng Và Sao Mai",
   "en": "Aubade of Morningstar and Moon",
   "stars": [
    4,
    5
   ],
   "sort": 118,
   "bonus": [
    {
     "n": 2,
     "en": "Increases Elemental Mastery by 80.",
     "vi": "Tăng 80 điểm Tinh Thông Nguyên Tố."
    },
    {
     "n": 4,
     "en": "When the equipping character is off-field, Lunar Reaction DMG is increased by 20%. When the party's Moonsign Level is at least Ascendant Gleam, Lunar Reaction DMG will be further increased by 40%. This effect will disappear after the equipping character is active for 3s.",
     "vi": "Khi người trang bị đang dự bị, sát thương phản ứng Nguyệt gây ra tăng 20%. Khi Nguyệt Triệu của đội tối thiểu là Rực Sáng, sát thương phản ứng Nguyệt tăng thêm 40%. Hiệu quả trên sẽ bị xóa sau 3s từ khi người trang bị ra trận."
    }
   ]
  },
  "15044": {
   "vi": "Ngày Nổi Gió",
   "en": "A Day Carved From Rising Winds",
   "stars": [
    4,
    5
   ],
   "sort": 119,
   "bonus": [
    {
     "n": 2,
     "en": "ATK +18%.",
     "vi": "Tấn công tăng 18%."
    },
    {
     "n": 4,
     "en": "After a Normal Attack, Charged Attack, Elemental Skill, or Elemental Burst hits an opponent, gain the Blessing of Pastoral Winds effect for 6s: ATK is increased by 25%. If the equipping character has completed Witch's Homework, Blessing of Pastoral Winds will be upgraded to Resolve of Pastoral Winds, which additionally increases the CRIT Rate of the equipping character by 20%. This effect can be triggered even when the character is off-field.",
     "vi": "Sau khi Tấn Công Thường, Trọng Kích, Kỹ Năng Nguyên Tố hoặc Kỹ Năng Nộ đánh trúng kẻ địch, sẽ nhận hiệu quả \"Thương Mến Của Gió Và Bài Ca Chăn Cừu\" trong 6s: Tấn Công tăng 25%. Nếu người trang bị đã hoàn thành Bài Tập Của Ma Nữ, \"Thương Mến Của Gió Và Bài Ca Chăn Cừu\" sẽ được nâng cấp thành \"Quyết Tâm Của Gió Và Bài Ca Chăn Cừu\", tăng thêm 20% Tỷ Lệ Bạo Kích cho người trang bị vượt qua thử thách. Người trang bị không ra trận cũng có thể kích hoạt hiệu quả nêu trên."
    }
   ]
  },
  "15045": {
   "vi": "Phước Lành Trời Cao",
   "en": "Celestial Gift",
   "stars": [
    4,
    5
   ],
   "sort": 122,
   "bonus": [
    {
     "n": 2,
     "en": "Energy Recharge +20%.",
     "vi": "Hiệu Quả Nạp Nguyên Tố tăng 20%."
    },
    {
     "n": 4,
     "en": "If the equipping character has completed Witch's Homework, after they use an Elemental Skill, they gain \"Light's Guidance\" for 20s: All nearby party members gain a 20% Elemental DMG Bonus corresponding to the equipping character's Elemental Type. The equipping character can trigger this effect while off-field. DMG Bonuses provided by Artifact Sets with the same name do not stack.\n· When your party has the Hexerei: Secret Rite effect, Light's Guidance is upgraded to \"Mortal Hymn\": All nearby party members gain a 40% Elemental DMG Bonus corresponding to both the equipping character and the current active party member's Elemental Type instead. If both characters have the same Elemental Type, these bonuses will not stack.",
     "vi": "Nếu người trang bị đã hoàn thành Bài Tập Của Ma Nữ, thì sau khi thi triển Kỹ Năng Nguyên Tố sẽ nhận được hiệu quả \"Thiên Quang Chỉ Dẫn\": Căn cứ vào Loại Nguyên Tố của người trang bị, khiến tất cả nhân vật trong đội ở gần nhận 20% buff Sát Thương Nguyên Tố tương ứng, duy trì 20s. Người trang bị không ra trận cũng có thể kích hoạt hiệu quả nêu trên. Hiệu quả tăng sát thương sản sinh từ bộ Thánh Di Vật cùng tên sẽ không thể cộng dồn.\nKhi đội ngũ có hiệu ứng \"Hexerei - Nghi Thức Bí Mật\": Hiệu quả \"Thiên Quang Chỉ Dẫn\" nâng cấp thành \"Khúc Ca Phàm Trần\": Ngoài Loại Nguyên Tố của người trang bị, sẽ còn căn cứ vào Loại Nguyên Tố của nhân vật ra trận hiện tại trong đội bản thân, khiến tất cả nhân vật trong đội ở gần nhận buff Sát Thương Nguyên Tố tương ứng, đồng thời cả hai loại buff Sát Thương Nguyên Tố kể trên tăng đến 40%. Buff sát thương cho cùng loại nguyên tố sẽ không thể cộng dồn."
    }
   ]
  },
  "15046": {
   "vi": "Ảo Tưởng Vụn Vỡ Trong Bóng Tối",
   "en": "Disenchantment in Deep Shadow",
   "stars": [
    4,
    5
   ],
   "sort": 123,
   "bonus": [
    {
     "n": 2,
     "en": "ATK +18%.",
     "vi": "Tấn Công tăng 18%."
    },
    {
     "n": 4,
     "en": "Increases Superconduct Reaction DMG by 80% and Stellar-Conduct Reaction DMG by 40%. When the wielder attacks opponents affected by Superconduct or Stellar-Conduct, this attack's CRIT Rate is increased by 16%.",
     "vi": "Sát thương phản ứng Siêu Dẫn tăng 80%, sát thương phản ứng Tinh-Siêu Dẫn tăng 40%. Khi người trang bị tấn công kẻ địch bị ảnh hưởng bởi phản ứng Siêu Dẫn hoặc Tinh-Siêu Dẫn, lần tấn công này tăng 16% Tỷ Lệ Bạo Kích."
    }
   ]
  },
  "15047": {
   "vi": "Bằng Chứng Máu Đỏ",
   "en": "Scarlet Proof",
   "stars": [
    4,
    5
   ],
   "sort": 126,
   "bonus": [
    {
     "n": 2,
     "en": "ATK +18%.",
     "vi": "Tấn Công tăng 18%."
    },
    {
     "n": 4,
     "en": "Increases the equipping character's CRIT Rate by 16%, and their Stellar Swirl reaction DMG dealt by 40%, for 10s after they trigger a Stellar Swirl reaction.",
     "vi": "Trong 10s sau khi người trang bị kích hoạt phản ứng Tinh-Khuếch Tán, Tỷ Lệ Bạo Kích tăng 16%, sát thương phản ứng Tinh-Khuếch Tán tăng 40%."
    }
   ]
  },
  "15048": {
   "vi": "Trái Tim Lửa Nung",
   "en": "Heart of the Furnace",
   "stars": [
    4,
    5
   ],
   "sort": 127,
   "bonus": [
    {
     "n": 2,
     "en": "ATK +18%.",
     "vi": "Tấn Công tăng 18%."
    },
    {
     "n": 4,
     "en": "Increases the equipping character's ATK by 12% for 12s when they trigger a Stellar Glimmer reaction or deal Stellar Glimmer reaction DMG. Also increases Stellar Glimmer reaction DMG dealt by all nearby party members by 50%. The above effects can trigger even when the equipping character is not on the field, and the DMG bonus from multiple Artifact Sets with the same name do not stack.",
     "vi": "Trong 12s sau khi người trang bị kích hoạt phản ứng Tinh Tú Lấp Lánh hoặc gây sát thương Tinh Tú Lấp Lánh, Tấn Công tăng 12%, tất cả nhân vật trong đội ở gần tăng 50% sát thương phản ứng Tinh Tú Lấp Lánh. Người trang bị khi không ra trận cũng có thể kích hoạt hiệu quả nêu trên. Hiệu quả tăng sát thương sản sinh từ bộ Thánh Di Vật cùng tên sẽ không thể cộng dồn."
    }
   ]
  },
  "15049": {
   "vi": "Epochal Advent",
   "en": "Epochal Advent",
   "stars": [
    4,
    5
   ],
   "sort": 130,
   "bonus": [
    {
     "n": 2,
     "en": "ATK +18%.",
     "vi": "ATK +18%."
    },
    {
     "n": 4,
     "en": "The equipping character gains 1 Starspark when they use an Elemental Skill, Elemental Burst, or perform a Normal Attack. Up to 2 Starsparks can be held at once. The equipping character gains Undying Radiance while holding at least 1 Starspark. This effect increases the CRIT Rate of their Cryo DMG by 20%, with an additional 20% CRIT Rate if that DMG is Stellar Glimmer reaction DMG. The equipping character loses 1 Starspark every 3s while on the field. Undying Radiance ends when all Starsparks are extinguished.",
     "vi": "The equipping character gains 1 Starspark when they use an Elemental Skill, Elemental Burst, or perform a Normal Attack. Up to 2 Starsparks can be held at once. The equipping character gains Undying Radiance while holding at least 1 Starspark. This effect increases the CRIT Rate of their Cryo DMG by 20%, with an additional 20% CRIT Rate if that DMG is Stellar Glimmer reaction DMG. The equipping character loses 1 Starspark every 3s while on the field. Undying Radiance ends when all Starsparks are extinguished."
    }
   ]
  },
  "15050": {
   "vi": "Empyrean Sojourn",
   "en": "Empyrean Sojourn",
   "stars": [
    4,
    5
   ],
   "sort": 131,
   "bonus": [
    {
     "n": 2,
     "en": "Energy Recharge +20%.",
     "vi": "Energy Recharge +20%."
    },
    {
     "n": 4,
     "en": "Increases the equipping character's Elemental Skill and Elemental Burst DMG by 25%.\nThis may gain completely new blessings once the Xiao Lanterns rise high in the sky once more...",
     "vi": "Increases the equipping character's Elemental Skill and Elemental Burst DMG by 25%.\nThis may gain completely new blessings once the Xiao Lanterns rise high in the sky once more..."
    }
   ]
  }
 },
 "2": {
  "101": {
   "vi": "Lãng Khách Âm Thầm",
   "en": "Passerby of Wandering Cloud",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1001,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "Increases Outgoing Healing by 10%.",
     "vi": "Tăng Lượng Trị Liệu 10%."
    },
    {
     "n": 4,
     "en": "At the start of the battle, immediately regenerates 1 Skill Point.",
     "vi": "Khi bắt đầu chiến đấu sẽ hồi ngay cho phe ta 1 điểm Chiến Kỹ."
    }
   ]
  },
  "102": {
   "vi": "Thiện Xạ Bông Lúa",
   "en": "Musketeer of Wild Wheat",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1002,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "Increases ATK by 12%.",
     "vi": "Tăng Tấn Công 12%."
    },
    {
     "n": 4,
     "en": "The wearer's SPD increases by 6% and DMG dealt by Basic ATK increases by 10%.",
     "vi": "Tăng 6% tốc độ của người trang bị, sát thương Tấn Công Thường gây ra tăng 10%."
    }
   ]
  },
  "103": {
   "vi": "Thánh Kỵ Sĩ Giáo Hoàng Tịnh Đình",
   "en": "Knight of Purity Palace",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1003,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "Increases DEF by 15%.",
     "vi": "Tăng Phòng Thủ 15%."
    },
    {
     "n": 4,
     "en": "Increases the max DMG that can be absorbed by the Shield created by the wearer by 20%.",
     "vi": "Tăng 20% Khiên mà người trang bị cung cấp."
    }
   ]
  },
  "104": {
   "vi": "Thợ Săn Tuyết Phủ",
   "en": "Hunter of Glacial Forest",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1004,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "Increases Ice DMG by 10%.",
     "vi": "Tăng Sát Thương Băng 10%."
    },
    {
     "n": 4,
     "en": "After the wearer uses their Ultimate, their CRIT DMG increases by 25% for 2 turn(s).",
     "vi": "Khi người trang bị thi triển Tuyệt Kỹ, Sát Thương Bạo Kích tăng 25%, duy trì 2 hiệp."
    }
   ]
  },
  "105": {
   "vi": "Quyền Vương Đường Phố",
   "en": "Champion of Streetwise Boxing",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1005,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "Increases Physical DMG by 10%.",
     "vi": "Sát Thương Vật Lý tăng 10%."
    },
    {
     "n": 4,
     "en": "After the wearer attacks or is hit, their ATK increases by 5% for the rest of the battle. This effect can stack up to 5 time(s).",
     "vi": "Sau khi người trang bị tấn công hoặc bị tấn công, tấn công của người trang bị trong trận này tăng 5%, tối đa cộng dồn 5 tầng."
    }
   ]
  },
  "106": {
   "vi": "Thiết Vệ Bão Tuyết",
   "en": "Guard of Wuthering Snow",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1006,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "Reduces DMG taken by 8%.",
     "vi": "Sát thương phải chịu giảm 8%."
    },
    {
     "n": 4,
     "en": "At the beginning of the turn, if the wearer's HP percentage is equal to or less than 50%, restores HP equal to 8% of their Max HP and regenerates 5 Energy.",
     "vi": "Khi bắt đầu hiệp, nếu người trang bị có phần trăm HP hiện tại thấp hơn hoặc bằng 50%, sẽ hồi HP bằng 8% Giới Hạn HP của bản thân, và hồi 5 điểm Năng Lượng."
    }
   ]
  },
  "107": {
   "vi": "Thợ Rèn Lửa Dung Nham",
   "en": "Firesmith of Lava-Forging",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1007,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "Increases Fire DMG by 10%.",
     "vi": "Tăng Sát Thương Hỏa 10%."
    },
    {
     "n": 4,
     "en": "Increases DMG by the wearer's Skill by 12%. After unleashing Ultimate, increases the wearer's Fire DMG by 12% for the next attack.",
     "vi": "Khiến sát thương Chiến Kỹ gây ra của người trang bị tăng 12%, đồng thời tăng 12% Sát Thương Hỏa của lần tấn công kế tiếp sau khi thi triển Tuyệt Kỹ."
    }
   ]
  },
  "108": {
   "vi": "Thiên Tài Xuất Chúng",
   "en": "Genius of Brilliant Stars",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1008,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "Increases Quantum DMG by 10%.",
     "vi": "Tăng Sát Thương Lượng Tử 10%."
    },
    {
     "n": 4,
     "en": "When the wearer deals DMG to the target enemy, ignores 10% DEF. If the target enemy has Quantum Weakness, the wearer additionally ignores 10% DEF.",
     "vi": "Khi người trang bị gây sát thương lên mục tiêu địch, sẽ bỏ qua 10% Phòng Thủ của địch. Nếu mục tiêu có Điểm Yếu Lượng Tử, sẽ bỏ qua thêm 10% Phòng Thủ của địch."
    }
   ]
  },
  "109": {
   "vi": "Ban Nhạc Sizzling Thunder",
   "en": "Band of Sizzling Thunder",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1009,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "Increases Lightning DMG by 10%.",
     "vi": "Tăng Sát Thương Lôi 10%."
    },
    {
     "n": 4,
     "en": "When the wearer uses their Skill, increases the wearer's ATK by 20% for 1 turn(s).",
     "vi": "Khi người trang bị thi triển Chiến Kỹ, tấn công của người đó tăng 20%, duy trì 1 hiệp."
    }
   ]
  },
  "110": {
   "vi": "Chim Ưng Ranh Giới Ngày Đêm",
   "en": "Eagle of Twilight Line",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1010,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "Increases Wind DMG by 10%.",
     "vi": "Tăng Sát Thương Phong 10%."
    },
    {
     "n": 4,
     "en": "After the wearer uses their Ultimate, their action is Advanced Forward by 25%.",
     "vi": "Sau khi người trang bị thi triển Tuyệt Kỹ, khiến Hành Động của người đó ưu tiên 25%."
    }
   ]
  },
  "111": {
   "vi": "Kẻ Cướp Vệt Sao Băng",
   "en": "Thief of Shooting Meteor",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1011,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "Increases Break Effect by 16%.",
     "vi": "Tăng Tấn Công Kích Phá 16%."
    },
    {
     "n": 4,
     "en": "Increases the wearer's Break Effect by 16%. After the wearer inflicts Weakness Break on an enemy, regenerates 3 Energy.",
     "vi": "Tăng 16% Tấn Công Kích Phá của người trang bị. Sau khi người trang bị phá vỡ điểm yếu của kẻ địch, sẽ hồi 3 điểm Năng Lượng."
    }
   ]
  },
  "112": {
   "vi": "Kẻ Hoang Dã Sa Mạc",
   "en": "Wastelander of Banditry Desert",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1012,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "Increases Imaginary DMG by 10%.",
     "vi": "Tăng Sát Thương Số Ảo 10%."
    },
    {
     "n": 4,
     "en": "When dealing DMG to debuffed enemy targets, the wearer has their CRIT Rate increased by 10%. And when they deal DMG to Imprisoned enemy targets, their CRIT DMG increases by 20%.",
     "vi": "Khi người trang bị gây sát thương lên mục tiêu địch rơi vào Hiệu Ứng Xấu, Tỷ Lệ Bạo Kích tăng 10%, khi gây sát thương lên mục tiêu địch rơi vào trạng thái Giam Cầm, Sát Thương Bạo Kích tăng 20%."
    }
   ]
  },
  "113": {
   "vi": "Môn Đồ Trường Thọ",
   "en": "Longevous Disciple",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1013,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "Increases Max HP by 12%.",
     "vi": "Tăng Giới Hạn HP 12%."
    },
    {
     "n": 4,
     "en": "When the wearer is hit or has their HP consumed by an ally or themselves, their CRIT Rate increases by 8% for 2 turn(s) and up to 2 stacks.",
     "vi": "Sau khi người trang bị chịu tấn công hoặc bị mục tiêu phe ta tiêu hao HP, Tỷ Lệ Bạo Kích tăng 8%, duy trì 2 hiệp. Hiệu ứng này tối đa cộng dồn 2 tầng."
    }
   ]
  },
  "114": {
   "vi": "Tín Sứ Du Ngoạn Không Gian Hacker",
   "en": "Messenger Traversing Hackerspace",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1014,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "Increases SPD by 6%.",
     "vi": "Tăng Tốc Độ 6%."
    },
    {
     "n": 4,
     "en": "When the wearer uses their Ultimate on an ally, SPD for all allies increases by 12% for 1 turn(s). This effect cannot be stacked.",
     "vi": "Khi người trang bị thi triển Tuyệt Kỹ lên mục tiêu phe ta, tốc độ toàn phe ta tăng 12%, duy trì 1 hiệp, hiệu ứng này không thể cộng dồn."
    }
   ]
  },
  "115": {
   "vi": "Đại Công Tước Tro Tàn",
   "en": "The Ashblazing Grand Duke",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1015,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "Increases the DMG dealt by Follow-Up ATK by 20%.",
     "vi": "Sát thương Đòn Đánh Theo Sau gây ra tăng 20%."
    },
    {
     "n": 4,
     "en": "When the wearer uses a Follow-Up ATK, increases the wearer's ATK by 6% for every time the Follow-Up ATK deals DMG. This effect can stack up to 8 time(s) and lasts for 3 turn(s). This effect is removed the next time the wearer uses a Follow-Up ATK.",
     "vi": "Khi người trang bị thi triển Đòn Đánh Theo Sau, mỗi lần gây sát thương sẽ tăng 6% tấn công của người trang bị dựa theo số lần Đòn Đánh Theo Sau gây sát thương, tối đa cộng dồn 8 lần, duy trì 3 hiệp. Hiệu ứng này sẽ bị xóa khi người trang bị thi triển Đòn Đánh Theo Sau tiếp theo."
    }
   ]
  },
  "116": {
   "vi": "Tù Nhân Ngục Tối",
   "en": "Prisoner in Deep Confinement",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1016,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "Increases ATK by 12%.",
     "vi": "Tấn Công tăng 12%."
    },
    {
     "n": 4,
     "en": "For every DoT the enemy target is afflicted with, the wearer will ignore 6% of its DEF when dealing DMG to it. This effect is valid for a max of 3 DoTs.",
     "vi": "Mỗi khi kẻ địch nhận phải 1 hiệu ứng Sát Thương Duy Trì, thì sát thương người trang bị gây ra cho kẻ đó sẽ bỏ qua 6% Phòng Thủ của kẻ đó. Hiệu ứng này có hiệu lực với tối đa 3 hiệu ứng Sát Thương Duy Trì."
    }
   ]
  },
  "117": {
   "vi": "Tiên Phong Trong Nước Chết",
   "en": "Pioneer Diver of Dead Waters",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1017,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "Increases DMG dealt to enemies with debuffs by 12%.",
     "vi": "Sát thương gây ra cho kẻ địch bị ảnh hưởng bởi Hiệu Ứng Xấu tăng 12%."
    },
    {
     "n": 4,
     "en": "Increases CRIT Rate by 4%. The wearer deals 8%/12% increased CRIT DMG to enemies with at least 2/3 debuffs. After the wearer inflicts a debuff on enemy targets, the aforementioned effects increase by 100%, lasting for 1 turn(s).",
     "vi": "Tăng 4% Tỷ Lệ Bạo Kích, tăng 8%/12% Sát Thương Bạo Kích mà người trang bị gây cho kẻ địch rơi vào không dưới 2/3 Hiệu Ứng Xấu. Sau khi người trang bị thi triển Hiệu Ứng Xấu lên kẻ địch, hiệu ứng nói trên tăng 100%, duy trì 1 hiệp."
    }
   ]
  },
  "118": {
   "vi": "Thợ Đồng Hồ, Bậc Thầy Máy Móc",
   "en": "Watchmaker, Master of Dream Machinations",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1018,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "Increases Break Effect by 16%.",
     "vi": "Tấn Công Kích Phá tăng 16%."
    },
    {
     "n": 4,
     "en": "When the wearer uses their Ultimate on an ally, all allies' Break Effect increases by 30% for 2 turn(s). This effect cannot be stacked.",
     "vi": "Khi người trang bị thi triển Tuyệt Kỹ lên mục tiêu phe ta, Tấn Công Kích Phá toàn phe ta tăng 30%, duy trì 2 hiệp, hiệu ứng này không thể cộng dồn."
    }
   ]
  },
  "119": {
   "vi": "Thiết Kỵ Diệt Trừ Tai Họa",
   "en": "Iron Cavalry Against the Scourge",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1019,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "Increases Break Effect by 16%.",
     "vi": "Tấn Công Kích Phá tăng 16%."
    },
    {
     "n": 4,
     "en": "If the wearer's Break Effect is 150% or higher, the Break DMG dealt to the enemy target ignores 10% of their DEF. If the wearer's Break Effect is 250% or higher, the Super Break DMG dealt to the enemy target additionally ignores 15% of their DEF.",
     "vi": "Khi Tấn Công Kích Phá của người trang bị lớn hơn hoặc bằng 150%, Sát Thương Phá Vỡ gây ra cho kẻ địch sẽ bỏ qua 10% Phòng Thủ của kẻ đó. Khi Tấn Công Kích Phá của người trang bị lớn hơn hoặc bằng 250%, Siêu Sát Thương Phá Vỡ gây ra cho kẻ địch sẽ bỏ qua thêm 15% Phòng Thủ của kẻ đó."
    }
   ]
  },
  "120": {
   "vi": "Dũng Khí Ngút Trời",
   "en": "The Wind-Soaring Valorous",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1020,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "Increases ATK by 12%.",
     "vi": "Tấn Công tăng 12%."
    },
    {
     "n": 4,
     "en": "Increases the wearer's CRIT Rate by 6%. After the wearer uses a Follow-Up ATK, increases DMG dealt by Ultimate by 36%, lasting for 1 turn(s).",
     "vi": "Tăng 6% Tỷ Lệ Bạo Kích cho người trang bị. Khi người trang bị thi triển Đòn Đánh Theo Sau, khiến sát thương Tuyệt Kỹ gây ra tăng 36%, duy trì 1 hiệp."
    }
   ]
  },
  "121": {
   "vi": "Lại Một Hành Trình Gian Khổ Của Linh Mục",
   "en": "Sacerdos' Relived Ordeal",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1021,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "Increases SPD by 6%.",
     "vi": "Tốc Độ tăng 6%."
    },
    {
     "n": 4,
     "en": "When using Skill or Ultimate on one ally target, increases the ability target's CRIT DMG by 18%, lasting for 2 turn(s). This effect can stack up to 2 time(s).",
     "vi": "Khi thi triển Chiến Kỹ hoặc Tuyệt Kỹ lên 1 mục tiêu phe ta, sẽ khiến Sát Thương Bạo Kích của mục tiêu kỹ năng tăng 18%, duy trì 2 hiệp, hiệu ứng này tối đa cộng dồn 2 lần."
    }
   ]
  },
  "122": {
   "vi": "Học Giả Lạc Lối Trong Biển Tri Thức",
   "en": "Scholar Lost in Erudition",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1022,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "Increases CRIT Rate by 8%.",
     "vi": "Tỷ Lệ Bạo Kích tăng 8%."
    },
    {
     "n": 4,
     "en": "Increases DMG dealt by Skill and Ultimate by 20%. After using Ultimate, additionally increases the DMG dealt by the next Skill by 25%.",
     "vi": "Sát thương Chiến Kỹ và Tuyệt Kỹ gây ra tăng 20%, sau khi thi triển Tuyệt Kỹ, sát thương gây ra trong lần thi triển Chiến Kỹ kế tiếp tăng thêm 25%."
    }
   ]
  },
  "123": {
   "vi": "Anh Hùng Ca Khúc Khải Hoàn",
   "en": "Hero of Triumphant Song",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1023,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "Increases ATK by 12%.",
     "vi": "Tấn Công tăng 12%."
    },
    {
     "n": 4,
     "en": "While the wearer's memosprite is on the field, increases the wearer's SPD by 6%. When the wearer's memosprite attacks, increases the wearer's and memosprite's CRIT DMG by 30%, lasting for 2 turn(s).",
     "vi": "Khi Linh Hồn Ký Ức của người trang bị trong trận, Tốc Độ của người trang bị tăng 6%, Khi Linh Hồn Ký Ức của người trang bị tấn công, Sát Thương Bạo Kích của Linh Hồn Ký Ức và người trang bị tăng 30%, duy trì 2 hiệp."
    }
   ]
  },
  "124": {
   "vi": "Nhà Thơ Khúc Bi Ca Vong Quốc",
   "en": "Poet of Mourning Collapse",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1024,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "Increases Quantum DMG by 10%.",
     "vi": "Sát Thương Lượng Tử tăng 10%."
    },
    {
     "n": 4,
     "en": "Decreases the wearer's SPD by 8%. Before entering battle, if the wearer's SPD is lower than 110/95, increases the wearer's CRIT Rate by 20%/32%. This effect applies to the wearer's memosprite at the same time.",
     "vi": "Khiến Tốc Độ của người trang bị giảm 8%. Trước khi vào chiến đấu, nếu Tốc Độ của người trang bị dưới 110/95, sẽ khiến Tỷ Lệ Bạo Kích của người trang bị tăng 20%/32%. Hiệu ứng này đồng thời có hiệu lực với Linh Hồn Ký Ức của người trang bị."
    }
   ]
  },
  "125": {
   "vi": "Nữ Thần Chiến Binh Nắng Sấm",
   "en": "Warrior Goddess of Sun and Thunder",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1025,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "Increases SPD by 6%.",
     "vi": "Tốc Độ tăng 6%."
    },
    {
     "n": 4,
     "en": "When the wearer or their memosprite provides healing to ally targets other than themselves, the wearer gains \"Gentle Rain,\" which lasts for 2 turn(s) and can only trigger once per turn. While the wearer has \"Gentle Rain,\" SPD increases by 6% and all allies' CRIT DMG increases by 15%. This effect cannot stack.",
     "vi": "Sau khi người trang bị và Linh Hồn Ký Ức của người trang bị cung cấp trị liệu cho mục tiêu phe ta ngoại trừ người trang bị và Linh Hồn Ký Ức của người đó, người trang bị sẽ nhận \"Cơn Mưa Ngọt Ngào\", mỗi hiệp kích hoạt tối đa 1 lần, kéo dài 2 hiệp. Khi người trang bị đang có \"Cơn Mưa Ngọt Ngào\", tốc độ tăng 6%, sát thương bạo kích toàn phe ta tăng 15%. Hiệu ứng này không thể cộng dồn."
    }
   ]
  },
  "126": {
   "vi": "Thuyền Trưởng Đuổi Sóng Biển Sâu",
   "en": "Wavestrider Captain",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1026,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "Increases CRIT DMG by 16%.",
     "vi": "Sát Thương Bạo Kích tăng 16%."
    },
    {
     "n": 4,
     "en": "When the wearer becomes the target of another ally target's ability, gains 1 stack of \"Help,\" stacking up to 2 time(s). If there are 2 stack(s) of \"Help\" when the wearer uses their Ultimate, consumes all \"Help\" to increase the wearer's ATK by 48% for 1 turn(s).",
     "vi": "Khi người trang bị trở thành mục tiêu kỹ năng của mục tiêu khác thuộc phe ta, sẽ nhận 1 tầng Trợ Lực, tối đa cộng dồn 2 tầng. Khi thi triển Tuyệt Kỹ, nếu có 2 tầng Trợ Lực sẽ tiêu hao tất cả Trợ Lực, tăng 48% Tấn Công của người trang bị, duy trì 1 hiệp."
    }
   ]
  },
  "127": {
   "vi": "Đấng Cứu Thế Tái Tạo Trời Đất",
   "en": "World-Remaking Deliverer",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1027,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "Increases CRIT Rate by 8%.",
     "vi": "Tỷ Lệ Bạo Kích tăng 8%."
    },
    {
     "n": 4,
     "en": "After the wearer uses Basic ATK or Skill, if the wearer's memosprite is on the field, increases Max HP of the wearer and their memosprite by 24%, and increases all allies' DMG dealt by 15%, lasting until after the wearer's next use of Basic ATK or Skill.",
     "vi": "Sau khi người trang bị thi triển Tấn Công Thường hoặc Chiến Kỹ, nếu Linh Hồn Ký Ức của người trang bị trong trận, sẽ khiến Giới Hạn HP của người trang bị và Linh Hồn Ký Ức của người đó tăng 24%, sát thương toàn bộ phe ta gây ra tăng 15%, duy trì đến sau khi người trang bị thi triển Tấn Công Thường hoặc Chiến Kỹ tiếp theo."
    }
   ]
  },
  "128": {
   "vi": "Ẩn Sĩ Ẩn Mình Dưới Ánh Sao",
   "en": "Self-Enshrouded Recluse",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1028,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "The provided Shield Effect increases by 10%.",
     "vi": "Lượng khiên cung cấp tăng 10%."
    },
    {
     "n": 4,
     "en": "Increases the Shield Effect provided by the wearer by 12%. When an ally target holds a Shield provided by the wearer, the ally target's CRIT DMG increases by 15%.",
     "vi": "Khiến lượng Khiên mà người trang bị cung cấp tăng 12%, khi mục tiêu phe ta có Khiên do người trang bị cung cấp, Sát Thương Bạo Kích tăng 15%."
    }
   ]
  },
  "129": {
   "vi": "Cô Gái Phép Thuật Công Lao Lấp Lánh",
   "en": "Ever-Glorious Magical Girl",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1029,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "Increases CRIT DMG by 16%.",
     "vi": "Sát Thương Bạo Kích tăng 16%."
    },
    {
     "n": 4,
     "en": "The Elation DMG dealt by the wearer and their memosprites ignores 10% of targets' DEF. For every 5 accumulated Punchline allies gain, the Elation DMG dealt additionally ignores 1% of targets' DEF, stacking up to 10 time(s).",
     "vi": "Sát Thương Vui Vẻ gây ra bởi người trang bị và Linh Hồn Ký Ức của người này sẽ bỏ qua 10% Phòng Thủ của mục tiêu, phe ta cứ tích lũy nhận 5 Điểm Hài Hước, Sát Thương Vui Vẻ gây ra sẽ bỏ qua thêm 1% Phòng Thủ của mục tiêu, tối đa cộng dồn 10 tầng."
    }
   ]
  },
  "130": {
   "vi": "Nhà Chiêm Tinh Tuân Mệnh Trời",
   "en": "Diviner of Distant Reach",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1030,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "Increases SPD by 6%.",
     "vi": "Tốc Độ tăng 6%."
    },
    {
     "n": 4,
     "en": "Before entering combat, if the wearer's SPD is greater than or equal to 120/160, increases the wearer's CRIT Rate by 10%/18%. When the wearer uses Elation Skill for the first time in each battle, increases all allies' Elation by 10%. This effect cannot stack.",
     "vi": "Trước khi vào chiến đấu, nếu Tốc Độ của người trang bị lớn hơn hoặc bằng 120/160, sẽ khiến Tỷ Lệ Bạo Kích của người trang bị tăng 10%/18%. Khi người trang bị lần đầu tiên thi triển kỹ năng Vui Vẻ trong mỗi trận đấu, sẽ khiến Độ Vui Vẻ của toàn phe ta tăng 10%, hiệu ứng này không thể cộng dồn."
    }
   ]
  },
  "131": {
   "vi": "Biển Sao Như Hoa Tiêu Isee Nhìn Thấy",
   "en": "As Navigator Isee Sees It",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1031,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "Increases ATK by 12%.",
     "vi": "Tấn Công tăng 12%."
    },
    {
     "n": 4,
     "en": "When the wearer enters combat or uses Skill, the DMG dealt by their Skill and Ultimate increases by 18%, stacking up to 3 time(s). At the start of the wearer's turn or after using Ultimate, removes 1 stack(s) of this effect.",
     "vi": "Khi người trang bị vào chiến đấu/thi triển Chiến Kỹ, sẽ khiến sát thương Chiến Kỹ và Tuyệt Kỹ gây ra tăng 18%, tối đa cộng dồn 3 tầng, khi bắt đầu hiệp của người trang bị/sau khi thi triển Tuyệt Kỹ, xóa 1 tầng hiệu ứng này."
    }
   ]
  },
  "132": {
   "vi": "Bậc Thầy Rèn Đúc Thỉnh Vấn Tạo Hóa",
   "en": "Divine-Querying Master Smith",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1032,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "Increases Max HP by 12%.",
     "vi": "Giới Hạn HP tăng 12%."
    },
    {
     "n": 4,
     "en": "Increases the wearer's CRIT DMG dealt to enemy targets in the DEF reduction state by 28%. After the wearer inflicts the DEF reduction state on an enemy target, all allies gain \"Comburent\" for 2 turn(s). This effect cannot be stacked. The DMG dealt by ally targets with \"Comburent\" increases by 15%. This effect can be triggered again after the wearer uses an attack.",
     "vi": "Sát Thương Bạo Kích mà người trang bị gây ra cho mục tiêu phe địch ở trạng thái giảm Phòng Thủ tăng 28%. Sau khi người trang bị thi triển trạng thái giảm Phòng Thủ cho mục tiêu phe địch, khiến toàn thể phe ta nhận \"Tiếp Lửa\", duy trì 2 hiệp, hiệu ứng này không thể cộng dồn, sát thương do mục tiêu phe ta có hiệu ứng \"Tiếp Lửa\" gây ra tăng 15%. Hiệu ứng này có thể kích hoạt lại sau khi người trang bị thi triển tấn công."
    }
   ]
  },
  "133": {
   "vi": "Kẻ Khóc Thuê Thắp Sao Mộng Kịch",
   "en": "Dreamlit Actor",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1033,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "Increases SPD by 6%.",
     "vi": "Tốc Độ tăng 6%."
    },
    {
     "n": 4,
     "en": "When the wearer uses their Skill or Ultimate on one other ally target, increases the ability target's Elation by 16%, lasting for 3 turn(s). If the wearer has 10 or more points of Certified Banger, additionally increases all ally targets' CRIT DMG by 12%, lasting for 3 turn(s).",
     "vi": "Khi người trang bị thi triển Chiến Kỹ hoặc Tuyệt Kỹ lên một mục tiêu khác của phe ta, khiến Độ Vui Vẻ của mục tiêu kỹ năng tăng 16%, duy trì 3 hiệp, nếu Việc Tốt Đáng Thưởng mà người trang bị sở hữu lớn hơn hoặc bằng 10 điểm, thì khiến Sát Thương Bạo Kích của toàn bộ mục tiêu phe ta tăng thêm 12%, duy trì 3 hiệp."
    }
   ]
  },
  "134": {
   "vi": "Kẻ Dị Đoan Nuốt Chửng Trái Cấm",
   "en": "The Edacious Heretic",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1034,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "Increases CRIT DMG by 16%.",
     "vi": "Sát Thương Bạo Kích tăng 16%."
    },
    {
     "n": 4,
     "en": "Increases DMG dealt by the wearer's Basic ATK by 36%. When the wearer uses Basic ATK, increases the wearer's ATK by 20%, lasting for 2 turn(s).",
     "vi": "Khiến sát thương Tấn Công Thường của người trang bị gây ra tăng 36%. Khi người trang bị thi triển Tấn Công Thường, khiến Tấn Công của người trang bị tăng 20%, duy trì 2 hiệp."
    }
   ]
  },
  "135": {
   "vi": "Đội Cận Vệ Nữ Hoàng Trung Thành Bảo Vệ Giấc Mơ",
   "en": "Loyal Dreamward Empressguard",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1035,
   "planar": false,
   "bonus": [
    {
     "n": 2,
     "en": "",
     "vi": ""
    },
    {
     "n": 4,
     "en": "",
     "vi": ""
    }
   ]
  },
  "301": {
   "vi": "Trạm Phong Ấn Không Gian",
   "en": "Space Sealing Station",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 1,
   "planar": true,
   "bonus": [
    {
     "n": 2,
     "en": "Increases the wearer's ATK by 12%. When the wearer's SPD reaches 120 or higher, the wearer's ATK increases by an extra 12%.",
     "vi": "Tăng 12% Tấn Công của người trang bị. Khi tốc độ của người trang bị từ 120 trở lên, Tấn Công tăng thêm 12%."
    }
   ]
  },
  "302": {
   "vi": "Xianzhou Không Có Tuổi",
   "en": "Fleet of the Ageless",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 2,
   "planar": true,
   "bonus": [
    {
     "n": 2,
     "en": "Increases the wearer's Max HP by 12%. When the wearer's SPD reaches 120 or higher, all allies' ATK increases by 8%.",
     "vi": "Tăng 12% Giới Hạn HP của người trang bị. Khi tốc độ của người trang bị từ 120 trở lên, Tấn Công của toàn phe ta tăng 8%."
    }
   ]
  },
  "303": {
   "vi": "Công Ty Kinh Doanh Liên Ngân Hà",
   "en": "Pan-Cosmic Commercial Enterprise",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 3,
   "planar": true,
   "bonus": [
    {
     "n": 2,
     "en": "Increases the wearer's Effect Hit Rate by 10%. Meanwhile, the wearer's ATK increases by an amount that is equal to 25% of the current Effect Hit Rate, up to a maximum increase of 25%.",
     "vi": "Tăng 10% Chính Xác Hiệu Ứng của người trang bị. Đồng thời tăng Tấn Công bằng 25% Chính Xác Hiệu Ứng hiện tại của người trang bị, tối đa tăng 25%."
    }
   ]
  },
  "304": {
   "vi": "Belobog Của Đấng Kiến Tạo",
   "en": "Belobog of the Architects",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 4,
   "planar": true,
   "bonus": [
    {
     "n": 2,
     "en": "Increases the wearer's DEF by 15%. When the wearer's Effect Hit Rate is 50% or higher, the wearer gains an extra 15% DEF.",
     "vi": "Tăng 15% Phòng Thủ của người trang bị. Khi Chính Xác Hiệu Ứng của người trang bị từ 50% trở lên, Phòng Thủ tăng thêm 15%."
    }
   ]
  },
  "305": {
   "vi": "Máy Sai Lệch Hành Tinh",
   "en": "Celestial Differentiator",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 5,
   "planar": true,
   "bonus": [
    {
     "n": 2,
     "en": "Increases the wearer's CRIT DMG by 16%. When the wearer's current CRIT DMG reaches 120% or higher, after entering battle, the wearer's CRIT Rate increases by 60% until the end of their first attack.",
     "vi": "Khiến sát thương Bạo Kích của người trang bị tăng 16%. Khi sát thương Bạo Kích của người trang bị từ 120% trở lên, sau khi vào chiến đấu, Tỷ Lệ Bạo Kích của người trang bị tăng 60%, duy trì đến khi kết thúc thi triển lần đầu tấn công."
    }
   ]
  },
  "306": {
   "vi": "Salsotto Dừng Xoay",
   "en": "Inert Salsotto",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 6,
   "planar": true,
   "bonus": [
    {
     "n": 2,
     "en": "Increases the wearer's CRIT Rate by 8%. When the wearer's current CRIT Rate reaches 50% or higher, the DMG dealt by the wearer's Ultimate and Follow-Up ATK increases by 15%.",
     "vi": "Tăng 8% Tỷ Lệ Bạo Kích của người trang bị. Khi Tỷ Lệ Bạo Kích của người đó từ 50% trở lên, sẽ tăng 15% sát thương của Tuyệt Kỹ và Đòn Đánh Theo Sau gây ra."
    }
   ]
  },
  "307": {
   "vi": "Talia - Vương Quốc Trộm Cướp",
   "en": "Talia: Kingdom of Banditry",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 7,
   "planar": true,
   "bonus": [
    {
     "n": 2,
     "en": "Increases the wearer's Break Effect by 16%. When the wearer's SPD reaches 145 or higher, the wearer's Break Effect increases by an extra 20%.",
     "vi": "Tăng 16% Tấn Công Kích Phá của người trang bị. Khi tốc độ của người trang bị từ 145 trở lên, Tấn Công Kích Phá tăng thêm 20%."
    }
   ]
  },
  "308": {
   "vi": "Vonwacq Hoạt Bát",
   "en": "Sprightly Vonwacq",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 8,
   "planar": true,
   "bonus": [
    {
     "n": 2,
     "en": "Increases the wearer's Energy Regeneration Rate by 5%. When the wearer's SPD reaches 120 or higher, the wearer's action is Advanced Forward by 40% immediately upon entering battle.",
     "vi": "Tăng 5% hiệu suất hồi Năng Lượng của người trang bị. Khi tốc độ của người trang bị từ 120 trở lên, vào chiến đấu sẽ lập tức Ưu Tiên Hành Động 40%."
    }
   ]
  },
  "309": {
   "vi": "Đấu Trường Ngôi Sao",
   "en": "Rutilant Arena",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 9,
   "planar": true,
   "bonus": [
    {
     "n": 2,
     "en": "Increases the wearer's CRIT Rate by 8%. When the wearer's current CRIT Rate reaches 70% or higher, DMG dealt by Basic ATK and Skill increases by 20%.",
     "vi": "Tăng 8% tỷ lệ Bạo Kích của người trang bị. Khi tỷ lệ Bạo Kích của người đó từ 70% trở lên, sẽ tăng 20% sát thương gây ra khi thi triển Tấn Công Thường hoặc Chiến Kỹ"
    }
   ]
  },
  "310": {
   "vi": "Bộ Khung Bị Gãy",
   "en": "Broken Keel",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 10,
   "planar": true,
   "bonus": [
    {
     "n": 2,
     "en": "Increases the wearer's Effect RES by 10%. When the wearer's Effect RES is at 30% or higher, all allies' CRIT DMG increases by 10%.",
     "vi": "Tăng 10% Kháng Hiệu Ứng của người trang bị. Khi Kháng Hiệu Ứng của người trang bị từ 30% trở lên, Sát Thương Bạo Kích của toàn bộ phe ta tăng 10%."
    }
   ]
  },
  "311": {
   "vi": "Glamoth, Chiến Tuyến Không Trung",
   "en": "Firmament Frontline: Glamoth",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 11,
   "planar": true,
   "bonus": [
    {
     "n": 2,
     "en": "Increases the wearer's ATK by 12%. When the wearer's SPD is equal to or higher than 135/160, the wearer deals 12%/18% more DMG.",
     "vi": "Tăng 12% Tấn Công của người trang bị. Khi tốc độ của người trang bị từ 135/160 trở lên, sát thương do người trang bị gây ra tăng 12%/18%."
    }
   ]
  },
  "312": {
   "vi": "Penacony, Vùng Đất Của Những Giấc Mơ",
   "en": "Penacony, Land of the Dreams",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 12,
   "planar": true,
   "bonus": [
    {
     "n": 2,
     "en": "Increases wearer's Energy Regeneration Rate by 5%. Increases DMG by 10% for all other allies that are of the same Type as the wearer.",
     "vi": "Tăng 5% hiệu suất hồi Năng Lượng của người trang bị. Khiến nhân vật khác trong đội của phe ta có cùng thuộc tính với người trang bị tăng 10% sát thương gây ra."
    }
   ]
  },
  "313": {
   "vi": "Hành Tinh Vô Chủ Sigonia",
   "en": "Sigonia, the Unclaimed Desolation",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 13,
   "planar": true,
   "bonus": [
    {
     "n": 2,
     "en": "Increases the wearer's CRIT Rate by 4%. When an enemy target gets defeated, the wearer's CRIT DMG increases by 4%, stacking up to 10 time(s).",
     "vi": "Khiến tỷ lệ Bạo Kích của người trang bị tăng 4%. Khi kẻ địch bị tiêu diệt, Sát Thương Bạo Kích của người trang bị tăng 4%, tối đa cộng dồn 10 tầng."
    }
   ]
  },
  "314": {
   "vi": "Izumo Hiện Thế Và Thần Quốc Cõi Trời",
   "en": "Izumo Gensei and Takama Divine Realm",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 14,
   "planar": true,
   "bonus": [
    {
     "n": 2,
     "en": "Increases the wearer's ATK by 12%. When entering battle, if at least one teammate follows the same Path as the wearer, then the wearer's CRIT Rate increases by 12%.",
     "vi": "Tăng 12% Tấn Công của người trang bị. Khi vào chiến đấu, nếu có ít nhất 1 đồng đội cùng Vận Mệnh với người trang bị, thì Tỷ Lệ Bạo Kích của người trang bị tăng 12%."
    }
   ]
  },
  "315": {
   "vi": "Duran - Vương Triều Sói Hoang",
   "en": "Duran, Dynasty of Running Wolves",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 15,
   "planar": true,
   "bonus": [
    {
     "n": 2,
     "en": "When an ally character uses a Follow-Up ATK, the wearer gains 1 stack of \"Merit,\" stacking up to 5 time(s). Each stack of \"Merit\" increases the DMG dealt by the wearer's Follow-Up ATKs by 5%. When there are 5 stacks, additionally increases the wearer's CRIT DMG by 25%.",
     "vi": "Khi nhân vật phe ta thi triển Đòn Đánh Theo Sau, người trang bị sẽ nhận 1 tầng Công Huân, tối đa cộng dồn 5 tầng. Mỗi tầng Công Huân sẽ khiến sát thương Đòn Đánh Theo Sau của người trang bị gây ra tăng 5%, khi cộng dồn đầy 5 tầng, tăng thêm 25% Sát Thương Bạo Kích của người trang bị."
    }
   ]
  },
  "316": {
   "vi": "Cung Điện Rèn Đúc Kiếp Hỏa Liên Đăng",
   "en": "Forge of the Kalpagni Lantern",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 16,
   "planar": true,
   "bonus": [
    {
     "n": 2,
     "en": "Increases the wearer's SPD by 6%. When the wearer hits an enemy target that has Fire Weakness, the wearer's Break Effect increases by 40%, lasting for 1 turn(s).",
     "vi": "Tăng 6% Tốc Độ của người trang bị. Khi người trang bị đánh trúng kẻ địch có Điểm Yếu Hỏa, Tấn Công Kích Phá tăng 40%, duy trì 1 hiệp."
    }
   ]
  },
  "317": {
   "vi": "Biển Lục Địa Chìm - Lushaka",
   "en": "Lushaka, the Sunken Seas",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 17,
   "planar": true,
   "bonus": [
    {
     "n": 2,
     "en": "Increases the wearer's Energy Regeneration Rate by 5%. If the wearer is not the first character in the team lineup, then increases the ATK of the first character in the team lineup by 12%.",
     "vi": "Khiến Hiệu Suất Hồi Năng Lượng của người trang bị tăng 5%, nếu người trang bị không phải nhân vật vị trí đầu tiên trong đội, thì sẽ khiến Tấn Công của nhân vật ở vị trí đầu tiên trong đội tăng 12%."
    }
   ]
  },
  "318": {
   "vi": "Công Viên Chuối Kỳ Ảo",
   "en": "The Wondrous BananAmusement Park",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 18,
   "planar": true,
   "bonus": [
    {
     "n": 2,
     "en": "Increases the wearer's CRIT DMG by 16%. When a target summoned by the wearer is on the field, CRIT DMG additionally increases by 32%.",
     "vi": "Khiến Sát Thương Bạo Kích của người trang bị tăng 16%, khi tồn tại mục tiêu mà người trang bị triệu hồi, Sát Thương Bạo Kích sẽ tăng thêm 32%."
    }
   ]
  },
  "319": {
   "vi": "Vùng Đất Nhặt Hài Cốt Tĩnh Lặng",
   "en": "Bone Collection's Serene Demesne",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 19,
   "planar": true,
   "bonus": [
    {
     "n": 2,
     "en": "Increases the wearer's Max HP by 12%. When the wearer's Max HP is 5000 or higher, increases the wearer's and their memosprite's CRIT DMG by 28%.",
     "vi": "Tăng 12% Giới Hạn HP của người trang bị. Khi Giới Hạn HP của người trang bị lớn hơn hoặc bằng 5000, sẽ tăng 28% Sát Thương Bạo Kích của người trang bị và Linh Hồn Ký Ức của người đó."
    }
   ]
  },
  "320": {
   "vi": "Đại Thụ Trầm Tư",
   "en": "Giant Tree of Rapt Brooding",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 20,
   "planar": true,
   "bonus": [
    {
     "n": 2,
     "en": "Increases the wearer's SPD by 6%. When the wearer's SPD is 135/180 or higher, the wearer and their memosprite's Outgoing Healing increases by 12%/20%.",
     "vi": "Khiến Tốc Độ của người trang bị tăng 6%. Khi Tốc Độ của người trang bị từ 135/180 trở lên, thì Lượng Trị Liệu của người trang bị và Linh Hồn Ký Ức của người đó sẽ tăng 12%/20%."
    }
   ]
  },
  "321": {
   "vi": "Thiên Đường Yêu Tinh Dệt Mộng",
   "en": "Arcadia of Woven Dreams",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 21,
   "planar": true,
   "bonus": [
    {
     "n": 2,
     "en": "When the number of ally targets on the field is not equal to 4, for every 1 additional/missing ally target, increases the DMG dealt by the wearer and their memosprite by 9%/12%, stacking up to 4/3 time(s).",
     "vi": "Khi số lượng mục tiêu của đội ngũ phe ta ở trong trận hiện tại không bằng 4, mỗi khi thêm/mất 1 mục tiêu phe ta, sẽ khiến sát thương gây ra bởi người trang bị và Linh Hồn Ký Ức của người đó tăng 9%/12%, tối đa cộng dồn 4/3 tầng."
    }
   ]
  },
  "322": {
   "vi": "Bờ Biển Men Say",
   "en": "Revelry by the Sea",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 22,
   "planar": true,
   "bonus": [
    {
     "n": 2,
     "en": "Increases the wearer's ATK by 12%. When the wearer's ATK is higher than or equal to 2400/3600, increases the DoT DMG dealt by 12%/24% respectively.",
     "vi": "Khiến Tấn Công của người trang bị tăng 12%. Khi Tấn Công của người trang bị lớn hơn hoặc bằng 2400/3600, sẽ khiến Sát Thương Duy Trì gây ra tăng thêm 12%/24%."
    }
   ]
  },
  "323": {
   "vi": "Vùng Đất Vĩnh Hằng Amphoreus",
   "en": "Amphoreus, The Eternal Land",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 23,
   "planar": true,
   "bonus": [
    {
     "n": 2,
     "en": "Increases the wearer's CRIT Rate by 8%. While the wearer's memosprite is on the field, increases all allies' SPD by 8%. This effect cannot be stacked.",
     "vi": "Khiến Tỷ Lệ Bạo Kích của người trang bị tăng 8%. Khi Linh Hồn Ký Ức của người trang bị trong trận, Tốc Độ của toàn bộ phe ta tăng 8%, hiệu ứng này không thể cộng dồn."
    }
   ]
  },
  "324": {
   "vi": "Tengoku@Livestream",
   "en": "Tengoku@Livestream",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 24,
   "planar": true,
   "bonus": [
    {
     "n": 2,
     "en": "Increases the wearer's CRIT DMG by 16%. If 3 or more Skill Points are consumed in the same turn, additionally increases the wearer's CRIT DMG by 32%, lasting for 3 turns.",
     "vi": "Khiến Sát Thương Bạo Kích của người trang bị tăng 16%. Nếu trong cùng một hiệp tiêu hao từ 3 Điểm Chiến Kỹ trở lên, sẽ khiến Sát Thương Bạo Kích của người trang bị tăng thêm 32%, duy trì 3 hiệp."
    }
   ]
  },
  "325": {
   "vi": "Punklorde Ải Zero",
   "en": "Punklorde Stage Zero",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 25,
   "planar": true,
   "bonus": [
    {
     "n": 2,
     "en": "Increases the wearer's Elation by 8%. When Elation reaches 40%/80% for the first time in combat, increases the wearer's CRIT DMG by 20%/32%.",
     "vi": "Khiến Độ Vui Vẻ của người trang bị tăng 8%. Trong chiến đấu, khi Độ Vui Vẻ lần đầu đạt 40%/80%, khiến Sát Thương Bạo Kích của người trang bị tăng 20%/32%."
    }
   ]
  },
  "326": {
   "vi": "Thành Phố Ngàn Sao Hội Tụ",
   "en": "City of Converging Stars",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 26,
   "planar": true,
   "bonus": [
    {
     "n": 2,
     "en": "When the wearer uses Follow-Up ATK, increases ATK by 24% for 2 turn(s). When an enemy target gets defeated, increases CRIT DMG for all allies by 12% in the current battle. This effect cannot stack.",
     "vi": "Khi người trang bị thi triển Đòn Đánh Theo Sau, Tấn Công tăng 24%, duy trì 2 hiệp. Khi mục tiêu phe địch bị tiêu diệt, Sát Thương Bạo Kích toàn phe ta trong trận này tăng 12%, hiệu ứng này không thể cộng dồn."
    }
   ]
  },
  "327": {
   "vi": "Điểm Khởi Hành Sao Rơi",
   "en": "Fallen Star Anchorage",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 27,
   "planar": true,
   "bonus": [
    {
     "n": 2,
     "en": "Increases the wearer's CRIT Rate by 8%. When entering combat, if the wearer and another teammate are both Trailblaze Companions characters, increases the wearer's CRIT DMG by 32%.",
     "vi": "Tăng 8% Tỷ Lệ Bạo Kích của người trang bị. Khi vào chiến đấu, nếu người trang bị và một đồng đội khác đều là nhân vật Đồng Hành Khai Phá, tăng 32% Sát Thương Bạo Kích của người trang bị."
    }
   ]
  },
  "328": {
   "vi": "Viện Nghiên Cứu Sinh Học Vũ Trụ",
   "en": "Cosmic Life Sciences Institute",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 28,
   "planar": true,
   "bonus": [
    {
     "n": 2,
     "en": "When entering combat, if the wearer's Max Energy is greater than or equal to 200, for every 1 excess point, increases the wearer's DMG dealt by 0.2%, up to a max increase of 32%.",
     "vi": "Khi vào chiến đấu, nếu Giới Hạn Năng Lượng của người trang bị lớn hơn hoặc bằng 200 điểm, cứ vượt quá 1 điểm sẽ khiến sát thương do người trang bị gây ra tăng 0.2%, tối đa tăng 32%."
    }
   ]
  },
  "329": {
   "vi": "Vui Vẻ Phút Chốc Của Thần",
   "en": "God's Moment of Joy",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 29,
   "planar": true,
   "bonus": [
    {
     "n": 2,
     "en": "Increases the wearer's SPD by 6%. When the wearer's Elation stat reaches 40% or higher, advances the wearer's action by 40% immediately upon entering combat.",
     "vi": "Tăng 6% Tốc Độ của người trang bị. Khi Độ Vui Vẻ của người trang bị lớn hơn hoặc bằng 40%, khi vào chiến đấu sẽ lập tức Ưu Tiên Hành Động 40%."
    }
   ]
  },
  "330": {
   "vi": "Viện Dị Dung Á Không Gian",
   "en": "Subspace ASC Center",
   "stars": [
    2,
    3,
    4,
    5
   ],
   "sort": 30,
   "planar": true,
   "bonus": [
    {
     "n": 2,
     "en": "Increases the wearer's SPD by 6%. When the wearer's SPD reaches 145 or higher, increases all allies' Break Effect by 18% after entering combat. This effect cannot stack.",
     "vi": "Tăng 6% Tốc Độ của người trang bị, khi Tốc Độ của người trang bị lớn hơn hoặc bằng 145, sau khi vào chiến đấu sẽ tăng 18% Tấn Công Kích Phá của toàn phe ta, hiệu ứng này không thể cộng dồn."
    }
   ]
  }
 }
};
