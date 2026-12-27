// Keep each cue tied to the vocabulary ID. Shuffling a deck must never
// put a picture of a dog on "le chat" or give two numbers the same cue.
const pictures = {
    b1:'👋', b2:'🚶👋', b3:'🙏', b4:'🤲', b5:'✅', b6:'❌', b7:'🙋', b8:'🙇',
    f1:'🍎', f2:'🍞', f3:'🧀', f4:'💧', f5:'☕', f6:'🍵', f7:'🍷', f8:'🍺',
    f9:'🥐', f10:'🥖', f11:'🍗', f12:'🐟', f13:'🥗', f14:'🍲', f15:'🍰',
    a1:'🐈', a2:'🐕', a3:'🐦', a4:'🐟', a5:'🐎', a6:'🐄', a7:'🐇',
    n1:'1', n2:'2', n3:'3', n4:'4', n5:'5', n6:'6', n7:'7', n8:'8', n9:'9', n10:'10',
    t1:'🛫', t2:'🚉', t3:'🏨', t4:'🎫', t5:'🛂', t6:'🧳', t7:'🚆', t8:'✈️', t9:'🚕', t10:'🚇',
    p1:'🏠', p2:'🍽️', p3:'☕', p4:'🥖🥐', p5:'🛒', p6:'💊', p7:'🏥', p8:'🏦', p9:'🏛️', p10:'🌳',
    e1:'😊', e2:'😢', e3:'😠', e4:'🥱', e5:'🤩', e6:'😬', e7:'😮', e8:'😕',
    v1:'🍽️', v2:'🥤', v3:'🚶', v4:'🗣️', v5:'👂', v6:'👀', v7:'📖', v8:'✍️', v9:'🛒', v10:'🏷️',
    o1:'🚗', o2:'📕', o3:'📱', o4:'💻', o5:'🔑', o6:'👜', o7:'🍽️', o8:'🪑',
    tm1:'📅', tm2:'📅→', tm3:'←📅', tm4:'⌚', tm5:'🌅', tm6:'🌇', tm7:'🌙', tm8:'📆',
    fam1:'👪', fam2:'👨', fam3:'👩', fam4:'👦', fam5:'👧', fam6:'👦', fam7:'👧', fam8:'👴',
    fam9:'👵', fam10:'👨', fam11:'👩', fam12:'👦',
    body1:'👤', body2:'👀', body3:'👃', body4:'👄', body5:'👂', body6:'💇', body7:'💪', body8:'✋',
    body9:'🦵', body10:'🦶', body11:'🫀',
    w1:'🌤️', w2:'🥵', w3:'🥶', w4:'🌧️', w5:'🌨️', w6:'☀️', w7:'☔', w8:'🌬️', w9:'☁️', w10:'⛈️'
};
const paints = {
    c1:'#ec3838', c2:'#2563eb', c3:'#27b451', c4:'#ffdb25', c5:'#030303',
    c6:'#ffffff', c7:'#ff8000', c8:'#ff95c9', c9:'#9631da', c10:'#898989'
};

export function cueFor(id) {
    if (Object.hasOwn(paints,id)) return {color:paints[id]};
    if (Object.hasOwn(pictures,id)) return {text:pictures[id]};
}
