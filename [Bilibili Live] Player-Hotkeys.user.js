// ==UserScript==
// @name         [Bilibili Live] Player-Hotkeys [20260509] v1.0.1
// @namespace    https://github.com/0-V-linuxdo/Bilibili-Live-Player-Hotkeys
// @version      [20260509] v1.0.1
// @update-log   [20260509] v1.0.1 - Make hotkeys script icon keycap adapt to light and dark mode
// @description  Add keyboard shortcuts for Bilibili Live's native player controls.
// @author       0-V-linuxdo
// @license      MIT
// @homepageURL  https://github.com/0-V-linuxdo/Bilibili-Live-Player-Hotkeys
// @downloadURL  https://raw.githubusercontent.com/0-V-linuxdo/Bilibili-Live-Player-Hotkeys/main/%5BBilibili%20Live%5D%20Player-Hotkeys.user.js
// @updateURL    https://raw.githubusercontent.com/0-V-linuxdo/Bilibili-Live-Player-Hotkeys/main/%5BBilibili%20Live%5D%20Player-Hotkeys.user.js
// @match        https://live.bilibili.com/*
// @run-at       document-start
// @grant        none
// @icon         data:image/svg+xml,%3Csvg%20viewBox%3D%220%200%2064%2064%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20xmlns%3Axlink%3D%22http%3A%2F%2Fwww.w3.org%2F1999%2Fxlink%22%20aria-hidden%3D%22true%22%20role%3D%22img%22%20preserveAspectRatio%3D%22xMidYMid%20meet%22%3E%3Cstyle%3E%3Aroot%7Bcolor-scheme%3Alight%20dark%7D.keycap%7Bfill%3A%23000000%7D.logo%7Bfill%3A%2300A1D6%7D%40media(prefers-color-scheme%3Adark)%7B.keycap%7Bfill%3A%23ffffff%7D%7D%3C%2Fstyle%3E%3Cg%3E%3Cpath%20class%3D%22keycap%22%20d%3D%22M52%202H12C6.478%202%202%206.477%202%2011.999V52c0%205.522%204.478%2010%2010%2010h40c5.522%200%2010-4.478%2010-10V11.999C62%206.477%2057.522%202%2052%202zm5%2043.666A8.333%208.333%200%200%201%2048.667%2054H15.333A8.333%208.333%200%200%201%207%2045.666V12.333A8.332%208.332%200%200%201%2015.333%204h33.334A8.332%208.332%200%200%201%2057%2012.333v33.333z%22%3E%3C%2Fpath%3E%3Cg%20transform%3D%22translate(13%2C%2013.8)%20scale(0.0424)%22%3E%3Cpath%20class%3D%22logo%22%20fill-rule%3D%22evenodd%22%20clip-rule%3D%22evenodd%22%20d%3D%22M686%20136L737%20135.998C783%20137.331%20820.5%20152.998%20849.5%20182.998C878.5%20212.998%20892%20250.665%20890%20295.998V648.998C889.333%20694.998%20874%20732.831%20844%20762.498C814%20792.165%20776%20807.665%20730%20808.998H160C114%20807.665%2076.167%20791.832%2046.5%20761.499C16.833%20731.166%201.333%20691.333%200%20642V296C1.333%20250.667%2016.833%20213%2046.5%20183C76.167%20153%20114%20137.333%20160%20136H211L167%2091C157%2081%20152%2068.333%20152%2053C152%2037.667%20157%2025%20167%2015C177%205%20189.667%200%20205%200C220.333%200%20233%205%20243%2015L372%20136H525L653%2015C663.667%205%20676.667%200%20692%200C707.333%200%20720%205%20730%2015C740%2025%20745%2037.667%20745%2053C745%2068.333%20740%2081%20730%2091L686%20136ZM354.748%20284.694L606.341%20433.434C628.856%20446.657%20628.784%20479.25%20606.341%20492.473L354.748%20641.141C332.09%20654.579%20303%20638.425%20303%20611.622V314.214C303%20284.337%20334.306%20272.615%20354.748%20284.694Z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E
// ==/UserScript==

