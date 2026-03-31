import pypdf
try:
    with open('cv.pdf', 'rb') as f:
        r = pypdf.PdfReader(f)
        text = ''.join(p.extract_text() for p in r.pages)
    with open('cv.txt', 'w', encoding='utf-8') as out:
        out.write(text)
    print("Success")
except Exception as e:
    print(f"Error: {e}")
