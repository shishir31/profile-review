import os
import re

def strip_comments(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        lines = f.readlines()
        
    ext = os.path.splitext(filepath)[1]
    new_lines = []
    
    in_block_comment = False
    
    for line in lines:
        stripped = line.strip()
        if not stripped:
            new_lines.append(line)
            continue
            
        if ext in ['.js', '.css', '.html']:
            if ext == '.js':
                if stripped.startswith('//'):
                    continue
                if stripped.startswith('/*') and stripped.endswith('*/'):
                    continue
            elif ext == '.html':
                if stripped.startswith('<!--') and stripped.endswith('-->'):
                    continue
            elif ext == '.css':
                if stripped.startswith('/*') and stripped.endswith('*/'):
                    continue
        elif ext == '.py':
            if stripped.startswith('#'):
                continue
                
        new_lines.append(line)
        
    with open(filepath, 'w', encoding='utf-8') as f:
        f.writelines(new_lines)

files_to_process = ['app.js', 'server.js', 'ai_server.py', 'index.html', 'styles.css']
for file in files_to_process:
    if os.path.exists(file):
        strip_comments(file)
        print(f"Stripped comments from {file}")
