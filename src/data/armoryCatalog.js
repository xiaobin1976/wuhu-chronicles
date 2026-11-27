// -------------------- 2.5 百兵神机阁：100种神兵、重甲、名驹、兵书与器魂专属绝技大典 --------------------
      // 每把武器拥有：独立图标、稀有度(1-4)、攻击速度倍率(spdMult)、武器模型(visualKind)、元素属性(element)，以及佩用即解锁的【器魂专属绝技】(weaponSkill)！
      function _mkWep(id, cat, visualKind, rarity, name, atk, crit, agi, spdMult, element, price, owned, skName, skCost, skRange, skAoe, skMult, vfx, desc, skExtra = {}) {
        return Object.assign({
          id, slot: 'weapon', cat, visualKind, rarity, name,
          atk, crit, agi, spdMult, element, price, owned, desc,
          weaponSkill: Object.assign({
            id: 'wsk_' + id,
            isWeaponSkill: true,
            weaponName: name,
            name: skName,
            mpCost: skCost,
            range: skRange,
            aoe: skAoe,
            mult: skMult,
            animType: vfx,
            element: element,
            type: 'damage',
            quote: `“神兵【${name}】出鞘——看招·${skName}！”`,
            desc: `【${name}·器魂技】消耗${skCost}真气：射程${skRange}${skAoe ? '·十字范围' : ''}，造成${Math.round(skMult * 100)}%${element !== 'phys' ? '属性' : '破甲'}伤害！`
          }, skExtra)
        });
      }

      function _mkRelic(id, subIcon, rarity, name, stats, price, owned, desc) {
        return Object.assign({
          id, slot: 'relic', cat: 'relic', subIcon, rarity, name, price, owned, desc
        }, stats);
      }

      const ARMORY_ITEMS = [
        // ==================== 一、刀剑部（16柄：轻剑、子母双剑、玄铁巨剑、冰火雷神剑） ====================
        _mkWep('w_sw_01', 'sword', 'sword', 1, '精铁环首刀', 4, 4, 1, 1.05, 'phys', 80, false, '环首快斩', 20, 1, 0, 1.28, 'sword_combo', '军中制式精铁快刀，出刀利落。'),
        _mkWep('w_huanshou', 'sword', 'sword', 1, '百炼环首剑', 6, 6, 1, 1.05, 'phys', 0, true, '百炼破甲刺', 22, 1, 0, 1.32, 'sword_combo', '晋室尚方百炼精钢锻造，锋锐破甲。', { ignoreDef: 0.25 }),
        _mkWep('w_sw_03', 'sword', 'sword', 2, '洛水秋风剑', 8, 8, 3, 1.15, 'wind', 150, false, '秋风卷叶斩', 26, 1, 1, 1.35, 'gale_tornado', '剑身轻灵如秋水，挥舞间自带旋风剑气。'),
        _mkWep('w_sw_04', 'sword', 'twin_sword', 2, '鸳鸯子母双剑', 9, 12, 4, 1.26, 'phys', 180, false, '双蝶穿花乱舞', 28, 1, 0, 1.42, 'phantom_clones', '一长一短左右双持，攻速极快连绵不绝！'),
        _mkWep('w_sw_05', 'sword', 'greatsword', 2, '斩马玄铁阔剑', 12, 5, -1, 0.90, 'phys', 195, false, '断岳斩马劈', 30, 1, 0, 1.48, 'earth_tectonic', '长达五尺的破骑重剑，专斩具装马腿。', { ignoreDef: 0.30 }),
        _mkWep('w_sw_06', 'sword', 'sword', 2, '白虹寒霜剑', 10, 9, 2, 1.08, 'ice', 220, false, '寒霜凝血斩', 32, 2, 0, 1.44, 'frost_glacier', '塞外寒铁淬炼，剑气所至冰封三尺！', { debuff: true }),
        _mkWep('w_sw_07', 'sword', 'sword', 2, '赤纹烈火刀', 11, 8, 1, 1.06, 'fire', 230, false, '烈焰燎原斩', 32, 1, 1, 1.42, 'fire_phoenix', '刀背镶嵌赤铜火槽，挥斩时烈焰腾空。', { setFire: true }),
        _mkWep('w_sw_08', 'sword', 'sword', 3, '青釭削铁剑', 14, 12, 3, 1.12, 'phys', 310, false, '削铁如泥一闪', 36, 1, 0, 1.55, 'sword_tsunami', '削铁如泥的传世宝刃，无视敌方半数重甲！', { ignoreDef: 0.50 }),
        _mkWep('w_sw_09', 'sword', 'twin_sword', 3, '干将莫邪雌雄剑', 15, 16, 5, 1.28, 'fire', 360, false, '阴阳双剑合璧', 40, 2, 1, 1.58, 'flying_sword_array', '铸剑鼻祖挚情双剑，化作漫天剑影绞杀敌阵！'),
        _mkWep('w_sw_10', 'sword', 'sword', 3, '七星龙渊宝剑', 15, 14, 4, 1.14, 'star', 380, false, '北斗七星剑阵', 42, 2, 1, 1.60, 'starfall_meteors', '剑身铭刻北斗七星，引星辰坠落轰击敌军！'),
        _mkWep('w_sw_11', 'sword', 'greatsword', 3, '巨阙破城重剑', 19, 8, -2, 0.86, 'phys', 390, false, '巨阙崩山裂地', 44, 1, 1, 1.66, 'earth_tectonic', '钝重无锋、大巧不工，一剑劈裂城门磐石！', { ignoreDef: 0.45 }),
        _mkWep('w_sw_12', 'sword', 'sword', 3, '紫电奔雷剑', 16, 15, 5, 1.20, 'thunder', 410, false, '紫电惊雷闪', 42, 2, 0, 1.64, 'heaven_thunder_fire', '剑锋缠绕紫金电弧，出剑快若奔雷！', { ignoreDef: 0.55 }),
        _mkWep('w_sw_13', 'sword', 'sword', 4, '冰魄昆仑神剑', 20, 16, 4, 1.15, 'ice', 520, false, '昆仑千里冰封', 48, 2, 1, 1.72, 'frost_glacier', '万年昆仑玄冰铸就，一剑冻结十里沙场！', { debuff: true }),
        _mkWep('w_sw_14', 'sword', 'sword', 4, '赤霄炎帝神剑', 22, 18, 4, 1.15, 'fire', 560, false, '赤霄火凤焚城', 50, 2, 1, 1.78, 'fire_phoenix', '汉高祖斩蛇帝道神剑，召唤百丈火凤焚灭群胡！', { setFire: true }),
        _mkWep('w_sw_15', 'sword', 'twin_sword', 4, '天外飞仙子母剑', 21, 22, 7, 1.32, 'holy', 590, false, '万剑归宗天阵', 52, 3, 1, 1.80, 'flying_sword_array', '御使三十六口飞剑凌空齐射，万剑归宗无坚不摧！'),
        _mkWep('w_sw_16', 'sword', 'greatsword', 4, '太阿镇国皇道剑', 25, 20, 3, 1.10, 'holy', 680, false, '太阿皇道天谴', 55, 2, 1, 1.88, 'holy_judgement', '武库令遗命镇国古剑，引九天皇道金光劈碎乱世！', { ignoreDef: 0.60 }),

        // ==================== 二、枪槊部（14杆：轻骑枪、钩镰枪、蛇矛、冰火雷神槊） ====================
        _mkWep('w_sp_01', 'spear', 'spear', 1, '白蜡点钢枪', 5, 5, 2, 1.08, 'phys', 85, false, '点钢疾刺', 20, 1, 0, 1.30, 'spear_charge', '韧木枪杆配精钢枪尖，步骑皆宜。'),
        _mkWep('w_yinqiang', 'spear', 'spear', 2, '并州破虏枪', 9, 8, 3, 1.10, 'phys', 190, false, '并州破甲突', 26, 2, 0, 1.40, 'sonic_lance_charge', '刘琨麾下精骑长槊，专破塞北连环重甲。', { ignoreDef: 0.35 }),
        _mkWep('w_sp_03', 'spear', 'spear', 2, '钩镰破马枪', 10, 10, 2, 1.05, 'phys', 210, false, '钩镰断蹄刺', 28, 2, 0, 1.44, 'sonic_lance_charge', '枪头带倒钩侧刃，专钩连环铁骑马腿！', { debuff: true }),
        _mkWep('w_sp_04', 'spear', 'spear', 2, '梨花赤焰枪', 11, 9, 3, 1.12, 'fire', 235, false, '火树银花百烈枪', 32, 2, 1, 1.45, 'fire_phoenix', '枪缨夹藏火药喷筒，冲阵时烈火纷飞！', { setFire: true }),
        _mkWep('w_sp_05', 'spear', 'snake_spear', 2, '曲刃青蛇矛', 12, 11, 2, 1.08, 'poison', 250, false, '毒龙出洞刺', 30, 2, 0, 1.46, 'venom_miasma', '蜿蜒如毒蛇吐信，破甲后令敌军流血虚弱。', { debuff: true }),
        _mkWep('w_sp_06', 'spear', 'spear', 3, '寒冰透骨长槊', 14, 12, 3, 1.12, 'ice', 320, false, '玄冰封魂破', 36, 2, 1, 1.54, 'frost_glacier', '朔方极寒陨铁打造，一枪刺出冰棱炸裂！', { debuff: true }),
        _mkWep('w_sp_07', 'spear', 'spear', 3, '虎头湛金枪', 16, 13, 4, 1.14, 'holy', 350, false, '猛虎啸谷贯日枪', 38, 2, 1, 1.58, 'sonic_lance_charge', '吞金虎头枪吞吐寒芒，威震三军！'),
        _mkWep('w_sp_08', 'spear', 'snake_spear', 3, '丈八点钢蛇矛', 17, 15, 3, 1.10, 'blood', 380, false, '狂蟒撕天刺', 40, 2, 1, 1.62, 'crimson_dragon_apocalypse', '矛长一丈八尺，横扫如赤蟒翻江！', { lifesteal: 0.25 }),
        _mkWep('w_sp_09', 'spear', 'spear', 3, '疾风追月银枪', 15, 16, 6, 1.24, 'wind', 395, false, '疾风暴雨百裂枪', 40, 2, 1, 1.60, 'gale_tornado', '枪出如狂风骤雨，瞬息连刺数十枪！'),
        _mkWep('w_sp_10', 'spear', 'spear', 3, '紫雷穿云槊', 17, 14, 4, 1.16, 'thunder', 420, false, '雷霆穿云破重铠', 44, 2, 0, 1.68, 'heaven_thunder_fire', '引天雷入枪尖，铁浮屠重铠一触即溃！', { ignoreDef: 0.60 }),
        _mkWep('w_sp_11', 'spear', 'spear', 4, '盘龙透甲金槊', 20, 16, 4, 1.15, 'holy', 510, false, '金龙破城贯九霄', 48, 2, 1, 1.74, 'holy_judgement', '金龙缠杆重槊，专破十重铁甲连环马！', { ignoreDef: 0.55 }),
        _mkWep('w_sp_12', 'spear', 'spear', 4, '冰河世纪神枪', 21, 17, 5, 1.16, 'ice', 540, false, '冰河绝狱破阵枪', 50, 2, 1, 1.76, 'frost_glacier', '枪锋所向化作万里冰川，封锁敌军行动！', { debuff: true }),
        _mkWep('w_sp_13', 'spear', 'spear', 4, '沥泉盘龙神枪', 23, 19, 5, 1.18, 'star', 600, false, '星河坠地破军枪', 52, 3, 1, 1.82, 'starfall_meteors', '灵泉神铁所铸传奇名枪，如流星贯地！'),
        _mkWep('w_sp_14', 'spear', 'spear', 4, '霸王裂天龙胆枪', 26, 22, 5, 1.16, 'blood', 670, false, '霸王枪挑山河碎', 56, 2, 1, 1.90, 'crimson_dragon_apocalypse', '盖世霸王神兵，一枪挑飞千军万马！', { lifesteal: 0.30, ignoreDef: 0.50 }),

        // ==================== 三、戟斧锤重兵部（14件：巨斧、重锤、双刃戟、方天戟） ====================
        _mkWep('w_hv_01', 'heavy', 'battleaxe', 1, '精钢开山斧', 7, 5, -1, 0.92, 'phys', 95, false, '开山猛劈', 22, 1, 0, 1.34, 'earth_tectonic', '沉猛樵铁战斧，势大力沉。'),
        _mkWep('w_hv_02', 'heavy', 'mace', 1, '八棱破甲铁锤', 8, 4, -2, 0.88, 'phys', 110, false, '震颅碎甲锤', 24, 1, 0, 1.36, 'earth_tectonic', '生铁实心战锤，隔着铁铠也能震伤内腑！', { ignoreDef: 0.35 }),
        _mkWep('w_hv_03', 'heavy', 'battleaxe', 2, '宣花板门巨斧', 12, 8, -1, 0.92, 'phys', 195, false, '旋风宣花横扫', 30, 1, 1, 1.44, 'earth_tectonic', '斧面宽如门板，横扫一周无人敢近。'),
        _mkWep('w_shuangji', 'heavy', 'halberd', 2, '盘龙双刃戟', 13, 10, 1, 1.02, 'blood', 235, false, '盘龙旋风斩', 32, 1, 1, 1.48, 'crimson_dragon_apocalypse', '武悼天王凶兵谱名器，大开大合横扫千军。'),
        _mkWep('w_hv_05', 'heavy', 'mace', 2, '狼牙碎骨重锤', 14, 9, -1, 0.90, 'blood', 245, false, '地裂崩岩砸', 34, 1, 1, 1.50, 'earth_tectonic', '布满尖锐倒刺的重锤，砸地石破天惊！', { ignoreDef: 0.40 }),
        _mkWep('w_hv_06', 'heavy', 'battleaxe', 3, '烈火熔岩战斧', 17, 11, 0, 0.94, 'fire', 330, false, '熔岩裂地斩', 38, 1, 1, 1.58, 'fire_bombard', '斧刃赤红如烙铁，劈地喷涌熔岩烈焰！', { setFire: true }),
        _mkWep('w_hv_07', 'heavy', 'mace', 3, '混元雷公金锤', 18, 12, 0, 0.92, 'thunder', 360, false, '雷公震天击', 40, 1, 1, 1.62, 'heaven_thunder_fire', '双锤相击引爆滚滚闷雷，专克重装骑兵！', { ignoreDef: 0.55 }),
        _mkWep('w_hv_08', 'heavy', 'halberd', 3, '恶来双铁戟', 18, 15, 2, 1.05, 'blood', 385, false, '古之恶来狂戟', 42, 1, 1, 1.64, 'crimson_dragon_apocalypse', '左右双戟重达八十斤，饮血愈战愈狂！', { lifesteal: 0.25 }),
        _mkWep('w_hv_09', 'heavy', 'halberd', 3, '寒狱玄冰大戟', 17, 13, 1, 1.00, 'ice', 395, false, '冰狱断魂斩', 42, 2, 1, 1.62, 'frost_glacier', '戟刃凝结万年寒霜，横扫冻结周遭敌阵！', { debuff: true }),
        _mkWep('w_hv_10', 'heavy', 'mace', 3, '凤翅镏金镋', 19, 14, 1, 0.98, 'holy', 415, false, '金凤裂甲击', 44, 1, 1, 1.66, 'holy_judgement', '倒马金镋，重骑克星！', { ignoreDef: 0.50 }),
        _mkWep('w_hv_11', 'heavy', 'battleaxe', 4, '刑天断岳神斧', 23, 16, 1, 0.95, 'blood', 530, false, '刑天舞干戚·崩山', 50, 1, 1, 1.80, 'earth_tectonic', '上古战神刑天凶威之斧，一斧劈出百丈地裂！', { lifesteal: 0.25, ignoreDef: 0.45 }),
        _mkWep('w_hv_12', 'heavy', 'halberd', 4, '方天画戟·无双', 24, 20, 4, 1.08, 'star', 580, false, '鬼神无双方天斩', 52, 2, 1, 1.84, 'starfall_meteors', '画杆方天戟，人中战神纵横沙场之绝器！'),
        _mkWep('w_hv_13', 'heavy', 'mace', 4, '擂鼓瓮金碎星锤', 26, 17, -1, 0.88, 'thunder', 610, false, '碎星天崩地裂锤', 54, 1, 1, 1.88, 'heaven_thunder_fire', '重逾百斤的纯金雷锤，落地如陨星砸世！', { ignoreDef: 0.68 }),
        _mkWep('w_hv_14', 'heavy', 'halberd', 4, '武悼朱龙噬天戟', 28, 24, 5, 1.12, 'fire', 700, false, '真·朱龙灭世狂澜', 58, 2, 1, 1.96, 'crimson_dragon_apocalypse', '左双刃矛、右月牙钩戟合一的终极帝器，赤龙吞天！', { lifesteal: 0.40, setFire: true }),

        // ==================== 四、弓弩远射部（14把：反曲弓、连发弩、冰火雷星神弓） ====================
        _mkWep('w_bw_01', 'bow', 'warbow', 1, '桑木雕翎猎弓', 4, 5, 2, 1.08, 'phys', 80, false, '双翎穿林箭', 20, 3, 0, 1.26, 'archer_bow_shot', '轻便柔韧的桑木反曲弓，精准稳定。'),
        _mkWep('w_bw_02', 'bow', 'warbow', 2, '陇右牛角强弓', 8, 9, 3, 1.10, 'phys', 175, false, '百步穿杨劲射', 26, 3, 0, 1.36, 'archer_bow_shot', '复合牛角与牛筋压制，劲力穿透铁叶甲！', { ignoreDef: 0.25 }),
        _mkWep('w_shennu', 'bow', 'crossbow', 2, '诸葛参连神弩', 9, 12, 4, 1.25, 'phys', 215, false, '暴雨参连十发', 30, 3, 1, 1.42, 'crossbow_storm', '机括匣装连发劲弩，一口气倾泻十余支破甲弩箭！'),
        _mkWep('w_bw_04', 'bow', 'warbow', 2, '赤羽火油战弓', 10, 10, 3, 1.10, 'fire', 235, false, '火矢烧营齐射', 32, 3, 1, 1.44, 'fire_arrow_rain', '箭头裹满猛火油布，射入敌阵即刻燃起大火！', { setFire: true }),
        _mkWep('w_bw_05', 'bow', 'warbow', 2, '追风翠羽轻弓', 9, 13, 6, 1.22, 'wind', 240, false, '疾风回旋连珠箭', 28, 4, 0, 1.40, 'gale_tornado', '御风增程4格超远狙杀，箭若流星！'),
        _mkWep('w_bw_06', 'bow', 'warbow', 3, '冰魄寒星宝弓', 13, 14, 4, 1.14, 'ice', 325, false, '寒星冰封箭雨', 36, 3, 1, 1.52, 'frost_glacier', '寒玉弓胎，箭落之处凝结尖锐冰柱刺穿敌骑！', { debuff: true }),
        _mkWep('w_bw_07', 'bow', 'crossbow', 3, '神臂破甲重弩', 16, 15, 2, 1.05, 'phys', 355, false, '神臂贯城破甲矢', 38, 4, 0, 1.62, 'crossbow_storm', '脚踏张弦重弩，四格之外一箭洞穿铁浮屠重铠！', { ignoreDef: 0.60 }),
        _mkWep('w_bw_08', 'bow', 'warbow', 3, '惊雷紫电雕弓', 15, 16, 5, 1.18, 'thunder', 380, false, '九霄雷霆落箭', 40, 3, 1, 1.58, 'heaven_thunder_fire', '弓弦震响如惊雷，羽箭化作落雷劈炸敌营！', { ignoreDef: 0.45 }),
        _mkWep('w_bw_09', 'bow', 'warbow', 3, '幽冥剧毒骨弓', 14, 17, 5, 1.16, 'poison', 370, false, '万蛊蚀心毒箭雨', 38, 3, 1, 1.54, 'venom_miasma', '塞外异兽白骨弯弓，毒雾弥漫削弱敌军攻防！', { debuff: true }),
        _mkWep('w_bw_10', 'bow', 'crossbow', 3, '暴雨梨花神机弩', 16, 18, 6, 1.32, 'star', 420, false, '暴雨梨花百连射', 44, 3, 1, 1.64, 'crossbow_storm', '唐门与武库秘传机括，漫天银针劲矢密不透风！'),
        _mkWep('w_bw_11', 'bow', 'warbow', 4, '大黄参天龙弓', 19, 18, 4, 1.15, 'holy', 510, false, '金乌贯日穿云箭', 48, 4, 1, 1.74, 'holy_judgement', '非神力不可开之大黄巨弓，金光巨箭贯穿天地！', { ignoreDef: 0.50 }),
        _mkWep('w_bw_12', 'bow', 'warbow', 4, '朱雀涅槃火神弓', 21, 19, 5, 1.18, 'fire', 560, false, '朱雀焚天万箭雨', 50, 4, 1, 1.80, 'fire_arrow_rain', '神鸟朱雀羽翼化弓，漫天赤焰火箭将敌阵化为焦土！', { setFire: true }),
        _mkWep('w_bw_13', 'bow', 'warbow', 4, '天狼坠星神弓', 22, 22, 6, 1.20, 'star', 610, false, '天狼星陨灭世箭', 52, 4, 1, 1.84, 'starfall_meteors', '一箭射落九天陨星砸向敌军大营，毁天灭地！'),
        _mkWep('w_bw_14', 'bow', 'warbow', 4, '轩辕射日神弓', 25, 25, 6, 1.22, 'holy', 690, false, '后羿九日俱焚箭', 56, 4, 1, 1.92, 'fire_phoenix', '上古射日神兵，金乌火凤齐出焚尽万敌！', { setFire: true, ignoreDef: 0.55 }),

        // ==================== 五、短刃暗器部（12件：匕首、分水刺、锁魂镰、火器） ====================
        _mkWep('w_dg_01', 'dagger', 'dagger', 1, '百炼防身短匕', 5, 8, 3, 1.22, 'phys', 80, false, '贴身疾戳三连', 18, 1, 0, 1.28, 'archer_close_knife', '藏于靴筒的锋利小刀，近身突刺快如闪电。'),
        _mkWep('w_yingren', 'dagger', 'dagger', 2, '幽燕寒月双刃', 8, 15, 5, 1.28, 'phys', 200, false, '寒月双刃封喉', 28, 1, 0, 1.44, 'ninja_backstab', '墨影秘传反手双短刃，夜战背刺寒芒封喉！', { guaranteedCrit: true }),
        _mkWep('w_dg_03', 'dagger', 'dagger', 2, '青磷淬毒蝎刺', 9, 14, 5, 1.26, 'poison', 220, false, '毒蝎蛰影连刺', 28, 2, 0, 1.40, 'venom_miasma', '刃尖喂有见血封喉奇毒，令敌军攻防大跌！', { debuff: true }),
        _mkWep('w_dg_04', 'dagger', 'chain_sickle', 2, '幽燕飞爪锁镰', 10, 13, 4, 1.20, 'wind', 240, false, '旋风锁镰绞杀', 30, 2, 1, 1.42, 'chain_reaper', '致敬《死士幽燕传》忍军锁镰，两格甩链勾魂收割！'),
        _mkWep('w_dg_05', 'dagger', 'dagger', 2, '霹雳猛火暗雷匣', 11, 12, 4, 1.18, 'fire', 255, false, '连环霹雳火雷轰', 32, 2, 1, 1.45, 'fire_bombard', '袖里乾坤连发猛火雷弹，轰炸一片火海！', { setFire: true }),
        _mkWep('w_dg_06', 'dagger', 'dagger', 3, '寒蝉透明冰刃', 13, 18, 6, 1.32, 'ice', 330, false, '冰影无痕刺', 36, 2, 0, 1.56, 'frost_glacier', '薄如蝉翼的玄冰短刃，刺入敌身瞬间冻结经脉！', { guaranteedCrit: true }),
        _mkWep('w_dg_07', 'dagger', 'chain_sickle', 3, '九幽勾魂血镰', 15, 17, 5, 1.24, 'blood', 365, false, '九幽血镰夺魄阵', 38, 2, 1, 1.58, 'chain_reaper', '旋转血色铁索飞镰撕裂十字敌阵并吸取生命！', { lifesteal: 0.30 }),
        _mkWep('w_dg_08', 'dagger', 'dagger', 3, '雷影瞬步短刀', 15, 20, 7, 1.35, 'thunder', 390, false, '电光五分身绝杀', 40, 2, 0, 1.64, 'phantom_clones', '身化五道雷电残影从四面八方同时刺穿目标！', { guaranteedCrit: true }),
        _mkWep('w_dg_09', 'dagger', 'dagger', 3, '赤炼火麟双刺', 16, 18, 6, 1.28, 'fire', 400, false, '火麟乱舞焚营', 40, 2, 1, 1.60, 'fire_bombard', '双刺摩擦迸发赤磷烈火，近刺远掷皆成火海！', { setFire: true }),
        _mkWep('w_dg_10', 'dagger', 'dagger', 4, '鱼肠刺王神匕', 20, 28, 8, 1.38, 'blood', 540, false, '专诸刺王·一击必杀', 46, 2, 0, 1.82, 'ninja_backstab', '十大名剑之勇绝鱼肠，无视65%护甲且100%暴击！', { guaranteedCrit: true, ignoreDef: 0.65 }),
        _mkWep('w_dg_11', 'dagger', 'chain_sickle', 4, '修罗灭世鬼镰', 22, 24, 7, 1.30, 'poison', 580, false, '修罗万鬼噬魂镰', 50, 2, 1, 1.84, 'chain_reaper', '幽冥鬼哭锁魂大阵，大范围收割并汲取精血！', { lifesteal: 0.35, debuff: true }),
        _mkWep('w_dg_12', 'dagger', 'dagger', 4, '鬼谷天影双刃', 24, 26, 9, 1.42, 'star', 650, false, '绝学·天影万刃葬', 54, 3, 1, 1.90, 'phantom_clones', '忍道巅峰神兵，幻化漫天星影分身瞬灭敌军主帅！', { guaranteedCrit: true }),

        // ==================== 六、奇门法器部（10件：桃木剑、羽扇、拂尘、引雷仙器） ====================
        _mkWep('w_mg_01', 'magic', 'talisman', 1, '松纹桃木法剑', 5, 5, 2, 1.05, 'fire', 85, false, '六丁真火符', 20, 2, 0, 1.30, 'mage_talisman_shot', '茅山道门绘符木剑，催发真火破甲。'),
        _mkWep('w_mg_02', 'magic', 'feather_fan', 2, '白鹤五明羽扇', 9, 8, 4, 1.12, 'wind', 185, false, '呼风唤雨罡风阵', 28, 3, 1, 1.40, 'gale_tornado', '名士奇门羽扇，挥扇间狂风大作吹翻敌骑！'),
        _mkWep('w_mg_03', 'magic', 'talisman', 2, '太乙白玉拂尘', 10, 9, 3, 1.10, 'holy', 210, false, '太乙金光普照', 26, 3, 1, 1.55, 'heal_elixir', '仙家白玉拂尘，既可破邪亦可施展大范围回血甘露！', { type: 'heal' }),
        _mkWep('w_mg_04', 'magic', 'feather_fan', 2, '朱雀离火宝扇', 12, 10, 3, 1.10, 'fire', 245, false, '五火神焰扇·焚原', 32, 2, 1, 1.48, 'fire_phoenix', '一扇起火、二扇生烟、三扇化作火凤焚尽敌营！', { setFire: true }),
        _mkWep('w_mg_05', 'magic', 'talisman', 3, '五雷天师铜印', 15, 13, 3, 1.12, 'thunder', 340, false, '天师五雷正法', 38, 3, 1, 1.60, 'heaven_thunder_fire', '道门正一雷印，三格远距召唤五道天雷轰顶！', { ignoreDef: 0.65 }),
        _mkWep('w_mg_06', 'magic', 'shaman_staff', 3, '玄冥寒玉法杖', 15, 12, 4, 1.12, 'ice', 355, false, '玄冥暴雪冰狱咒', 38, 3, 1, 1.58, 'frost_glacier', '极北玄冰宝杖，召唤暴风雪冰刺封死敌军！', { debuff: true }),
        _mkWep('w_mg_07', 'magic', 'talisman', 3, '紫微引星罗盘', 17, 16, 4, 1.15, 'star', 400, false, '紫微斗数·群星坠落', 44, 3, 1, 1.66, 'starfall_meteors', '推演天机引动天外陨石雨轰砸敌阵！'),
        _mkWep('w_mg_08', 'magic', 'talisman', 4, '太上八卦紫金炉', 20, 16, 3, 1.12, 'fire', 530, false, '三昧真火炼乾坤', 48, 3, 1, 1.78, 'fire_bombard', '丹鼎至宝，倾倒炉中三昧真火化作不灭炎海！', { setFire: true, ignoreDef: 0.60 }),
        _mkWep('w_mg_09', 'magic', 'feather_fan', 4, '诸葛武侯八阵扇', 22, 20, 6, 1.20, 'thunder', 590, false, '奇门八阵·天地雷火', 52, 3, 1, 1.84, 'heaven_thunder_fire', '武侯奇门遁甲真传，风雷火石齐发无视75%护甲！', { ignoreDef: 0.75 }),
        _mkWep('w_mg_10', 'magic', 'talisman', 4, '昆仑九霄御剑匣', 25, 22, 6, 1.24, 'holy', 660, false, '仙风云体·万剑诛仙', 55, 3, 1, 1.92, 'flying_sword_array', '道门无上仙器，祭出满天金光灵剑诛灭群魔！', { ignoreDef: 0.68 }),

        // ==================== 七、宝甲、名驹、兵书、灵丹部（20件：防御、移动、真气上限与续航神物） ====================
        _mkRelic('r_ar_01', 'armor', 1, '犀皮嵌铁轻甲', { def: 3, hp: 15, agi: 2 }, 75, false, '柔韧犀牛皮镶嵌护心铁片，轻便防箭。'),
        _mkRelic('r_mingguang', 'armor', 1, '玄铁明光铠', { def: 5, hp: 25 }, 0, true, '护心圆镜明光重铠，稳健提升统御与兵力。'),
        _mkRelic('r_ar_03', 'armor', 2, '并州细鳞重铠', { def: 8, hp: 38 }, 165, false, '千片精钢鱼鳞甲叶编缀，刀箭难伤。'),
        _mkRelic('r_guimian', 'armor', 2, '夜行鬼面忍装', { def: 3, agi: 6, crit: 10, move: 1 }, 240, false, '暗夜潜行轻甲，行军移动力+1、暴击+10%。'),
        _mkRelic('r_ar_05', 'armor', 3, '紫金狻猊吞兽铠', { def: 12, hp: 55, atk: 4 }, 330, false, '统帅级紫金重铠，攻守兼备气吞山河！'),
        _mkRelic('r_ar_06', 'armor', 3, '天蚕避火八卦衣', { def: 9, hp: 42, mpBonus: 35 }, 320, false, '道门护身仙衣，真气上限+35，防御奇佳。'),
        _mkRelic('r_ar_07', 'armor', 4, '铁浮屠连环神铠', { def: 18, hp: 85 }, 510, false, '全身覆面百炼钢重甲，如移动钢铁堡垒！'),
        _mkRelic('r_ar_08', 'armor', 4, '轩辕金龙皇极铠', { def: 16, hp: 75, atk: 8, crit: 10 }, 620, false, '帝王金鳞神甲，兵力、攻击、暴击全面飞跃！'),

        _mkRelic('r_hs_01', 'horse', 2, '大宛追风骏马', { move: 1, agi: 3, hp: 18 }, 190, false, '西域良驹，行军移动力+1、身法+3。'),
        _mkRelic('r_hs_02', 'horse', 3, '乌云踏雪铁骑', { move: 1, atk: 6, def: 4, hp: 30 }, 310, false, '四蹄如雪的千里战马，移动+1、冲锋威猛。'),
        _mkRelic('r_hs_03', 'horse', 3, '照夜玉狮子', { move: 1, agi: 6, crit: 12, hp: 28 }, 340, false, '通体雪白名驹，移动+1、闪避与暴击大增。'),
        _mkRelic('r_zhulong', 'horse', 4, '汗血赤龙驹·朱龙', { move: 2, atk: 10, hp: 50, crit: 10 }, 580, false, '武悼天王日行千里绝世神驹：移动力+2、攻击+10、兵力+50！'),

        _mkRelic('r_baopuzi', 'scroll', 2, '《抱朴子·内篇》', { atk: 6, def: 4, hp: 22, mpBonus: 30 }, 185, false, '葛洪亲撰丹鼎奇书，真气上限+30且每回合回气加快！'),
        _mkRelic('r_sc_02', 'scroll', 2, '《肘后备急仙方》', { hp: 45, def: 5 }, 175, false, '战地救命医书，大幅提升部队生存兵力。'),
        _mkRelic('r_sc_03', 'scroll', 3, '《孙子兵法·十三篇》', { atk: 9, crit: 12, agi: 5, mpBonus: 25 }, 350, false, '兵圣至高典籍：其疾如风，侵略如火！'),
        _mkRelic('r_sc_04', 'scroll', 3, '《鬼谷暗影秘卷》', { atk: 8, crit: 18, agi: 8, move: 1 }, 390, false, '记载瞬影奇袭与烟遁刺杀之术，暴击+18%、移动+1！'),
        _mkRelic('r_sc_05', 'scroll', 4, '《太公六韬·龙韬》', { atk: 14, def: 10, hp: 45, mpBonus: 45 }, 560, false, '姜太公王佐兵书，统御千军万马，真气源源不绝！'),

        _mkRelic('r_el_01', 'elixir', 2, '紫金聚气丹囊', { mpBonus: 50, atk: 4 }, 160, false, '随身佩带灵丹囊，真气上限激增+50，连放大招不断档！'),
        _mkRelic('r_el_02', 'elixir', 3, '九转还魂金丹匣', { hp: 65, def: 6, mpBonus: 30 }, 290, false, '道门九转金丹护体，大幅增加兵力上限与真气储备。'),
        _mkRelic('r_el_03', 'elixir', 4, '太乙生生造化鼎', { hp: 80, atk: 10, def: 8, mpBonus: 60 }, 600, false, '随身仙家丹鼎，兵力+80、真气上限+60，堪称不竭战神！')
      ];
