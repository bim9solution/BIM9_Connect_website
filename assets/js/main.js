/* BIM9_Connect website */
(function () {
    'use strict';

    // ------------------------------------------------------------------
    // Tool list — mirrors the ribbon (Main/AllButton_PullDown.cs).
    // n = name, i = icon in assets/icons, d = description, c = commands
    // on the card (default 1), v = YouTube id of a tutorial, pro = needs a
    // license although its panel is free.
    // ------------------------------------------------------------------
    var PANELS = [
        { id: 'pipe', name: 'Pipe', free: true, blurb: 'Create plumbing parts and connect pipes with tees — every connection keeps the branch slope.' },
        { id: 'mep', name: 'MEP', free: true, blurb: 'Elbow tools that work on pipes, ducts, cable trays and conduits, plus family placement from CAD. The Smart tools need a license.' },
        { id: 'modify', name: 'Modify', free: false, blurb: 'Connect, split, slope, rotate and arrange runs — and find elements fast.' },
        { id: 'coordination', name: 'Coordination', free: false, blurb: 'Clash checks across host and linked models, jump to a plan view, and tools that move runs out of the way.' },
        { id: 'document', name: 'Document', free: false, blurb: 'Sheets, views, templates, callouts, tags, crops, CAD links and exports — plus model reports and the AI connection.' }
    ];

    var TOOLS = [
        // Pipe
        { p: 'pipe', n: 'ParaConnect1', i: 'ParaConnect1', d: 'Connect two parallel pipes with a large elevation difference — tee on the main, 45° pipe, elbow on the branch.', v: 'OgTnvDWnid0' },
        { p: 'pipe', n: 'ParaConnect2', i: 'ParaConnect2', d: 'Bridge a vent pipe to another pipe with a 45° pipe and a tee on each. Pick the bridge diameter.' },
        { p: 'pipe', n: 'PerpenConnect', i: 'PerpenConnect', d: 'Connect two perpendicular pipes with a tee, even with a big elevation difference.', v: 'NrFmdxjenMI' },
        { p: 'pipe', n: 'PerpenConnect2', i: 'PerpenConnect2', d: 'Bridge a main and a branch at different heights with a new pipe at 90° or 45° — tee on the main, elbow on the branch.' },
        { p: 'pipe', n: 'AlignConnect 1 & 2', i: 'AlignConnect1', d: 'Align a branch pipe with the main pipe and connect it with a tee — branch slope kept. AlignConnect1 can also put the tee where you click on the main.', c: 2 },
        { p: 'pipe', n: 'CrossConnect', i: 'CrossConnect', d: 'Bridge the nearest points of two pipes with a new pipe and a tee on each.' },
        { p: 'pipe', n: 'PipesByLines', i: 'PipesByLines', d: 'Turn picked Revit or CAD lines into pipes — at a height above the level and with a slope, joined lines kept as one continuous run.' },
        { p: 'pipe', n: 'CleanOut', i: 'CleanOut', d: 'Add a clean-out to a pipe with one pick.' },
        { p: 'pipe', n: 'PipeSiphon', i: 'PipeSiphon', d: 'Place a siphon on a picked pipe, sized to the pipe.' },
        { p: 'pipe', n: 'ElbowToSiphon', i: 'ElbowToSiphon', d: 'Pick pipe elbows one after another — each is replaced by a siphon on the spot.' },
        { p: 'pipe', n: 'SiphonSetting', i: 'SiphonSetting', d: 'Choose the siphon family, type and rotation the siphon tools use.' },

        // MEP
        { p: 'mep', n: 'TwoElbows45 Up & Down', i: 'TwoElbows45Up', d: 'Pick a run and jog it up or down with two 45° elbows.', c: 2 },
        { p: 'mep', n: 'TwoElbows45', i: 'TwoElbows45', d: 'Box-select runs — every 90° corner, sloped pipes included, is rebuilt with two 45° elbows.' },
        { p: 'mep', n: 'Collinear', i: 'CollinearConnect', d: 'Join two parallel runs, level or sloped, with a short piece and two elbows — choose 90° or 45°.' },
        { p: 'mep', n: 'AutoElbow', i: 'AutoElbow', d: 'Connect the two nearest selected runs with an elbow.' },
        { p: 'mep', n: 'CreateElbows', i: 'CreateElbows', d: 'Elbow toolbox: 45° and 90° up or down from any pipe, duct, cable tray or conduit.' },
        { p: 'mep', n: 'FamilyByCad', i: 'FamilyByCad', d: 'Place a family at every CAD block or text on a layer — level, wall, ceiling and face hosted.' },
        { p: 'mep', n: 'SmartDrainage', i: 'SmartDrainage', pro: true, d: 'Pick a plumbing fixture, then a drain pipe or stack — possible routes are checked for slope, fitting room and clashes, ranked and previewed. Adjust one with sliders and build it in one undo.', v: 'XGYoTy-E1HA' },
        { p: 'mep', n: 'SmartSprinkler', i: 'SmartSprinkler', pro: true, d: 'Connect many sprinklers to one pipe or riser — branch-line layouts are sized by pipe schedule, checked for clashes, ranked and previewed. Sizes are preliminary, not a hydraulic calculation.', v: 'yr7PcAHcHvI' },
        { p: 'mep', n: 'SmartHanger', i: 'SmartHanger', pro: true, d: 'Place supports for many horizontal pipes, ducts, cable trays and conduits at once — from ceiling, floor or wall, at your spacing — and find supports that clash. No load calculation.' },

        // Modify
        { p: 'modify', n: 'SuperConnect', i: 'SuperConnect', d: 'Align two fittings or runs and connect them directly — runs of different sizes are joined with a transition.' },
        { p: 'modify', n: 'AutoConnect', i: 'AutoConnect', d: 'Box-select: every pair of open connectors within your distance is aligned and connected.' },
        { p: 'modify', n: 'Disconnect', i: 'Disconnect', d: 'Disconnect every connector in a box selection.' },
        { p: 'modify', n: 'Spring', i: 'SpringOut', d: 'Grow a short run from every open connector of a fitting, accessory or equipment.' },
        { p: 'modify', n: 'Split', i: 'SplitPipe', d: 'Split pipes, ducts, cable trays or conduits at a fixed distance.' },
        { p: 'modify', n: 'Break', i: 'Break', d: 'Drop part of a run into a 90° or 45° jog: two picks for the ends, one for the depth — the run keeps its tags, insulation and slope.' },
        { p: 'modify', n: 'Align', i: 'Align', d: 'Pick a reference, then align one element to it (Single) or keep picking as many as you like (Multi).' },
        { p: 'modify', n: 'Arrange', i: 'Arrange', d: 'Align or evenly space runs, equipment or viewports by face or by center.' },
        { p: 'modify', n: 'RotateAround', i: 'RotateAround', d: 'Rotate elements around the axis of a round pipe, duct or conduit.' },
        { p: 'modify', n: 'MultiRotate', i: 'NormalRotate', d: 'Rotate each selected element around its own center.' },
        { p: 'modify', n: 'Select', i: 'SelectPipes', d: 'Select runs by size or system type.' },
        { p: 'modify', n: 'SetSlope', i: 'SetSlope', d: 'Slope a whole run toward the low point you pick — elbows and tees are rebuilt so the run stays connected, in one undo.' },
        { p: 'modify', n: 'DeleteFittings', i: 'DeleteFittings', d: 'Delete fittings and reconnect the runs they joined.', v: '0ZvDSGyE5Sw' },
        { p: 'modify', n: 'SearchElements', i: 'SearchElements', d: 'Find elements by name or a picked sample, filter them by parameter values and change parameters in bulk — paste from Excel, replace, number.', v: 'j3xr4g16mQ4' },
        { p: 'modify', n: 'ScopeBox', i: 'ScopeBox', d: 'List the scope boxes and select them in the model.' },

        // Coordination
        { p: 'coordination', n: 'CheckClash', i: 'CheckClash', d: 'Clash check two sets of categories across the host and linked models with a tolerance, see every clash at once in 3D, refresh after fixing and export to Excel. Imports Navisworks clash reports too.', v: 'CajF_iKtAwI' },
        { p: 'coordination', n: 'QuickCheck', i: 'QuickCheck', d: 'Pick one element and see everything that clashes with it — links included.' },
        { p: 'coordination', n: 'CheckFitting', i: 'CheckFitting', d: 'Find fittings with open connectors before they reach the drawings.' },
        { p: 'coordination', n: 'ResetColor', i: 'ResetColor', d: 'Clear the graphic overrides of the active view.' },
        { p: 'coordination', n: 'ShowOnPlan', i: 'ShowInPlanView', d: 'From a 3D view, section or elevation: open a plan view that shows the picked element, selected and zoomed — or make a new floor plan.' },
        { p: 'coordination', n: 'MoveAvoid', i: 'MoveAvoid', d: 'Move an element up, down or sideways until it clears a clash, leaving the gap you type.' },
        { p: 'coordination', n: 'RouteAvoid', i: 'RouteAvoid', d: 'Route a run around an obstacle.', v: 'HH3PXybCrv4' },
        { p: 'coordination', n: 'MoveNextTo', i: 'MoveNearBy', d: 'Move an element next to another, leaving the gap you type.' },

        // Document
        { p: 'document', n: 'SheetCreator', i: 'SheetWithActiveView', d: 'Create sheets from views, CAD files or a list pasted from Excel — numbered, with a live preview.', v: '2iKeqVSqcXM' },
        { p: 'document', n: 'SheetNumber', i: 'SheetNumber', d: 'Renumber sheets — insert, sequence or replace — check the order, then apply it in one undo.' },
        { p: 'document', n: 'ViewportWork', i: 'ViewportWork', d: 'Move, re-type, template and pin viewports across many sheets at once.' },
        { p: 'document', n: 'DuplicateViewport', i: 'DuplicateViewPort', d: 'Duplicate a viewport and place it on the current sheet.' },
        { p: 'document', n: 'ExportSheetList', i: 'ExportSheetList', d: 'Export the sheet list with revisions to Excel or CSV, in Project Browser order.' },
        { p: 'document', n: 'ExtraCallout & ExtraSection', i: 'ExtraCallout', d: 'Draw callouts and sections directly on a sheet.', c: 2, v: 'mKzQXznkQlM' },
        { p: 'document', n: 'TagSelectedElements', i: 'CreateTags', d: 'Tag the selected elements, any mix of categories — each gets its own category’s tag, stacked in one column with tidy leaders.' },
        { p: 'document', n: 'TagRoom', i: 'TagRoom', d: 'Tag rooms from linked models or the current model in many plan views at once.' },
        { p: 'document', n: 'DeleteUnidentifiedTags', i: 'DeleteUnidentifiedTags', d: 'Find tags that show “?” or lost their host — in a view, on sheets or the whole project — review the list, then delete them in one undo.' },
        { p: 'document', n: 'Match leaders', i: 'MatchTagAndTextnote', d: 'Make the leaders of tags and text notes match a reference — by distance or by angle.', c: 2 },
        { p: 'document', n: 'Spacing', i: 'TagAndTextnoteSpacing', d: 'Even out the spacing of tags and text notes.' },
        { p: 'document', n: 'TextSort', i: 'TextSort', d: 'Number text notes along a direction you pick.' },
        { p: 'document', n: 'CombineText', i: 'CombineText', d: 'Merge several text notes into one, in reading order.' },
        { p: 'document', n: 'SplitText', i: 'SplitText', d: 'Split a multi-line note into one note per line — each line stays where it was.' },
        { p: 'document', n: 'Crop tools', i: 'SetCropBox', d: 'Set a crop box with two points, and style or reset crop region lines.', c: 4 },
        { p: 'document', n: 'Create3D', i: 'ThreeDView', d: 'Create a 3D view of the selected elements.' },
        { p: 'document', n: 'DuplicateView', i: 'DuplicateView', d: 'Duplicate many views at once — plain, with detailing or as dependent, several copies each, named with a prefix, suffix and numbering.' },
        { p: 'document', n: 'ElevationSection', i: 'ElevationSection', d: 'Change elevations into sections, or sections into elevations — view template, crop, annotations and the place on the sheet are kept.' },
        { p: 'document', n: 'ShowAll', i: 'ShowAll', d: 'Temporarily show every category, filter, workset and hidden element in a view.' },
        { p: 'document', n: 'Toggles', i: 'ToggleCad', d: 'One-click toggles for CAD links, CAD halftone, Revit links and the section box.', c: 4 },
        { p: 'document', n: 'CadWork', i: 'CadWork', d: 'CAD link control panel: open in AutoCAD, reload, bind, unload or remove — and link many CAD files at once, each on its own level.' },
        { p: 'document', n: 'ExportCAD', i: 'ExportCAD', d: 'Export sheets to DWG — one combined file or one per sheet, with naming rules and print sets.', v: 'H9-jNe9hKuE' },
        { p: 'document', n: 'CopyFromLink', i: 'CopyFromLink', d: 'Copy grids, levels, columns, framing and floors from a Revit link.' },
        { p: 'document', n: 'CopyLinkDisplay', i: 'CopyLinkDisplay', d: 'Copy the display settings of one Revit link to other links, in many view templates or views at once. Revit 2024 or later.' },
        { p: 'document', n: 'ProjectInfo', i: 'ProjectInfo', d: 'Project, sheet, view, level, parameter and room reports — edit them and export to Excel.' },
        { p: 'document', n: 'GroupManager', i: 'GroupManager', d: 'Browse model and detail groups and open the views that show them.' },
        { p: 'document', n: 'TemplateWork', i: 'TemplateWork', d: 'Copy settings from one view template to many at once — whole rows or single categories, filters and worksets.' },
        { p: 'document', n: 'CalloutManager', i: 'CalloutManager', d: 'List every callout with its parent view and sheet, and move callouts to another parent view — crop, template, sheet place and detail number kept.' },
        { p: 'document', n: 'WhoCreated?', i: 'WhoCreated', d: 'See who created, owns and last changed an element in a workshared model.' },
        { p: 'document', n: 'OwnerElements', i: 'OwnerElements', d: 'Count each team member’s elements and select them in the current view.' },
        { p: 'document', n: 'AI', i: 'AI', d: 'Connect Claude, GitHub Copilot, Cursor and other AI apps to Revit through MCP.', link: '#ai' }
    ];

    var $ = function (s, r) { return (r || document).querySelector(s); };
    var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

    function track(name, params) {
        if (typeof window.gtag === 'function') { try { window.gtag('event', name, params || {}); } catch (e) { /* ignore */ } }
    }

    function esc(s) {
        return String(s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }

    // ---------------- Header ----------------
    var header = $('.site-header');
    var toggle = $('.nav-toggle');
    function onScroll() { header.classList.toggle('scrolled', window.scrollY > 10); }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    function setMenu(open) {
        header.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        toggle.querySelector('use').setAttribute('href', open ? '#i-close' : '#i-menu');
    }
    toggle.addEventListener('click', function () { setMenu(!header.classList.contains('open')); });
    $$('.nav-links a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

    // Active nav link
    if ('IntersectionObserver' in window) {
        var navMap = {};
        $$('.nav-links a').forEach(function (a) { navMap[a.getAttribute('href').slice(1)] = a; });
        var spy = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
                var a = navMap[en.target.id];
                if (a && en.isIntersecting) {
                    $$('.nav-links a').forEach(function (x) { x.classList.remove('active'); });
                    a.classList.add('active');
                }
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        Object.keys(navMap).forEach(function (id) { var el = document.getElementById(id); if (el) spy.observe(el); });
    }

    // ---------------- Hero animation replay ----------------
    var vp = $('#viewport');
    $('#replay').addEventListener('click', function () {
        vp.classList.remove('play');
        void vp.offsetWidth; // restart CSS animations
        vp.classList.add('play');
    });

    // ---------------- Ribbon scroller ----------------
    var rWrap = $('#ribbon-wrap'), rScroll = $('#ribbon-scroll');
    function ribbonEdge() { rWrap.classList.toggle('at-end', rScroll.scrollLeft + rScroll.clientWidth >= rScroll.scrollWidth - 4); }
    rScroll.addEventListener('scroll', ribbonEdge, { passive: true });
    window.addEventListener('resize', ribbonEdge);
    ribbonEdge();

    // Drag the ribbon sideways with the mouse (touch scrolls natively).
    // A drag longer than a few pixels does not count as a click on a panel.
    var drag = null, dragged = false;
    rScroll.addEventListener('pointerdown', function (e) {
        if (e.pointerType !== 'mouse' || e.button !== 0) return;
        drag = { x: e.clientX, left: rScroll.scrollLeft };
        dragged = false;
    });
    window.addEventListener('pointermove', function (e) {
        if (!drag) return;
        var dx = e.clientX - drag.x;
        if (Math.abs(dx) > 4) { dragged = true; rScroll.classList.add('dragging'); }
        if (dragged) rScroll.scrollLeft = drag.left - dx;
    });
    window.addEventListener('pointerup', function () { drag = null; rScroll.classList.remove('dragging'); });
    rScroll.addEventListener('dragstart', function (e) { e.preventDefault(); });
    rScroll.addEventListener('click', function (e) {
        if (dragged) { e.stopPropagation(); e.preventDefault(); dragged = false; }
    }, true);

    // ---------------- Tool explorer ----------------
    var tabsEl = $('#tool-tabs'), panelEl = $('#tool-panel'), searchEl = $('#tool-search');
    var current = 'pipe';

    function countOf(pid) {
        return TOOLS.reduce(function (n, t) { return n + (t.p === pid ? (t.c || 1) : 0); }, 0);
    }
    function panelById(pid) { return PANELS.filter(function (p) { return p.id === pid; })[0]; }

    tabsEl.innerHTML = PANELS.map(function (p) {
        return '<button class="tab" role="tab" type="button" id="tab-' + p.id + '" data-panel="' + p.id + '" aria-controls="tool-panel" aria-selected="false" tabindex="-1">' +
            esc(p.name) + ' <span class="count">' + countOf(p.id) + '</span></button>';
    }).join('');

    function card(t, showPanel) {
        var panel = panelById(t.p);
        var extra = '';
        if (t.v) extra = '<button class="watch" type="button" data-video="' + t.v + '" data-title="' + esc(t.n) + '"><svg aria-hidden="true"><use href="#i-play"/></svg>Watch the video</button>';
        else if (t.link) extra = '<a class="watch" href="' + t.link + '">Learn more →</a>';
        return '<article class="tool">' +
            '<span class="tool-icon"><img src="assets/icons/' + t.i + '.png" alt="" width="30" height="30" loading="lazy"></span>' +
            '<div><h3>' + esc(t.n) + (showPanel ? ' <span class="ptag">' + esc(panel.name) + '</span>' : '') + (t.pro ? ' <span class="tag tag-pro">Pro</span>' : '') + '</h3>' +
            '<p>' + esc(t.d) + '</p>' + extra + '</div></article>';
    }

    function render() {
        var q = searchEl.value.trim().toLowerCase();
        var list, head;
        if (q) {
            var words = q.split(/\s+/);
            list = TOOLS.filter(function (t) {
                var hay = (t.n + ' ' + t.d + ' ' + panelById(t.p).name).toLowerCase();
                return words.every(function (w) { return hay.indexOf(w) !== -1; });
            });
            head = '<div class="panel-intro"><strong>' + list.length + ' result' + (list.length === 1 ? '' : 's') + '</strong><span>for “' + esc(q) + '” across all panels</span></div>';
        } else {
            var p = panelById(current);
            list = TOOLS.filter(function (t) { return t.p === current; });
            head = '<div class="panel-intro"><strong>' + esc(p.name) + '</strong><span class="tag ' + (p.free ? 'tag-free">Free' : 'tag-pro">Pro') + '</span><span>' + countOf(p.id) + ' tools · ' + esc(p.blurb) + '</span></div>';
        }
        panelEl.setAttribute('aria-labelledby', q ? '' : 'tab-' + current);
        panelEl.innerHTML = head + (list.length
            ? '<div class="tool-grid">' + list.map(function (t) { return card(t, !!q); }).join('') + '</div>'
            : '<p class="empty">No tool matches “' + esc(q) + '”. Try “pipe”, “sheet”, “clash” or <a href="#contact">ask us</a>.</p>');
        $$('.tab', tabsEl).forEach(function (b) {
            var on = !q && b.getAttribute('data-panel') === current;
            b.setAttribute('aria-selected', on ? 'true' : 'false');
            b.tabIndex = (b.getAttribute('data-panel') === current) ? 0 : -1;
        });
    }

    function selectPanel(pid, focusTab) {
        current = pid;
        searchEl.value = '';
        render();
        if (focusTab) $('#tab-' + pid).focus();
    }

    tabsEl.addEventListener('click', function (e) {
        var b = e.target.closest('.tab');
        if (b) selectPanel(b.getAttribute('data-panel'));
    });
    tabsEl.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        var ids = PANELS.map(function (p) { return p.id; });
        var i = ids.indexOf(current) + (e.key === 'ArrowRight' ? 1 : -1);
        selectPanel(ids[(i + ids.length) % ids.length], true);
        e.preventDefault();
    });
    var searchTimer;
    searchEl.addEventListener('input', function () {
        clearTimeout(searchTimer);
        searchTimer = setTimeout(render, 80);
    });

    $$('.rpanel[data-panel]').forEach(function (b) {
        b.addEventListener('click', function () {
            selectPanel(b.getAttribute('data-panel'));
            document.getElementById('tools').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        });
    });

    render();

    // ---------------- Video player (YouTube loads only on click) ----------------
    var dialog = $('#player'), frame = $('#player-frame');
    function openVideo(id, title) {
        frame.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0" title="' + esc(title || 'BIM9_Connect video') + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>';
        if (typeof dialog.showModal === 'function') dialog.showModal();
        else { window.open('https://www.youtube.com/watch?v=' + id, '_blank', 'noopener'); return; }
        track('video_open', { video_id: id, video_title: title });
    }
    function closeVideo() { if (dialog.open) dialog.close(); }
    dialog.addEventListener('close', function () { frame.innerHTML = ''; });
    dialog.addEventListener('click', function (e) { if (e.target === dialog) closeVideo(); });
    $('#player-close').addEventListener('click', closeVideo);
    document.addEventListener('click', function (e) {
        var b = e.target.closest('[data-video]');
        if (b) { e.preventDefault(); openVideo(b.getAttribute('data-video'), b.getAttribute('data-title')); }
    });

    // ---------------- Analytics on key links ----------------
    document.addEventListener('click', function (e) {
        var a = e.target.closest('[data-track]');
        if (!a) return;
        var kind = a.getAttribute('data-track');
        if (kind === 'download') track('file_download', { file_name: 'BIM9_Connect_Setup.rar', link_url: a.href });
        if (kind === 'purchase') track('purchase_click', { link_url: a.href, store: 'Autodesk App Store' });
    });

    // ---------------- Reveal on scroll ----------------
    var reveals = $$('.reveal');
    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
                if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
            });
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
        reveals.forEach(function (el) { io.observe(el); });
    } else {
        reveals.forEach(function (el) { el.classList.add('in'); });
    }

    // ---------------- Contact form ----------------
    var form = $('#contact-form'), btn = $('#submit-btn'), status = $('#form-status');
    var CONTACT_EMAIL = 'bim9solution@gmail.com', SEND_TIMEOUT_MS = 15000;
    // Web3Forms access key: public by design, it only delivers to the inbox it was created for.
    var WEB3FORMS_KEY = '4d181a62-4e38-41ff-9473-742a8148e0e0';
    function setStatus(text, kind) { status.textContent = text; status.className = 'form-status' + (kind ? ' ' + kind : ''); }

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!form.checkValidity()) { form.reportValidity(); return; }

        // Honeypot: a bot filled the hidden field — pretend success, send nothing.
        if ($('#honey').value) { setStatus('Thank you! We will reply as soon as possible.', 'ok'); form.reset(); return; }

        var payload = {
            access_key: WEB3FORMS_KEY,
            from_name: 'BIM9_Connect website',
            name: form.name.value.trim(),
            email: form.email.value.trim(),
            company: form.company.value.trim(),
            phone: form.phone.value.trim(),
            topic: form.topic.value,
            message: form.message.value.trim(),
            subject: 'BIM9_Connect – ' + form.topic.value + ' – ' + form.name.value.trim()
        };
        var body = 'Name: ' + payload.name + '\nEmail: ' + payload.email +
            (payload.company ? '\nCompany: ' + payload.company : '') +
            (payload.phone ? '\nPhone: ' + payload.phone : '') +
            '\nTopic: ' + payload.topic + '\n\n' + payload.message;
        var mailto = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent(payload.subject) + '&body=' + encodeURIComponent(body);

        btn.disabled = true;
        btn.textContent = 'Sending…';
        setStatus('', '');

        // Not confirmed as sent: keep what the visitor typed and offer the email app.
        function showFailure() {
            setStatus('We could not confirm that your message was sent. Your text is still here – please try again later or email us at ' + CONTACT_EMAIL + '.', 'info');
            var link = document.createElement('a');
            link.className = 'btn btn-outline btn-block';
            link.style.marginTop = '12px';
            link.href = mailto;
            link.textContent = 'Send with your email app';
            status.appendChild(link);
        }

        // The time limit also covers reading the answer, not only the first byte.
        var ctrl = typeof AbortController === 'function' ? new AbortController() : null, timer;
        var timeout = new Promise(function (resolve, reject) {
            timer = setTimeout(function () { reject(new Error('timeout')); if (ctrl) ctrl.abort(); }, SEND_TIMEOUT_MS);
        });
        var request = fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify(payload),
            signal: ctrl ? ctrl.signal : undefined
        }).then(function (res) {
            // The message is sent only when the answer says so: check "success", not just the HTTP code.
            return res.json().then(function (data) {
                if (!res.ok || !data || String(data.success) !== 'true') {
                    throw new Error((data && data.message) || 'HTTP ' + res.status);
                }
            });
        });

        Promise.race([request, timeout]).then(function () {
            setStatus('Thank you! We will reply as soon as possible.', 'ok');
            form.reset();
            track('generate_lead', { topic: payload.topic });
        }, function (err) {
            if (window.console) console.warn('Contact form not sent:', err && err.message);
            showFailure();
        }).then(function () {
            clearTimeout(timer);
            btn.disabled = false;
            btn.textContent = 'Send message';
        });
    });

    // ---------------- Year ----------------
    $('#year').textContent = new Date().getFullYear();
})();
