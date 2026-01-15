// Opera GX Download Blocker - Background Service Worker

// Initialize counter on extension install
chrome.runtime.onInstalled.addListener(() => {
    chrome.storage.sync.get(['blockedCount'], (result) => {
        if (result.blockedCount === undefined) {
            chrome.storage.sync.set({ blockedCount: 0 });
            updateBadge(0);
        } else {
            updateBadge(result.blockedCount);
        }
    });
    console.log("[Opera GX Blocker] Extension installed/updated");
});

// Load counter on startup
chrome.runtime.onStartup.addListener(() => {
    chrome.storage.sync.get(['blockedCount'], (result) => {
        updateBadge(result.blockedCount || 0);
    });
});

// Update badge with current count
function updateBadge(count) {
    if (count > 0) {
        chrome.action.setBadgeText({ text: count.toString() });
        chrome.action.setBadgeBackgroundColor({ color: '#FF0000' });
    } else {
        chrome.action.setBadgeText({ text: '' });
    }
}

// Increment counter and update badge
function incrementBlockedCount() {
    chrome.storage.sync.get(['blockedCount'], (result) => {
        const newCount = (result.blockedCount || 0) + 1;
        chrome.storage.sync.set({ blockedCount: newCount });
        updateBadge(newCount);
        console.log(`[Opera GX Blocker] Total blocked: ${newCount}`);
    });
}

chrome.downloads.onCreated.addListener((download) => {
    const filename = download.filename?.toLowerCase() || "";
    const url = download.url?.toLowerCase() || "";

    // Keywords to detect ALL Opera browser downloads
    const blockedKeywords = [
        // Opera GX
        "operagx",
        "opera_gx",
        "operagxsetup",
        "opera-gx",
        "gx-cdn",

        // Regular Opera
        "operasetup",
        "opera_setup",
        "opera-setup",
        "opera setup",

        // Opera One
        "operaone",
        "opera_one",
        "opera-one",
        "opera one",

        // Opera Beta
        "operabeta",
        "opera_beta",
        "opera-beta",
        "opera beta",

        // Opera Developer
        "operadeveloper",
        "opera_developer",
        "opera-developer",
        "opera developer",

        // Opera Crypto Browser
        "operacrypto",
        "opera_crypto",
        "opera-crypto",
        "opera crypto",

        // General Opera installers
        "opera installer",
        "opera_installer",
        "opera-installer",

        // Common URL patterns
        "opera.com/download",
        "opera-api",
        "net.geo.opera.com"
    ];

    // Check if download matches blocked patterns
    const isBlocked =
        blockedKeywords.some(keyword => filename.includes(keyword)) ||
        blockedKeywords.some(keyword => url.includes(keyword));

    if (isBlocked) {
        // Cancel the download immediately
        chrome.downloads.cancel(download.id);

        // Remove from download history
        chrome.downloads.erase({ id: download.id });

        // Increment the blocked counter
        incrementBlockedCount();

        // Notify user
        chrome.notifications.create({
            type: "basic",
            iconUrl: "icon.png",
            title: "Download Blocked",
            message: `Opera browser installer was blocked.\nFile: ${download.filename || "Unknown"}`,
            priority: 2
        });

        console.log("[Opera GX Blocker] Blocked download:", {
            filename: download.filename,
            url: download.url,
            id: download.id
        });
    }
});

// Log extension startup
console.log("[Opera GX Blocker] Extension loaded and monitoring downloads.");