(function () {
  "use strict";

  const INSTALL_FLAG = "__bilibiliLivePlayerHotkeysInstalled__";
  if (window[INSTALL_FLAG]) return;
  window[INSTALL_FLAG] = true;

  const HOTKEYS = new Map([
    ["space", "play"],
    ["r", "refresh"],
    ["m", "mute"],
    ["d", "danmaku"],
    ["w", "webFullscreen"],
    ["f", "fullscreen"],
  ]);

  const ROOM_PATH_RE = /^\/(?:blanc\/)?\d+\/?$/;
  const CONTROLLER_ROOT_SELECTOR = [
    "#web-player-controller-wrap-el",
    ".live-web-player-controller",
    ".control-area",
  ].join(",");
  const CONTROL_AREA_SELECTOR = ".control-area, [class*='control-area']";
  const LEFT_AREA_SELECTOR = ".left-area, [class*='left-area']";
  const RIGHT_AREA_SELECTOR = ".right-area, [class*='right-area']";
  const PLAYER_ROOT_SELECTOR = [
    "#live-player",
    "#live-player-ctnr",
    ".live-player-ctnr",
    ".live-web-player",
    ".bilibili-live-player",
    ".bilibili-live-player-video-controller",
    ".bilibili-live-player-video-operable-container",
    "#web-player-module-area",
    "#web-player-controller-wrap-el",
  ].join(",");
  const INTERACTIVE_SELECTOR = [
    "button",
    "[role='button']",
    "[aria-label]",
    "[title]",
    "[data-title]",
    "[data-tooltip]",
    "[data-text]",
    "[data-name]",
    "[data-action]",
    "[data-type]",
    "[class*='btn']",
    "[class*='button']",
    "[class*='icon']",
    "[class*='play']",
    "[class*='pause']",
    "[class*='refresh']",
    "[class*='reload']",
    "[class*='volume']",
    "[class*='mute']",
    "[class*='danmaku']",
    "[class*='danmu']",
    "[class*='fullscreen']",
    "[class*='screen']",
    "svg",
    "img",
  ].join(",");
  const EDITABLE_SELECTOR = [
    "input",
    "textarea",
    "select",
    "[contenteditable='']",
    "[contenteditable='true']",
    "[contenteditable='plaintext-only']",
    "[role='textbox']",
    "[role='searchbox']",
    "[aria-multiline='true']",
  ].join(",");
  const EXTERNAL_TOGGLE_SELECTOR = [
    "#bopb-toggleExtension",
    "[data-bopb-control]",
    ".bopb-toggleExtensionButton",
    ".bopb-toggle-button",
    ".bilibili-outside-player-bar-toggle",
  ].join(",");
  const SOURCE_CONTROL_SLOTS = {
    play: { side: "left", index: 0 },
    refresh: { side: "left", index: 1 },
    mute: { side: "left", index: 2 },
    fullscreen: { side: "right", index: 0, labelPattern: /(?:^|\s)(?:退出)?全屏模式(?:\s|$)/ },
    webFullscreen: { side: "right", index: 1, labelPattern: /(?:^|\s)(?:退出)?网页模式(?:\s|$)/ },
    danmaku: {
      side: "right",
      index: 2,
      fallbackIndex: 3,
      labelPattern: /开启弹幕|关闭弹幕|显示弹幕|隐藏弹幕|弹幕开关/,
      lookahead: 4,
    },
  };
  const SOURCE_SLOT_PRIMARY_TARGET_SELECTOR = "button, [role='button'], .icon";
  const SOURCE_SLOT_TARGET_SELECTOR = [
    "button",
    "[role='button']",
    "[aria-label]",
    "[title]",
    "[data-title]",
    "[data-tooltip]",
    ".icon",
    "svg",
    "img",
  ].join(",");
  const SOURCE_SLOT_SKIP_SELECTOR = ".ext-nodes, [class*='ext-nodes']";
  const QUALITY_RE = /(?:\d{3,4}\s*p|原画|蓝光|超清|高清|流畅|清晰度|quality)/i;
  const TIME_TEXT_RE = /^\s*\d{1,3}:\d{2}(?::\d{2})?\s*$/;

  const ACTION_MATCHERS = {
    play: [/播放/, /暂停/, /\bplay\b/i, /\bpause\b/i],
    refresh: [/刷新/, /重载/, /重新加载/, /\brefresh\b/i, /\breload\b/i],
    mute: [/静音/, /取消静音/, /音量/, /\bmute\b/i, /\bunmute\b/i, /\bvolume\b/i],
    danmaku: [/开启弹幕/, /关闭弹幕/, /显示弹幕/, /隐藏弹幕/, /弹幕开关/, /\bdanmaku\b/i, /\bdanmu\b/i],
    webFullscreen: [/网页模式/, /网页全屏/, /退出网页全屏/, /\bweb\s*fullscreen\b/i, /\bweb-fullscreen\b/i],
    fullscreen: [/全屏模式/, /退出全屏模式/, /\bfullscreen\b/i],
  };

  document.addEventListener("keydown", onKeyDown, true);

  function onKeyDown(event) {
    if (shouldIgnoreKeyEvent(event)) return;

    const action = HOTKEYS.get(normalizeKey(event));
    if (!action) return;
    if (!isLiveRoomContext()) return;
    if (isEditingEvent(event)) return;

    event.preventDefault();
    event.stopPropagation();
    if (typeof event.stopImmediatePropagation === "function") {
      event.stopImmediatePropagation();
    }

    triggerAction(action);
  }

  function shouldIgnoreKeyEvent(event) {
    return (
      event.defaultPrevented ||
      event.repeat ||
      event.isComposing ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey ||
      event.shiftKey
    );
  }

  function normalizeKey(event) {
    if (event.code === "Space" || event.key === " " || event.key === "Spacebar") {
      return "space";
    }
    return String(event.key || "").toLowerCase();
  }

  function isElement(value) {
    return Boolean(value && value.nodeType === 1 && typeof value.matches === "function");
  }

  function isLiveRoomContext() {
    return isRoomDocument(document);
  }

  function isRoomDocument(doc) {
    try {
      return ROOM_PATH_RE.test(doc.location.pathname);
    } catch (error) {
      return false;
    }
  }

  function isEditingEvent(event) {
    const path = typeof event.composedPath === "function" ? event.composedPath() : [];
    if (path.some(isEditableElement)) return true;

    const target = event.target;
    if (isEditableElement(target)) return true;

    const active = getActiveElementDeep(document);
    return isEditableElement(active);
  }

  function getActiveElementDeep(doc) {
    let active = doc.activeElement;

    while (active && active.shadowRoot && active.shadowRoot.activeElement) {
      active = active.shadowRoot.activeElement;
    }

    try {
      if (active && active.tagName === "IFRAME" && active.contentDocument) {
        return getActiveElementDeep(active.contentDocument);
      }
    } catch (error) {
      return active;
    }

    return active;
  }

  function isEditableElement(value) {
    if (!isElement(value)) return false;

    const tagName = value.tagName.toLowerCase();
    if (tagName === "input" || tagName === "textarea" || tagName === "select") {
      return true;
    }

    if (value.isContentEditable) return true;
    return Boolean(value.closest(EDITABLE_SELECTOR));
  }

  function triggerAction(action) {
    const initialTarget = findActionTarget(action);
    if (initialTarget) {
      clickControl(initialTarget);
      return;
    }

    for (const doc of getCandidateDocuments()) {
      wakePlayerControls(doc);
    }

    requestAnimationFrame(() => {
      const retryTarget = findActionTarget(action);
      if (retryTarget) clickControl(retryTarget);
    });
  }

  function findActionTarget(action) {
    for (const doc of getCandidateDocuments()) {
      const target = findActionTargetInDocument(doc, action);
      if (target) return target;
    }

    return null;
  }

  function findActionTargetInDocument(doc, action) {
    const controller = getControllerRoot(doc);
    if (!controller) return null;

    const sourceSlotTarget = findBySourceSlot(doc, action);
    if (sourceSlotTarget) return sourceSlotTarget;

    const labelTarget = findByLabel(controller, action);
    if (labelTarget) return labelTarget;

    return findByVisualOrder(doc, action);
  }

  function getCandidateDocuments() {
    const docs = [];
    const seen = new Set();

    addCandidateDocument(document, docs, seen);

    for (const frame of Array.from(document.querySelectorAll("iframe"))) {
      try {
        if (frame.contentDocument) addCandidateDocument(frame.contentDocument, docs, seen);
      } catch (error) {
        // Cross-origin frames cannot host the same live controls for this script.
      }
    }

    return docs;
  }

  function addCandidateDocument(doc, docs, seen) {
    if (!doc || seen.has(doc)) return;
    if (!isRoomDocument(doc) && !getControllerRoot(doc)) return;

    seen.add(doc);
    docs.push(doc);
  }

  function getControllerRoot(doc) {
    return doc.querySelector(CONTROLLER_ROOT_SELECTOR);
  }

  function getControlArea(doc) {
    const controller = getControllerRoot(doc);
    if (!controller) return null;

    if (controller.matches(CONTROL_AREA_SELECTOR)) return controller;
    return controller.querySelector(CONTROL_AREA_SELECTOR) || controller;
  }

  function findByLabel(controller, action) {
    const candidates = collectInteractiveCandidates(controller);

    for (const candidate of candidates) {
      const label = readControlLabel(candidate, controller);
      if (matchesActionLabel(label, action)) return candidate;
    }

    return null;
  }

  function findBySourceSlot(doc, action) {
    const slotConfig = SOURCE_CONTROL_SLOTS[action];
    if (!slotConfig) return null;

    const controlArea = getControlArea(doc);
    if (!controlArea || !isMountedElement(controlArea)) return null;

    const sideArea = getControlSideArea(controlArea, slotConfig.side);
    const slots = getSourceControlSlots(sideArea, controlArea);

    const labeledSlot = findLabeledSourceSlot(slots, slotConfig);
    if (labeledSlot) return labeledSlot;

    if (Number.isInteger(slotConfig.fallbackIndex) && slots[slotConfig.fallbackIndex]) {
      return slots[slotConfig.fallbackIndex];
    }

    return slots[slotConfig.index] || null;
  }

  function findLabeledSourceSlot(slots, slotConfig) {
    if (!slotConfig.labelPattern) return null;

    const start = slotConfig.index;
    const end = Math.min(slots.length, start + (slotConfig.lookahead || 1));
    for (let index = start; index < end; index += 1) {
      const slot = slots[index];
      if (slot && slotConfig.labelPattern.test(slot.label)) return slot;
    }

    return null;
  }

  function getSourceControlSlots(area, boundary) {
    if (!area) return [];

    return Array.from(area.children)
      .map((child) => createSourceSlotDescriptor(child, boundary))
      .filter(Boolean);
  }

  function createSourceSlotDescriptor(element, boundary) {
    if (!isSourceSlotCandidate(element, boundary)) return null;

    const target = getSourceSlotClickTarget(element, boundary);
    const targetRect = target.getBoundingClientRect();
    const slotRect = element.getBoundingClientRect();
    const rect = targetRect.width >= 4 && targetRect.height >= 4 ? targetRect : slotRect;

    return {
      element: target,
      clientX: rect.left + rect.width / 2,
      clientY: rect.top + rect.height / 2,
      directTarget: true,
      label: normalizeLabel(readSourceSlotLabel(element)),
    };
  }

  function isSourceSlotCandidate(element, boundary) {
    if (!isElement(element)) return false;
    if (element.matches(SOURCE_SLOT_SKIP_SELECTOR)) return false;
    if (isExternalToggle(element) || !isMountedElement(element)) return false;

    const label = readSourceSlotLabel(element);
    if (TIME_TEXT_RE.test(label)) return false;
    if (isQualityControlLabel(label)) return false;

    return Boolean(getSourceSlotClickTarget(element, boundary));
  }

  function getSourceSlotClickTarget(element, boundary) {
    if (!isElement(element) || isExternalToggle(element)) return null;

    if (element.matches(SOURCE_SLOT_PRIMARY_TARGET_SELECTOR)) return element;

    const primaryTarget = element.querySelector(SOURCE_SLOT_PRIMARY_TARGET_SELECTOR);
    if (isValidSourceSlotTarget(primaryTarget, element, boundary)) return primaryTarget;

    const target = element.querySelector(SOURCE_SLOT_TARGET_SELECTOR);
    if (isValidSourceSlotTarget(target, element, boundary)) return target;

    if (element.matches(SOURCE_SLOT_TARGET_SELECTOR) || isInteractiveLike(element)) return element;

    return null;
  }

  function isValidSourceSlotTarget(target, slotElement, boundary) {
    if (!isElement(target)) return false;
    if (!slotElement.contains(target) || isExternalToggle(target)) return false;
    return !boundary || boundary.contains(target);
  }

  function readSourceSlotLabel(element) {
    const parts = [];
    collectElementLabelParts(element, parts);

    for (const node of Array.from(element.querySelectorAll(SOURCE_SLOT_TARGET_SELECTOR))) {
      collectElementLabelParts(node, parts);
    }

    return parts.filter(Boolean).join(" ");
  }

  function collectInteractiveCandidates(controller) {
    const candidates = new Set();

    for (const node of Array.from(controller.querySelectorAll(INTERACTIVE_SELECTOR))) {
      const target = getClickableTarget(node, controller);
      if (target) candidates.add(target);
    }

    for (const area of Array.from(controller.querySelectorAll(`${LEFT_AREA_SELECTOR},${RIGHT_AREA_SELECTOR}`))) {
      for (const child of Array.from(area.children)) {
        const target = getClickableTarget(child, area) || child;
        if (isElement(target)) candidates.add(target);
      }
    }

    return Array.from(candidates)
      .filter((element) => isUsableControlElement(element))
      .sort(compareElementsByPosition);
  }

  function getClickableTarget(element, boundary) {
    if (!isElement(element)) return null;
    if (isExternalToggle(element)) return null;

    let current = element;
    while (current && current !== boundary && isElement(current)) {
      if (isExternalToggle(current)) return null;
      if (isInteractiveLike(current)) return current;
      current = current.parentElement;
    }

    if (element !== boundary && isInteractiveLike(element)) return element;
    return isElement(element) ? element : null;
  }

  function isInteractiveLike(element) {
    if (!isElement(element)) return false;
    if (element.matches("button,[role='button'],[aria-label],[title],[data-title],[data-tooltip]")) {
      return true;
    }

    const className = getElementClassName(element);
    if (/(?:btn|button|icon|play|pause|refresh|reload|volume|mute|danmaku|danmu|fullscreen|screen)/i.test(className)) {
      return true;
    }

    const view = element.ownerDocument.defaultView || window;
    const style = view.getComputedStyle(element);
    if (style.cursor === "pointer") return true;

    return false;
  }

  function isUsableControlElement(element) {
    if (!isElement(element)) return false;
    if (isExternalToggle(element)) return false;
    if (!isVisibleElement(element)) return false;

    const label = readControlLabel(element, getControllerRoot(element.ownerDocument) || element.parentElement);
    if (TIME_TEXT_RE.test(label)) return false;

    return true;
  }

  function isExternalToggle(element) {
    return Boolean(element.closest(EXTERNAL_TOGGLE_SELECTOR) || element.querySelector(EXTERNAL_TOGGLE_SELECTOR));
  }

  function matchesActionLabel(label, action) {
    const compactLabel = normalizeLabel(label);
    if (!compactLabel) return false;

    if (action === "webFullscreen") {
      return ACTION_MATCHERS.webFullscreen.some((pattern) => pattern.test(compactLabel));
    }

    if (action === "fullscreen") {
      if (/网页(?:模式|全屏)|web\s*fullscreen|web-fullscreen|webFullScreen/i.test(compactLabel)) return false;
      return ACTION_MATCHERS.fullscreen.some((pattern) => pattern.test(compactLabel));
    }

    return ACTION_MATCHERS[action].some((pattern) => pattern.test(compactLabel));
  }

  function normalizeLabel(label) {
    return String(label || "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function readControlLabel(element, boundary) {
    const parts = [];
    let current = element;
    let depth = 0;

    while (current && isElement(current) && current !== boundary && depth < 4) {
      collectElementLabelParts(current, parts);
      current = current.parentElement;
      depth += 1;
    }

    collectElementLabelParts(element, parts);
    return parts.filter(Boolean).join(" ");
  }

  function collectElementLabelParts(element, parts) {
    const attributes = [
      "aria-label",
      "title",
      "data-title",
      "data-tooltip",
      "data-text",
      "data-name",
      "data-action",
      "data-type",
    ];

    for (const attr of attributes) {
      const value = element.getAttribute(attr);
      if (value) parts.push(value);
    }

    const className = getElementClassName(element);
    if (className) parts.push(className);

    const text = element.textContent ? element.textContent.trim() : "";
    if (text && text.length <= 80) parts.push(text);
  }

  function findByVisualOrder(doc, action) {
    const controlArea = getControlArea(doc);
    if (!controlArea) return null;

    if (action === "play" || action === "refresh" || action === "mute") {
      const leftItems = getAreaItems(getControlSideArea(controlArea, "left"));
      const leftMap = {
        play: 0,
        refresh: 1,
        mute: 2,
      };
      return leftItems[leftMap[action]] || null;
    }

    return null;
  }

  function getControlSideArea(controlArea, side) {
    const selector = side === "left" ? LEFT_AREA_SELECTOR : RIGHT_AREA_SELECTOR;
    const explicitArea = controlArea.querySelector(selector);
    if (explicitArea) return explicitArea;

    const children = Array.from(controlArea.children).filter((child) => isVisibleElement(child));
    if (!children.length) return null;

    const controlRect = controlArea.getBoundingClientRect();
    const midX = controlRect.left + controlRect.width / 2;
    const sideChildren = children.filter((child) => {
      const rect = child.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      return side === "left" ? centerX < midX : centerX >= midX;
    });

    return sideChildren[0] || null;
  }

  function getAreaItems(area) {
    if (!area) return [];

    const directItems = Array.from(area.children)
      .map((child) => getClickableTarget(child, area) || child)
      .filter((element) => isElement(element));

    const nestedItems = directItems.length
      ? []
      : Array.from(area.querySelectorAll(INTERACTIVE_SELECTOR)).map((node) => getClickableTarget(node, area)).filter(Boolean);

    return uniqueElements([...directItems, ...nestedItems])
      .filter((element) => isVisualFallbackItem(element, area))
      .sort(compareElementsByPosition);
  }

  function isVisualFallbackItem(element, area) {
    if (!isElement(element)) return false;
    if (isExternalToggle(element)) return false;
    if (!isVisibleElement(element)) return false;

    const label = readControlLabel(element, area);
    if (TIME_TEXT_RE.test(label)) return false;
    if (isQualityControlLabel(label)) return false;

    const text = element.textContent ? element.textContent.trim() : "";
    const hasGraphic = Boolean(element.querySelector("svg,img,canvas"));
    const isButtonLike = isInteractiveLike(element);

    return hasGraphic || isButtonLike || !text;
  }

  function isQualityControlLabel(label) {
    const normalized = normalizeLabel(label);
    if (!QUALITY_RE.test(normalized)) return false;
    return !/弹幕|全屏|fullscreen|danmaku|danmu/i.test(normalized);
  }

  function uniqueElements(elements) {
    const result = [];
    const seen = new Set();

    for (const element of elements) {
      if (!element || seen.has(element)) continue;
      seen.add(element);
      result.push(element);
    }

    return result;
  }

  function compareElementsByPosition(a, b) {
    const rectA = a.getBoundingClientRect();
    const rectB = b.getBoundingClientRect();

    if (Math.abs(rectA.top - rectB.top) > 4) return rectA.top - rectB.top;
    return rectA.left - rectB.left;
  }

  function isVisibleElement(element) {
    if (!isElement(element)) return false;

    const rect = element.getBoundingClientRect();
    if (rect.width < 4 || rect.height < 4) return false;

    const view = element.ownerDocument.defaultView || window;
    const style = view.getComputedStyle(element);
    return style.display !== "none" && style.visibility !== "hidden" && Number(style.opacity || 1) > 0.01;
  }

  function isMountedElement(element) {
    if (!isElement(element)) return false;

    const rect = element.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1) return false;

    const view = element.ownerDocument.defaultView || window;
    const style = view.getComputedStyle(element);
    return style.display !== "none";
  }

  function clickControl(element) {
    const descriptor = resolveClickDescriptor(element);
    if (!descriptor) return;

    const { target, clientX, clientY, directTarget } = descriptor;
    const view = target.ownerDocument.defaultView || window;
    const eventTarget = directTarget ? target : resolvePointTarget(target, clientX, clientY);
    const eventOptions = {
      bubbles: true,
      cancelable: true,
      composed: true,
      view,
      clientX,
      clientY,
      button: 0,
      buttons: 1,
    };

    dispatchPointerEvent(eventTarget, "pointerdown", eventOptions);
    eventTarget.dispatchEvent(new view.MouseEvent("mousedown", eventOptions));
    dispatchPointerEvent(eventTarget, "pointerup", { ...eventOptions, buttons: 0 });
    eventTarget.dispatchEvent(new view.MouseEvent("mouseup", { ...eventOptions, buttons: 0 }));
    eventTarget.dispatchEvent(new view.MouseEvent("click", { ...eventOptions, buttons: 0 }));
  }

  function resolveClickDescriptor(value) {
    if (isClickDescriptor(value)) {
      return {
        target: value.element,
        clientX: value.clientX,
        clientY: value.clientY,
        directTarget: value.directTarget === true,
      };
    }

    if (!isElement(value)) return null;

    const target = getClickableTarget(value, getControllerRoot(value.ownerDocument) || value.parentElement) || value;
    if (!isElement(target)) return null;

    const rect = target.getBoundingClientRect();
    return {
      target,
      clientX: rect.left + rect.width / 2,
      clientY: rect.top + rect.height / 2,
    };
  }

  function isClickDescriptor(value) {
    return Boolean(
      value &&
        isElement(value.element) &&
        Number.isFinite(value.clientX) &&
        Number.isFinite(value.clientY)
    );
  }

  function resolvePointTarget(target, clientX, clientY) {
    const pointTarget = target.ownerDocument.elementFromPoint(clientX, clientY);
    if (isElement(pointTarget)) return pointTarget;

    return target;
  }

  function dispatchPointerEvent(target, type, options) {
    const view = target.ownerDocument.defaultView || window;
    if (typeof view.PointerEvent !== "function") return;

    target.dispatchEvent(
      new view.PointerEvent(type, {
        ...options,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: true,
      })
    );
  }

  function wakePlayerControls(doc) {
    const playerRoot = doc.querySelector(PLAYER_ROOT_SELECTOR);
    const target = playerRoot || getControllerRoot(doc);
    if (!isElement(target) || !isVisibleElement(target)) return;

    const view = doc.defaultView || window;
    const rect = target.getBoundingClientRect();
    const clientX = rect.left + rect.width / 2;
    const clientY = rect.top + Math.max(8, rect.height - 24);
    const options = {
      bubbles: true,
      cancelable: true,
      composed: true,
      view,
      clientX,
      clientY,
      button: 0,
      buttons: 0,
    };

    dispatchPointerEvent(target, "pointermove", options);
    target.dispatchEvent(new view.MouseEvent("mousemove", options));
  }

  function getElementClassName(element) {
    if (!isElement(element)) return "";
    const attrClass = element.getAttribute("class");
    if (attrClass) return attrClass;
    return typeof element.className === "string" ? element.className : "";
  }
})();
