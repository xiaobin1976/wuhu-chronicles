#!/usr/bin/env python3
"""
《神州陆沉：武雷烽火录》自动化单文件编译打包工具
功能：将模块化 src/ 代码与 assets/ 原画资源自动压缩并内联编译为单文件离线 HTML。
"""
import base64
import io
import os
import re
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def main():
    with open(os.path.join(ROOT, "index.html"), "r", encoding="utf-8") as f:
        html = f.read()
    with open(os.path.join(ROOT, "src/styles/main.css"), "r", encoding="utf-8") as f:
        css = f.read()

    html = html.replace(
        '<link rel="stylesheet" href="src/styles/main.css" />',
        f"<style>\n{css}\n  </style>",
    )

    js_files = [
        "src/graphics/inkAssetCache.js",
        "src/audio/soundEngine.js",
        "src/data/armoryCatalog.js",
        "src/data/classPromotions.js",
        "src/data/gameData.js",
        "src/graphics/threeBoard.js",
        "src/graphics/cutinCinema.js",
        "src/core/battleController.js",
    ]
    chunks = []
    for rel_js in js_files:
        with open(os.path.join(ROOT, rel_js), "r", encoding="utf-8") as f:
            chunks.append(f.read())

    merged_js = "(function() {\n  'use strict';\n\n" + "\n\n".join(chunks) + "\n})();"

    pattern = (
        r"<!-- ==================== 模块化核心游戏脚本 ==================== -->.*?"
        r'<script src="src/core/battleController\.js"></script>'
    )
    html = re.sub(pattern, lambda _: f"<script>\n{merged_js}\n  </script>", html, flags=re.S)

    cache = {}

    def inline_img(m):
        quote_l, rel, quote_r = m.group(1), m.group(2), m.group(3)
        full = os.path.join(ROOT, rel)
        if not os.path.exists(full):
            return m.group(0)
        if rel not in cache:
            im = Image.open(full).convert("RGB")
            buf = io.BytesIO()
            if "key_art" in rel:
                im.thumbnail((1120, 630), Image.Resampling.LANCZOS)
                im.save(buf, format="JPEG", quality=76, optimize=True)
            elif "ink_sprites" in rel:
                im.thumbnail((400, 400), Image.Resampling.LANCZOS)
                im.save(buf, format="JPEG", quality=78, optimize=True)
            else:
                im.thumbnail((280, 280), Image.Resampling.LANCZOS)
                im.save(buf, format="JPEG", quality=80, optimize=True)
            b64 = base64.b64encode(buf.getvalue()).decode("ascii")
            cache[rel] = f"data:image/jpeg;base64,{b64}"
        return f"{quote_l}{cache[rel]}{quote_r}"

    html = re.sub(r'(["\'])(assets/[^"\']+)(["\'])', inline_img, html)
    out_file = os.path.join(ROOT, "dist/wuhu_chronicles_standalone.html")
    os.makedirs(os.path.dirname(out_file), exist_ok=True)
    with open(out_file, "w", encoding="utf-8") as f:
        f.write(html)
    print(f"[OK] Built standalone release: {out_file} ({round(os.path.getsize(out_file)/1024, 1)} KB)")


if __name__ == "__main__":
    main()
