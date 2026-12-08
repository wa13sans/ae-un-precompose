/* Un Precompose 1.0.0-beta.2 | ExtendScript / ScriptUI | AE 24.0+
 *
 * Un Precompose Free Use License 2.0
 * Copyright (c) 2026 wa13sans. All rights reserved.
 *
 * 1. Scope
 * This license covers Un Precompose, including its source code, scripts and
 * accompanying materials distributed under these terms (the Software).
 *
 * 2. Free use and unchanged redistribution
 * You may use the Software as supplied, without charge, for personal,
 * educational or commercial projects. You may distribute unchanged copies
 * without charge if you retain the copyright notice and full license. The
 * complete license embedded in the standalone JSX satisfies this requirement.
 *
 * 3. Sale and paid access
 * You may not sell, resell, rent, or charge any fee for access to or distribution
 * of the Software. You may not include it as a paid product or as a benefit of a
 * paid bundle, subscription, membership, course, or other service.
 *
 * 4. Modification and derivative versions
 * Without prior written permission from the copyright holder, you may not
 * modify or adapt the Software or create or distribute modified or derivative
 * versions. This includes changes to the code, name or interface, translations
 * of the Software, and ports. The restriction applies even if the changes are
 * made privately or the resulting version is distributed free of charge.
 *
 * 5. Creative work
 * You may sell, license, or deliver videos, motion graphics and other original
 * work made with the Software. The copyright holder claims no rights over that
 * work. Distribution of the Software itself remains subject to this license.
 *
 * 6. Rights and warranty
 * Rights not expressly granted are reserved. Rights available independently
 * under applicable law remain unaffected. Permission under this license ends if
 * you violate its terms. To the extent permitted by applicable law, the Software
 * is provided as is, without warranty, and its copyright holder is not liable
 * for claims or damages arising from use of the Software.
 *
 * The English text above governs. The Korean text below summarizes these terms.
 *
 * 무료 사용 조건
 * 개인·교육·상업 프로젝트에서 스크립트를 무료로 사용할 수 있습니다.
 * 저작권 표시와 라이선스 전문을 유지한 원본은 무료로 재배포할 수 있습니다.
 * 스크립트 판매, 유료 배포, 유료 번들·구독·강의에 포함하는 행위를 금지합니다.
 * 저작권자의 사전 서면 허락 없이 코드·이름·UI를 수정하거나, 다른 언어·플랫폼용
 * 버전을 만들거나, 변형본을 배포하는 행위를 금지합니다. 개인용 수정도 포함됩니다.
 * 스크립트로 만든 영상·모션그래픽은 유료로 납품하거나 판매할 수 있습니다.
 */
