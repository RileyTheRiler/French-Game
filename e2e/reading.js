// Stress both text resizing and the reader's spacing overrides. Keep the
// SVG artwork intact, like a text-only browser preference would.
export async function enlargeText(page) {
    await page.locator('.ll-main').waitFor();
    await page.addStyleTag({content:`
        html { font-size:200% !important }
        body :is(h1,h2,h3,h4,p,table,tr,td,th,code,div,button,span,a,select,ol,ul,li,small,b,strong,label,input,textarea,summary,pre,em,dd,dl,dt) {
            word-spacing:.16em !important;
            letter-spacing:.12em !important;
            line-height:1.5 !important;
        }
        body p { margin-bottom:2em !important }
    `});
    await page.evaluate(()=>document.fonts.ready);
}
