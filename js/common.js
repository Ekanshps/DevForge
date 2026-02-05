/**
 * DevForge - Shared Utilities
 * Common functions used across all tools
 */

const DevForge = {
    // Storage Keys
    STORAGE_PREFIX: 'devforge_',
    
    // Initialize common functionality
    init() {
        this.initMobileMenu();
        this.initToast();
        this.initServiceWorker();
    },
    
    // Mobile Menu Toggle
    initMobileMenu() {
        const menuBtn = document.querySelector('.mobile-menu');
        const nav = document.querySelector('.nav');
        if (menuBtn && nav) {
            menuBtn.addEventListener('click', () => nav.classList.toggle('active'));
        }
    },
    
    // Toast Notification System
    initToast() {
        if (!document.querySelector('.toast-container')) {
            const container = document.createElement('div');
            container.className = 'toast-container';
            container.setAttribute('aria-live', 'polite');
            document.body.appendChild(container);
        }
    },
    
    toast(message, type = 'info', duration = 3000) {
        const container = document.querySelector('.toast-container');
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        container.appendChild(toast);
        
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100%)';
            setTimeout(() => toast.remove(), 300);
        }, duration);
    },
    
    // Service Worker Registration
    initServiceWorker() {
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('/sw.js').catch(() => {});
            });
        }
    },
    
    // Copy to Clipboard
    async copyToClipboard(text, successMsg = 'Copied!') {
        try {
            await navigator.clipboard.writeText(text);
            this.toast(successMsg, 'success');
            return true;
        } catch (err) {
            // Fallback for older browsers
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();
            try {
                document.execCommand('copy');
                this.toast(successMsg, 'success');
                return true;
            } catch (e) {
                this.toast('Failed to copy', 'error');
                return false;
            } finally {
                document.body.removeChild(textarea);
            }
        }
    },
    
    // Download file
    download(content, filename, type = 'text/plain') {
        const blob = new Blob([content], { type });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        this.toast(`Downloaded ${filename}`, 'success');
    },
    
    // Local Storage helpers
    storage: {
        get(key) {
            try {
                const item = localStorage.getItem(DevForge.STORAGE_PREFIX + key);
                return item ? JSON.parse(item) : null;
            } catch {
                return null;
            }
        },
        
        set(key, value) {
            try {
                localStorage.setItem(DevForge.STORAGE_PREFIX + key, JSON.stringify(value));
                return true;
            } catch {
                return false;
            }
        },
        
        remove(key) {
            localStorage.removeItem(DevForge.STORAGE_PREFIX + key);
        }
    },
    
    // History management
    history: {
        MAX_ITEMS: 20,
        
        get(toolName) {
            return DevForge.storage.get(`history_${toolName}`) || [];
        },
        
        add(toolName, item) {
            const history = this.get(toolName);
            // Add timestamp
            item.timestamp = Date.now();
            // Remove duplicates
            const filtered = history.filter(h => h.value !== item.value);
            // Add to beginning
            filtered.unshift(item);
            // Limit size
            const limited = filtered.slice(0, this.MAX_ITEMS);
            DevForge.storage.set(`history_${toolName}`, limited);
            return limited;
        },
        
        clear(toolName) {
            DevForge.storage.remove(`history_${toolName}`);
        },
        
        formatTime(timestamp) {
            const now = Date.now();
            const diff = now - timestamp;
            const minutes = Math.floor(diff / 60000);
            const hours = Math.floor(diff / 3600000);
            const days = Math.floor(diff / 86400000);
            
            if (minutes < 1) return 'Just now';
            if (minutes < 60) return `${minutes}m ago`;
            if (hours < 24) return `${hours}h ago`;
            return `${days}d ago`;
        }
    },
    
    // Debounce function for live updates
    debounce(func, wait = 300) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },
    
    // Throttle function
    throttle(func, limit = 100) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },
    
    // Format file size
    formatBytes(bytes, decimals = 2) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    },
    
    // Tab functionality
    initTabs(container) {
        const tabs = container.querySelectorAll('.tab');
        const contents = container.querySelectorAll('.tab-content');
        
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const target = tab.dataset.tab;
                
                tabs.forEach(t => t.classList.remove('active'));
                contents.forEach(c => c.classList.remove('active'));
                
                tab.classList.add('active');
                document.getElementById(target)?.classList.add('active');
            });
        });
    },
    
    // Escape HTML
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    },
    
    // Unescape HTML
    unescapeHtml(html) {
        const div = document.createElement('div');
        div.innerHTML = html;
        return div.textContent;
    },
    
    // Generate unique ID
    uid() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    },
    
    // Check if valid JSON
    isValidJson(str) {
        try {
            JSON.parse(str);
            return true;
        } catch {
            return false;
        }
    },
    
    // Parse JSON safely
    parseJson(str) {
        try {
            return { success: true, data: JSON.parse(str) };
        } catch (error) {
            return { success: false, error: error.message };
        }
    },
    
    // Stringify JSON with formatting
    stringifyJson(obj, indent = 2) {
        try {
            return { success: true, data: JSON.stringify(obj, null, indent) };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }
};

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => DevForge.init());

// Export for modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DevForge;
}
