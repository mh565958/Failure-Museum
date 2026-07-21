import subprocess
import sys

def install_and_run():
    try:
        import PIL
    except ImportError:
        subprocess.check_call([sys.executable, "-m", "pip", "install", "Pillow"])

    from PIL import Image
    input_path = r'C:\Users\mh565\.gemini\antigravity\brain\185b1933-e34d-4fa1-ae22-332f66c4171b\.user_uploaded\media__1784628774399.png'
    output_path = r'C:\Users\mh565\.gemini\antigravity\scratch\ronaldo-museum\world_cup_meme.png'
    
    img = Image.open(input_path).convert('RGBA')
    datas = img.getdata()
    newData = []
    for item in datas:
        # Check if the pixel is white or very close to white
        if item[0] > 230 and item[1] > 230 and item[2] > 230:
            newData.append((255, 255, 255, 0))
        else:
            newData.append(item)
            
    img.putdata(newData)
    img.save(output_path, 'PNG')
    print('Done removing background!')

if __name__ == '__main__':
    install_and_run()
