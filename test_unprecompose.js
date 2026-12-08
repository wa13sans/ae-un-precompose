const fs = require('fs'), vm = require('vm'), assert = require('assert');
let source = fs.readFileSync(require('path').join(__dirname,'Un_Precompose.jsx'),'utf8').replace(/^#target.*$/m,'');
source = source.replace('language = initialLanguage();\n    var ui = host instanceof Panel', 'host.test = {extract:extract, copyProperty:copyProperty, needsController:needsController, hasExpressions:hasExpressions, reason:reason, initialLanguage:initialLanguage, supportedVersion:supportedVersion}; language = initialLanguage(); return; var ui = host instanceof Panel');
class AVLayer {}
class CameraLayer {}
class LightLayer {}
const ctx = {
    AVLayer, CameraLayer, LightLayer,
    PropertyType: {PROPERTY: 1},
    PropertyValueType: {LAYER_INDEX: 9},
    KeyframeInterpolationType: {BEZIER: 2},
    BlendingMode: {NORMAL: 1},
    AutoOrientType: {NO_AUTO_ORIENT: 0},
    app: {version: '24.0.0', isoLanguage: 'en_US'}
};
vm.createContext(ctx); vm.runInContext(source,ctx);
function prop(value, keys = []) {
    return {
        value, keys, propertyType: 1, canSetExpression: true,
        get numKeys() { return this.keys.length; },
        setValue(value) { this.value = value; },
        setValueAtTime(time, value) { this.keys.push({time, value}); },
        keyTime(k) { return this.keys[k - 1].time; },
        keyValue(k) { return this.keys[k - 1].value; },
        keyInTemporalEase(k) { return this.keys[k - 1].easeIn; },
        keyOutTemporalEase(k) { return this.keys[k - 1].easeOut; },
        setTemporalEaseAtKey(k, easeIn, easeOut) { Object.assign(this.keys[k - 1], {easeIn, easeOut}); },
        keyInInterpolationType(k) { return this.keys[k - 1].interpolationIn; },
        keyOutInterpolationType(k) { return this.keys[k - 1].interpolationOut; },
        setInterpolationTypeAtKey(k, interpolationIn, interpolationOut) {
            Object.assign(this.keys[k - 1], {interpolationIn, interpolationOut});
        },
        keyTemporalContinuous(k) { return this.keys[k - 1].continuous; },
        keyTemporalAutoBezier(k) { return this.keys[k - 1].autoBezier; },
        setTemporalContinuousAtKey(k, continuous) { this.keys[k - 1].continuous = continuous; },
        setTemporalAutoBezierAtKey(k, autoBezier) { this.keys[k - 1].autoBezier = autoBezier; },
        keyLabel(k) { return this.keys[k - 1].label; },
        setLabelAtKey(k, label) { this.keys[k - 1].label = label; }
    };
}
let nextId = 1;
function layer(name,comp) {
    const transform = {};
    Object.assign(transform, {
        'ADBE Anchor Point': prop([50, 50]), 'ADBE Position': prop([50, 50]),
        'ADBE Scale': prop([100, 100]), 'ADBE Rotate Z': prop(0), 'ADBE Opacity': prop(100)
    });
    const l = {name,comp,id:nextId++,locked:false,parent:null,inPoint:0,outPoint:5,enabled:true,hasAudio:true,audioEnabled:true,solo:false,guideLayer:false,motionBlur:false,numProperties:0,label:1,
        blendingMode: 1, stretch: 100, autoOrient: 0,
        property(n) {
            if (n === 'ADBE Transform Group') {
                const properties = Object.values(transform);
                return {numProperties: properties.length, property(key) { return transform[key] || properties[key - 1]; }};
            }
            if (n === 'ADBE Mask Parade' || n === 'ADBE Effect Parade') return {numProperties: 0};
            return null;
        },
        setParentWithJump(p){this.parent=p || null;},
        moveBefore(p){const a=this.comp.items;a.splice(a.indexOf(this),1);a.splice(a.indexOf(p),0,this);},
        remove(){const a=this.comp.items;a.splice(a.indexOf(this),1);},
        copyToComp(c) {
            if (this.fail) throw Error('simulated copy failure');
            const copy = layer(this.name, c);
            copy.startTime = this.startTime;
            for (const field of ['inPoint', 'outPoint', 'enabled', 'audioEnabled', 'solo', 'locked']) copy[field] = this[field];
            const destination = copy.property('ADBE Transform Group');
            for (const [name, property] of Object.entries(transform)) {
                destination.property(name).value = property.value;
                destination.property(name).keys = property.keys.map(key => ({...key}));
            }
            const firstSelected = c.items.findIndex(item => item.selected);
            c.items.splice(Math.max(0, firstSelected), 0, copy);
        },
        setTrackMatte(m,t){this.trackMatteLayer=m;this.trackMatteType=t;this.hasTrackMatte=true;},
        removeTrackMatte(){this.hasTrackMatte=false;}
    };
    Object.setPrototypeOf(l, AVLayer.prototype);
    let startTime = 0;
    Object.defineProperty(l, 'startTime', {
        get() { return startTime; },
        set(value) {
            const offset = value - startTime;
            startTime = value;
            this.inPoint += offset;
            this.outPoint += offset;
            for (const property of Object.values(transform)) {
                for (const key of property.keys) key.time += offset;
            }
        }
    });
    Object.defineProperty(l,'index',{get(){return this.comp.items.indexOf(this)+1;}});
    return l;
}
function comp() {
    const c={items:[],duration:20,pixelAspect:1,layer(i){return this.items[i-1];}};
    Object.defineProperty(c,'numLayers',{get(){return this.items.length;}});
    c.layers={addNull(){const l=layer('Null',c);c.items.unshift(l);return l;}};return c;
}
function fixture() {
    const c=comp(),s=comp();s.items=[layer('Top',s),layer('Bottom',s),layer('Outside',s)];
    s.items[1].parent=s.items[0];s.items[1].hasTrackMatte=true;s.items[1].trackMatteLayer=s.items[0];s.items[1].trackMatteType=7;
    s.items[2].inPoint=8;s.items[2].outPoint=10;
    const pre=layer('Pre',c);pre.source=s;pre.startTime=2;pre.inPoint=3;pre.outPoint=6;
    const external=layer('External child',c);external.parent=pre;external.locked=true;
    c.items=[pre,external];return {c,s,pre,external};
}
{
    const {c,s,pre,external}=fixture();const result=ctx.test.extract(pre,c);
    assert.equal(result,3);assert.deepEqual(c.items.map(l=>l.name),['Pre [UnPrecompose CTRL]','Top','Bottom','Outside','External child']);
    assert.equal(c.items[1].parent,c.items[0]);assert.equal(c.items[2].parent,c.items[1]);
    assert.equal(c.items[2].trackMatteLayer,c.items[1]);assert.equal(c.items[2].trackMatteType,7);
    assert.equal(c.items[1].startTime,2);assert.equal(c.items[1].inPoint,3);assert.equal(c.items[1].outPoint,6);
    assert.equal(c.items[3].enabled,false);assert.equal(c.items[3].audioEnabled,false);
    assert.equal(external.parent,c.items[0]);assert.equal(external.locked,true);
    assert.equal(s.items.length,3);assert.equal(s.items[0].startTime,0);
    console.log('PASS: stack, source preservation, time offset, trim, parenting, matte, disabled nonoverlap, external children');
}
{
    const {c,s,pre,external}=fixture();s.items[1].fail=true;
    assert.throws(()=>ctx.test.extract(pre,c),/simulated/);
    assert.deepEqual(c.items,[pre,external]);assert.equal(external.parent,pre);assert.equal(external.locked,true);
    console.log('PASS: failed-copy cleanup preserves original layers and parent links');
}
{
    const {c,s,pre}=fixture();s.items[0].solo=true;ctx.test.extract(pre,c);
    assert.equal(c.items[1].enabled,true);assert.equal(c.items[2].enabled,false);assert.equal(c.items[1].solo,false);
    console.log('PASS: internal solo is scoped to extracted group');
}
function transform(layer, name) { return layer.property('ADBE Transform Group').property(name); }
function sampleKey(time, value) {
    return {time, value, easeIn:[{speed:0, influence:33}], easeOut:[{speed:0, influence:33}],
        interpolationIn:2, interpolationOut:2, continuous:false, autoBezier:false, label:4};
}
{
    const {c,s,pre,external}=fixture();
    c.items=[external,pre];
    external.parent=null;
    pre.selected=true;
    const sourcePosition=transform(s.items[0], 'ADBE Position');
    sourcePosition.keys=[sampleKey(1,[10,20]),sampleKey(2.5,[30,40])];
    assert.equal(ctx.test.needsController(pre),false);
    ctx.test.extract(pre,c);
    assert.deepEqual(c.items.map(l=>l.name),['External child','Top','Bottom','Outside']);
    assert.equal(c.items[1].parent,null);
    assert.deepEqual(transform(c.items[1], 'ADBE Position').keys.map(key=>key.time),[3,4.5]);
    assert.deepEqual(sourcePosition.keys.map(key=>key.time),[1,2.5]);
    console.log('PASS: identity wrapper, copy placement with selected layer, and shifted inner keyframes');
}
{
    const {c,s,pre}=fixture();
    c.items=[pre];
    s.items=[s.items[0]];
    const opacity=transform(pre,'ADBE Opacity');
    opacity.keys=[sampleKey(3,0),sampleKey(5,100)];
    assert.equal(ctx.test.reason(pre,c),'');
    ctx.test.extract(pre,c);
    assert.deepEqual(c.items.map(l=>l.name),['Top']);
    assert.deepEqual(transform(c.items[0],'ADBE Opacity').keys,opacity.keys);
    console.log('PASS: single-layer outer opacity preserves key times, ease, interpolation, and labels');
}
{
    const {c,s,pre}=fixture();
    transform(pre,'ADBE Rotate Z').keys=[sampleKey(3,0),sampleKey(6,45)];
    assert.equal(ctx.test.needsController(pre),true);
    ctx.test.extract(pre,c);
    assert.deepEqual(transform(c.items[0],'ADBE Rotate Z').keys,transform(pre,'ADBE Rotate Z').keys);
    console.log('PASS: animated outer geometry is copied to the control null');
}
{
    const {c,pre}=fixture();
    transform(pre,'ADBE Opacity').value=50;
    assert.match(ctx.test.reason(pre,c),/one normal 2D layer/);
    transform(pre,'ADBE Opacity').value=100;
    transform(pre,'ADBE Position').expressionEnabled=true;
    assert.equal(ctx.test.hasExpressions(pre),true);
    assert.match(ctx.test.reason(pre,c),/Convert outer expressions/);
    console.log('PASS: group opacity and named Transform expressions are detected');
}
{
    assert.equal(ctx.test.supportedVersion(),true);
    ctx.app.version='23.6.0';
    assert.equal(ctx.test.supportedVersion(),false);
    ctx.app.version='27.0.0';
    assert.equal(ctx.test.supportedVersion(),true);
    ctx.app.isoLanguage='ko_KR';
    assert.equal(ctx.test.initialLanguage(),'ko');
    ctx.app.settings={haveSetting:()=>true,getSetting:()=>'en'};
    assert.equal(ctx.test.initialLanguage(),'en');
    console.log('PASS: version gate and saved language preference');
}
console.log('Mock tests do not validate the real Adobe host or rendered output.');
