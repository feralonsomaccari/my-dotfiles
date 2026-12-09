// Surfingkeys config.
// Load it in the extension: Settings → Advanced mode → "Load settings from" →
//   file:///<path-to-dotfiles>/surfingkeys/surfingkeys.js
// (requires "Allow access to file URLs" for the extension).

// gt → choose tab (default `T`)
api.map('gt', 'T');
api.map('p', '');

// Ctrl-i → toggle Surfingkeys on the current site (default `<Alt-s>`).
// Mapping to <Alt-s> registers it as a special key, so it also works while disabled.
api.unmap('<Ctrl-i>');
api.map('<Ctrl-i>', '<Alt-s>');

// drop default "Mouse over elements"
api.unmap('<Ctrl-h>');

// Ctrl-j / Ctrl-k → scroll 5 steps, like 5j / 5k in nvim.
// Feeding a count (not calling scroll() 5 times) because smooth scroll
// ignores new scrolls while one is still animating.
api.mapkey('<Ctrl-j>', 'Scroll down 5 steps', () => api.Normal.feedkeys('5j'));
api.mapkey('<Ctrl-k>', 'Scroll up 5 steps', () => api.Normal.feedkeys('5k'));

// Same in visual mode (caret, or selecting after `V`): move/extend 5 lines.
// The API has no Visual.feedkeys, so send the keys as keydown events,
// after the current key has been handled (like the built-in feedkeys does).
function visualFeedkeys(keys) {
    setTimeout(() => {
        for (const key of keys) {
            window.dispatchEvent(new KeyboardEvent('keydown', { key }));
        }
    }, 1);
}
api.vmapkey('<Ctrl-j>', 'Forward 5 lines', () => visualFeedkeys('5j'));
api.vmapkey('<Ctrl-k>', 'Backward 5 lines', () => visualFeedkeys('5k'));

// set theme
settings.theme = `
.sk_theme {
    font-family: Input Sans Condensed, Charcoal, sans-serif;
    font-size: 10pt;
    background: #282828;
    color: #d4be98;
}
.sk_theme tbody {
    color: #fff;
}
.sk_theme input {
    color: #d0d0d0;
}
.sk_theme .url {
    color: #d8a657;
}
.sk_theme .annotation {
    color: #56b6c2;
}
.sk_theme .omnibar_highlight {
    color: #a9b665;
}
.sk_theme .omnibar_visitcount {
    color: #98c379;
}
.sk_theme #sk_omnibarSearchResult ul li:nth-child(odd) {
    background: #282828;
}
.sk_theme #sk_omnibarSearchResult ul li.focused {
    background: #3e4452;
}
#sk_status, #sk_find {
    font-size: 20pt;
}

.sk_theme .title {
    font-size: 24px;
}

.sk_theme .title .omnibar_highlight {
    color: #a9b665;
}

.sk_theme .prompt,
.sk_theme .resultPage,
.sk_theme .omnibar_timestamp,
.sk_theme .omnibar_folder,
.sk_theme .separator,
.sk_theme .icon {
    display: none !important;
}

#sk_omnibarSearchArea {
    border: none;
}

#sk_omnibar {
    box-shadow: none;
}
`;
