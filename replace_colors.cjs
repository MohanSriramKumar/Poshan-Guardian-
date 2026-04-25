const fs = require('fs');
const path = require('path');

function replaceColors(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      replaceColors(fullPath);
    } else if (fullPath.endsWith('.tsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      const replacements = {
        'hsl(130, 45%, 40%)': 'hsl(173, 100%, 24%)',
        'hsl(122,39%,49%)': 'hsl(173, 100%, 24%)',
        'hsl(28, 100%, 45%)': 'hsl(21, 100%, 45%)',
        'hsl(40, 90%, 50%)': 'hsl(43, 74%, 66%)',
        'hsl(40,90%,55%)': 'hsl(43, 74%, 66%)',
        'hsl(0, 72%, 51%)': 'hsl(0, 84%, 60%)',
        'hsl(14,80%,55%)': 'hsl(0, 84%, 60%)',
        'hsl(230, 60%, 50%)': 'hsl(235, 66%, 30%)',
        'hsl(204,70%,53%)': 'hsl(235, 66%, 30%)',
        'hsl(120,15%,90%)': 'hsl(220, 20%, 85%)',
        'hsl(45, 20%, 88%)': 'hsl(220, 20%, 85%)',
      };
      
      let modified = false;
      for (const [oldColor, newColor] of Object.entries(replacements)) {
        if (content.includes(oldColor)) {
          content = content.split(oldColor).join(newColor);
          modified = true;
        }
      }
      
      if (modified) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log(`Updated ${fullPath}`);
      }
    }
  }
}

replaceColors(path.join(__dirname, 'src', 'pages'));
replaceColors(path.join(__dirname, 'src', 'components'));
