/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
// extracted by mini-css-extract-plugin

;
// extracted by mini-css-extract-plugin

;
// extracted by mini-css-extract-plugin

;
// extracted by mini-css-extract-plugin

;

;// ./assets/dbadmin/app/spin.js
var __assign = (undefined && undefined.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var defaults = {
    lines: 12,
    length: 7,
    width: 5,
    radius: 10,
    scale: 1.0,
    corners: 1,
    color: '#000',
    fadeColor: 'transparent',
    animation: 'spinner-line-fade-default',
    rotate: 0,
    direction: 1,
    speed: 1,
    zIndex: 2e9,
    className: 'spinner',
    top: '50%',
    left: '50%',
    shadow: '0 0 1px transparent', // prevent aliased lines
    position: 'absolute',
};
var Spinner = /** @class */ (function () {
    function Spinner(opts) {
        if (opts === void 0) { opts = {}; }
        this.opts = __assign(__assign({}, defaults), opts);
    }
    /**
     * Adds the spinner to the given target element. If this instance is already
     * spinning, it is automatically removed from its previous target by calling
     * stop() internally.
     */
    Spinner.prototype.spin = function (target) {
        this.stop();
        this.el = document.createElement('div');
        this.el.className = this.opts.className;
        this.el.setAttribute('role', 'progressbar');
        this.el.style.position = this.opts.position;
        this.el.style.width = "0";
        this.el.style.zIndex = this.opts.zIndex.toString();
        this.el.style.left = this.opts.left;
        this.el.style.top = this.opts.top;
        this.el.style.transform = "scale(".concat(this.opts.scale, ")");
        if (target) {
            target.insertBefore(this.el, target.firstChild || null);
        }
        drawLines(this.el, this.opts);
        return this;
    };
    /**
     * Stops and removes the Spinner.
     * Stopped spinners may be reused by calling spin() again.
     */
    Spinner.prototype.stop = function () {
        if (this.el) {
            if (this.el.parentNode) {
                this.el.parentNode.removeChild(this.el);
            }
            this.el = undefined;
        }
        return this;
    };
    return Spinner;
}());

/**
 * Returns the line color from the given string or array.
 */
function getColor(color, idx) {
    return typeof color == 'string' ? color : color[idx % color.length];
}
/**
 * Internal method that draws the individual lines.
 */
function drawLines(el, opts) {
    var borderRadius = (Math.round(opts.corners * opts.width * 500) / 1000) + 'px';
    var shadow = 'none';
    if (opts.shadow === true) {
        shadow = '0 2px 4px #000'; // default shadow
    }
    else if (typeof opts.shadow === 'string') {
        shadow = opts.shadow;
    }
    var shadows = parseBoxShadow(shadow);
    for (var i = 0; i < opts.lines; i++) {
        var degrees = ~~(360 / opts.lines * i + opts.rotate);
        var backgroundLine = document.createElement('div');
        backgroundLine.style.position = 'absolute';
        backgroundLine.style.top = "".concat(-opts.width / 2, "px");
        backgroundLine.style.width = (opts.length + opts.width) + 'px';
        backgroundLine.style.height = opts.width + 'px';
        backgroundLine.style.background = getColor(opts.fadeColor, i);
        backgroundLine.style.borderRadius = borderRadius;
        backgroundLine.style.transformOrigin = 'left';
        backgroundLine.style.transform = "rotate(".concat(degrees, "deg) translateX(").concat(opts.radius, "px)");
        var delay = i * opts.direction / opts.lines / opts.speed;
        delay -= 1 / opts.speed; // so initial animation state will include trail
        var line = document.createElement('div');
        line.style.width = '100%';
        line.style.height = '100%';
        line.style.background = getColor(opts.color, i);
        line.style.borderRadius = borderRadius;
        line.style.boxShadow = normalizeShadow(shadows, degrees);
        line.style.animation = "".concat(1 / opts.speed, "s linear ").concat(delay, "s infinite ").concat(opts.animation);
        backgroundLine.appendChild(line);
        el.appendChild(backgroundLine);
    }
}
function parseBoxShadow(boxShadow) {
    var regex = /^\s*([a-zA-Z]+\s+)?(-?\d+(\.\d+)?)([a-zA-Z]*)\s+(-?\d+(\.\d+)?)([a-zA-Z]*)(.*)$/;
    var shadows = [];
    for (var _i = 0, _a = boxShadow.split(','); _i < _a.length; _i++) {
        var shadow = _a[_i];
        var matches = shadow.match(regex);
        if (matches === null) {
            continue; // invalid syntax
        }
        var x = +matches[2];
        var y = +matches[5];
        var xUnits = matches[4];
        var yUnits = matches[7];
        if (x === 0 && !xUnits) {
            xUnits = yUnits;
        }
        if (y === 0 && !yUnits) {
            yUnits = xUnits;
        }
        if (xUnits !== yUnits) {
            continue; // units must match to use as coordinates
        }
        shadows.push({
            prefix: matches[1] || '', // could have value of 'inset' or undefined
            x: x,
            y: y,
            xUnits: xUnits,
            yUnits: yUnits,
            end: matches[8],
        });
    }
    return shadows;
}
/**
 * Modify box-shadow x/y offsets to counteract rotation
 */
function normalizeShadow(shadows, degrees) {
    var normalized = [];
    for (var _i = 0, shadows_1 = shadows; _i < shadows_1.length; _i++) {
        var shadow = shadows_1[_i];
        var xy = convertOffset(shadow.x, shadow.y, degrees);
        normalized.push(shadow.prefix + xy[0] + shadow.xUnits + ' ' + xy[1] + shadow.yUnits + shadow.end);
    }
    return normalized.join(', ');
}
function convertOffset(x, y, degrees) {
    var radians = degrees * Math.PI / 180;
    var sin = Math.sin(radians);
    var cos = Math.cos(radians);
    return [
        Math.round((x * cos + y * sin) * 1000) / 1000,
        Math.round((-x * sin + y * cos) * 1000) / 1000,
    ];
}

;// ./assets/dbadmin/app/script.js


jaxon.dbadmin = {};

(function(self) {
    /**
     * @param {string} checkboxClass
     * @param {string} checkboxId
     *
     * @returns {void}
     */
    const countTableCheckboxes = (checkboxClass, checkboxId) => $(`#${checkboxId}-count`)
        .html($(`.${checkboxClass}` + ':checked').length);

    /**
     * @param {string} checkboxClass
     * @param {string} checkboxId
     * @param {string} wrapperId
     *
     * @returns {void}
     */
    self.selectTableCheckboxes = (checkboxClass, checkboxId, wrapperId) => {
        $(`#${checkboxId}-all`).change(function() {
            $(`.${checkboxClass}`, `#${wrapperId}`).prop('checked', this.checked);
            countTableCheckboxes(checkboxClass, checkboxId);
        });
        $(`.${checkboxClass}`, `#${wrapperId}`).change(function() {
            countTableCheckboxes(checkboxClass, checkboxId);
        });
    };

    /**
     * @param {string} itemNameClass
     * @param {string} itemNameId
     * @param {string} itemDataClass
     * @param {string} itemDataId
     * @param {string} wrapperId
     *
     * @returns {void}
     */
    self.setExportEventHandlers = (itemNameClass, itemNameId, itemDataClass, itemDataId, wrapperId) => {
        $(`#${itemNameId}-all`).change(function() {
            $(`.${itemNameClass}`, `#${wrapperId}`).prop('checked', this.checked);
        });
        $(`#${itemDataId}-all`).change(function() {
            $(`.${itemDataClass}`, `#${wrapperId}`).prop('checked', this.checked);
        });
        // Check or uncheck the data checkbox when the name is changed.
        $(`.${itemNameClass}`, `#${wrapperId}`).change(function() {
            const itemDataPos = $(this).attr('data-pos');
            $(`#${itemDataId}-${itemDataPos}`, `#${wrapperId}`).prop('checked', this.checked);
        });
    };

    /**
     * @param {string} wrapperId
     *
     * @returns {void}
     */
    self.setFileUpload = (wrapperId) => {
        $(`#${wrapperId}`).on('change', ':file', function() {
            const fileInput = $(this);
            const numFiles = fileInput.get(0).files ? fileInput.get(0).files.length : 1;
            const label = fileInput.val().replace(/\\/g, '/').replace(/.*\//, '');
            const textInput = $(`#${wrapperId}`).find(':text');
            const text = numFiles > 1 ? numFiles + ' files selected' : label;
            if (textInput.length > 0) {
                textInput.val(text);
            }
        });
    };

    /**
     * @param {string} columnType
     * @param {array} unsignedTypes
     * @param {array} listTypes
     * @param {array} collationTypes
     * @param {array} onUpdateTypes
     *
     * @returns {string}
     */
    const editedColumnOption = (columnType, unsignedTypes,
        listTypes, collationTypes, onUpdateTypes) => {
        const find = element => element === columnType;
        if (unsignedTypes.find(find)) {
            return 'unsigned';
        }
        if (listTypes.find(find)) {
            return 'list';
        }
        if (collationTypes.find(find)) {
            return 'collation';
        }
        if (onUpdateTypes.find(find)) {
            return 'onupdate';
        }
        return '';
    }

    /**
     * @param {string} formId
     * @param {array} unsignedTypes
     * @param {array} listTypes
     * @param {array} collationTypes
     * @param {array} onUpdateTypes
     *
     * @returns {void}
     */
    self.onColumnTypeChanged = (formId, unsignedTypes,
        listTypes, collationTypes, onUpdateTypes) => {
        const form = $(`#${formId}`);
        const columnType = $('.dbadmin-column-edit-type', form).first().val();
        if (columnType === undefined) {
            return;
        }

        $('.dbadmin-column-option-edit-row', `#${formId}`).css('display', 'none');
        const option = editedColumnOption(columnType, unsignedTypes,
            listTypes, collationTypes, onUpdateTypes);
        if (option !== '') {
            $(`.dbadmin-column-option-${option}`, form).css('display', 'flex');
        }
    }

    /**
     * @param {string} formId
     *
     * @returns {void}
     */
    self.onForeignKeyChanged = (formId) => {
        const form = $(`#${formId}`);
        const foreignKey = $('.dbadmin-column-foreign-key', form).first().val();
        if (foreignKey === undefined) {
            return;
        }

        const display = foreignKey === '' ? 'none' : 'flex';
        $('.dbadmin-column-foreign-key-edit-row', `#${formId}`).css('display', display);
    };

    /**
     * @param {string} selectActionId
     * @param {string} storageFieldId
     * @param {string} gzipFieldId
     *
     * @returns {void}
     */
    self.onExportActionChanged = (selectActionId, storageFieldId, gzipFieldId) => {
        const selectValue = $(`#${selectActionId}`).val();
        selectValue === 'open' && $('input', `#${gzipFieldId}`).prop('checked', false);
        $('input', `#${gzipFieldId}`).prop('disabled', selectValue === 'open');

        // Show or hide the storage fields.
        const storageField = $(`#${storageFieldId}`);
        const hideStorageFields = selectValue !== 'store';
        storageField.css('display', hideStorageFields ? 'none' : 'block');
        $('input, button', storageField).prop('disabled', hideStorageFields);
    };

    /**
     * @param {string} url
     *
     * @returns {void}
     */
    self.downloadFile = (url) => {
        const downloadLink = document.createElement("a");
        downloadLink.href = url;
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
    };

    /**
     * Convert an HTML text to a DOM node. Only the first child is returned.
     *
     * @param {string} htmlText
     *
     * @returns {string}
     */
    const makeHtmlNode = (htmlText) => {
        const node = document.createElement('div');
        node.innerHTML = htmlText;
        // Parse the custom Jaxon attributes in the node.
        // Todo: automate this with the Jaxon library.
        if (node.firstChild !== null) {
            jaxon.parser.attr.process(node.firstChild);
        }
        return node.firstChild;
    };

    /**
     * @param {string} tabNavId
     *
     * @returns {void}
     */
    self.activateTab = (tabNavId) => document.getElementById(tabNavId)?.click(new Event('click'));

    /**
     * @param {string} tabNavWrapper
     * @param {string} tabNavHtml
     * @param {string} tabContentWrapper
     * @param {string} tabContentHtml
     * @param {string} activeTab
     *
     * @returns {void}
     */
    self.addTab = (tabNavWrapper, tabNavHtml, tabContentWrapper, tabContentHtml, activeTab) => {
        const tabNav = document.getElementById(tabNavWrapper);
        tabNav.appendChild(makeHtmlNode(tabNavHtml));
        const tabContent = document.getElementById(tabContentWrapper);
        tabContent.appendChild(makeHtmlNode(tabContentHtml));
        // Activate the new tab.
        if (activeTab !== undefined) {
            self.activateTab(activeTab);
        }
    };

    /**
     * @param {string} tabNavId
     * @param {string} tabContentId
     * @param {string} activeTab
     *
     * @returns {void}
     */
    self.delTab = (tabNavId, tabContentId, activeTab) => {
        // The title is the child of a parent element.
        document.getElementById(tabNavId)?.parentElement?.remove();
        document.getElementById(tabContentId)?.remove();
        // Activate another tab, so the screen is not left blank.
        if (activeTab !== undefined) {
            self.activateTab(activeTab);
        }
    };

    /**
     * Show or hide database table column fields.
     *
     * @param {string} containerId
     * @param {string} toggleClass
     *
     * @returns {void}
     */
    self.toggleVisibility = (containerId, toggleClass) => {
        const container = document.getElementById(containerId);
        if (!container) {
            return;
        }
        const elements = Array.from(container.getElementsByClassName(toggleClass));
        if (elements.length === 0) {
            return;
        }

        // Get the new display value from the first element.
        const displayValue = elements[0].style.display === 'none' ? 'flex' : 'none';
        elements.forEach(element => element.style.display = displayValue);
    };

    /**
     * Unset databag entries.
     *
     * @param {string} bagName
     * @param {array} entryNames
     *
     * @returns {void}
     */
    self.unsetBagEntries = (bagName, entryNames) => entryNames.
        forEach(entryName => jaxon.bag.setEntry(bagName, entryName, undefined));

    /**
     * @param {string} id The id to change
     *
     * @returns {string}
     */
    const getIdForTab = (id) => {
        const appTabId = jaxon.bag.getEntry('dbadmin.app', 'tab.app') ?? '';
        return appTabId === '' ? id : `${appTabId}_${id}`;
    };

    /**
     * Set an input value from a foreign column.
     *
     * @param {string} inputId
     * @param {string} inputValue
     *
     * @returns {void}
     */
    self.setForeignColumnValue = (inputId, inputValue) => $(`#${inputId}`).val(inputValue);

    /**
     * Jaxon javascript callback for upload requests.
     */
    self.upload = {
        /**
         * @param {object} oRequest
         *
         * @returns {void}
         */
        onInitialize: (oRequest) => {
            // The upload field id must be associated to the current app tab id.
            oRequest.upload = getIdForTab(oRequest.upload);
        },
    };

    /**
     * Save the table form values in the databag
     */
    self.bagTableForm = {
        /**
         * @returns {void}
         */
        onInitialize: () => {
            const formId = getIdForTab('dbadmin-table-values-form');
            const formValues = jaxon.getFormValues(formId);
            // Save the form values in the databag.
            const appTabId = jaxon.bag.getEntry('dbadmin.app', 'tab.app') ?? '';
            const entryValues = jaxon.bag.getEntry('dbadmin.table', appTabId);
            jaxon.bag.setEntry('dbadmin.table', appTabId, {
                ...entryValues,
                formValues,
            });
        },
    };
})(jaxon.dbadmin);

jaxon.dom.ready(() => {
    const spin = {
        spinner: new Spinner({ position: 'fixed' }).spin(document.body),
        count: 0, // To make sure that the spinner is started once.
        cursor: jaxon.config.cursor.update,
    };

    const cursorUpdateDisabled = ({ type, name, method }) => type === 'class' &&
        jaxon.dbadmin.noCursor.some(({ func }) => func === `${name}.${method}`);

    // Replace the default Jaxon defined cursor with our custom spinner.
    jaxon.config.cursor.update = {
        onRequest: function ({ func = {} }) {
            if (cursorUpdateDisabled(func)) {
                return;
            }

            if (spin.count++ === 0)
            {
                spin.spinner.spin(document.body);
                spin.cursor.onRequest();
            }
        },
        onComplete: function({ func = {} }) {
            if (cursorUpdateDisabled(func)) {
                return;
            }

            if(--spin.count === 0)
            {
                spin.spinner.stop();
                spin.cursor.onComplete();
            }
        },
        onFailure: function({ func = {} }) {
            if (cursorUpdateDisabled(func)) {
                return;
            }

            if(--spin.count === 0)
            {
                spin.spinner.stop();
                spin.cursor.onFailure && spin.cursor.onFailure();
            }
        },
    };
});

;
(function(self) {
    const editors = {
        select: null, // Editor for the current table SQL query.
        query: null, // Editor for the current tab SQL query.
        tabs: {},
    };

    /**
     * @var {object}
     */
    self.editor = {};

    /**
     * @param {string} appTabId
     * @param {string} appPage
     *
     * @returns {array}
     */
    self.getQueries = (appTabId, appPage) => {
        const queries = {};
        const tabEditors = editors.tabs[appTabId] ?? {};
        Object.values(tabEditors).filter(({ page } = {}) => page === appPage)
            .forEach(({ id, editor }) => queries[id] = self.editor.getQuery(editor));
        return queries;
    };

    /**
     * @returns {string}
     */
    self.getSelectQuery = () => !editors.select ? '' :
        self.editor.getQuery(editors.select, true);

    /**
     * @returns {string}
     */
    self.getQueryText = () => self.editor.getQuery(editors.query, true);

    /**
     * Set the SQL query value and reset the undo history.
     *
     * @param {string} query
     *
     * @returns {void}
     */
    self.setQueryText = (query) => self.editor.resetQuery(editors.query, query);

    /**
     * @param {string} appTabId
     *
     * @returns {void}
     */
    self.onAppTabClick = (appTabId) => jaxon.bag.setEntry('dbadmin.app', 'tab.app', appTabId);

    /**
     * @param {string} appTabId
     * @param {string} appPage
     * @param {string} editorTabId
     * @param {object} newEditor
     *
     * @returns {bool}
     */
    const addTabEditor = (appTabId, appPage, editorTabId, newEditor) => {
        const tabEditors = editors.tabs[appTabId] ?? {};
        editors.tabs[appTabId] = {
            ...tabEditors,
            [editorTabId]: {
                id: editorTabId,
                page: appPage,
                editor: newEditor,
            },
        };
    };

    /**
     * @param {string} appTabId
     * @param {string} editorTabId
     *
     * @returns {bool}
     */
    const hasTabEditor = (appTabId, editorTabId) => !editors.tabs[appTabId] ?
        false : editors.tabs[appTabId][editorTabId] !== undefined;

    /**
     * @param {string} appTabId
     * @param {string} editorTabId
     *
     * @returns {object|null}
     */
    const getTabEditor = (appTabId, editorTabId) => !editors.tabs[appTabId] ?
        null : (!editors.tabs[appTabId][editorTabId] ? null :
            editors.tabs[appTabId][editorTabId]['editor'] ?? null);

    /**
     * @param {string} appTabId
     * @param {string} editorTabId
     *
     * @returns {mixed}
     */
    const delTabEditor = (appTabId, editorTabId) => {
        delete editors.tabs[appTabId][editorTabId];
        editors.tabs[appTabId][editorTabId] = undefined;
    };

    /**
     * @param {string} appTabId
     *
     * @returns {mixed}
     */
    self.delAppEditors = (appTabId) => {
        const tabEditors = editors.tabs[appTabId] ?? null;
        if (tabEditors !== null) {
            Object.keys(tabEditors).forEach(editorTabId => delTabEditor(appTabId, editorTabId));
            delete editors.tabs[appTabId];
            editors.tabs[appTabId] = undefined;
        }
    };

    /**
     * @param {string} appTabId
     * @param {string} editorTabId
     *
     * @returns {void}
     */
    self.onEditorTabClick = (appTabId, editorTabId) => {
        editors.query = getTabEditor(appTabId, editorTabId);
        // When the editor content is changed when it is in a hidden tab, the visible content
        // is not updated when the tab becomes visible. We need to force the refresh.
        self.editor.refreshQuery(editors.query);
        // Save the current editor tab name.
        jaxon.bag.setEntry('dbadmin.app', `tab.ed_${appTabId}`, editorTabId);
    };

    /**
     * @param {string} containerId
     * @param {string} driver
     * @param {object} schema
     * @param {string} appTabId
     * @param {string} appPage
     * @param {string} editorTabId
     *
     * @returns {void}
     */
    self.createQueryEditor = (containerId, driver, schema, appTabId, appPage, editorTabId) => {
        editors.query = self.editor.create(containerId, false, driver, schema);
        const prevEditor = getTabEditor(appTabId, editorTabId);
        if (prevEditor !== null) {
            // Copy the query text of the previous editor instance in the tab.
            self.editor.setQuery(editors.query, self.editor.getQuery(prevEditor));
            delTabEditor(appTabId, editorTabId);
        }

        // Save the current editor tab name.
        jaxon.bag.setEntry('dbadmin.app', `tab.ed_${appTabId}`, editorTabId);
        // Save the tab editor.
        addTabEditor(appTabId, appPage, editorTabId, editors.query);
    };

    /**
     * @param {string} appTabId
     * @param {string} editorTabId
     *
     * @returns {void}
     */
    self.deleteQueryEditor = (appTabId, editorTabId) => {
        // Delete the deleted tab editor instance
        if (hasTabEditor(appTabId, editorTabId)) {
            delTabEditor(appTabId, editorTabId);
        }
    };

    /**
     * @param {string} appTabId
     * @param {string} sourceTabId
     *
     * @returns {void}
     */
    self.copyQueryText = (appTabId, sourceTabId) => {
        const sourceEditor = getTabEditor(appTabId, sourceTabId);
        if (sourceEditor !== null) {
            // Copy the query text from the source editor.
            self.editor.setQuery(editors.query, self.editor.getQuery(sourceEditor));
        }
    };

    /**
     * @param {string} containerId
     * @param {string} driver
     *
     * @returns {void}
     */
    self.createSelectEditor = (containerId, driver) =>
        editors.select = self.editor.create(containerId, true, driver);

    /**
     * @param {string} containerId
     * @param {string} driver
     *
     * @returns {void}
     */
    self.createViewEditor = (containerId, driver) =>
        self.editor.create(containerId, false, driver);

    /**
     * Read the data-query-id attribute in the parent with the given tag name
     *
     * @param {Element} node
     * @param {string} tag
     *
     * @returns {string}
     */
    const getQueryId = (node, tag) => {
        while ((parent = node?.parent())) {
            if (parent.prop('tagName')?.toLowerCase() === tag) {
                return parent.attr('data-query-id') ?? '';
            }
            node = parent;
        }
        return '';
    };

    /**
     * @param {Element} node
     * @param {string} prefix
     *
     * @returns {string}
     */
    const getHistoryQuery = (node, prefix) => $(`#${prefix}` + getQueryId(node, 'td')).text();

    /**
     * @param {Element} node
     * @param {string} prefix
     *
     * @returns {string}
     */
    const getFavoriteQuery = (node, prefix) => $(`#${prefix}` + getQueryId(node, 'td')).text();

    /**
     * @var {object}
     */
    const toast = {
        lib: '',
        messages: {
            copied: 'Copied!',
            inserted: 'Inserted!',
        },
    };

    /**
     * @param {string}
     *
     * @returns {void}
     */
    self.setToastLib = (lib) => toast.lib = lib;

    /**
     * @param {string}
     *
     * @returns {void}
     */
    const showInfoMessage = (message) => {
        if (toast.lib !== '') {
            jaxon.dialog.alert(toast.lib, { type: 'info', text: message });
        }
    };

    self.history =  {
        /**
         * @param {Element} node
         * @param {string} prefix
         *
         * @returns {void}
         */
        copyQueryText: (node, prefix) => {
            self.setQueryText(getHistoryQuery(node, prefix));
            showInfoMessage(toast.messages.copied);
        },

        /**
         * @param {Element} node
         * @param {string} prefix
         *
         * @returns {void}
         */
        insertQuerytext: (node, prefix) => {
            self.editor.insertQuery(editors.query, getHistoryQuery(node, prefix));
            showInfoMessage(toast.messages.inserted);
        },
    };

    self.favorite = {
        /**
         * @param {Element} node
         *
         * @returns {string}
         */
        getQueryId: (node) => getQueryId(node, 'td'),

        /**
         * @param {Element} node
         * @param {string} prefix
         *
         * @returns {string}
         */
        getQueryText: (node, prefix) => getFavoriteQuery(node, prefix),

        /**
         * @param {Element} node
         * @param {string} prefix
         *
         * @returns {void}
         */
        copyQueryText: (node, prefix) => {
            self.setQueryText(getFavoriteQuery(node, prefix));
            showInfoMessage(toast.messages.copied);
        },

        /**
         * @param {Element} node
         * @param {string} prefix
         *
         * @returns {void}
         */
        insertQuerytext: (node, prefix) => {
            self.editor.insertQuery(editors.query, getFavoriteQuery(node, prefix));
            showInfoMessage(toast.messages.inserted);
        },
    };
})(jaxon.dbadmin);

/******/ })()
;