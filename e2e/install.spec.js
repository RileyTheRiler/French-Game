import { expect,test } from '@playwright/test';
import { button } from './helpers';

test.use({viewport:{width:340,height:740},reducedMotion:'reduce'});
test.afterEach(async({page})=>expect(await page.pageErrors()).toEqual([]));

const install = page => button(page,'Install LingoLift');
const manual = page => page.getByText(/Share in Safari/);
const installed = page => page.getByText('LingoLift is installed',{exact:true});

async function progress(page) {
    await page.goto('/progress');
    await expect(page.getByRole('link',{name:'Manage offline audio'})).toBeVisible();
}

// No real installation or OS dialog. Chrome variations either resolve prompt()
// with the choice or expose it separately on userChoice.
async function offer(page, response='pending') {
    expect(await page.evaluate(response=>{
        window.attempts ??= [];
        const event=new Event('beforeinstallprompt',{cancelable:true});
        if(response==='pending') event.userChoice=new Promise(resolve=>{window.finish=resolve;});
        event.prompt=async()=>{
            window.attempts.push(response);
            if(response==='failed') throw new Error('The dialog is no longer available.');
            if(response==='reject') {
                event.userChoice=Promise.reject(new Error('User choice unavailable.'));
                return;
            }
            if(response!=='pending') return {outcome:response};
        };
        window.dispatchEvent(event);
        return event.defaultPrevented;
    },response)).toBe(true);
}

test('one offer can travel between Progress and the collection without interrupting a book',async({page})=>{
    await progress(page);
    await expect(manual(page)).toBeVisible();
    await offer(page);
    await expect(install(page)).toBeEnabled();
    await page.getByRole('link',{name:'original French collection'}).click();
    await expect(page.getByRole('complementary',{name:'Add LingoLift'})).toBeVisible();
    await expect(install(page)).toBeVisible();
    await page.getByRole('button').filter({has:page.getByRole('heading',{name:'Story Mode',exact:true})}).click();
    await expect(page).toHaveURL(/\/game\/story$/);
    await expect(install(page)).toHaveCount(0);
    await page.getByRole('link',{name:'World',exact:true}).click();
    await page.getByRole('link',{name:'Progress',exact:true}).click();
    await expect(install(page)).toBeEnabled();
    await install(page).evaluate(b=>{b.click(); b.click();});
    await expect(page.getByText(/Choose in the browser/)).toBeVisible();
    expect(await page.evaluate(()=>window.attempts)).toEqual(['pending']);
    await page.evaluate(()=>window.finish({outcome:'accepted'}));
    await expect(page.getByText(/Waiting for the browser/)).toBeVisible();
    await expect(installed(page)).toHaveCount(0);
    await page.evaluate(()=>window.dispatchEvent(new Event('appinstalled')));
    await expect(installed(page)).toBeVisible();
    await expect(install(page)).toHaveCount(0);
    await expect(manual(page)).toHaveCount(0);
});

test('a cancelled or expired offer is spent and the next one still works',async({page})=>{
    await progress(page);
    for(const failure of ['failed','reject','dismissed']) {
        await offer(page,failure);
        await install(page).click();
        await expect(page.getByText(failure==='dismissed'?/Installation cancelled/:/Unable to open/)).toBeVisible();
        await expect(installed(page)).toHaveCount(0);
        await expect(install(page)).toHaveCount(0);
        await expect(manual(page)).toBeVisible();
    }
    await offer(page,'accepted');
    await install(page).click();
    await expect(page.getByText(/Waiting for the browser/)).toBeVisible();
    expect(await page.evaluate(()=>window.attempts)).toEqual(['failed','reject','dismissed','accepted']);
});

test('a new invitation survives a slow dismissal and native confirmation takes precedence',async({page})=>{
    await progress(page);
    await offer(page);
    await install(page).click();
    await offer(page,'accepted');
    await expect(install(page)).toHaveCount(0);
    await page.evaluate(()=>window.finish({outcome:'dismissed'}));
    await expect(install(page)).toBeEnabled();
    await install(page).click();
    await expect(page.getByText(/Waiting for the browser/)).toBeVisible();
    await offer(page);
    await install(page).click();
    await page.evaluate(()=>{
        window.dispatchEvent(new Event('appinstalled'));
        window.finish({outcome:'dismissed'});
    });
    await expect(installed(page)).toBeVisible();
    await expect(page.getByText(/Installation cancelled/)).toHaveCount(0);
    await expect(install(page)).toHaveCount(0);
});

test('the inline collection offer honours dismissal while Progress stays available',async({page})=>{
    await page.goto('/french');
    await expect(page.getByRole('link',{name:'World',exact:true})).toBeVisible();
    await offer(page);
    await expect(install(page)).toBeVisible();
    await button(page,'Not now').click();
    await expect(install(page)).toHaveCount(0);
    await page.getByRole('link',{name:'World',exact:true}).click();
    await page.getByRole('link',{name:'Progress',exact:true}).click();
    await expect(install(page)).toBeEnabled();
    await page.getByRole('link',{name:'original French collection'}).click();
    await expect(page.getByRole('link',{name:'World',exact:true})).toBeVisible();
    await expect(install(page)).toHaveCount(0);
    expect(await page.evaluate(()=>window.attempts)).toEqual([]);
});

test('standalone mode already has the app and network status follows view changes',async({page})=>{
    await page.addInitScript(()=>Object.defineProperty(navigator,'standalone',{value:true}));
    await progress(page);
    await expect(installed(page)).toBeVisible();
    await page.evaluate(()=>{
        Object.defineProperty(navigator,'onLine',{value:false,configurable:true});
        window.dispatchEvent(new Event('offline'));
    });
    await expect(page.getByText(/Offline · Your progress/)).toBeVisible();
    await page.getByRole('link',{name:'original French collection'}).click();
    await expect(page.getByText(/currently offline/)).toBeVisible();
    await page.evaluate(()=>{
        delete navigator.onLine;
        window.dispatchEvent(new Event('online'));
    });
    await expect(page.getByText(/currently offline/)).toHaveCount(0);
});
