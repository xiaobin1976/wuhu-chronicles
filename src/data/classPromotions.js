// -------------------- 2.8 《火焰纹章》式六阶转职晋升与战斗形象变身系统 (CLASS PROMOTION & VISUAL EVOLUTION) --------------------
      // 每个职业系拥有 6 个截然不同的等级晋升变身阶段（Lv.1 / Lv.4 / Lv.8 / Lv.12 / Lv.16 / Lv.20+）：
      // 不仅称号、属性、移动力/射程飞跃，战斗画面中的武士/火柴人盔甲、披风、坐骑、背插靠旗、悬浮飞剑/火翼、武神光轮也会彻底变身！

      const CLASS_PROMOTION_TREES = {
        sword: [
          { tier: 1, minLv: 1,  title: '轻装剑卒',   mounted: false, levitate: false, atkB: 0,  defB: 0,  hpB: 0,   moveB: 0, rangeB: 0, desc: '初入行伍的束发步卒，布衣轻剑，身手矫健。' },
          { tier: 2, minLv: 4,  title: '百夫剑校',   mounted: false, levitate: false, atkB: 4,  defB: 3,  hpB: 18,  moveB: 0, rangeB: 0, desc: '披铁叶护胸、戴红缨精铁盔的百人队校尉。' },
          { tier: 3, minLv: 8,  title: '破虏偏将',   mounted: false, levitate: false, atkB: 9,  defB: 6,  hpB: 38,  moveB: 0, rangeB: 0, desc: '双肩吞兽铜甲、身披迎风赤红长披风的破阵偏将！' },
          { tier: 4, minLv: 12, title: '镇西大将军', mounted: true,  levitate: false, atkB: 15, defB: 10, hpB: 65,  moveB: 1, rangeB: 0, desc: '【步转骑大变身！】跨披甲战马（移动+1）、头顶双雉尾帅冠、背插四杆大将军靠旗！' },
          { tier: 5, minLv: 16, title: '北伐大都督', mounted: true,  levitate: false, atkB: 22, defB: 15, hpB: 95,  moveB: 1, rangeB: 0, desc: '金龙翼冠统帅，背后悬浮五柄护体金光飞剑，铁骑踏火而行！' },
          { tier: 6, minLv: 20, title: '九州剑圣·武皇', mounted: true, levitate: false, atkB: 32, defB: 22, hpB: 135, moveB: 2, rangeB: 0, desc: '【终极六阶变身】背后显现九重皇道剑轮法相，周身金焰雷霆缭绕（移动+2）！' }
        ],
        ninja: [
          { tier: 1, minLv: 1,  title: '夜行轻卒',   mounted: false, levitate: false, atkB: 0,  defB: 0,  hpB: 0,   moveB: 0, rangeB: 0, desc: '紧身黑衣蒙面的初级暗探，轻装简行。' },
          { tier: 2, minLv: 4,  title: '幽燕斥候',   mounted: false, levitate: false, atkB: 4,  defB: 2,  hpB: 15,  moveB: 0, rangeB: 0, desc: '头戴宽檐竹斗笠、手配铁钩护腕的精锐斥候。' },
          { tier: 3, minLv: 8,  title: '鬼面暗杀者', mounted: false, levitate: false, atkB: 9,  defB: 5,  hpB: 32,  moveB: 0, rangeB: 0, desc: '佩戴修罗恶鬼獠牙面具、身披燕尾残影黑斗篷的冷血刺客！' },
          { tier: 4, minLv: 12, title: '幽冥暗影统领', mounted: false, levitate: false, atkB: 15, defB: 8,  hpB: 55,  moveB: 1, rangeB: 0, desc: '【暗影变身！】暗金鬼面忍铠、背负交叉双太刀剑匣，行军移动力+1！' },
          { tier: 5, minLv: 16, title: '九幽影魔宗师', mounted: false, levitate: false, atkB: 23, defB: 12, hpB: 82,  moveB: 1, rangeB: 0, desc: '背后悬浮高速旋转的八方魔影手里剑星环，双目拖曳猩红血芒！' },
          { tier: 6, minLv: 20, title: '九幽暗影尊者', mounted: false, levitate: true,  atkB: 34, defB: 18, hpB: 118, moveB: 2, rangeB: 0, desc: '【终极六阶变身】御空踏影悬浮，背后展开千刃修罗神环（移动+2）！' }
        ],
        archer: [
          { tier: 1, minLv: 1,  title: '乡勇弓手',   mounted: false, levitate: false, atkB: 0,  defB: 0,  hpB: 0,   moveB: 0, rangeB: 0, desc: '穿轻便皮猎装、背小竹箭篓的初阶弓手。' },
          { tier: 2, minLv: 4,  title: '神机弩校',   mounted: false, levitate: false, atkB: 4,  defB: 2,  hpB: 16,  moveB: 0, rangeB: 0, desc: '披护胸铁甲、戴红翎轻盔与牛角雕花箭壶的校尉。' },
          { tier: 3, minLv: 8,  title: '穿云偏将军', mounted: false, levitate: false, atkB: 9,  defB: 5,  hpB: 34,  moveB: 0, rangeB: 0, desc: '金燕护肩、绯红长披风配凤翎战冠的神射将军！' },
          { tier: 4, minLv: 12, title: '飞羽游骑统帅', mounted: true,  levitate: false, atkB: 15, defB: 9,  hpB: 58,  moveB: 1, rangeB: 0, desc: '【步弓转职弓骑统帅！】跨乘雪白战马机动骑射（移动+1），头顶双长翎凤冠！' },
          { tier: 5, minLv: 16, title: '落日神弓大将', mounted: true,  levitate: false, atkB: 22, defB: 13, hpB: 86,  moveB: 1, rangeB: 1, desc: '金凤具装神驹，背后展开流火朱雀双翼，基础射程额外+1！' },
          { tier: 6, minLv: 20, title: '九天射日神女', mounted: true,  levitate: false, atkB: 33, defB: 19, hpB: 120, moveB: 2, rangeB: 1, desc: '【终极六阶变身】金乌曜日神环笼罩全身，火凰羽翼焚天（移动+2·射程+1）！' }
        ],
        lancer: [
          { tier: 1, minLv: 1,  title: '执矛步卒',   mounted: false, levitate: false, atkB: 0,  defB: 0,  hpB: 0,   moveB: -1, rangeB: 0, desc: '徒步持矛列阵的初阶步兵，稳扎稳打。' },
          { tier: 2, minLv: 4,  title: '并州轻骑',   mounted: true,  levitate: false, atkB: 4,  defB: 3,  hpB: 20,  moveB: 0, rangeB: 0, desc: '【步升骑！】跨乘塞北战马，晋升机动轻装枪骑！' },
          { tier: 3, minLv: 8,  title: '玄甲重枪将', mounted: true,  levitate: false, atkB: 10, defB: 7,  hpB: 42,  moveB: 0, rangeB: 0, desc: '战马披挂铁叶具装铠、吞兽肩甲配长红披风的重装骑将！' },
          { tier: 4, minLv: 12, title: '破虏骠骑大将军', mounted: true, levitate: false, atkB: 16, defB: 12, hpB: 68, moveB: 1, rangeB: 0, desc: '【大将军变身！】银龙护面马铠、双雉尾帅盔、背插四杆破虏靠旗（移动+1）！' },
          { tier: 5, minLv: 16, title: '镇北铁骑大元帅', mounted: true, levitate: false, atkB: 23, defB: 17, hpB: 98, moveB: 1, rangeB: 0, desc: '金龙帅冕、四杆烈焰靠旗迎风猎猎，神驹四蹄踏雷火奔腾！' },
          { tier: 6, minLv: 20, title: '苍穹龙骑武神', mounted: true,  levitate: false, atkB: 34, defB: 24, hpB: 140, moveB: 2, rangeB: 0, desc: '【终极六阶变身】背后显现璀璨天龙法相神环，银雷贯体万骑臣服！' }
        ],
        berserker: [
          { tier: 1, minLv: 1,  title: '陷阵猛卒',   mounted: false, levitate: false, atkB: 0,  defB: 0,  hpB: 0,   moveB: -1, rangeB: 0, desc: '披兽皮半甲徒步冲阵的悍勇力士。' },
          { tier: 2, minLv: 4,  title: '破城重甲校', mounted: false, levitate: false, atkB: 5,  defB: 3,  hpB: 22,  moveB: 0, rangeB: 0, desc: '身披黑铁重铠、头戴双角铁盔的攻城猛校。' },
          { tier: 3, minLv: 8,  title: '无双骁果骑将', mounted: true, levitate: false, atkB: 11, defB: 7,  hpB: 45,  moveB: 0, rangeB: 0, desc: '【乘赤马重骑！】跨赤血战马、披吞天兽面重铠与血色战袍！' },
          { tier: 4, minLv: 12, title: '辅国大将军', mounted: true,  levitate: false, atkB: 18, defB: 12, hpB: 74,  moveB: 1, rangeB: 0, desc: '乌金霸王重铠、双长翎帅冠、背插四杆玄黑金边大将靠旗（移动+1）！' },
          { tier: 5, minLv: 16, title: '冉魏武悼天王', mounted: true, levitate: false, atkB: 26, defB: 17, hpB: 108, moveB: 1, rangeB: 0, desc: '头戴紫金帝王战冕，朱龙宝马四蹄燃火，四杆赤龙靠旗烈焰升腾！' },
          { tier: 6, minLv: 20, title: '修罗灭世战神', mounted: true,  levitate: false, atkB: 38, defB: 25, hpB: 155, moveB: 2, rangeB: 0, desc: '【终极六阶变身】背后展开百丈修罗血日法相神环，天地血雷护体！' }
        ],
        mage: [
          { tier: 1, minLv: 1,  title: '采药道童',   mounted: false, levitate: false, atkB: 0,  defB: 0,  hpB: 0,   moveB: 0, rangeB: 0, desc: '身穿朴素青布道袍、木簪束发的初学道童。' },
          { tier: 2, minLv: 4,  title: '随军方士',   mounted: false, levitate: false, atkB: 4,  defB: 2,  hpB: 15,  moveB: 0, rangeB: 0, desc: '头戴莲花道冠、身穿玄色八卦道衣的奇门方士。' },
          { tier: 3, minLv: 8,  title: '丹鼎真人',   mounted: false, levitate: false, atkB: 9,  defB: 5,  hpB: 32,  moveB: 0, rangeB: 0, desc: '身披金丝仙鹤羽衣，背后悬浮三道护身灵符！' },
          { tier: 4, minLv: 12, title: '护国大法师', mounted: false, levitate: true,  atkB: 15, defB: 9,  hpB: 56,  moveB: 1, rangeB: 1, desc: '【御风浮空变身！】脚踏紫气祥云离地悬浮（移动+1·射程+1），背悬阴阳太极金轮！' },
          { tier: 5, minLv: 16, title: '九天雷火国师', mounted: false, levitate: true, atkB: 22, defB: 13, hpB: 84,  moveB: 1, rangeB: 1, desc: '紫金星官仙袍御空飞行，背后八枚八卦金符高速旋转引动紫电！' },
          { tier: 6, minLv: 20, title: '太乙混元天尊', mounted: false, levitate: true, atkB: 34, defB: 20, hpB: 120, moveB: 2, rangeB: 1, desc: '【终极六阶变身】头顶九重混元仙轮、脚踏金莲雷云，仙光普照乾坤！' }
        ]
      };

      // 根据单位职业与当前等级（或预览指定阶位 overrideTier）返回完整六阶转职变身信息
      function getUnitClassTierInfo(unitOrHero, overrideTier = null) {
        if (!unitOrHero) return CLASS_PROMOTION_TREES.sword[0];
        const uCls = unitOrHero.unitClass === 'cavalry' ? 'lancer' : (unitOrHero.unitClass || 'sword');
        const tree = CLASS_PROMOTION_TREES[uCls] || CLASS_PROMOTION_TREES.sword;

        let chosen = tree[0];
        if (overrideTier && overrideTier >= 1 && overrideTier <= 6) {
          chosen = tree[overrideTier - 1];
        } else if (unitOrHero.team === 'enemy') {
          // 敌军杂兵/精锐/偏将/主帅同样按等级与身份呈现对应阶位的铠甲变身！
          const elv = unitOrHero.lv || 3;
          let et = elv >= 17 ? 5 : (elv >= 13 ? 4 : (elv >= 9 ? 3 : (elv >= 5 ? 2 : 1)));
          if (unitOrHero.isBoss) et = Math.min(6, Math.max(4, et + 1));
          else if (unitOrHero.bossSkill) et = Math.max(3, et);
          chosen = tree[et - 1];
        } else {
          const lv = unitOrHero.lv || 1;
          for (let i = tree.length - 1; i >= 0; i--) {
            if (lv >= tree[i].minLv) {
              chosen = tree[i];
              break;
            }
          }
        }
        const nextEntry = tree[chosen.tier] || null;
        return Object.assign({}, chosen, {
          unitClassKey: uCls,
          nextTierLv: nextEntry ? nextEntry.minLv : null,
          nextTitle: nextEntry ? nextEntry.title : null,
          nextDesc: nextEntry ? nextEntry.desc : null
        });
      }
