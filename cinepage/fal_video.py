import os
import re
import subprocess
import sys
import urllib.request

import fal_client

# ============================================================
# fal_video.py sürüm 13 — BU DOSYADA HİÇBİR ŞEYİ DEĞİŞTİRMENE GEREK YOK.
#
# Kurulum (bir kez):
#   python3 -m pip install --user fal-client imageio-ffmpeg
#
# Terminal'de:
#   export FAL_KEY='key in tamamı'
#
# Her kitap iki adımda (kitap: orhan_veli veya babil):
#   1) python3 fal_video.py kareler babil            -> K1, K2, K3 görselleri (~0,45 $). Claude'a göster.
#      Üçünü birden yeniden üretmek için:  python3 fal_video.py kareler babil yeniden
#      Tek bir kareyi yeniden üretmek için o dosyayı silip komutu tekrar çalıştır.
#   2) python3 fal_video.py video babil              -> 18 saniyelik sesli film (~7,2 $)
#
# ORHAN VELİ yeni sürüm (24 sn, tek anlatıcı):
#   python3 fal_video.py kareler orhan_veli K3   -> yalnızca K3'ü (Boğaz) yeniden üretir (~0,15 $)
#   python3 fal_video.py video orhan_veli        -> 3 x 8 sn müzikli video + dış ses (~9,7 $)
#   python3 fal_video.py ses orhan_veli George   -> yalnızca dış sesi başka bir anlatıcıyla yeniden okutur (birkaç sent)
#
# Kapak görselleri bu klasörde: orhan_veli.jpg / babil.jpg / katabasis.jpg
# PERCY JACKSON TARZI FRAGMAN (8 sn, sesli, ~3,2 $; kapak birebir korunur):
#   python3 fal_video.py fragman babil       -> 24 saniyelik sürükleyici fragman (3 parça, ~9,6 $)
#   python3 fal_video.py fragman katabasis   -> 8 saniyelik fragman (~3,2 $)
# Yarıda kesilirse tekrar çalıştır: biten dosyalar yeniden üretilmez.
# ============================================================

IMAGE_EDIT = "fal-ai/nano-banana-pro/edit"
VEO_FLF = "fal-ai/veo3.1/first-last-frame-to-video"
VEO_I2V = "fal-ai/veo3.1/image-to-video"
TTS = "fal-ai/elevenlabs/tts/multilingual-v2"
KLING_REF = "fal-ai/kling-video/o1/reference-to-video"
MAX_PROMPT = 2500

# ================= ORHAN VELİ: İstanbul'u Dinliyorum =================
FRAMING = (
    "Camera: fixed, directly in front of the book and centered, slightly above it, looking down at about 35 "
    "degrees. The book lies flat and perfectly square to the camera: its front edge is horizontal and parallel to "
    "the bottom of the frame, left and right are symmetrical; not rotated, not diagonal, no three-quarter or side "
    "view. The book sits in the lower half of the frame with its front edge at about 85 percent of the frame "
    "height. Open, the gutter lies exactly on the vertical center line and the two pages span about 85 percent of "
    "the frame width; closed, the cover is centered and spans about 50 percent of the frame width."
)
PHOTO = (
    "Real photograph, macro lens. Old wooden table, dark warm room behind, soft window light from the left, "
    "floating dust, nostalgic 1940s mood, fine 35mm film grain, warm amber and sepia, deep shadows, shallow depth "
    "of field. Vertical 9:16 frame. " + FRAMING
)
PAPER = (
    "The scene is a real handmade paper pop-up diorama, as if cut and folded from the book's own cream paper, "
    "with ink-drawn details; it grows directly out of the pages, has no backdrop or panel behind it, and its "
    "edges fade into the dark room. Not a 3D render, not a cartoon, no people, no crowd, no domes, no towers, "
    "no readable text."
)

FRAMES = [
    # (dosya, prompt, referans görseller)
    ("orhan_veli_K1.png",
     f"""Use the first image as the exact book cover: keep all of its text, lettering and artwork exactly as they are. A hardcover book with exactly this cover lies closed and flat on the table, the cover in sharp focus and clearly readable. The cover text must read exactly "Orhan Veli" and "Bütün Şiirleri" (with the Turkish letters Ş and ü), spelled exactly like this. Empty dark space above the book. {PHOTO} No other objects and no other text.""",
     ["cover"]),
    ("orhan_veli_K2.png",
     f"""Edit the first image. Keep exactly the same camera, table, room and light direction; do not move or rotate the camera. The book now lies open in the same spot, its cream pages covered with faint, illegible lines. Rising from the open pages is a paper arcade of small shop fronts with tiny warm paper lanterns glowing, low arched paper passageways, a few paper pigeons on the page, and paper-white seagulls circling above. The diorama rises to about half the height of the frame. Golden afternoon light. {PAPER} {PHOTO}""",
     ["K1", "cover"]),
    ("orhan_veli_K3.png",
     f"""Edit the first image. Keep exactly the same camera, table, room and book position; do not move or rotate the camera; the book stays open. It is now night: deep navy blue light with a soft warm glow on the pages. The paper arcade is gone. Across the open pages spreads a paper Bosphorus: cut-paper waves shimmering under moonlight. On the left shore stands a paper wooden yalı, an old Ottoman waterfront mansion, with a dim boathouse and warm-lit windows; a small paper ferry with glowing round windows crosses the water; on the far hill stand the paper silhouettes of umbrella-shaped stone pines and the Galata Tower, and a large white paper moon rises behind them above the center of the book. A single real deep red rose lies on the open page in front, the only saturated color in the image. The scene is a real handmade paper pop-up diorama, as if cut and folded from the book's own cream paper, with ink-drawn details; it grows directly out of the pages, has no backdrop or panel behind it, and its edges fade into the dark room. Not a 3D render, not a cartoon, no hanging strings, no readable text. {PHOTO}""",
     ["K2", "K1"]),
]

