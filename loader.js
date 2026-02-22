const script = document.createElement("script");
script.src = chrome.runtime.getURL("test.js");
script.type = "text/javascript";
document.documentElement.appendChild(script);