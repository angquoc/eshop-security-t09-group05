import asyncio, json, os, sys
import edge_tts
narr, outdir = json.load(open(sys.argv[1])), sys.argv[2]
os.makedirs(outdir, exist_ok=True)
async def main():
    for s in narr:
        out = os.path.join(outdir, s["id"] + ".mp3")
        if os.path.exists(out) and os.path.getsize(out) > 1000:
            print("cached", s["id"]); continue
        await edge_tts.Communicate(s["text"], "en-US-AndrewNeural", rate="+10%").save(out)
        print("ok", s["id"], os.path.getsize(out))
        await asyncio.sleep(0.5)
asyncio.run(main())
