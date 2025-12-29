# rivsnap 📸

> สร้างภาพหน้าจอโค้ดที่สวยงามด้วยคลิกเดียว - คัดลอกไปยัง clipboard ได้ทันที!

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![VSCode](https://img.shields.io/badge/VSCode-1.85.0+-blue.svg)](https://code.visualstudio.com/)

[English](README.md) | **ภาษาไทย**

---

## ✨ ฟีเจอร์

### ฟีเจอร์หลัก
- 📸 **สร้างภาพหน้าจอโค้ดทันที** - เลือกโค้ดแล้วสร้างภาพสวยๆ ได้ในไม่กี่วินาที
- 📋 **คัดลอกไปยัง Clipboard** - คัดลอกเป็นรูปภาพจริงๆ (ไม่ใช่ base64 text!)
- 💾 **บันทึกเป็น PNG** - Export รูปภาพคุณภาพสูง
- 🎯 **Syntax Highlighting** - รองรับภาษาโปรแกรมมิ่งหลักๆ ทั้งหมดผ่าน highlight.js

### การปรับแต่ง
- 🎨 **พื้นหลัง Gradient สวยงาม** - เลือกจาก gradient presets ที่น่าทึ่ง
- 🔢 **Toggle เลขบรรทัด** - แสดง/ซ่อนเลขบรรทัดด้วยคลิกเดียว
- 📝 **Toggle ชื่อไฟล์** - แสดงหรือซ่อนชื่อไฟล์
- ⚙️ **การตั้งค่าที่ยืดหยุ่น** - ปรับแต่งผ่าน VSCode settings หรือ UI controls
- 🎛️ **Live Preview** - ดูการเปลี่ยนแปลงแบบ real-time ก่อนบันทึก

### ประสบการณ์ผู้ใช้
- ⚡ **เร็วและเบา** - ไม่มี dependencies ที่หนัก
- 🖱️ **หลายวิธีการเข้าถึง** - Keyboard shortcut, right-click menu, หรือ command palette
- 🎨 **โหมด Production & Dev** - ปุ่ม toggle แบบง่ายสำหรับผู้ใช้, controls แบบเต็มสำหรับ developers

---

## 🆚 ความแตกต่างจาก CodeSnap

แม้ว่าจะได้รับแรงบันดาลใจจาก CodeSnap แต่ rivsnap มีฟีเจอร์และแนวทางที่เป็นเอกลักษณ์:

### การพัฒนาทางเทคนิค
- **CDN-Based Libraries** - ใช้ highlight.js และ html2canvas ผ่าน CDN เพื่อความน่าเชื่อถือที่ดีขึ้น
- **Controls ที่ยืดหยุ่น** - สลับระหว่างปุ่มแบบง่ายและแผง customization แบบเต็มผ่าน settings
- **สถาปัตยกรรมที่ทันสมัย** - สร้างด้วย VSCode Extension API patterns ล่าสุด

### User Interface
- **Dual Mode UI** - โหมด Production (toggle แบบง่าย) vs. โหมด Developer (controls แบบเต็ม)
- **Settings-Driven** - ปรับแต่งทั้งหมดผ่าน VSCode settings
- **Right-Click Integration** - เข้าถึงได้ง่ายผ่าน context menu

### ฟีเจอร์ที่วางแผนไว้ (เร็วๆ นี้)
- 📱 Export หลายรูปแบบ (SVG, JPEG)
- 🎭 Custom theme presets
- 📐 ควบคุม aspect ratio
- 🔗 แชร์ตรงไปยัง social media
- 🎨 รองรับ watermark
- 📊 ประมวลผลหลายไฟล์พร้อมกัน (Batch processing)

*หมายเหตุ: นี่คือการพัฒนาแบบอิสระที่มีการออกแบบแตกต่างกัน สำหรับประสบการณ์ CodeSnap ต้นฉบับ กรุณาใช้ [CodeSnap](https://marketplace.visualstudio.com/items?itemName=adpyke.codesnap)*

---

## 🚀 เริ่มต้นใช้งาน

### วิธีที่ 1: Keyboard Shortcut (เร็วที่สุด)
1. เลือกโค้ดที่ต้องการ snap
2. กด `Ctrl+Shift+S` (Windows/Linux) หรือ `Cmd+Shift+S` (Mac)
3. คลิก **"📋 Copy to Clipboard"** หรือ **"💾 Save as PNG"**

### วิธีที่ 2: Right-Click Menu
1. เลือกโค้ด
2. คลิกขวาที่ส่วนที่เลือก
3. เลือก **"rivsnap: Create Code Screenshot"**
4. คัดลอกหรือบันทึก snapshot ของคุณ

### วิธีที่ 3: Command Palette
1. เลือกโค้ด
2. กด `Ctrl+Shift+P` (Windows/Linux) หรือ `Cmd+Shift+P` (Mac)
3. พิมพ์ **"rivsnap"** แล้วกด Enter

---

## 📦 การติดตั้ง

### ตัวเลือกที่ 1: จาก VSCode Marketplace (แนะนำ - ง่ายที่สุด!)

**วิธีที่ง่ายที่สุดในการติดตั้ง:**

1. เปิด VSCode
2. ไปที่แผง Extensions (`Ctrl+Shift+X` หรือ `Cmd+Shift+X`)
3. ค้นหา **"rivsnap"**
4. คลิก **"Install"**
5. เสร็จแล้ว! เริ่มใช้งานได้เลย

**หรือ** เข้าไปที่ [VSCode Marketplace](https://marketplace.visualstudio.com/items?itemName=Riveany.rivsnap) แล้วคลิก "Install"

---

### ตัวเลือกที่ 2: ติดตั้งจากไฟล์ VSIX

**ถ้าคุณมีไฟล์ `.vsix` หรือต้องการติดตั้งเวอร์ชันเฉพาะ:**

#### ดาวน์โหลด VSIX
- ดาวน์โหลดไฟล์ `.vsix` ล่าสุดจาก [GitHub Releases](https://github.com/Riveany/rivsnap/releases)

#### ติดตั้งผ่าน VSCode UI
1. เปิด VSCode
2. ไปที่ Extensions (`Ctrl+Shift+X`)
3. คลิกเมนู `...` (มุมบนขวา)
4. เลือก **"Install from VSIX..."**
5. เลือกไฟล์ `.vsix` ที่ดาวน์โหลดมา
6. คลิก **"Reload"** เมื่อมีข้อความแจ้ง

#### ติดตั้งผ่าน Command Line
```bash
code --install-extension rivsnap-1.0.0.vsix
```

#### ตรวจสอบการติดตั้ง
1. เปิดไฟล์โค้ดใดก็ได้
2. เลือกโค้ดบางส่วน
3. กด `Ctrl+Shift+S` หรือคลิกขวา → **"rivsnap: Create Code Screenshot"**
4. คุณควรเห็น snapshot preview!

---

### ตัวเลือกที่ 3: Build จาก Source (สำหรับ Developers)

**ถ้าคุณต้องการ build extension เอง:**

```bash
# Clone repository
git clone https://github.com/Riveany/rivsnap.git
cd rivsnap

# ติดตั้ง dependencies
npm install

# Build VSIX package
npm install -g @vscode/vsce
vsce package
```

จะได้ไฟล์ `rivsnap-1.0.0.vsix` ซึ่งสามารถติดตั้งโดยใช้ตัวเลือกที่ 2 ข้างบน

---

### ตัวเลือกที่ 4: โหมด Development (สำหรับการทดสอบและ Contributing)

#### สิ่งที่ต้องมี
- **Node.js** 20.x หรือสูงกว่า
- **VSCode** 1.85.0 หรือสูงกว่า
- **Git**

#### ขั้นตอนที่ 1: Clone Repository
```bash
git clone https://github.com/Riveany/rivsnap.git
cd rivsnap
```

#### ขั้นตอนที่ 2: ติดตั้ง Dependencies
```bash
npm install
```

#### ขั้นตอนที่ 3: Compile TypeScript
```bash
npm run compile
```

#### ขั้นตอนที่ 4: รันใน Extension Development Host
1. เปิดโปรเจกต์ใน VSCode:
   ```bash
   code .
   ```
2. กด `F5` (หรือไปที่ **Run > Start Debugging**)
3. VSCode window ใหม่จะเปิดขึ้นชื่อ **"Extension Development Host"**
4. ใน window ใหม่นี้ ทดสอบ extension:
   - เปิดไฟล์โค้ดใดก็ได้
   - เลือกโค้ด
   - กด `Ctrl+Shift+S`

#### ขั้นตอนที่ 5: แก้ไขโค้ด (ถ้าต้องการ)
1. แก้ไขไฟล์ใน directory `src/`
2. รัน `npm run compile` เพื่อ rebuild
3. ใน Extension Development Host window กด `Ctrl+R` เพื่อ reload
4. ทดสอบการเปลี่ยนแปลงของคุณ

#### คำสั่งสำหรับ Development
```bash
# Compile TypeScript
npm run compile

# Watch for changes (auto-compile)
npm run watch

# Run linter
npm run lint

# Build VSIX package
vsce package
```

---

## ⚙️ การตั้งค่า

### การตั้งค่าที่มี

เปิด VSCode Settings (`Ctrl+,`) แล้วค้นหา **"rivsnap"**:

```json
{
  "rivsnap.backgroundColor": "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  "rivsnap.showLineNumbers": true,
  "rivsnap.showFileName": true,
  "rivsnap.padding": 0,
  "rivsnap.borderRadius": 8,
  "rivsnap.fontSize": 14,
  "rivsnap.fontFamily": "Fira Code, Consolas, Monaco, monospace",
  "rivsnap.showControls": false
}
```

### รายละเอียดการตั้งค่า

| การตั้งค่า | ประเภท | ค่าเริ่มต้น | คำอธิบาย |
|---------|------|---------|-------------|
| `backgroundColor` | string | `linear-gradient(135deg, #667eea 0%, #764ba2 100%)` | สีพื้นหลังหรือ gradient |
| `showLineNumbers` | boolean | `true` | แสดงเลขบรรทัดใน screenshot |
| `showFileName` | boolean | `true` | แสดงชื่อไฟล์ใน screenshot |
| `padding` | number | `0` | Padding รอบโค้ด (เป็น pixels) |
| `borderRadius` | number | `8` | Border radius ของกล่องโค้ด |
| `fontSize` | number | `14` | ขนาดตัวอักษรของโค้ด |
| `fontFamily` | string | `Fira Code, Consolas, Monaco, monospace` | Font family สำหรับโค้ด |
| `showControls` | boolean | `false` | แสดงแผง customize controls แบบเต็ม |

### แสดงแผง Controls

โดยปกติ คุณจะเห็นปุ่ม toggle แบบง่ายสำหรับเลขบรรทัดและชื่อไฟล์

เพื่อเปิดใช้งาน **แผง controls แบบเต็ม** สำหรับการปรับแต่งขั้นสูง:
1. เปิด Settings (`Ctrl+,`)
2. ค้นหา **"rivsnap.showControls"**
3. เช็คกล่อง (ตั้งเป็น `true`)
4. สร้าง snapshot ใหม่เพื่อดูแผง controls แบบเต็ม

---

## 🎨 Gradient Presets

ลอง gradient พื้นหลังสวยๆ เหล่านี้ใน settings ของคุณ:

```css
/* Purple Dream (ค่าเริ่มต้น) */
linear-gradient(135deg, #667eea 0%, #764ba2 100%)

/* Sunset */
linear-gradient(135deg, #f093fb 0%, #f5576c 100%)

/* Ocean Blue */
linear-gradient(135deg, #2193b0 0%, #6dd5ed 100%)

/* Forest */
linear-gradient(135deg, #0ba360 0%, #3cba92 100%)

/* Night Sky */
linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)

/* Fire */
linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)

/* Mint */
linear-gradient(135deg, #00b09b 0%, #96c93d 100%)

/* Peach */
linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)
```

---

## 🛠️ โครงสร้างโปรเจกต์

```
rivsnap/
├── src/
│   ├── extension.ts       # จุดเริ่มต้น extension & การลงทะเบียน command
│   └── webview.ts         # ตัวจัดการ webview panel & สร้าง UI
├── out/                   # JavaScript ที่ compile แล้ว (สร้างอัตโนมัติ)
├── node_modules/          # Dependencies (สร้างอัตโนมัติ)
├── package.json           # Extension manifest & configuration
├── tsconfig.json          # TypeScript configuration
├── .vscodeignore          # ไฟล์ที่ไม่รวมใน VSIX package
├── .gitignore             # กฎ Git ignore
└── README.md              # ไฟล์นี้
```

---

## 🔧 การแก้ปัญหา

### Extension ไม่ปรากฏใน VSCode
- ตรวจสอบว่าติดตั้ง VSIX ถูกต้อง
- ลอง reload VSCode (`Ctrl+Shift+P` → "Reload Window")
- ตรวจสอบ Extensions panel (`Ctrl+Shift+X`) เพื่อยืนยันการติดตั้ง

### การคัดลอกไปยัง Clipboard ไม่ทำงาน
- **Windows:** ต้องใช้ PowerShell (มีอยู่แล้ว)
- **macOS:** ใช้ osascript (มีอยู่แล้ว)
- **Linux:** ต้องใช้ `xclip` - ติดตั้งด้วย: `sudo apt-get install xclip`

### Syntax highlighting ไม่ทำงาน
- Extension ใช้ highlight.js ผ่าน CDN
- ตรวจสอบการเชื่อมต่ออินเทอร์เน็ต
- ลอง reload snapshot

### แผง Controls ไม่แสดง
- ตรวจสอบการตั้งค่า: `rivsnap.showControls` ควรเป็น `true`
- ถ้าใช้ค่าเริ่มต้น (`false`) คุณจะเห็นปุ่ม toggle แทน

---

## 🤝 การมีส่วนร่วม

ยินดีรับการมีส่วนร่วม! นี่คือวิธีที่คุณสามารถช่วยได้:

### รายงานบั๊ก
1. ตรวจสอบ [Issues](https://github.com/Riveany/rivsnap/issues) ที่มีอยู่
2. สร้าง issue ใหม่พร้อม:
   - คำอธิบายที่ชัดเจน
   - ขั้นตอนการทำซ้ำ
   - พฤติกรรมที่คาดหวัง vs. พฤติกรรมจริง
   - ภาพหน้าจอถ้ามี

### แนะนำฟีเจอร์
1. เปิด issue พร้อม label **"enhancement"**
2. อธิบายฟีเจอร์และกรณีการใช้งาน
3. ให้ตัวอย่างถ้าเป็นไปได้

### ส่ง Pull Requests
1. Fork repository
2. สร้าง feature branch: `git checkout -b feature/amazing-feature`
3. ทำการเปลี่ยนแปลง
4. ทดสอบอย่างละเอียด
5. Commit: `git commit -m 'Add amazing feature'`
6. Push: `git push origin feature/amazing-feature`
7. เปิด Pull Request

---

## 📝 สัญญาอนุญาต

MIT License - สามารถใช้ extension นี้ในโปรเจกต์ของคุณได้อย่างอิสระ!

ดูรายละเอียดในไฟล์ [LICENSE](LICENSE)

---

## 🙏 กิตติกรรมประกาศ

- สร้างด้วย ❤️ โดยใช้ **VSCode Extension API**
- Syntax highlighting ขับเคลื่อนโดย **[highlight.js](https://highlightjs.org/)**
- จับภาพหน้าจอโดยใช้ **[html2canvas](https://html2canvas.hertzen.com/)**
- ได้รับแรงบันดาลใจอย่างมากจาก **[CodeSnap](https://marketplace.visualstudio.com/items?itemName=adpyke.codesnap)** - ขอบคุณสำหรับแรงบันดาลใจที่ยอดเยี่ยม!

---

## 👨‍💻 ผู้สร้าง

**Riveany**

---

## ⚠️ ข้อจำกัดความรับผิดชอบ

Extension นี้เป็น **โปรเจกต์อิสระ** ที่สร้างขึ้นเพื่อการศึกษาและการใช้งานส่วนบุคคล แม้ว่าจะได้รับแรงบันดาลใจอย่างมากจาก [CodeSnap](https://marketplace.visualstudio.com/items?itemName=adpyke.codesnap) แต่นี่คือ **การพัฒนาแยกต่างหาก** และ **ไม่มีความเกี่ยวข้อง ไม่ได้รับการรับรอง หรือเชื่อมโยงกับ** CodeSnap extension ต้นฉบับหรือผู้สร้าง

**ประเด็นสำคัญ:**
- นี่คือ **โปรเจกต์เพื่อการเรียนรู้** เพื่อทำความเข้าใจการพัฒนา VSCode extension
- โค้ดถูกเขียนขึ้นอย่างอิสระ ไม่ได้คัดลอกมาจาก CodeSnap
- ใช้แนวทางทางเทคนิคที่แตกต่าง (highlight.js แบบ CDN, html2canvas, ฯลฯ)
- ถ้าคุณต้องการฟีเจอร์ของ CodeSnap ต้นฉบับ กรุณาใช้ [CodeSnap extension](https://marketplace.visualstudio.com/items?itemName=adpyke.codesnap) ต้นฉบับ

**ความเคารพต่อผลงานต้นฉบับ:**
- ให้เครดิตและความชื่นชมอย่างเต็มที่กับทีม CodeSnap สำหรับผลงานที่ยอดเยี่ยม
- โปรเจกต์นี้มีอยู่เพื่อเรียนรู้และทดลอง ไม่ใช่เพื่อแข่งขันหรือแทนที่
- ผู้ใช้ได้รับการสนับสนุนให้สนับสนุน CodeSnap extension ต้นฉบับ

หากมีข้อกังวลใดๆ จากผู้สร้าง CodeSnap ต้นฉบับ กรุณาติดต่อฉันและฉันจะดำเนินการแก้ไขทันที

---

## 📧 การสนับสนุน

ต้องการความช่วยเหลือ? มีคำถาม?

- 📖 ตรวจสอบ README นี้
- 🐛 [รายงานปัญหา](https://github.com/Riveany/rivsnap/issues)
- 💬 [การสนทนา](https://github.com/Riveany/rivsnap/discussions)

---

**สนุกกับการสร้างภาพหน้าจอโค้ดที่สวยงาม! 📸✨**

สร้างด้วย 💜 โดย Riveany
