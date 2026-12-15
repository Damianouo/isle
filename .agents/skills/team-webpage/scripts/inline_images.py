# -*- coding: utf-8 -*-
"""把 html 裡以相對路徑引用的圖片轉成 base64 內嵌，產出可單檔交付的 html。

用法：python scripts/inline_images.py 來源.html 輸出.html
"""
import base64
import mimetypes
import re
import sys
from pathlib import Path


def main(src, dst):
    src = Path(src)
    html = src.read_text(encoding="utf-8")
    count = 0

    def repl(m):
        nonlocal count
        path = m.group(2)
        if re.match(r"^(data:|https?:|//)", path):
            return m.group(0)
        f = (src.parent / path).resolve()
        if not f.is_file():
            print("找不到圖片，保留原路徑：", path)
            return m.group(0)
        mime = mimetypes.guess_type(f.name)[0] or "image/webp"
        data = base64.b64encode(f.read_bytes()).decode()
        count += 1
        return f'{m.group(1)}data:{mime};base64,{data}{m.group(3)}'

    html = re.sub(r'(<img\b[^>]*?\bsrc=")([^"]+)(")', repl, html)
    Path(dst).write_text(html, encoding="utf-8", newline="\n")
    print(f"已內嵌 {count} 張圖，輸出 {dst}（{len(html.encode('utf-8')) // 1024} KB）")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