STYLE = (
    "One continuous, gentle shot. The camera is completely still, straight-on and centered, exactly as in the first and last frames: no camera movement, no rotation, no zoom. A real handmade paper pop-up world filmed with a "
    "macro lens: tactile cream paper, ink, warm practical light, slow and lyrical like a poem, like a memory heard "
    "with closed eyes."
)
VOICE = "AUDIO: a warm, calm, intimate Turkish male voice, almost a whisper, close to the microphone, speaking slowly."
MUSIC = "Music throughout: a solo oud with soft piano underneath, melancholic and tender."

NOSPEECH = "AUDIO: no speech, no narration, no singing; only music and sound."
SEGMENTS = [
    # (dosya, ilk kare, son kare, prompt)
    ("orhan_veli_v2_s1.mp4", "K1", "K2",
     f"""{STYLE} The book standing upright on the table slowly and gently tips back, lies down flat in the same spot and opens by itself, its pages settling. Faint lines of handwritten verse lift off the pages like a breath and become small paper leaves in a soft wind, then paper-white seagulls that circle upward, crying. The little paper arcade with its glowing lanterns unfolds up from the pages and paper pigeons settle in it as the light warms to golden afternoon.
{NOSPEECH} Sound: soft wind and rustling leaves, page turns, the distant chime of a water seller's bell, seagull cries, the gentle murmur of a bazaar, cooing pigeons. {MUSIC}"""),
    ("orhan_veli_v2_s2.mp4", "K2", "K3",
     f"""{STYLE} The lantern glow softens toward dusk. Along a paper cobblestone street running across the pages, a small paper-cut woman in a 1940s dress walks slowly away, seen from behind. A single deep red rose slips from her hand, falls in slow motion past the edge of the page, turning once in the air, and lands softly on the wooden table in front of the book, at the lower right; one petal drifts away. As it lands, night falls in deep navy blue: the arcade folds down and a paper Bosphorus unfolds across the pages, a paper yalı lights its windows on the shore, and a white paper moon rises over the far hill of stone pines and the Galata Tower.
{NOSPEECH} Sound: soft footsteps on stone, a distant ferry horn, waves lapping, the hush of evening, a single slow heartbeat as the rose lands. {MUSIC}"""),
    ("orhan_veli_v2_s3.mp4", "K3", "K1",
     f"""{STYLE} Moonlight shimmers on the paper Bosphorus; a small paper ferry with glowing windows glides slowly across; the warm windows of the yalı flicker. Then the sea, the yalı, the pines and the moon sink gently back into the pages like ink soaking into paper; the rose dissolves into a few drifting petals; the light returns to warm amber; the book closes softly and rises back to stand upright on the table, cover facing the camera, exactly as in the last frame.
{NOSPEECH} Sound: gentle waves, a faraway ferry horn, gulls at night, the soft close of the book. {MUSIC} The music fades to silence at the end."""),
]
# Tek anlatıcı: şiirin dizeleri (kamu malı), üç bölümde, filmdeki başlangıç saniyeleriyle
VOICEOVER = [
    (0.8, "İstanbul'u dinliyorum, gözlerim kapalı. Önce hafiften bir rüzgâr esiyor... Kuşlar geçiyor, yükseklerden, sürü sürü, çığlık çığlık."),
    (8.6, "Serin serin Kapalıçarşı, cıvıl cıvıl Mahmutpaşa, güvercin dolu avlular... Bir yosma geçiyor kaldırımdan; bir şey düşüyor elinden yere... Bir gül olmalı."),
    (18.4, "Beyaz bir ay doğuyor fıstıkların arkasından... İstanbul'u dinliyorum."),
]
VOICE_NAME = "Brian"
NEGATIVE = ("speech, narration, voice, singing, camera movement, camera rotation, side angle, 3D render, cartoon, CGI, realistic city, crowd, domes, minarets, mirrored image, "
            "split screen, second book, duplicate book, subtitles, captions, text, logo")


