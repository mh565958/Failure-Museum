import os
import re
import shutil

project_dir = r'C:\Users\mh565\.gemini\antigravity\scratch\ronaldo-museum'
images_dir = os.path.join(project_dir, 'images')

if not os.path.exists(images_dir):
    os.makedirs(images_dir)

files_to_process = ['index.html', 'styles.css']

# Regex to match file:/// paths
regex = r'file:///[^\"\'\)]+'

for file_name in files_to_process:
    file_path = os.path.join(project_dir, file_name)
    if not os.path.exists(file_path):
        continue
        
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
        
    matches = set(re.findall(regex, content))
    
    for match in matches:
        # Convert file URI to local path
        local_path = match.replace('file:///', '')
        
        # Determine the destination filename
        base_name = os.path.basename(local_path)
        dest_path = os.path.join(images_dir, base_name)
        
        # Copy file if it exists and hasn't been copied yet
        if os.path.exists(local_path) and not os.path.exists(dest_path):
            shutil.copy2(local_path, dest_path)
            
        # Replace the absolute path with the relative path
        relative_path = 'images/' + base_name
        content = content.replace(match, relative_path)
        
    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(content)

print('Images organized successfully!')
