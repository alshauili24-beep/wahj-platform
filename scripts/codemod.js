const fs = require('fs');
const path = require('path');

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(function(file) {
        file = dir + '/' + file;
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) { 
            results = results.concat(walk(file));
        } else { 
            if (file.endsWith('.tsx') || file.endsWith('.ts')) {
                results.push(file);
            }
        }
    });
    return results;
}

const files = walk('./src');

files.forEach(file => {
    let original = fs.readFileSync(file, 'utf8');
    let content = original;
    
    // Theme Card Backgrounds
    content = content.replace(/bg-white\/(?:5|10|15|20)/g, 'bg-theme-card'); 
    content = content.replace(/bg-white\/\[0\.[0-9]+\]/g, 'bg-theme-card'); 
    
    // Hover states for backgrounds
    content = content.replace(/hover:bg-white\/(?:5|10|15|20)/g, 'hover:bg-theme-cardHover');
    content = content.replace(/hover:bg-white\/\[0\.[0-9]+\]/g, 'hover:bg-theme-cardHover');
    content = content.replace(/group-hover:bg-white\/(?:5|10|15|20)/g, 'group-hover:bg-theme-cardHover');
    
    // Borders
    content = content.replace(/border-white\/(?:5|10|15|20|30|40)/g, 'border-theme-border');
    content = content.replace(/hover:border-white\/(?:10|15|20|30|40)/g, 'hover:border-theme-borderStrong');
    
    // Text colors
    content = content.replace(/text-white\/(?:50|55|60|70|72|80)/g, 'text-theme-muted');
    content = content.replace(/text-white(?![\w\-\/])/g, 'text-theme-text');
    content = content.replace(/hover:text-white/g, 'hover:text-theme-text');
    content = content.replace(/group-hover:text-white/g, 'group-hover:text-theme-text');

    // Clean up temporary workaround logic left over in login page (from last step)
    content = content.replace(/text-\[\#111827\]\/\d+/g, 'text-theme-muted');
    content = content.replace(/text-\[\#111827\]/g, 'text-theme-text');
    content = content.replace(/bg-black\/\d+/g, 'bg-theme-card');
    content = content.replace(/border-black\/\d+/g, 'border-theme-border');
    content = content.replace(/dark:bg-white\/\d+/g, '');
    content = content.replace(/dark:border-white\/\d+/g, '');
    content = content.replace(/dark:text-white(\/\d+)?/g, '');
    content = content.replace(/dark:placeholder-white\/\d+/g, 'placeholder-theme-muted');
    content = content.replace(/dark:hover:text-white/g, '');
    
    // Clean up double spaces caused by empty replacements
    content = content.replace(/  +/g, ' ');

    if (content !== original) {
        fs.writeFileSync(file, content, 'utf8');
        console.log('Updated:', file);
    }
});

console.log('Codemod complete.');