# ================= BABİL =================
B_PHOTO = (
    "Real photograph, macro lens. An old oak desk in a candlelit 1830s Oxford study, dark shelves of leather-bound "
    "books behind, warm candlelight from the left, floating silver dust, fine 35mm film grain, deep shadows, "
    "candlelit amber with gleaming silver accents, shallow depth of field. Vertical 9:16 frame. " + FRAMING
)
B_MATERIAL = (
    "The scene is a real handmade pop-up diorama of cream paper with silver-leaf edges and fine engraved silver "
    "details, as if cut from the book's own pages; it grows directly out of the pages, has no backdrop or panel "
    "behind it, and its edges fade into the dark study. Not a 3D render, not a cartoon, no readable text."
)
B_FRAMES = [
    ("babil_K1.png",
     f"""Use the first image as the exact book cover: keep all of its text, lettering (including Turkish letters such as İ and Ş) and artwork exactly as they are. A hardcover book with exactly this cover stands upright on the desk, facing the camera squarely, the cover in sharp focus and clearly readable. Empty dark space above the book. {B_PHOTO} No other objects and no other text.""",
     ["cover"]),
    ("babil_K2.png",
     f"""Edit the first image. Keep exactly the same camera, desk, room and candlelight; do not move or rotate the camera. The book now lies open in the same spot, its cream pages covered with faint, illegible lines in many scripts. Rising from the open pages is a paper-and-silver Oxford: small Gothic spires and, in the center above the gutter, a tall slender white tower with every tiny window glowing warm. On the page in front lies a small engraved silver bar, glowing softly with silver light. Glittering silver dust floats around the tower. The diorama rises to about half the height of the frame. {B_MATERIAL} {B_PHOTO}""",
     ["K1", "cover"]),
    ("babil_K3.png",
     f"""Edit the first image. Keep exactly the same camera, desk, room and book position; do not move or rotate the camera; the book stays open. It is now night: deep blue light with a warm ember-orange glow on the horizon. The spires are gone; across the open pages spreads a paper sea with small cut-paper waves, and three paper sailing warships with silver-plated hulls sail toward a distant paper harbor glowing with fire. Behind them the tall slender white paper tower still stands above the gutter, a thin crack of bright silver light running down it. {B_MATERIAL} {B_PHOTO}""",
     ["K2", "K1"]),
]
B_STYLE = (
    "One continuous, gentle shot. The camera is completely still, straight-on and centered, exactly as in the first "
    "and last frames: no camera movement, no rotation, no zoom. A real handmade pop-up world of cream paper and "
    "silver filmed with a macro lens, candlelit, tense and elegant."
)
B_VOICE = "AUDIO: a deep, calm, mysterious Turkish male voice, close to the microphone, speaking slowly."
B_MUSIC = "Music throughout: tense strings with a guzheng melody and a low choir."
B_SEGMENTS = [
    ("babil_s1.mp4", "K1", "K2",
     f"""{B_STYLE} The book standing upright on the desk slowly tips back, lies down flat in the same spot and opens; its pages flip, and letters from many scripts, Latin, Greek and Chinese, lift off the paper as glittering silver dust and swirl upward, assembling the paper spires and the tall white tower, whose windows light up one by one. A silver bar appears on the page and begins to glow.
{B_VOICE} At 0:02 the voice says: "Traduttore, traditore..." Sound: candle flicker, turning pages, a soft resonant metallic hum as the silver bar glows. {B_MUSIC}"""),
    ("babil_s2.mp4", "K2", "K3",
     f"""{B_STYLE} The silver bar ignites; its silver light spreads across the pages like water, and the spires fold down into a paper sea with small waves. Paper sailing warships with silver-plated hulls rise from the waves and sail toward a distant harbor that begins to glow with fire as night falls. A thin crack of silver light runs down the white tower.
{B_VOICE} At 0:02 the voice says: "Her çeviri bir ihanettir." Sound: waves, creaking wood, a ship's bell, distant cannon fire. {B_MUSIC}"""),
    ("babil_s3.mp4", "K3", "K1",
     f"""{B_STYLE} The sea, the ships and the tower dissolve into glittering silver dust that spirals back down into the pages like a vortex of light; the candlelight returns; the book closes and rises back to stand upright on the desk, cover facing the camera, exactly as in the last frame.
{B_VOICE} At 0:01 the voice says: "Peki sen kime ihanet edeceksin?" Sound: a soft ringing chime as the book closes. {B_MUSIC} The music resolves and fades out at the end."""),
]
B_NEGATIVE = ("camera movement, camera rotation, side angle, 3D render, cartoon, CGI, realistic city, crowd, mirrored "
              "image, split screen, second book, duplicate book, subtitles, captions, text, logo, modern objects")

BOOKS = {
    "orhan_veli": (FRAMES, SEGMENTS, NEGATIVE),
    "babil": (B_FRAMES, B_SEGMENTS, B_NEGATIVE),
}


