#!/usr/bin/env node

const express = require('express');
const path = require('path');
const fs = require('fs');
const { marked } = require('marked');

const app = express();
const PORT = process.env.PORT || 3000;

// Configure marked for better rendering
// Note: In marked v12+, sanitize option is deprecated
// HTML is allowed by default unless explicitly sanitized
marked.setOptions({
  gfm: true,
  breaks: true,
  headerIds: true,
  mangle: false
});

// Middleware to render markdown files directly
app.get('*.md', (req, res, next) => {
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
    const generateNavigation = (currentPath) => {
      const files = {
        'Brand & Guidelines': [
          { path: '/context/kollin-brand-guidelines.md', name: '🎨 Brand Guidelines' },
          { path: '/context/writing-guidelines.md', name: '✍️ Writing Guidelines' },
          { path: '/context/audience-segments.md', name: '👥 Audience Segments' },
          { path: '/context/campaign-types.md', name: '🎯 Campaign Types' }
        ],
        'Documentation': [
          { path: '/docs/project-structure.md', name: '🏗️ Project Structure' },
          { path: '/docs/best-practice.md', name: '✨ Best Practices' },
          { path: '/README.md', name: '📖 README' },
          { path: '/tools/README.md', name: '🛠️ Tools README' }
        ],
        'Templates': [
          { path: '/templates/base/index.html', name: '📧 Base Template' },
          { path: '/templates/base/kollin-base.html', name: '🎨 Kollin Base' },
          { path: '/templates/base/components/header.html', name: '📄 Header Component' },
          { path: '/templates/base/components/footer.html', name: '📄 Footer Component' }
        ],
        'Email Drafts': [
          { path: '/output/drafts/welcome-email-setup-guide.md', name: '📧 Welcome Setup Guide' },
          { path: '/output/drafts/welcome-email-new-users.html', name: '👋 Welcome Email HTML' },
          { path: '/output/drafts/welcome-email-customerio-template.liquid', name: '💧 Welcome Liquid Template' }
        ],
        'Ready Emails': [
          { path: '/output/ready/welcome-email-customerio-fixed.liquid', name: '✅ Welcome Fixed' },
          { path: '/output/ready/welcome-email-customerio-optimized.liquid', name: '🚀 Welcome Optimized' }
        ],
        'Data & Config': [
          { path: '/data/kollin-mock-users.json', name: '🧪 Mock Users' },
          { path: '/data/test-user.json', name: '👤 Test User' },
          { path: '/context/kollin-liquid-documentation.md', name: '💧 Liquid Docs' }
        ]
      };

      let navHtml = '';
      Object.entries(files).forEach(([section, sectionFiles]) => {
        navHtml += `
          <div class="nav-section">
            <h4>${section}</h4>
            <ul class="nav-links">
        `;
        
        sectionFiles.forEach(file => {
          const isCurrentFile = currentPath === file.path;
          const currentClass = isCurrentFile ? ' class="current"' : '';
          navHtml += `<li><a href="${file.path}"${currentClass}>${file.name}</a></li>`;
        });
        
        navHtml += `
            </ul>
          </div>
        `;
      });
      
      return navHtml;
    };

    // Create a full HTML page
    const fullHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${path.basename(resolvedPath, '.md')} - Kollin</title>
    <link rel="stylesheet" href="https://use.typekit.net/vai5tab.css" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/github.min.css">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/highlight.min.js"></script>
    <style>
        :root {
            --kollin-burgundy: #2A0205;
            --bloody-mary: #FA1C0C;
            --bordeaux: #86002A;
            --aperol: #E7552B;
            --gray-25: #FCFCFD;
            --gray-50: #F9FAFB;
            --border-color: #EBEBED;
            --text-primary: #2A0205;
            --text-secondary: #575f6a;
        }
        
        body {
            font-family: 'proxima-nova', 'Proxima Nova', 'Helvetica Neue', Arial, sans-serif;
            background: var(--gray-25);
            color: var(--text-primary);
            line-height: 1.6;
            margin: 0;
            padding: 0;
        }
        
        .container {
            max-width: 1000px;
            margin: 0 auto;
            padding: 2rem;
            background: white;
            min-height: 100vh;
            box-shadow: 0 0 20px rgba(42, 2, 5, 0.1);
        }
        
        .header {
            text-align: center;
            padding: 2rem 0;
            border-bottom: 2px solid var(--bloody-mary);
            margin-bottom: 2rem;
        }
        
        .back-link {
            display: inline-block;
            margin-bottom: 1rem;
            padding: 0.5rem 1rem;
            background: var(--bloody-mary);
            color: white;
            text-decoration: none;
            border-radius: 6px;
            font-weight: 600;
        }
        
        .back-link:hover {
            background: #E21001;
        }
        
        /* Navigation Bar Styles */
        .navbar {
            background: var(--kollin-burgundy);
            padding: 1rem 0;
            margin-bottom: 2rem;
            box-shadow: 0 2px 10px rgba(42, 2, 5, 0.2);
        }
        
        .navbar-content {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 2rem;
        }
        
        .navbar-brand {
            color: white;
            font-size: 1.2rem;
            font-weight: 600;
            margin-bottom: 1rem;
            display: block;
        }
        
        .nav-sections {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 2rem;
        }
        
        .nav-section {
            background: rgba(255, 255, 255, 0.1);
            border-radius: 8px;
            padding: 1rem;
        }
        
        .nav-section h4 {
            color: white;
            font-size: 0.9rem;
            font-weight: 600;
            margin: 0 0 0.5rem 0;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        
        .nav-links {
            list-style: none;
            margin: 0;
            padding: 0;
        }
        
        .nav-links li {
            margin-bottom: 0.25rem;
        }
        
        .nav-links a {
            color: rgba(255, 255, 255, 0.8);
            text-decoration: none;
            font-size: 0.85rem;
            display: block;
            padding: 0.25rem 0;
            border-radius: 4px;
            transition: all 0.2s ease;
        }
        
        .nav-links a:hover {
            color: white;
            background: rgba(255, 255, 255, 0.1);
            padding-left: 0.5rem;
        }
        
        .nav-links a.current {
            color: var(--bloody-mary);
            background: rgba(250, 28, 12, 0.1);
            font-weight: 600;
            padding-left: 0.5rem;
        }
        
        .navbar-toggle {
            display: none;
            background: none;
            border: none;
            color: white;
            font-size: 1.2rem;
            cursor: pointer;
            float: right;
            margin-top: -2rem;
        }
        
        @media (max-width: 768px) {
            .navbar-toggle {
                display: block;
            }
            
            .nav-sections {
                display: none;
                grid-template-columns: 1fr;
                gap: 1rem;
                margin-top: 1rem;
            }
            
            .nav-sections.show {
                display: grid;
            }
            
            .navbar-content {
                padding: 0 1rem;
            }
        }
        
        h1 {
            color: var(--kollin-burgundy);
            font-size: 2.5rem;
            font-weight: 700;
            margin: 0;
        }
        
        h2 {
            color: var(--kollin-burgundy);
            font-size: 2rem;
            font-weight: 600;
            margin: 2rem 0 1rem 0;
            border-bottom: 1px solid var(--border-color);
            padding-bottom: 0.5rem;
        }
        
        h3 {
            color: var(--bordeaux);
            font-size: 1.5rem;
            font-weight: 600;
            margin: 1.5rem 0 0.75rem 0;
        }
        
        h4 {
            color: var(--text-primary);
            font-size: 1.2rem;
            font-weight: 600;
            margin: 1rem 0 0.5rem 0;
        }
        
        p {
            margin-bottom: 1rem;
            color: var(--text-secondary);
        }
        
        ul, ol {
            margin-bottom: 1rem;
            padding-left: 2rem;
        }
        
        li {
            margin-bottom: 0.5rem;
            color: var(--text-secondary);
        }
        
        strong {
            color: var(--kollin-burgundy);
            font-weight: 600;
        }
        
        code {
            background: var(--gray-50);
            padding: 0.2rem 0.4rem;
            border-radius: 4px;
            font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
            font-size: 0.9em;
            color: var(--bordeaux);
        }
        
        pre {
            background: var(--gray-50);
            padding: 1.5rem;
            border-radius: 8px;
            overflow-x: auto;
            margin: 1rem 0;
            border: 1px solid var(--border-color);
        }
        
        pre code {
            background: none;
            padding: 0;
            color: inherit;
        }
        
        blockquote {
            border-left: 4px solid var(--bloody-mary);
            padding-left: 1rem;
            margin: 1rem 0;
            color: var(--text-secondary);
            font-style: italic;
        }
        
        table {
            width: 100%;
            border-collapse: collapse;
            margin: 1rem 0;
            border: 1px solid var(--border-color);
            border-radius: 8px;
            overflow: hidden;
        }
        
        th, td {
            padding: 0.75rem;
            text-align: left;
            border-bottom: 1px solid var(--border-color);
        }
        
        th {
            background: var(--gray-50);
            font-weight: 600;
            color: var(--kollin-burgundy);
        }
        
        a {
            color: var(--bloody-mary);
            text-decoration: none;
        }
        
        a:hover {
            text-decoration: underline;
        }
        
        /* Button styles for any buttons in markdown */
        a[style*="background-color"] {
            display: inline-block;
            margin: 4px;
        }
        
        /* Color swatch styles */
        div[style*="width: 40px"] {
            display: inline-block;
            vertical-align: middle;
        }
        
        @media (max-width: 768px) {
            .container {
                padding: 1rem;
            }
            
            h1 {
                font-size: 2rem;
            }
            
            h2 {
                font-size: 1.5rem;
            }
        }
    </style>
</head>
<body>
    <!-- Navigation Bar -->
    <nav class="navbar">
        <div class="navbar-content">
            <div class="navbar-brand">
                📧 Kollin Email Marketing
                <button class="navbar-toggle" onclick="toggleNav()">☰</button>
            </div>
            <div class="nav-sections" id="navSections">
                ${generateNavigation(req.path)}
            </div>
        </div>
    </nav>

    <div class="container">
        <div class="header">
            <a href="/tools/markdown-viewer.html" class="back-link">← Documentation Viewer</a>
            <h1>${path.basename(resolvedPath, '.md').replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</h1>
        </div>
        <div class="content">
            ${html}
        </div>
    </div>
    
    <script>
        // Highlight code blocks
        hljs.highlightAll();
        
        // Mobile navigation toggle
        function toggleNav() {
            const navSections = document.getElementById('navSections');
            navSections.classList.toggle('show');
        }
        
        // Close mobile nav when clicking on a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                const navSections = document.getElementById('navSections');
                navSections.classList.remove('show');
            });
        });
    </script>
