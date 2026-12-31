// ============================================================
// 包豪斯几何风格表情 · 静止版（单帧海报）
// 画布 380 × 570
// 与互动版的区别：不跟随鼠标、不眨眼、不漂移，整张画面只画一帧
// 图元：圆 / 半圆 / 四分之一圆 / 三角 / 矩形 / 弧 / 线条
// ============================================================

// ---------- 背景款式：改这一个数字就能换底纹 ----------
// 0 = 点阵  1 = 斜条纹  2 = 同心圆  3 = 方块阵
const BG_MODE = 1;

const PAPER = '#f3ecde';                  // 米白纸底
const INK = '#141210';                    // 近黑色
const RED = '#c62a22';                    // 包豪斯红
const BLUE = '#1f4f9c';                   // 包豪斯蓝
const YELLOW = '#f0b62a';                 // 包豪斯黄
const SAND = '#d8cdb6';                   // 米色调，用于低对比点阵
const SAND2 = '#e6ddca';                  // 更浅的米色，用于条纹

const HEAD_X = 190;                       // 头部中心 x（画面正中偏左）
const HEAD_Y = 286;                       // 头部中心 y
const HEAD_D = 254;                       // 头部直径

let chips = [];                           // 方块阵里每块小方块的数据

function setup() {                        // setup 只执行一次
  pixelDensity(1);                        // 1 倍像素密度，导出真实 380×570
  createCanvas(380, 570);                 // 创建画布
  noLoop();                               // 关键：只画一帧，画面彻底静止
  for (let i = 0; i < 14; i++) {          // 预生成 14 块背景小方块
    chips.push({
      x: random(20, 360),                 // 横坐标（一次性随机，之后不再变）
      y: random(20, 550),                 // 纵坐标
      s: random(8, 20),                   // 边长
      ang: random(-0.9, 0.9)              // 固定的倾斜角
    });                                   // 单块数据结束
  }                                       // 循环结束
}                                         // setup 结束

function draw() {                         // 只执行一次
  background(PAPER);                      // 米白底
  noStroke();                             // 画底纹时可能开了描边，这里统一关掉

  // ---------------- 背景底纹（由 BG_MODE 决定） ----------------
  if (BG_MODE === 0) drawBgDots();        // 0：静态点阵
  if (BG_MODE === 1) drawBgStripes();     // 1：静态斜条纹
  if (BG_MODE === 2) drawBgRings();       // 2：静态同心圆
  if (BG_MODE === 3) drawBgChips();       // 3：静态方块阵

  // 左下角红色四分之一圆：固定半径
  fill(RED);                              // 红
  arc(0, height, 300, 300, -PI / 2, 0, PIE); // 左下角圆饼

  // 右上角黄方块：固定角度，微微歪一点更有手作感
  push();                                 // 保存坐标系
  translate(340, 40);                     // 移到黄块中心
  rotate(0.06);                           // 固定 3.4° 的轻微旋转
  fill(YELLOW);                           // 黄
  rect(-40, -40, 80, 80);                 // 80×80 黄方块
  pop();                                  // 恢复坐标系

  // 左上角黑短条：固定长度
  fill(INK);                              // 近黑
  rect(0, 0, 58, 14);                     // 58×14 的黑条

  // ---------------- 脸部（全部为静态基准值） ----------------
  noStroke();                             // 确保脸部图元无描边
  push();                                 // 保存坐标系

  // 耳朵：左右两个半圆
  fill(RED);                              // 红
  arc(HEAD_X - HEAD_D / 2, HEAD_Y + 4, 54, 96, PI / 2, PI * 1.5, CHORD); // 左耳
  fill(YELLOW);                           // 黄
  arc(HEAD_X + HEAD_D / 2, HEAD_Y + 4, 54, 96, -PI / 2, PI / 2, CHORD); // 右耳

  // 头：蓝色正圆
  fill(BLUE);                             // 蓝
  ellipse(HEAD_X, HEAD_Y, HEAD_D, HEAD_D); // 脸

  // 头发：顶部黑色弓形
  fill(INK);                              // 近黑
  arc(HEAD_X, HEAD_Y, HEAD_D, HEAD_D, 3.86, 5.56, CHORD); // 约 45px 厚的弓形

  // 眉毛：两条反向倾斜的黑矩形，固定不动
  push();                                 // 保存
  translate(HEAD_X - 52, HEAD_Y - 64);    // 左眉位置
  rotate(-0.08);                          // 固定 -4.6° 倾斜
  fill(INK);                              // 近黑
  rect(-30, 0, 60, 11);                   // 左眉
  pop();                                  // 恢复
  push();                                 // 保存
  translate(HEAD_X + 54, HEAD_Y - 68);    // 右眉位置，略高一些
  rotate(0.10);                           // 固定 5.7° 反向倾斜
  fill(INK);                              // 近黑
  rect(-30, 0, 60, 11);                   // 右眉
  pop();                                  // 恢复

  // 左眼：正圆眼白 + 居中圆瞳
  fill(PAPER);                            // 米白眼白
  ellipse(HEAD_X - 48, HEAD_Y - 20, 58, 58); // 圆形左眼
  fill(INK);                              // 近黑
  ellipse(HEAD_X - 48, HEAD_Y - 18, 26, 26); // 左瞳孔（居中，不看任何方向）

  // 右眼：上半月眼白 + 半月瞳孔
  fill(PAPER);                            // 米白眼白
  arc(HEAD_X + 52, HEAD_Y - 20, 64, 64, PI, TWO_PI, PIE); // 上半月的右眼
  fill(INK);                              // 近黑
  arc(HEAD_X + 52, HEAD_Y - 20, 30, 30, PI, TWO_PI, PIE); // 半月瞳孔

  // 鼻子：黄色直角三角
  fill(YELLOW);                           // 黄
  triangle(HEAD_X - 4, HEAD_Y + 30, HEAD_X - 4, HEAD_Y + 88, HEAD_X + 40, HEAD_Y + 88); // 三角鼻

  // 嘴：闭合状态的半月嘴（薄薄一道弧）
  fill(INK);                              // 近黑
  arc(HEAD_X - 2, HEAD_Y + 90, 70, 16, 0, PI, CHORD); // 闭合的半月嘴

  // 嘴角小红方块
  fill(RED);                              // 红
  rect(HEAD_X + 40, HEAD_Y + 86, 17, 17); // 嘴角红块

  // 腮红：左右两个红点（右腮稍小，保持不对称）
  fill(RED);                              // 红
  ellipse(HEAD_X - 84, HEAD_Y + 40, 20, 20); // 左腮
  ellipse(HEAD_X + 84, HEAD_Y + 32, 16, 16); // 右腮

  pop();                                  // 恢复坐标系

  // ---------------- 固定标注（竖排作品标识） ----------------
  push();                                 // 保存
  translate(356, 470);                    // 移到右下
  rotate(-PI / 2);                        // 转成竖排
  fill(INK);                              // 近黑
  textFont('Helvetica, Arial, sans-serif'); // 无衬线
  textSize(10);                           // 小字号
  textAlign(LEFT, BASELINE);              // 左对齐
  text('GESICHTER · 1923', 0, 0);         // 作品标识
  pop();                                  // 恢复
}                                         // draw 结束