# ================= PERCY JACKSON TARZI FRAGMANLAR =================
# İlk ve son kare: gerçek kapak, karanlık bir arka planın ortasına dosya tarafından yerleştirilir.
FRAGMAN = {
    "babil": """An 8-second vertical cinematic book promo for R. F. Kuang's novel "Babil". The first and last frames show the book exactly as given; never redraw or change the cover. Premium and cinematic: candlelit amber, gleaming silver, deep Oxford night blues and ember red, soft volumetric light, shallow depth of field, smooth fast camera motion, photorealistic book with real paper texture.

0-1s COVER: The hardcover book floats upright in the center against a dark, misty background; a line of silver light glints across the cover as the camera slowly pushes in.
1-2s TRANSITION: The book smoothly rotates and tilts into a horizontal open position and glides down to the bottom third of the frame; its pages start flipping from right to left; glowing silver mist rises from the pages and forms a soft frame in the upper two-thirds of the screen.
2-6.5s MINI TRAILER ABOVE THE BOOK: In the upper two-thirds, a fast photorealistic cinematic trailer plays out of the silver mist while the pages keep flipping below. Four quick shots, about 1.1 seconds each, connected by flashes of silver light:
1. A misty 1830s Canton harbor at dawn: a young Chinese boy stands at the rail of a departing English ship, a tall stern English professor behind him.
2. A tall white tower rises above Oxford's Gothic spires at night, every window glowing.
3. Close-up: hands engrave two words into a silver bar, and it ignites with blinding silver light.
4. British warships sail toward a burning harbor at night as a crack of light splits the white tower.
6.5-7.3s RETURN: The trailer swirls into a vortex of silver light and is pulled back into the pages; the book snaps shut with a ringing chime.
7.3-8s FINAL COVER: The closed book returns upright to the center, exactly like the opening. Hold still.

AUDIO: epic orchestral music with deep drums, tense strings, a guzheng melody and a rising choir; whooshes and silver chimes on the transitions, page flips, waves and distant cannon fire. Turkish voice-over, a deep, mysterious male narrator, from 1.5s to 6.5s: "Her çeviri bir ihanettir. Peki sen kime ihanet edeceksin?"

No on-screen text except the existing text on the book cover.""",

    "katabasis": """An 8-second vertical cinematic book promo for R. F. Kuang's novel "Katabasis". The first and last frames show the book exactly as given; never redraw or change the cover. Premium dark academia: chalk white, ink black, ember-red underworld glow, soft volumetric light, floating ash, shallow depth of field, smooth fast camera motion, photorealistic book with real paper texture.

0-1s COVER: The hardcover book floats upright in the center against a dark, smoky background; an ember-red glow pulses behind it as the camera slowly pushes in.
1-2s TRANSITION: The book smoothly rotates and tilts into a horizontal open position and glides down to the bottom third of the frame; its pages start flipping from right to left; a glowing white chalk pentagram flares on the pages and red-lit smoke rises, forming a soft frame in the upper two-thirds of the screen.
2-6.5s MINI TRAILER ABOVE THE BOOK: In the upper two-thirds, a fast photorealistic cinematic trailer plays out of the smoke while the pages keep flipping below. Four quick shots, about 1.1 seconds each, connected by flashes of chalk-white light:
1. Two young scholars in dark coats, a woman with long black hair and a young man with a leather satchel, kneel by a glowing chalk pentagram in an old Cambridge library at night.
2. They descend an endless spiral staircase of stone and bookshelves into ember-red darkness, ash drifting upward.
3. A vast grey wasteland under a starless sky, a silent black river, lines of pale shades walking.
4. An enormous square courtyard building of endless stairs and arcades glowing red in the dark.
6.5-7.3s RETURN: The trailer is sucked back down into the pages in a rush of ash and chalk dust; the book slams shut with a deep echo.
7.3-8s FINAL COVER: The closed book returns upright to the center, exactly like the opening. Hold still.

AUDIO: dark orchestral music with a low cello, a pipe organ and a rising choir, deep booms on the transitions, chalk scratching, echoing footsteps, crackling embers. Turkish voice-over, a calm, intimate young female narrator, from 1.5s to 6.5s: "Hocamızın ruhunu geri getirmek için cehenneme indik. En büyük rakibimle birlikte."

No on-screen text except the existing text on the book cover.""",
}
FRAGMAN_NEGATIVE = ("changed cover, redrawn cover, misspelled text, subtitles, captions, extra text, split screen, "
                    "duplicate book, second book, cartoon, low quality")