</body>
</html>`;
    
    res.setHeader('Content-Type', 'text/html');
    res.send(fullHtml);
    
  } catch (error) {
    console.error('Error rendering markdown:', error);
    next();
  }
});

// Serve static files from the root directory
app.use(express.static(path.join(__dirname, '..')));

// API endpoint to render markdown files
app.get('/api/markdown/:path(*)', (req, res) => {
  try {
    const filePath = path.join(__dirname, '..', req.params.path);
    
    // Security check - ensure file is within project directory
    const resolvedPath = path.resolve(filePath);
    const projectRoot = path.resolve(path.join(__dirname, '..'));
    
    if (!resolvedPath.startsWith(projectRoot)) {
      return res.status(403).json({ error: 'Access denied' });
    }
    
    // Check if file exists
    if (!fs.existsSync(resolvedPath)) {
      return res.status(404).json({ error: 'File not found' });
    }
    
    // Read and parse markdown
    const content = fs.readFileSync(resolvedPath, 'utf8');
    
    if (path.extname(resolvedPath) === '.md') {
      console.log(`📄 Processing markdown file: ${path.basename(resolvedPath)}`);
      console.log(`📝 Content length: ${content.length} characters`);
      
      // Check if content contains HTML
      const hasHTML = content.includes('<div') || content.includes('<a href="#"');
      console.log(`🔍 Contains HTML elements: ${hasHTML}`);
      
      const html = marked.parse(content);
      console.log(`✅ Parsed HTML length: ${html.length} characters`);
      
      // Check if HTML was preserved
      const htmlPreserved = html.includes('<div') || html.includes('style=');
      console.log(`🎨 HTML preserved in output: ${htmlPreserved}`);
      
      res.json({ 
        html, 
        raw: content,
        filename: path.basename(resolvedPath),
        type: 'markdown'
      });
    } else if (path.extname(resolvedPath) === '.json') {
      const jsonData = JSON.parse(content);
      res.json({
        data: jsonData,
        raw: content,
        filename: path.basename(resolvedPath),
        type: 'json'
      });
    } else {
      res.json({
        raw: content,
        filename: path.basename(resolvedPath),
        type: 'text'
      });
    }
    
  } catch (error) {
    console.error('Error processing markdown:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// API endpoint to list available markdown files
app.get('/api/files', (req, res) => {
  try {
    const projectRoot = path.join(__dirname, '..');
    const files = [];
    
    // Recursively find markdown and json files
    function findFiles(dir, relativePath = '') {
      const items = fs.readdirSync(dir);
      
      for (const item of items) {
        const fullPath = path.join(dir, item);
        const relativeItemPath = path.join(relativePath, item);
        
        if (fs.statSync(fullPath).isDirectory()) {
          // Skip node_modules and hidden directories
          if (!item.startsWith('.') && item !== 'node_modules') {
            findFiles(fullPath, relativeItemPath);
          }
        } else if (item.endsWith('.md') || item.endsWith('.json')) {
          files.push({
            path: relativeItemPath,
            name: item,
            type: path.extname(item).slice(1),
            category: relativePath.split(path.sep)[0] || 'root'
          });
        }
      }
    }
    
    findFiles(projectRoot);
    
    res.json({ files });
    
  } catch (error) {
    console.error('Error listing files:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    server: 'Kollin Email Marketing Dev Server'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Kollin Email Marketing Server running at http://localhost:${PORT}`);
  console.log(`📧 Email templates: http://localhost:${PORT}/index.html`);
  console.log(`📖 Documentation viewer: http://localhost:${PORT}/tools/markdown-viewer.html`);
  console.log(`🔧 API endpoints:`);
  console.log(`   - GET /api/files - List all markdown/json files`);
  console.log(`   - GET /api/markdown/:path - Render markdown file`);
  console.log(`   - GET /api/health - Server health check`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n👋 Shutting down Kollin Email Marketing Server...');
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n👋 Shutting down Kollin Email Marketing Server...');
  process.exit(0);
});
