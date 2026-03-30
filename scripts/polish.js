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
    
    // Catch generic text-white opacities used in Homepage/Hero etc.
    // e.g. text-white/85, text-white/78, text-white/50, text-white/40
    content = content.replace(/text-white\/(?:[4-9][0-9])/g, 'text-theme-muted');
    content = content.replace(/text-white\/[1-3][0-9]/g, 'text-theme-soft');
    
    // Catch some remaining border opacities
    content = content.replace(/border-white\/\d+/g, 'border-theme-border');
    content = content.replace(/hover:border-white\/\d+/g, 'hover:border-theme-borderStrong');

    // Remove obsolete "dark:text-theme-muted" redundancy left-over
    content = content.replace(/text-theme-muted dark:text-theme-muted/g, 'text-theme-muted');
    content = content.replace(/text-theme-text dark:text-theme-text/g, 'text-theme-text');
    content = content.replace(/bg-theme-card dark:bg-theme-card/g, 'bg-theme-card');
    content = content.replace(/border-theme-border dark:border-theme-border/g, 'border-theme-border');

    if (content !== original) {
        fs.writeFileSync(file, content, 'utf8');
        console.log('Polished:', file);
    }
});

console.log('Polishing complete.');