# ---------- Babil: 24 saniyelik, kitabın içine dalan fragman (3 parça) ----------
BAB_STYLE = (
    "Premium cinematic fantasy trailer, photorealistic, 1830s period detail, candlelit amber, gleaming silver and "
    "deep night blues, volumetric light, smooth camera motion, shallow depth of field. Full-frame and immersive: no "
    "split screen, no panels, no boxes or framed inserts, never more than one image on screen at a time."
)
BAB_AUDIO = (
    "AUDIO: an epic orchestral score with tense strings, a guzheng melody, deep drums and a low choir, building "
    "across the film. Turkish voice-over: a deep, mysterious male narrator, slow and clear."
)
FRAGMAN_UZUN = {
    "babil": [
        # Parça 1: kapak karesinden başlar
        f"""{BAB_STYLE}
0-2s: The hardcover book floats upright against a dark misty background; a line of silver light glints across the cover. The book tilts down and opens toward the camera, and letters from many scripts, Latin, Greek and Chinese, rise off the pages as glittering silver dust.
2-4s: The camera dives forward into the glowing pages and flies through swirling silver mist.
4-8s: The mist clears into a misty 1830s Canton harbor at dawn, Chinese junks around an English sailing ship. A young Chinese boy stands at the ship's rail looking back at the shore; a tall, stern English professor in a black coat places a hand on his shoulder. The ship pulls away as the camera slowly pushes in on the boy's face.
{BAB_AUDIO} At 0:05 the narrator says: "Onu Kanton'dan aldılar... ve Babil'e getirdiler." Sound: rustling pages, a silver chime, harbor bells, gulls, a creaking ship.""",

        # Parça 2: parça 1'in son karesinden devam
        f"""Continue seamlessly from the start image. {BAB_STYLE}
0-3s: Sea mist rolls over the ship and parts to reveal Oxford at night: Gothic spires and, rising above them, a tall gleaming white tower with every window glowing; the camera glides up toward it.
3-5s: Inside the tower, candlelit halls full of scholars in black gowns; hands engrave two words into a silver bar, and it ignites with blinding silver light.
5-8s: The tower begins to tremble: the silver bars set into the walls flicker, dust pours from the vaulted ceiling, a thin crack runs up a stone column, and the scholars look up in fear.
{BAB_AUDIO} At 0:01 the narrator says: "Burada kelimeler gümüşe kazınır..." At 0:04 he says: "...ve gümüş bir imparatorluğu ayakta tutar." Sound: a deep resonant hum of silver, a rising rumble, falling dust.""",

        # Parça 3: parça 2'nin son karesinden başlar, kapak karesinde biter
        f"""Continue seamlessly from the first frame and end exactly on the last frame. {BAB_STYLE}
0-3s: A night sea: British warships with silver-plated hulls fire their cannons at a burning harbor.
3-5s: In Oxford, the white tower shakes violently and a great jagged crack of silver light splits it from top to bottom, glass and silver shards bursting into the night.
5-6.5s: The camera pulls back fast through a vortex of silver dust and out of the pages of the open book, which slams shut.
6.5-8s: The closed book rises upright in the center against the dark background, exactly as in the last frame. Hold still.
{BAB_AUDIO} At 0:01 the narrator says: "Her çeviri bir ihanettir." At 0:04, over the cracking tower, he says: "Peki sen kime ihanet edeceksin?" Sound: cannon fire, roaring flames, a huge cracking boom, a final ringing chime as the book closes; the music ends on one deep drum hit.""",
    ],
}
FRAGMAN_UZUN_NEGATIVE = FRAGMAN_NEGATIVE + ", panels, boxes, framed inserts, collage, multiple images at once"

KLING = {
    "babil": """A 10-second cinematic promo for R. F. Kuang's novel "Babil" (Turkish edition of "Babel"). Use @Image1 as the exact book cover. Style: premium, 1830s Oxford and Canton, candlelit amber, old stone, gleaming silver accents, deep shadows, floating silver dust, shallow depth of field, photorealistic book and paper. Straight-on frontal camera, symmetrical. No hard cuts: every shot dissolves into the next through swirling silver dust; no rectangular frame or panel, the scenes fade into darkness.

0-1.5s: The book stands upright in the center, cover to camera, on a dark background; a line of silver light slides across the cover as the camera pushes in.

1.5-3s: The book tilts down and opens flat in the bottom third, gutter centered. The pages flip, and letters from many scripts, Latin, Greek and Chinese, lift off as glittering silver dust and swirl upward.

3-8s: Above the pages the silver dust forms the story. A misty 1830s Canton harbor at dawn: a young Chinese boy at the rail of a departing English ship, a tall stern English professor behind him. The mist becomes Oxford fog and a tall white tower rises among Gothic spires at night, every window glowing; inside, hands engrave two words into a silver bar and it ignites with silver light. The light spreads over a dark sea onto British warships with silver-plated hulls sailing toward a burning harbor; a thin crack of light runs down the white tower.

8-9s: The silver dust spirals back into the pages like a vortex of light and the book closes.

9-10s: The closed book returns upright exactly as at the start, a last glint of silver on the cover. Hold still.

No text except the cover.""",

    "katabasis": """A 10-second cinematic promo for R. F. Kuang's novel "Katabasis" (Turkish edition). Use @Image1 as the exact book cover. Style: premium dark academia, Cambridge stone and old libraries, chalk-white lines, ink-black shadows, ember-red underworld glow, floating chalk dust and ash, shallow depth of field, photorealistic book and paper. Straight-on frontal camera, symmetrical. This story DESCENDS: the camera travels down into the book. No hard cuts: every shot dissolves into the next through chalk dust and ash; no rectangular frame or panel.

0-1.5s: The book stands upright in the center, cover to camera, in a dark library; a faint ember-red glow pulses behind it as the camera pushes in.

1.5-3s: The book tilts down and opens flat in the bottom third, gutter centered. A chalk pentagram draws itself on the pages and glows white.

3-8s: The pentagram sinks into the paper and the pages fall away into a deep shaft; the camera moves down. Two young scholars in dark coats, a woman with long black hair and a young man with a leather satchel, kneel by a glowing chalk pentagram in an old Cambridge library at night, papers swirling. The chalk lines become an endless spiral staircase of stone and bookshelves, and they descend into ember-red darkness, ash drifting upward. The stairs open onto the underworld: a grey wasteland under a starless sky, a silent black river, pale shades walking toward a vast square courtyard building of endless stairs and arcades.

8-9s: Everything rushes back up the shaft in chalk dust, the pentagram blows away like powder, and the book slams shut.

9-10s: The closed book returns upright exactly as at the start, a last ember glow behind it. Hold still.

No text except the cover.""",
}

# ------------------------------------------------------------
# Buradan sonrasına dokunmana gerek yok.
# ------------------------------------------------------------


