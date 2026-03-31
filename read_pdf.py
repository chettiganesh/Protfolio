import subprocess
import sys

def install_and_import(package):
    try:
        __import__(package)
    except ImportError:
        print(f"Installing {package}...")
        subprocess.check_call([sys.executable, "-m", "pip", "install", package])

try:
    install_and_import('PyPDF2')
    import PyPDF2

    with open('cv.pdf', 'rb') as file:
        reader = PyPDF2.PdfReader(file)
        text = ''
        for page in reader.pages:
            text += page.extract_text() + '\n'
        
        with open('cv_text.txt', 'w', encoding='utf-8') as out:
            out.write(text)
        print("Success: CV extracted to cv_text.txt")
except Exception as e:
    print(f"Error: {e}")
