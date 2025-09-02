#!/usr/bin/env node

import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import fs from 'fs';
import { marked } from 'marked';

const app = express();
const PORT = process.env.PORT || 3000;

// Configure marked for better rendering
// Note: In marked v12+, sanitize option is deprecated
// HTML is allowed by default unless explicitly sanitized
marked.setOptions({
  gfm: true,
  breaks: true
});

interface NavigationItem {
  name: string;
  path: string;
  type: 'file' | 'directory';
  children?: NavigationItem[];
}

// Middleware to render markdown files directly
app.get('*.md', (req: Request, res: Response, next: NextFunction) => {
  try {
    // Skip if not a .md file request
    if (!req.path.endsWith('.md')) {
      return next();
    }
    
    const filePath = path.join(__dirname, '..', req.path);
    
    // Security check - ensure file is within project directory
    const resolvedPath = path.resolve(filePath);
    const projectRoot = path.resolve(path.join(__dirname, '..'));
    
    if (!resolvedPath.startsWith(projectRoot)) {
      return next();
    }
    
    // Check if file exists and is a file (not directory)
    if (!fs.existsSync(resolvedPath) || !fs.statSync(resolvedPath).isFile()) {
      return next();
    }
    
    console.log(`📄 Direct markdown access: ${req.path}`);
    
    // Read and render markdown
    const content = fs.readFileSync(resolvedPath, 'utf8');
    const html = marked.parse(content);
    
    // Generate navigation structure
    const navigation = generateNavigation();
    
    // Wrap in HTML template
    const fullHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Kollin Email Marketing - ${path.basename(req.path, '.md')}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            background: #f8f9fa;
        }
        
        .container {
            display: flex;
            min-height: 100vh;
        }
        
        .sidebar {
            width: 280px;
            background: #2A0205;
            color: white;
            padding: 20px;
            overflow-y: auto;
            position: fixed;
            height: 100vh;
        }
        
        .sidebar h2 {
            color: #FA1C0C;
            margin-bottom: 20px;
            font-size: 1.2em;
        }
        
        .nav-item {
            margin: 8px 0;
        }
        
        .nav-item a {
            color: #fff;
            text-decoration: none;
            display: block;
            padding: 8px 12px;
            border-radius: 4px;
            transition: background-color 0.2s;
        }
        
        .nav-item a:hover {
            background-color: rgba(250, 28, 12, 0.2);
        }
        
        .nav-item.directory > a {
            font-weight: bold;
            color: #FA1C0C;
        }
        
        .nav-children {
            margin-left: 16px;
            margin-top: 4px;
        }
        
        .main-content {
            flex: 1;
            margin-left: 280px;
            padding: 40px;
            max-width: 1000px;
        }
        
        .content {
            background: white;
            padding: 40px;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        
        h1, h2, h3, h4, h5, h6 {
            color: #2A0205;
            margin: 1.5em 0 0.5em 0;
        }
        
        h1 {
            border-bottom: 3px solid #FA1C0C;
            padding-bottom: 10px;
            margin-top: 0;
        }
        
        p {
            margin: 1em 0;
        }
        
        code {
            background: #f4f4f4;
            padding: 2px 6px;
            border-radius: 3px;
            font-family: 'Courier New', monospace;
        }
        
        pre {
            background: #f8f8f8;
            padding: 20px;
            border-radius: 6px;
            overflow-x: auto;
            margin: 1em 0;
            border-left: 4px solid #FA1C0C;
        }
        
        pre code {
            background: none;
            padding: 0;
        }
        
        blockquote {
            border-left: 4px solid #86002A;
            padding-left: 20px;
            margin: 1em 0;
            color: #666;
            font-style: italic;
        }
        
        ul, ol {
            margin: 1em 0;
            padding-left: 2em;
        }
        
        li {
            margin: 0.5em 0;
        }
        
        table {
            width: 100%;
            border-collapse: collapse;
            margin: 1em 0;
        }
        
        th, td {
            border: 1px solid #ddd;
            padding: 12px;
            text-align: left;
        }
        
        th {
            background: #2A0205;
            color: white;
        }
        
        tr:nth-child(even) {
            background: #f9f9f9;
        }
        
        a {
            color: #FA1C0C;
            text-decoration: none;
        }
        
        a:hover {
            text-decoration: underline;
        }
        
        .breadcrumb {
            background: #e9ecef;
            padding: 10px 20px;
            margin-bottom: 20px;
            border-radius: 4px;
            font-size: 0.9em;
        }
        
        .breadcrumb a {
            color: #6c757d;
        }
        
        .file-info {
            background: #f8f9fa;
            padding: 10px 20px;
            margin-bottom: 20px;
            border-radius: 4px;
            font-size: 0.9em;
            color: #6c757d;
        }
        
        @media (max-width: 768px) {
            .sidebar {
                width: 100%;
                position: relative;
                height: auto;
            }
            
            .main-content {
                margin-left: 0;
                padding: 20px;
            }
            
            .content {
                padding: 20px;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <nav class="sidebar">
            <h2>📧 Kollin Emails</h2>
            ${generateNavigationHtml(navigation)}
        </nav>
        
        <main class="main-content">
            <div class="breadcrumb">
                <a href="/">Home</a> / ${req.path.split('/').filter(Boolean).map((segment, index, array) => {
                  const pathSoFar = '/' + array.slice(0, index + 1).join('/');
                  return index === array.length - 1 
                    ? segment 
                    : `<a href="${pathSoFar}">${segment}</a>`;
                }).join(' / ')}
            </div>
            
            <div class="file-info">
                📄 ${path.basename(req.path)} • Last modified: ${fs.statSync(resolvedPath).mtime.toLocaleDateString()}
            </div>
            
            <div class="content">
                ${html}
            </div>
        </main>
    </div>
</body>
</html>`;
    
    res.setHeader('Content-Type', 'text/html');
    res.send(fullHtml);
    
  } catch (error) {
    console.error('Error rendering markdown:', error);
    next();
  }
});

function generateNavigation(): NavigationItem[] {
  const projectRoot = path.join(__dirname, '..');
  
  function scanDirectory(dirPath: string, relativePath = ''): NavigationItem[] {
    const items: NavigationItem[] = [];
    
    try {
      const entries = fs.readdirSync(dirPath, { withFileTypes: true });
      
      // Sort: directories first, then files, both alphabetically
      entries.sort((a, b) => {
        if (a.isDirectory() && !b.isDirectory()) return -1;
        if (!a.isDirectory() && b.isDirectory()) return 1;
        return a.name.localeCompare(b.name);
      });
      
      for (const entry of entries) {
        // Skip hidden files, node_modules, and other unwanted directories
        if (entry.name.startsWith('.') || 
            entry.name === 'node_modules' || 
            entry.name === 'dist' ||
            entry.name === 'output') {
          continue;
        }
        
        const fullPath = path.join(dirPath, entry.name);
        const itemRelativePath = path.join(relativePath, entry.name);
        const webPath = '/' + itemRelativePath.replace(/\\/g, '/');
        
        if (entry.isDirectory()) {
          const children = scanDirectory(fullPath, itemRelativePath);
          if (children.length > 0) {
            items.push({
              name: entry.name,
              path: webPath,
              type: 'directory',
              children
            });
          }
        } else if (entry.name.endsWith('.md') || 
                   entry.name.endsWith('.html') || 
                   entry.name.endsWith('.liquid')) {
          items.push({
            name: entry.name,
            path: webPath,
            type: 'file'
          });
        }
      }
    } catch (error) {
      console.error(`Error scanning directory ${dirPath}:`, error);
    }
    
    return items;
  }
  
  return scanDirectory(projectRoot);
}

function generateNavigationHtml(items: NavigationItem[]): string {
  return items.map(item => {
    if (item.type === 'directory' && item.children) {
      return `
        <div class="nav-item directory">
          <a href="${item.path}">📁 ${item.name}</a>
          <div class="nav-children">
            ${generateNavigationHtml(item.children)}
          </div>
        </div>
      `;
    } else {
      const icon = item.name.endsWith('.md') ? '📄' : 
                   item.name.endsWith('.html') ? '🌐' : 
                   item.name.endsWith('.liquid') ? '💧' : '📄';
      return `
        <div class="nav-item">
          <a href="${item.path}">${icon} ${item.name}</a>
        </div>
      `;
    }
  }).join('');
}

// Serve static files
app.use(express.static(path.join(__dirname, '..')));

// Directory listing for non-markdown directories
app.get('*', (req: Request, res: Response, next: NextFunction): void => {
  const requestedPath = path.join(__dirname, '..', req.path);
  
  // Security check
  const resolvedPath = path.resolve(requestedPath);
  const projectRoot = path.resolve(path.join(__dirname, '..'));
  
  if (!resolvedPath.startsWith(projectRoot)) {
    res.status(403).send('Access denied');
    return;
  }
  
  // Check if it's a directory
  if (fs.existsSync(resolvedPath) && fs.statSync(resolvedPath).isDirectory()) {
    console.log(`📁 Directory listing: ${req.path}`);
    
    const navigation = generateNavigation();
    
    // Generate directory listing
    const entries = fs.readdirSync(resolvedPath, { withFileTypes: true })
      .filter(entry => !entry.name.startsWith('.') && entry.name !== 'node_modules')
      .sort((a, b) => {
        if (a.isDirectory() && !b.isDirectory()) return -1;
        if (!a.isDirectory() && b.isDirectory()) return 1;
        return a.name.localeCompare(b.name);
      });
    
    const listingHtml = entries.map(entry => {
      const icon = entry.isDirectory() ? '📁' : 
                   entry.name.endsWith('.md') ? '📄' : 
                   entry.name.endsWith('.html') ? '🌐' : 
                   entry.name.endsWith('.liquid') ? '💧' : '📄';
      const href = path.join(req.path, entry.name).replace(/\\/g, '/');
      return `
        <div class="directory-item">
          <a href="${href}">${icon} ${entry.name}</a>
        </div>
      `;
    }).join('');
    
    const directoryHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Kollin Email Marketing - ${req.path}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            background: #f8f9fa;
        }
        
        .container {
            display: flex;
            min-height: 100vh;
        }
        
        .sidebar {
            width: 280px;
            background: #2A0205;
            color: white;
            padding: 20px;
            overflow-y: auto;
            position: fixed;
            height: 100vh;
        }
        
        .sidebar h2 {
            color: #FA1C0C;
            margin-bottom: 20px;
            font-size: 1.2em;
        }
        
        .nav-item {
            margin: 8px 0;
        }
        
        .nav-item a {
            color: #fff;
            text-decoration: none;
            display: block;
            padding: 8px 12px;
            border-radius: 4px;
            transition: background-color 0.2s;
        }
        
        .nav-item a:hover {
            background-color: rgba(250, 28, 12, 0.2);
        }
        
        .nav-item.directory > a {
            font-weight: bold;
            color: #FA1C0C;
        }
        
        .nav-children {
            margin-left: 16px;
            margin-top: 4px;
        }
        
        .main-content {
            flex: 1;
            margin-left: 280px;
            padding: 40px;
            max-width: 1000px;
        }
        
        .content {
            background: white;
            padding: 40px;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        
        h1 {
            color: #2A0205;
            border-bottom: 3px solid #FA1C0C;
            padding-bottom: 10px;
            margin-bottom: 30px;
        }
        
        .breadcrumb {
            background: #e9ecef;
            padding: 10px 20px;
            margin-bottom: 20px;
            border-radius: 4px;
            font-size: 0.9em;
        }
        
        .breadcrumb a {
            color: #6c757d;
            text-decoration: none;
        }
        
        .breadcrumb a:hover {
            text-decoration: underline;
        }
        
        .directory-item {
            padding: 12px 0;
            border-bottom: 1px solid #eee;
        }
        
        .directory-item:last-child {
            border-bottom: none;
        }
        
        .directory-item a {
            color: #333;
            text-decoration: none;
            font-size: 1.1em;
            display: block;
            padding: 8px 12px;
            border-radius: 4px;
            transition: background-color 0.2s;
        }
        
        .directory-item a:hover {
            background-color: #f8f9fa;
            color: #FA1C0C;
        }
        
        @media (max-width: 768px) {
            .sidebar {
                width: 100%;
                position: relative;
                height: auto;
            }
            
            .main-content {
                margin-left: 0;
                padding: 20px;
            }
            
            .content {
                padding: 20px;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <nav class="sidebar">
            <h2>📧 Kollin Emails</h2>
            ${generateNavigationHtml(navigation)}
        </nav>
        
        <main class="main-content">
            <div class="breadcrumb">
                <a href="/">Home</a>${req.path !== '/' ? ' / ' + req.path.split('/').filter(Boolean).map((segment, index, array) => {
                  const pathSoFar = '/' + array.slice(0, index + 1).join('/');
                  return index === array.length - 1 
                    ? segment 
                    : `<a href="${pathSoFar}">${segment}</a>`;
                }).join(' / ') : ''}
            </div>
            
            <div class="content">
                <h1>📁 ${req.path === '/' ? 'Kollin Email Marketing' : path.basename(req.path) || 'Directory'}</h1>
                ${listingHtml}
            </div>
        </main>
    </div>
</body>
</html>`;
    
    res.setHeader('Content-Type', 'text/html');
    res.send(directoryHtml);
  } else {
    next();
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Kollin Email Marketing Dev Server running at http://localhost:${PORT}`);
  console.log(`📧 Browse your email templates and documentation`);
  console.log(`🔧 Press Ctrl+C to stop`);
});