def ffmpeg():
    try:
        import imageio_ffmpeg
    except ImportError:
        raise SystemExit("Önce şunu çalıştır: python3 -m pip install --user imageio-ffmpeg")
    return imageio_ffmpeg.get_ffmpeg_exe()


def check_prompt(prompt):
    if len(prompt) > MAX_PROMPT:
        raise SystemExit(f"Prompt çok uzun ({len(prompt)} karakter, sınır {MAX_PROMPT}).")


def generate_video(model, arguments, output):
    if os.path.exists(output):
        print(f"  {output} zaten var, atlanıyor.")
        return
    check_prompt(arguments["prompt"])
    print(f"  Üretiliyor: {output} (birkaç dakika sürebilir)...")
    result = fal_client.subscribe(model, arguments=arguments)
    urllib.request.urlretrieve(result["video"]["url"], output)
    print(f"  İndirildi: {output}")


def generate_image(prompt, image_urls, output):
    if os.path.exists(output):
        print(f"  {output} zaten var, atlanıyor.")
        return
    check_prompt(prompt)
    print(f"  Üretiliyor: {output}...")
    result = fal_client.subscribe(IMAGE_EDIT, arguments={
        "prompt": prompt, "image_urls": image_urls, "aspect_ratio": "9:16",
        "resolution": "2K", "output_format": "png", "num_images": 1,
    })
    urllib.request.urlretrieve(result["images"][0]["url"], output)
    print(f"  İndirildi: {output}")


def prepare_cover(path, kitap):
    """Kapağı okunabilir bir JPG'ye çevirir; küçükse 1080 piksel genişliğe büyütür."""
    probe = subprocess.run([ffmpeg(), "-i", path], capture_output=True, text=True).stderr
    m = re.search(r"Video:.*?(\d{2,5})x(\d{2,5})", probe)
    if not m:
        raise SystemExit(path + " okunamadı. Kapağı JPG veya PNG olarak kaydedip tekrar dene.")
    w, h = int(m.group(1)), int(m.group(2))
    print(f"  Kapak boyutu: {w}x{h} piksel")
    if min(w, h) < 600:
        print("  Uyarı: Kapak küçük, büyütülecek ama bulanık görünebilir.")
    out = f"{kitap}_kapak_hazir.jpg"
    subprocess.run([ffmpeg(), "-y", "-loglevel", "error", "-i", path, "-frames:v", "1",
                    "-vf", "scale='if(lt(iw,1080),1080,iw)':-2", "-q:v", "2", out], check=True)
    return out


def cover_frame(cover, out):
    """Gerçek kapağı karanlık, sisli bir arka planın ortasına yerleştirir (1080x1920)."""
    fc = ("[0:v]noise=alls=7:allf=u,vignette=PI/3.5[bg];"
          "[1:v]scale=620:-1,format=rgba,split=3[c][s][p];"
          "[s]lutrgb=r=0:g=0:b=0,boxblur=28:2[sh];"                       # yumuşak gölge
          "[p]lutrgb=r=226:g=214:b=190[pg];"                              # krem sayfa kenarı
          "[c]drawbox=x=0:y=0:w=16:h=ih:color=black@0.45:t=fill,"         # sırt
          "drawbox=x=16:y=0:w=3:h=ih:color=white@0.15:t=fill[cv];"
          "[bg][sh]overlay=(W-w)/2+18:(H-h)/2-30[t1];"
          "[t1][pg]overlay=(W-w)/2+9:(H-h)/2-62[t2];"
          "[t2][cv]overlay=(W-w)/2:(H-h)/2-70,format=yuvj420p")
    subprocess.run([ffmpeg(), "-y", "-loglevel", "error", "-f", "lavfi", "-i", "color=c=0x0c0d12:s=1080x1920:d=1",
                    "-i", cover, "-filter_complex", fc, "-frames:v", "1", "-q:v", "2", out], check=True)
    return out


def last_frame(video, image):
    subprocess.run([ffmpeg(), "-y", "-loglevel", "error", "-sseof", "-1", "-i", video,
                    "-update", "1", "-q:v", "2", image], check=True)


def generate_voice(text, output, voice, prev_text=None, next_text=None):
    if os.path.exists(output):
        print(f"  {output} zaten var, atlanıyor.")
        return
    args = {"text": text, "voice": voice, "language_code": "tr", "stability": 0.6,
            "similarity_boost": 0.8, "style": 0.3, "speed": 0.95}
    if prev_text:
        args["previous_text"] = prev_text
    if next_text:
        args["next_text"] = next_text
    print(f"  Seslendiriliyor: {output}...")
    result = fal_client.subscribe(TTS, arguments=args)
    urllib.request.urlretrieve(result["audio"]["url"], output)