// ============================================================
// 背景 0：静态点阵（大小按坐标给出，形成有节奏的疏密）
// ============================================================
function drawBgDots() {
  noStroke();                             // 点不描边
  for (let x = 18; x < 380; x += 34) {    // 横向铺格子
    for (let y = 18; y < 570; y += 34) {  // 纵向铺格子
      let pulse = sin((x + y) * 0.03) * 0.5 + 0.5; // 用坐标算一个固定的大小节奏
      let s = 4 + pulse * 6;              // 点的大小 4～10
      fill(SAND);                         // 米色点，低对比不抢脸
      ellipse(x, y, s, s);                // 画点
    }                                     // 纵向循环结束
  }                                       // 横向循环结束
}                                         // drawBgDots 结束

// ============================================================
// 背景 1：静态 45° 斜条纹
// ============================================================
function drawBgStripes() {
  push();                                 // 保存
  translate(width / 2, height / 2);       // 移到画布中心
  rotate(-PI / 4);                        // 整体转 -45°
  noStroke();                             // 不描边
  fill(SAND2);                            // 浅米色条纹
  let step = 26;                          // 条纹间距
  for (let x = -520; x < 520; x += step) { // 铺满整块旋转区域
    rect(x, -520, 12, 1040);              // 一条竖线代表一条斜纹（不偏移）
  }                                       // 循环结束
  pop();                                  // 恢复
}                                         // drawBgStripes 结束

// ============================================================
// 背景 2：静态同心圆（固定半径，像雷达刻度）
// ============================================================
function drawBgRings() {
  noFill();                               // 只画线
  strokeWeight(1.2);                      // 细线
  for (let i = 0; i < 9; i++) {           // 画 9 圈
    let r = 46 + i * 46;                  // 固定半径，从 46 到 414
    let a = 1 - r / 460;                  // 越往外越淡
    stroke(20, 18, 16, 60 * a);           // 半透明近黑
    ellipse(HEAD_X, HEAD_Y, r * 2, r * 2); // 以脸心为圆心
  }                                       // 循环结束
  noStroke();                             // 画完关掉描边
}                                         // drawBgRings 结束

// ============================================================
// 背景 3：静态方块阵 + 细网格
// ============================================================
function drawBgChips() {
  stroke(20, 18, 16, 18);                 // 极淡的网格线
  strokeWeight(1);                        // 1px
  for (let x = 0; x <= 380; x += 48) line(x, 0, x, height); // 竖线
  for (let y = 0; y <= 570; y += 48) line(0, y, width, y);  // 横线
  noStroke();                             // 关掉描边
  for (let i = 0; i < chips.length; i++) { // 遍历每个方块
    let c = chips[i];                     // 取出数据
    push();                               // 保存
    translate(c.x, c.y);                  // 固定位置
    rotate(c.ang);                        // 固定倾斜角
    fill(i % 3 === 0 ? RED : SAND);       // 少数红色，其余米色
    rect(-c.s / 2, -c.s / 2, c.s, c.s);   // 方块
    pop();                                // 恢复
  }                                       // 循环结束
}                                         // drawBgChips 结束
