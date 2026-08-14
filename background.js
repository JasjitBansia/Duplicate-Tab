chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "contextMenuOption",
    title: "Duplicate current tab",
    contexts: ["page"],
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "contextMenuOption") {
    if (tab && tab.id) {
      chrome.tabs.duplicate(tab.id);
    }
  }
});