def mix_voice(film, voices, output):
    """Dış ses bölümlerini filme yerleştirir; müzik ve ortam sesini anlatımın altına çeker."""
    total = duration(film)
    starts, t = [], 0.0
    for (start, _), path in zip(VOICEOVER, voices):
        begin = max(start, t + 0.5)
        starts.append(begin)
        t = begin + duration(path)
    if t > total:
        print(f"  Uyarı: Anlatım filmden {t - total:.1f} saniye uzun, son kısım kesilecek.")
    inputs = ["-i", film]
    for v in voices:
        inputs += ["-i", v]
    fc = "[0:a]volume=0.4[bg];"
    for i, b in enumerate(starts, 1):
        ms = int(b * 1000)
        fc += f"[{i}:a]aresample=48000,aformat=channel_layouts=stereo,adelay={ms}|{ms},volume=1.3[v{i}];"
    fc += "[bg]" + "".join(f"[v{i}]" for i in range(1, len(voices) + 1))
    fc += f"amix=inputs={len(voices) + 1}:normalize=0:duration=first[a]"
    subprocess.run([ffmpeg(), "-y", "-loglevel", "error", *inputs, "-filter_complex", fc,
                    "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", output],
                   check=True)


def duration(video):
    probe = subprocess.run([ffmpeg(), "-i", video], capture_output=True, text=True).stderr
    h, m, s = re.search(r"Duration: (\d+):(\d+):([\d.]+)", probe).groups()
    return int(h) * 3600 + int(m) * 60 + float(s)


def join_film(videos, output, fade=0.8):
    """Parçaları birleştirir, sesleri yumuşak geçirir; başa karanlıktan açılma, sona kararma ekler."""
    n = len(videos)
    total = sum(duration(v) for v in videos)
    inputs = []
    for v in videos:
        inputs += ["-i", v]
    chains = "".join(
        f"[{i}:v]scale=1080:1920:force_original_aspect_ratio=decrease,"
        f"pad=1080:1920:(ow-iw)/2:(oh-ih)/2,setsar=1,fps=24[v{i}];"
        f"[{i}:a]aresample=48000,aformat=channel_layouts=stereo[a{i}];"
        for i in range(n)
    )
    video = ("".join(f"[v{i}]" for i in range(n)) + f"concat=n={n}:v=1:a=0,"
             f"fade=t=in:st=0:d={fade},fade=t=out:st={total - fade:.2f}:d={fade}[vout];")
    audio = "[a0]"
    for i in range(1, n):
        out = "ax" if i == n - 1 else f"x{i}"
        audio += f"[a{i}]acrossfade=d=0.4[{out}];" + ("" if i == n - 1 else f"[{out}]")
    audio += f"[ax]apad=pad_dur=2,afade=t=in:st=0:d={fade},afade=t=out:st={total - fade:.2f}:d={fade}[aout]"
    subprocess.run([ffmpeg(), "-y", "-loglevel", "error", *inputs,
                    "-filter_complex", chains + video + audio,
                    "-map", "[vout]", "-map", "[aout]", "-t", f"{total:.2f}",
                    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18",
                    "-c:a", "aac", "-b:a", "192k", output], check=True)



def seslendir_ve_karistir(voice):
    print(f"Dış ses hazırlanıyor (anlatıcı: {voice})...")
    texts = [t for _, t in VOICEOVER]
    files = []
    for i, text in enumerate(texts):
        path = f"orhan_veli_ses{i + 1}.mp3"
        generate_voice(text, path, voice,
                       prev_text=" ".join(texts[:i]) or None, next_text=" ".join(texts[i + 1:]) or None)
        files.append(path)
    print("Ses filme yerleştiriliyor...")
    mix_voice("orhan_veli_v2_muzik.mp4", files, "orhan_veli_film_v2.mp4")
    print("Hazır: orhan_veli_film_v2.mp4")


def need(path, hint):
    if not os.path.exists(path):
        raise SystemExit(f"{path} bulunamadı. {hint}")