#target aftereffects
(function (host) {
    var TITLE = "Un Precompose 1.0.0 Beta 2";
    var SETTINGS = "Un Precompose";
    var TRANSFORM = "ADBE Transform Group";
    var OPACITY = "ADBE Opacity";
    var GEOMETRY = ["ADBE Anchor Point", "ADBE Position", "ADBE Scale", "ADBE Rotate Z"];
    var NAMED_GROUPS = [TRANSFORM, "ADBE Marker", "ADBE Time Remapping", "ADBE Text Properties",
        "ADBE Root Vectors Group", "ADBE Audio Group", "ADBE Layer Styles", "ADBE Layer Overrides"];
    var strings = {
        en: {
            hint: "Select precomps in the Timeline.",
            action: "Un Precompose",
            ready: "Expand one level at a time.",
            help: "Help",
            instructions: "Select one or more precomp layers in the Timeline, then click Un Precompose.\n\nThe original composition stays in the Project panel. An animated or transformed precomp may need a control null.\n\nUndo: Ctrl+Z (Windows) / Cmd+Z (macOS). See the README for supported 2D setups.",
            version: "Requires After Effects 2024 (24.0) or later.",
            timeline: "Activate a composition in the Timeline first.",
            select: "Select one or more precomp layers in the Timeline.",
            locked: "Unlock this layer first.",
            empty: "The source composition is empty.",
            threeD: "3D precomps and Collapse Transformations are unsupported.",
            time: "Outer Time Remapping and Time Stretch other than 100% are unsupported.",
            pixelAspect: "The source and parent composition have different pixel aspect ratios.",
            matte: "The outer precomp uses or serves as a track matte.",
            blend: "Outer Adjustment Layer, Blending Mode, or Preserve Transparency cannot be transferred.",
            effects: "The outer precomp has masks, effects, or layer styles.",
            opacity: "Outer opacity can be transferred to one normal 2D layer with static 100% opacity.",
            audio: "Outer Audio Levels must be static at 0 dB.",
            essential: "The outer precomp has Essential Properties.",
            expressions: "Convert outer expressions to keyframes first.",
            orientation: "Disable outer Auto-Orient first.",
            innerThreeD: "The source contains a 3D layer, camera, or light.",
            warning: "The result may change after expanding these precomps.",
            expressionWarning: "Expressions may evaluate differently (thisComp, time, index, and layer references).",
            renderWarning: "Adjustment layers, blending modes, frame rate or composition boundaries may change the render.",
            proceed: "Continue?",
            undo: "Undo this operation from the Edit menu if needed.",
            error: "Error",
            skipped: "Skipped precomps",
            summary: "Expanded {0} precomp(s) into {1} layer(s).",
            copyError: "After Effects did not return a copied layer.",
            control: "Preserves the precomp's 2D transform for the layers below."
        },
        ko: {
            hint: "타임라인에서 프리컴프를 선택하세요.",
            action: "프리컴프 해제",
            ready: "내부 레이어를 한 단계 펼칩니다.",
            help: "사용 안내",
            instructions: "타임라인에서 프리컴프를 하나 이상 선택하고 프리컴프 해제를 누르세요.\n\n원본 컴포지션은 프로젝트 패널에 남습니다. 프리컴프에 적용한 변형은 필요한 경우 제어용 Null에 옮깁니다.\n\n실행 취소는 Ctrl+Z(Windows) 또는 Cmd+Z(macOS)입니다. 지원 범위는 사용설명서를 참고하세요.",
            version: "After Effects 2024(24.0) 이상이 필요합니다.",
            timeline: "타임라인에서 작업할 컴포지션을 먼저 활성화하세요.",
            select: "타임라인에서 해제할 프리컴프를 하나 이상 선택하세요.",
            locked: "이 레이어의 잠금을 먼저 해제하세요.",
            empty: "원본 컴포지션에 레이어가 없습니다.",
            threeD: "3D 프리컴프와 변형 축소(Collapse Transformations)는 지원 범위 밖입니다.",
            time: "외부 시간 다시 매핑과 100% 이외의 시간 스트레치는 지원 범위 밖입니다.",
            pixelAspect: "내부와 외부 컴포지션의 픽셀 종횡비가 다릅니다.",
            matte: "외부 프리컴프에 트랙 매트 연결이 있습니다.",
            blend: "외부 조정 레이어, 혼합 모드 또는 투명도 유지는 이전할 수 없습니다.",
            effects: "외부 프리컴프에 마스크, 효과 또는 레이어 스타일이 있습니다.",
            opacity: "외부 불투명도는 불투명도가 100%로 고정된 일반 2D 레이어 하나에 옮길 수 있습니다.",
            audio: "외부 오디오 레벨은 0 dB로 고정되어 있어야 합니다.",
            essential: "외부 프리컴프에 기본 속성(Essential Properties)이 있습니다.",
            expressions: "외부 표현식을 먼저 키프레임으로 변환하세요.",
            orientation: "외부 자동 방향 설정(Auto-Orient)을 먼저 끄세요.",
            innerThreeD: "원본 컴포지션에 3D 레이어, 카메라 또는 조명이 있습니다.",
            warning: "다음 항목은 프리컴프를 해제하면 결과가 달라질 수 있습니다.",
            expressionWarning: "표현식의 thisComp, time, index 및 레이어 참조는 새 컴포지션에서 다르게 계산될 수 있습니다.",
            renderWarning: "조정 레이어, 혼합 모드, 프레임레이트 또는 컴포지션 경계에 따라 렌더링이 달라질 수 있습니다.",
            proceed: "계속 해제할까요?",
            undo: "필요하면 편집 메뉴에서 이번 작업을 실행 취소하세요.",
            error: "오류",
            skipped: "건너뛴 프리컴프",
            summary: "프리컴프 {0}개에서 레이어 {1}개를 복구했습니다.",
            copyError: "After Effects가 복사된 레이어를 반환하지 않았습니다.",
            control: "아래 레이어에 적용되는 프리컴프의 2D 변형을 보존합니다."
        }
    };
    var language;

    function initialLanguage() {
        try {
            if (app.settings.haveSetting(SETTINGS, "language")) {
                return app.settings.getSetting(SETTINGS, "language") === "ko" ? "ko" : "en";
            }
        } catch (ignore) {}
        return /^ko/i.test(app.isoLanguage || "") ? "ko" : "en";
    }

    function t(key) { return strings[language][key]; }

    function visit(property, fn) {
        if (!property) return;
        if (property.propertyType === PropertyType.PROPERTY) {
            fn(property);
            return;
        }
        for (var i = 1; i <= property.numProperties; i++) visit(property.property(i), fn);
    }

    function transform(layer, name) { return layer.property(TRANSFORM).property(name); }
    function animated(p) { return p.numKeys > 0 || p.expressionEnabled; }

    function hasExpressions(layer) {
        var found = false;
        function check(p) { if (p.canSetExpression && p.expressionEnabled) found = true; }
        // Indexed groups alone omit Transform, Text and other named layer properties.
        for (var i = 1; i <= layer.numProperties && !found; i++) visit(layer.property(i), check);
        for (i = 0; i < NAMED_GROUPS.length && !found; i++) visit(layer.property(NAMED_GROUPS[i]), check);
        return found;
    }

    function enabledStyles(layer) {
        var group = layer.property("ADBE Layer Styles");
        if (!group) return false;
        for (var i = 1; i <= group.numProperties; i++) {
            var property = group.property(i);
            if (property.propertyType !== PropertyType.PROPERTY && property.enabled) return true;
        }
        return false;
    }

    function usesOpacity(layer) {
        var opacity = transform(layer, OPACITY);
        return animated(opacity) || opacity.value !== 100;
    }

    function canTransferOpacity(src) {
        if (src.numLayers !== 1) return false;
        var inner = src.layer(1);
        return inner instanceof AVLayer && !inner.adjustmentLayer && !inner.preserveTransparency &&
            inner.blendingMode === BlendingMode.NORMAL && !enabledStyles(inner) && !usesOpacity(inner);
    }

    function reason(layer, comp) {
        var src = layer.source, p, i, inner;
        if (layer.locked) return t("locked");
        if (!src.numLayers) return t("empty");
        if (layer.threeDLayer || layer.collapseTransformation) return t("threeD");
        if (layer.timeRemapEnabled || Math.abs(layer.stretch - 100) > 0.00001) return t("time");
        if (src.pixelAspect !== comp.pixelAspect) return t("pixelAspect");
        if (layer.hasTrackMatte || layer.isTrackMatte) return t("matte");
        if (layer.adjustmentLayer || layer.blendingMode !== BlendingMode.NORMAL || layer.preserveTransparency) return t("blend");
        if (layer.property("ADBE Mask Parade").numProperties || layer.property("ADBE Effect Parade").numProperties || enabledStyles(layer)) return t("effects");
        if (usesOpacity(layer) && !canTransferOpacity(src)) return t("opacity");
        p = layer.property("ADBE Audio Group");
        if (p) {
            p = p.property("ADBE Audio Levels");
            if (p && (animated(p) || p.value[0] !== 0 || p.value[1] !== 0)) return t("audio");
        }
        p = layer.essentialProperty;
        if (p && p.numProperties) return t("essential");
        if (hasExpressions(layer)) return t("expressions");
        if (layer.autoOrient !== AutoOrientType.NO_AUTO_ORIENT) return t("orientation");
        for (i = 1; i <= src.numLayers; i++) {
            inner = src.layer(i);
            if (inner instanceof CameraLayer || inner instanceof LightLayer || inner.threeDLayer) return t("innerThreeD");
        }
        return "";
    }

    function needsController(pre) {
        if (pre.parent) return true;
        for (var i = 0; i < GEOMETRY.length; i++) {
            var property = transform(pre, GEOMETRY[i]);
            if (animated(property)) return true;
            if (property.isSeparationLeader && property.dimensionsSeparated &&
                (animated(property.getSeparationFollower(0)) || animated(property.getSeparationFollower(1)))) return true;
        }
        var anchor = transform(pre, GEOMETRY[0]).value;
        var position = transform(pre, GEOMETRY[1]).value;
        var scale = transform(pre, GEOMETRY[2]).value;
        return anchor[0] !== position[0] || anchor[1] !== position[1] ||
            scale[0] !== 100 || scale[1] !== 100 || transform(pre, GEOMETRY[3]).value !== 0;
    }

    // Copy keyframe values and interpolation; never sample animations per frame.
    function copyProperty(s, d) {
        var k;
        if (s.isSeparationLeader && s.dimensionsSeparated) {
            d.dimensionsSeparated = true;
            for (k = 0; k < 2; k++) copyProperty(s.getSeparationFollower(k), d.getSeparationFollower(k));
            return;
        }
        if (!s.numKeys) { d.setValue(s.value); return; }
        for (k = 1; k <= s.numKeys; k++) d.setValueAtTime(s.keyTime(k), s.keyValue(k));
        for (k = 1; k <= s.numKeys; k++) {
            d.setTemporalEaseAtKey(k, s.keyInTemporalEase(k), s.keyOutTemporalEase(k));
            d.setInterpolationTypeAtKey(k, s.keyInInterpolationType(k), s.keyOutInterpolationType(k));
            if (s.keyInInterpolationType(k) === KeyframeInterpolationType.BEZIER && s.keyOutInterpolationType(k) === KeyframeInterpolationType.BEZIER) {
                d.setTemporalContinuousAtKey(k, s.keyTemporalContinuous(k));
                d.setTemporalAutoBezierAtKey(k, s.keyTemporalAutoBezier(k));
            }
            d.setLabelAtKey(k, s.keyLabel(k));
            if (s.isSpatial) {
                d.setSpatialTangentsAtKey(k, s.keyInSpatialTangent(k), s.keyOutSpatialTangent(k));
                d.setSpatialContinuousAtKey(k, s.keySpatialContinuous(k));
                d.setSpatialAutoBezierAtKey(k, s.keySpatialAutoBezier(k));
            }
        }
        if (s.isSpatial) for (k = 2; k < s.numKeys; k++) d.setRovingAtKey(k, s.keyRoving(k));
    }
    function remapReferences(s, d, copies) {
        for (var i = 1; i <= s.numProperties; i++) {
            var sp = s.property(i), dp = d.property(i), k, v;
            if (!dp) continue;
            if (sp.propertyType !== PropertyType.PROPERTY) remapReferences(sp, dp, copies);
            else if (sp.propertyValueType === PropertyValueType.LAYER_INDEX) {
                if (sp.numKeys) {
                    for (k = 1; k <= sp.numKeys; k++) {
                        v = sp.keyValue(k); dp.setValueAtKey(k, v > 0 && copies[v] ? copies[v].index : 0);
                    }
                } else {
                    v = sp.value; dp.setValue(v > 0 && copies[v] ? copies[v].index : 0);
                }
            }
        }
    }
    function setBounds(layer, inPoint, outPoint) {
        if (inPoint >= layer.outPoint) {
            layer.outPoint = outPoint;
            layer.inPoint = inPoint;
        } else {
            layer.inPoint = inPoint;
            layer.outPoint = outPoint;
        }
    }

    function addController(pre, comp, created) {
        var control = comp.layers.addNull(comp.duration);
        created.push(control);
        control.name = pre.name + " [UnPrecompose CTRL]";
        control.label = pre.label;
        control.moveBefore(pre);
        setBounds(control, pre.inPoint, pre.outPoint);
        if (pre.parent) control.setParentWithJump(pre.parent);
        for (var i = 0; i < GEOMETRY.length; i++) {
            copyProperty(transform(pre, GEOMETRY[i]), transform(control, GEOMETRY[i]));
        }
        control.enabled = false;
        control.comment = t("control");
        return control;
    }

    function extract(pre, comp) {
        var src = pre.source, copies = [], created = [], children = [], existingIds = {}, control = null;
        var i, sourceLayer, copy, inPoint, outPoint, hasSolo = false, done = false;
        for (i = 1; i <= comp.numLayers; i++) {
            var existing = comp.layer(i);
            existingIds[existing.id] = true;
            if (existing.parent === pre) children.push({layer: existing, locked: existing.locked});
        }
        for (i = 1; i <= src.numLayers; i++) if (src.layer(i).solo) hasSolo = true;
        var offset = pre.startTime;
        var transferOpacity = usesOpacity(pre);
        try {
            if (children.length || needsController(pre)) {
                control = addController(pre, comp, created);
                existingIds[control.id] = true;
            }
            // AE copies the native properties, including keyframes and their interpolation.
            for (i = 1; i <= src.numLayers; i++) {
                src.layer(i).copyToComp(comp);
                // Some AE builds insert the copy above the first selected layer.
                for (var index = 1; index <= comp.numLayers; index++) {
                    copy = comp.layer(index);
                    if (!existingIds[copy.id]) break;
                }
                if (index > comp.numLayers) throw new Error(t("copyError"));
                existingIds[copy.id] = true;
                copies[i] = copy;
                created.push(copy);
                copy.locked = false;
            }
            for (i = 1; i <= src.numLayers; i++) copies[i].moveBefore(pre);
            for (i = 1; i <= src.numLayers; i++) {
                sourceLayer = src.layer(i);
                copy = copies[i];
                var parent = sourceLayer.parent ? copies[sourceLayer.parent.index] : control;
                if (parent) copy.setParentWithJump(parent);
                else if (copy.parent) copy.setParentWithJump();
                // Changing startTime translates the layer and its native keyframes together.
                var startTime = sourceLayer.startTime + offset;
                if (copy.startTime !== startTime) copy.startTime = startTime;
                inPoint = Math.max(sourceLayer.inPoint + offset, pre.inPoint);
                outPoint = Math.min(sourceLayer.outPoint + offset, pre.outPoint);
                var overlaps = outPoint > inPoint;
                var active = overlaps && (!hasSolo || sourceLayer.solo);
                if (overlaps) setBounds(copy, inPoint, outPoint);
                // Keep nonoverlapping layers available to parenting and references.
                copy.enabled = active && sourceLayer.enabled && pre.enabled;
                if (copy.hasAudio) copy.audioEnabled = active && sourceLayer.audioEnabled && pre.audioEnabled;
                copy.solo = pre.solo;
                copy.guideLayer = sourceLayer.guideLayer || pre.guideLayer;
                if (pre.motionBlur) copy.motionBlur = true;
                if (copy.hasTrackMatte) copy.removeTrackMatte();
            }
            if (transferOpacity) copyProperty(transform(pre, OPACITY), transform(copies[1], OPACITY));
            for (i = 1; i <= src.numLayers; i++) {
                sourceLayer = src.layer(i);
                copy = copies[i];
                if (sourceLayer.hasTrackMatte) copy.setTrackMatte(copies[sourceLayer.trackMatteLayer.index], sourceLayer.trackMatteType);
                remapReferences(sourceLayer, copy, copies);
            }
            for (i = 0; i < children.length; i++) {
                children[i].layer.locked = false;
                children[i].layer.setParentWithJump(control);
                children[i].layer.locked = children[i].locked;
            }
            for (i = 1; i <= src.numLayers; i++) {
                copies[i].selected = true;
                copies[i].locked = src.layer(i).locked;
            }
            if (control) control.selected = false;
            // Remove the wrapper only after the copies and their relationships are ready.
            pre.remove();
            done = true;
            return src.numLayers;
        } finally {
            if (!done) {
                for (i = 0; i < children.length; i++) {
                    try {
                        children[i].layer.locked = false;
                        children[i].layer.setParentWithJump(pre);
                        children[i].layer.locked = children[i].locked;
                    } catch (ignoreChild) {}
                }
                for (i = created.length - 1; i >= 0; i--) {
                    try { created[i].locked = false; created[i].remove(); } catch (ignoreCleanup) {}
                }
            }
        }
    }

    function supportedVersion() { return parseInt(app.version, 10) >= 24; }

    function notify(message) { alert(message, TITLE); }

    function run(status) {
        if (!supportedVersion()) { notify(t("version")); return; }
        var comp = app.project.activeItem;
        if (!(comp instanceof CompItem)) { notify(t("timeline")); return; }
        var selected = comp.selectedLayers, targets = [], blocked = [], i, j, issue;
        var expressionWarning = false, renderWarning = false;
        for (i = 0; i < selected.length; i++) {
            if (!(selected[i] instanceof AVLayer) || !(selected[i].source instanceof CompItem)) continue;
            issue = reason(selected[i], comp);
            if (issue) blocked.push(selected[i].name + " — " + issue);
            else targets.push(selected[i]);
        }
        if (!targets.length) { notify(blocked.length ? blocked.join("\n\n") : t("select")); return; }
        for (i = 0; i < targets.length; i++) {
            var source = targets[i].source;
            if (Math.abs(source.frameRate - comp.frameRate) > 0.0001 || source.preserveNestedFrameRate) renderWarning = true;
            for (j = 1; j <= source.numLayers; j++) {
                var inner = source.layer(j);
                if (hasExpressions(inner)) expressionWarning = true;
                if (inner.adjustmentLayer || inner.blendingMode !== BlendingMode.NORMAL || inner.preserveTransparency) renderWarning = true;
            }
        }
        if (expressionWarning || renderWarning) {
            var messages = [t("warning"), ""];
            if (expressionWarning) messages.push(t("expressionWarning"));
            if (renderWarning) messages.push(t("renderWarning"));
            messages.push("", t("proceed"));
            if (!confirm(messages.join("\n"), true, TITLE)) return;
        }
        // Stable layer objects preserve the chosen targets as the timeline indices change.
        targets.sort(function (a, b) { return b.index - a.index; });
        var count = 0, layers = 0, errors = [];
        app.beginUndoGroup(TITLE);
        try {
            for (i = 0; i < targets.length; i++) {
                var target = targets[i];
                var name = target.name;
                try {
                    layers += extract(target, comp);
                    count++;
                } catch (error) {
                    errors.push(name + " — " + error.toString());
                }
            }
        } finally { app.endUndoGroup(); }
        status.text = t("summary").replace("{0}", count).replace("{1}", layers);
        var details = [];
        if (errors.length) details.push(t("error") + "\n" + errors.join("\n\n") + "\n\n" + t("undo"));
        if (blocked.length) details.push(t("skipped") + "\n" + blocked.join("\n\n"));
        if (details.length) notify(details.join("\n\n"));
    }

    language = initialLanguage();
    var ui = host instanceof Panel ? host : new Window("palette", TITLE, undefined, {resizeable: true});
    ui.orientation = "column";
    ui.alignChildren = ["fill", "top"];
    ui.margins = 14;
    var locale = ui.add("dropdownlist", undefined, ["English", "한국어"]);
    locale.selection = language === "ko" ? 1 : 0;
    var hint = ui.add("statictext");
    var button = ui.add("button");
    button.preferredSize = [270, 36];
    var status = ui.add("statictext");
    status.preferredSize.width = 270;
    var help = ui.add("button");

    function updateLabels() {
        hint.text = t("hint");
        button.text = t("action");
        status.text = supportedVersion() ? t("ready") : t("version");
        help.text = t("help");
        ui.layout.layout(true);
    }

    locale.onChange = function () {
        if (!locale.selection) return;
        language = locale.selection.index === 1 ? "ko" : "en";
        try { app.settings.saveSetting(SETTINGS, "language", language); } catch (ignore) {}
        updateLabels();
    };
    button.enabled = supportedVersion();
    button.onClick = function () {
        button.enabled = false;
        try { run(status); }
        catch (error) { notify(t("error") + "\n" + error.toString()); }
        finally { button.enabled = supportedVersion(); }
    };
    help.onClick = function () { notify(t("instructions")); };
    ui.onResizing = ui.onResize = function () { this.layout.resize(); };
    updateLabels();
    if (ui instanceof Window) { ui.center(); ui.show(); }
})(this);
