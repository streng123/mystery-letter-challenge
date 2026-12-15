"""Run against a baseline and a built app export using Chromium at mobile width."""
import os, functools, http.server, pathlib, shutil, sys, tempfile, threading
from playwright.sync_api import sync_playwright

with tempfile.TemporaryDirectory() as tmp:
    serve = pathlib.Path(tmp) / "app"
    serve.symlink_to(pathlib.Path(sys.argv[1]).resolve(), target_is_directory=True)
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(http.server.SimpleHTTPRequestHandler, directory=tmp))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_BIN") or shutil.which("chromium"), args=["--no-sandbox"])
        ctx = browser.new_context(viewport={"width":390,"height":844}, is_mobile=True, has_touch=True)
        page = ctx.new_page()
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        url = f"http://127.0.0.1:{server.server_port}/app/"
        page.goto(url)
        page.wait_for_function("navigator.serviceWorker.controller")
        page.evaluate("""() => {setAudience('kids'); games=[make('APPLE','Test',0)]; history=[games];render();}""")
        saved = page.evaluate("games[0].clues[0]")
        page.get_by_role("textbox", name="Answer 1", exact=True).fill(saved["answer"])
        assert page.locator(".clue.correct").count() == 1
        page.wait_for_function("JSON.parse(localStorage.mysteryHistory)[0][0].progress.solved[0]")
        adult = page.evaluate("JSON.stringify(clueIndex.adult)")
        new_ver = (pathlib.Path(sys.argv[2])/"index.html").read_text().split('class="revision">v',1)[1].split('<',1)[0]
        serve.unlink()
        serve.symlink_to(pathlib.Path(sys.argv[2]).resolve(), target_is_directory=True)
        page.evaluate("async () => {(await navigator.serviceWorker.getRegistration()).update()}")
        page.wait_for_function("v=>caches.keys().then(k=>k.length===1&&k[0]==='mystery-prod-v'+v.replaceAll('.',''))", arg=new_ver, timeout=15000)
        page.goto(url)
        assert page.evaluate("typeof reviewedKidsExpansion !== 'undefined'")
        assert page.evaluate("JSON.stringify(clueIndex.adult)") == adult
        page.locator("#resumeGame").click()
        assert page.get_by_role("textbox", name="Answer 1", exact=True).input_value() == saved["answer"]
        assert page.locator(".clue.correct").count() == 1
        assert page.evaluate("""[0,1,2].every(t=>[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].every(l=>make(l,'Test',t).clues[0].answer[0]===l))""")
        alias = page.evaluate("""() => {
            const [answer,d,text,[alias]]=reviewedKidsExpansion.find(r=>r[1]===2&&r[3].length);
            games=[{word:answer[0]+'A',cat:'Test',d,clues:[{answer,text}, make('A','Test',d).clues[0]]}];
            history.unshift(games);render();return alias;
        }""")
        page.get_by_role("textbox", name="Answer 1", exact=True).fill(alias)
        assert page.locator(".clue.correct").count() == 1
        for _ in range(2):
            page.locator(".clue").nth(1).get_by_role("button",name="Swap",exact=False).click()
        page.locator(".clue").nth(1).get_by_role("button",name="Skip",exact=True).click()
        assert "Skipped" in page.locator(".clue").nth(1).inner_text()
        assert page.locator(".progress").inner_text() == "2 of 2 letters found"
        ctx.set_offline(True)
        page.reload()
        assert page.evaluate("typeof reviewedKidsExpansion !== 'undefined'")
        assert page.evaluate("make('XYZ','Test',1).clues.length") == 3
        assert not errors, errors
        browser.close()
    server.shutdown()
print("Mobile-width Chromium: upgrade, saved clue, expanded A–Z, alias, swap/skip, offline, unchanged Adult pool passed")