def main():
    print("fal_video.py sürüm 13")
    args = sys.argv[1:]
    komut = args[0] if args else ""
    kitap = next((a for a in args[1:] if a in BOOKS or a in KLING), "orhan_veli")
    if not os.environ.get("FAL_KEY"):
        raise SystemExit("Key tanımlı değil. Önce şunu çalıştır: export FAL_KEY='key in tamamı'")

    if komut == "kareler":
        if kitap not in BOOKS:
            raise SystemExit("Kitap şunlardan biri olmalı: " + ", ".join(BOOKS))
        frames, _, _ = BOOKS[kitap]
        tek = [a for a in args[1:] if re.fullmatch(r"K\d", a)]
        for path, _, _ in frames:
            if any(path.endswith(f"_{k}.png") for k in tek) and os.path.exists(path):
                os.replace(path, path.replace(".png", "_eski.png"))
                print(f"{path} _eski adıyla saklandı, yeniden üretilecek.")
        if "yeniden" in args:
            for path, _, _ in frames:
                if os.path.exists(path):
                    os.replace(path, path.replace(".png", "_eski.png"))
            print("Eski kareler _eski adıyla saklandı, yenileri üretiliyor.")
        need(f"{kitap}.jpg", f"Kapak görselini bu klasöre {kitap}.jpg adıyla koy.")
        print("Kapak hazırlanıyor ve yükleniyor...")
        urls = {"cover": fal_client.upload_file(prepare_cover(f"{kitap}.jpg", kitap))}
        for path, prompt, refs in frames:
            key = path.split("_")[-1].split(".")[0]          # K1, K2, K3
            generate_image(prompt, [urls[r] for r in refs], path)
            urls[key] = fal_client.upload_file(path)
        print("Kareler hazır: " + ", ".join(p for p, _, _ in frames))
        print(f"Bu görselleri Claude'a göster. Onaydan sonra: python3 fal_video.py video {kitap}")
        return

    if komut == "video":
        if kitap not in BOOKS:
            raise SystemExit("Kitap şunlardan biri olmalı: " + ", ".join(BOOKS))
        frames, segments, negative = BOOKS[kitap]
        for path, _, _ in frames:
            need(path, f"Önce şunu çalıştır: python3 fal_video.py kareler {kitap}")
        print("Kareler yükleniyor...")
        urls = {p.split("_")[-1].split(".")[0]: fal_client.upload_file(p) for p, _, _ in frames}
        for i, (path, first, last, prompt) in enumerate(segments, 1):
            print(f"Geçiş {i}/{len(segments)}: {first} -> {last}")
            generate_video(VEO_FLF, {
                "prompt": prompt, "first_frame_url": urls[first], "last_frame_url": urls[last],
                "duration": "8s" if kitap == "orhan_veli" else "6s", "aspect_ratio": "9:16",
                "resolution": "1080p", "generate_audio": True, "negative_prompt": negative,
            }, path)
        print("Parçalar birleştiriliyor...")
        if kitap != "orhan_veli":
            join_film([s[0] for s in segments], f"{kitap}_film.mp4")
            print(f"Hazır: {kitap}_film.mp4")
            return
        join_film([s[0] for s in segments], "orhan_veli_v2_muzik.mp4")
        seslendir_ve_karistir(VOICE_NAME)
        return

    if komut == "ses":
        need("orhan_veli_v2_muzik.mp4", "Önce şunu çalıştır: python3 fal_video.py video orhan_veli")
        voice = next((a for a in args[1:] if a not in BOOKS and a not in KLING), VOICE_NAME)
        for i in range(len(VOICEOVER)):
            if os.path.exists(f"orhan_veli_ses{i + 1}.mp3"):
                os.replace(f"orhan_veli_ses{i + 1}.mp3", f"orhan_veli_ses{i + 1}_eski.mp3")
        seslendir_ve_karistir(voice)
        return

    if komut == "fragman":
        if kitap not in FRAGMAN:
            raise SystemExit("Fragman şunlardan biri için hazır: " + ", ".join(FRAGMAN))
        need(f"{kitap}.jpg", f"Kapak görselini bu klasöre {kitap}.jpg adıyla koy.")
        print("Kapak karesi hazırlanıyor...")
        kare = cover_frame(prepare_cover(f"{kitap}.jpg", kitap), f"{kitap}_kapak_karesi.jpg")
        print(f"  {kare} hazır (videonun ilk ve son karesi).")
        kapak_url = fal_client.upload_file(kare)
        common = {"duration": "8s", "aspect_ratio": "9:16", "resolution": "1080p", "generate_audio": True}

        if kitap not in FRAGMAN_UZUN:
            generate_video(VEO_FLF, {"prompt": FRAGMAN[kitap], "first_frame_url": kapak_url,
                                     "last_frame_url": kapak_url, "negative_prompt": FRAGMAN_NEGATIVE,
                                     **common}, f"{kitap}_fragman.mp4")
            print(f"Hazır: {kitap}_fragman.mp4")
            return

        parts = FRAGMAN_UZUN[kitap]
        files = [f"{kitap}_fragman_p{i + 1}.mp4" for i in range(len(parts))]
        neg = {"negative_prompt": FRAGMAN_UZUN_NEGATIVE}
        print(f"Parça 1/{len(parts)}")
        generate_video(VEO_I2V, {"prompt": parts[0], "image_url": kapak_url, **neg, **common}, files[0])
        for i in range(1, len(parts)):
            print(f"Parça {i + 1}/{len(parts)}")
            last_frame(files[i - 1], f"{kitap}_fragman_gecis{i}.jpg")
            start_url = fal_client.upload_file(f"{kitap}_fragman_gecis{i}.jpg")
            if i == len(parts) - 1:   # son parça kapak karesinde bitsin
                generate_video(VEO_FLF, {"prompt": parts[i], "first_frame_url": start_url,
                                         "last_frame_url": kapak_url, **neg, **common}, files[i])
            else:
                generate_video(VEO_I2V, {"prompt": parts[i], "image_url": start_url, **neg, **common}, files[i])
        print("Parçalar birleştiriliyor...")
        join_film(files, f"{kitap}_fragman_24sn.mp4", fade=0.3)
        print(f"Hazır: {kitap}_fragman_24sn.mp4")
        return

    if komut == "kling" and kitap in KLING:
        need(kitap + ".jpg", f"Kapak görselini bu klasöre {kitap}.jpg adıyla koy.")
        print("Kapak hazırlanıyor ve yükleniyor...")
        kapak_url = fal_client.upload_file(prepare_cover(kitap + ".jpg", kitap))
        generate_video(KLING_REF, {"prompt": KLING[kitap], "image_urls": [kapak_url],
                                   "duration": "10", "aspect_ratio": "9:16"}, f"{kitap}_video.mp4")
        print(f"Hazır: {kitap}_video.mp4")
        return

    raise SystemExit("Kullanım: python3 fal_video.py fragman babil  |  kareler orhan_veli  |  video orhan_veli")


if __name__ == "__main__":
    main()
