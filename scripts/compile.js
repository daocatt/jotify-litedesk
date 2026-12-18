const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');

const rootDir = path.resolve(__dirname, '..');
const configYamlPath = path.join(rootDir, 'config.yaml');
const outputDir = path.join(rootDir, 'src', 'config');
const outputJsonPath = path.join(outputDir, 'siteConfig.json');
const publicDir = path.join(rootDir, 'public');
const publicIconsDir = path.join(publicDir, 'icons');

function compile() {
    console.log('Starting Jotify Litedesk compilation...');
    
    if (!fs.existsSync(configYamlPath)) {
        console.error(`Error: config.yaml not found at ${configYamlPath}`);
        process.exit(1);
    }
    
    // Create folders if they don't exist
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }
    if (!fs.existsSync(publicIconsDir)) {
        fs.mkdirSync(publicIconsDir, { recursive: true });
    }
    
    const fileContents = fs.readFileSync(configYamlPath, 'utf8');
    const data = yaml.load(fileContents) || {};
    data.site = data.site || {};

    // Defaults keep configs written before a field existed compiling unchanged
    if (!data.site.title) data.site.title = 'Litedesk';
    if (!data.site.description) data.site.description = 'Your personalized litedesk.';
    if (!data.site.copyright) data.site.copyright = 'Litedesk copyright @{year} by Jotify';
    if (!data.site.loadingText) data.site.loadingText = 'Loading Litedesk...';
    if (!data.site.favicon) data.site.favicon = '/fav.svg';
    
    // Copy favicon
    if (data.site.favicon) {
        const favSrc = path.resolve(rootDir, data.site.favicon);
        if (fs.existsSync(favSrc)) {
            const ext = path.extname(favSrc);
            const favDest = path.join(publicDir, `fav${ext}`);
            fs.copyFileSync(favSrc, favDest);
            console.log(`Copied favicon to: public/fav${ext}`);
            data.site.favicon = `/fav${ext}`;
        } else {
            console.warn(`Warning: Favicon source not found at ${favSrc}`);
        }
    }
    
    // Handle logo (can be inline SVG string or file path)
    if (data.site && data.site.logo) {
        const logoVal = data.site.logo.trim();
        if (logoVal.startsWith('<')) {
            // It's raw SVG content
            data.site.logoSvg = logoVal;
        } else {
            // It's a file path
            const logoSrc = path.resolve(rootDir, logoVal);
            if (fs.existsSync(logoSrc)) {
                data.site.logoSvg = fs.readFileSync(logoSrc, 'utf8');
                console.log(`Loaded and inlined logo SVG from: ${logoVal}`);
            } else {
                console.warn(`Warning: Logo file not found at ${logoSrc}`);
                data.site.logoSvg = '';
            }
        }
    } else if (data.site.logoSvg) {
        // Fallback to legacy logoSvg property if it's there
        data.site.logoSvg = data.site.logoSvg.trim();
    } else {
        data.site.logoSvg = '';
    }
    
    // Copy app icons and map paths to public URLs
    if (data.folders && Array.isArray(data.folders)) {
        data.folders.forEach(folder => {
            if (folder.apps && Array.isArray(folder.apps)) {
                folder.apps.forEach(app => {
                    if (app.icon) {
                        const iconSrc = path.resolve(rootDir, app.icon);
                        if (fs.existsSync(iconSrc)) {
                            const ext = path.extname(iconSrc);
                            const iconDestName = `${app.id}${ext}`;
                            const iconDest = path.join(publicIconsDir, iconDestName);
                            fs.copyFileSync(iconSrc, iconDest);
                            app.icon = `/icons/${iconDestName}`;
                            console.log(`Copied icon for ${app.title} -> /icons/${iconDestName}`);
                        } else {
                            console.warn(`Warning: Icon source not found for app ${app.id} at ${iconSrc}`);
                        }
                    }
                });
            }
        });
    }
    
    fs.writeFileSync(outputJsonPath, JSON.stringify(data, null, 2), 'utf8');
    console.log(`Generated configuration at: ${outputJsonPath}`);
    console.log('Compilation finished successfully!');
}

compile();
