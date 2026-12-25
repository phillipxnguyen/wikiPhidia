# wikiPhidia (browser extension)

A browser extension for reading on the web (news, articles, any page) that picks up new words and sends them straight into wikiPhidia's Vocabulary, with their meaning, the sentence they came from and the page's title, and that turns any YouTube video into a lesson with one click.

## Install from the Edge Add-ons store

Once the store has approved it, wikiPhidia is installed from its Microsoft Edge Add-ons page with one click (Get), with nothing to download or unzip, and the store keeps it up to date by itself (the ↑ badge and the update banner below never show for it). Its listing, screenshots and package are in `store/`; `privacy.html` is its privacy policy.

## Install by hand (Chrome, Edge, Brave, Arc)

1. Download [Extension.zip](https://github.com/phillipxnguyen/wikiPhidia/raw/main/Extension.zip) and unzip it: it gives a folder named `Extension` (or pull this repository and use its `extension` folder).
2. Open `chrome://extensions` (`edge://extensions` in Edge) and turn on **Developer mode**.
3. Click **Load unpacked** and pick the `Extension` folder.
4. Pin the green 字 icon to the toolbar.
5. Open wikiPhidia once (https://phillipxnguyen.github.io/wikiPhidia/) so the extension connects and learns your lessons and words.

## Updating

A copy installed by hand checks GitHub for a newer version every time you open its popup (and when the browser starts). When there is one, the icon shows a blue **↑** and the popup a banner: **Download** gets Extension.zip, which unzips to a folder named `Extension`; put its files in place of those in the folder you loaded, then press **Reload** right there (no need to open `chrome://extensions`). **Settings** shows the version you have and has a **Reload extension** button too.

After an update or a reload, pages that are already open pick up the new version by themselves (no need to reload them): saving words and marking them keep working at once.

A browser only updates an extension fully by itself when it comes from the Chrome Web Store; loaded unpacked, as here, the files have to be replaced by hand.

## Reading

- It works on every website, the owner's other GitHub Pages sites included (such as the *In the Chair* book at phillipxnguyen.github.io/inthechair); only wikiPhidia's own page is left to the app.
- **Select a word or phrase** on any page: its meaning shows at once in a small bubble right under it (dark with white writing on a light page, white with dark writing on a dark one, as in the app) (centred on the word, a little arrow pointing at it; above the word when there is no room below) (the meaning you gave it when it is already one of your words, otherwise a translation); a long meaning breaks into lines of about the same length and the bubble is only as wide as its longest line), like the label you get by pointing at a marked word; no card opens. A round green 字 also appears next to the selection: click it, or press **Shift** (the same key that adds a word inside wikiPhidia), to open the card that saves the word. In the popup's header, beside the name, two small icons choose what selecting does: **字** (the default, as just described) or **⚡** (the card opens as soon as you let go of the mouse, nothing else to click).
- A card opens next to the word, its parts evenly spaced (16 px apart, 20 px from the card's edges):
  - the word (click it to edit it in place, with no box or line around it), its **pinyin** for Chinese, and beside it 🔊 to hear it, the translate button to translate the sentence (again to hide it; **Shift** while the card is open does the same), and ✕, the three evenly spaced in the top right corner; a long word or phrase wraps onto more lines, flowing under them, instead of being cut off;
  - the meaning, in green with only a bar down its left (no box), wrapping onto more lines when it is long, translated already into your language (Vietnamese by default; a word already in that language is translated into the second language set in Settings, English by default), with other meanings as chips to pick from; type over it freely;
  - the sentence around the word taken from the page, on a light green background like a flashcard's, with the word shown as if selected; click it to change it in place (the box keeps the same size and type, grows with the text, and starts with the word selected, so it looks the same);
  - the **lesson** the word goes into: by default a lesson named after the article you are reading (with 🆕 in front of its name while it does not exist yet; made for you in Vocabulary the first time, then reused for every word from that article), or any of your lessons, or **New lesson…**. In Settings, **Words go into** can instead send every word to one lesson of your choice. The card remembers the lesson you pick on each website: pick lesson B once and the next words from that site go to B too, until you pick another one there.
  - **Enter** or **Add** saves the word, and a short note says `word: meaning`; anything else (Esc, ✕, a click outside the card) closes it without saving.
- What you type in the card stays in the card, on every site: pages that catch every key and pull it into their own box (ChatGPT's chat box, for one) never see the keys typed in the word, the meaning or the sentence, nor a paste there.
- A word you already have says so on the card (which lesson, what it means) instead of adding it twice.

## New tab

Every new tab shows a search box and one of your words due for review: **Show** (Space), then **Again** (←) or **Good** (→). The answers go into the app as reviews the next time it is open. **Study N words in wikiPhidia** opens the app for more. The page rises gently into place when it opens, the back drops in on Show, and a graded word slides away (left for Again, right for Good) as the next one rises in; nothing moves with reduced motion turned on. Words come one lesson at a time: the card's head names the lesson with how many of its words are left (and how many wait in other lessons), and every due word of that lesson comes, the one due longest first, before the next lesson starts; the lesson in progress is remembered from tab to tab, and the word showing stays until you grade it (it never swaps for another while the app updates). Keys as in the app: Space or Return shows, then → or Return is Good and ← or Shift+Return Again, and Space plays the word again.

## Web break

Settings lists the sites that wait for your words (youtube.com, facebook.com, tiktok.com, instagram.com, x.com and reddit.com at first, one per line, subdomains included). While the app still has words for you today, opening one of them takes that tab to the app, which studies as many words as **Web break** in its Daily limits box says (20 at first) and then returns to the page by itself; after that the sites stay open for 30 minutes (or 15 minutes, 1 or 2 hours). With nothing waiting they open as usual. Untick **Web break: study words before these sites** to turn it off.

## Making cards from a page

When a page holds cards to make, only a small green 字 *7 cards* button shows in the bottom right corner (its count growing when more appear later, as in a chat that keeps writing); click it to open the box of cards, and a click on the empty part of the box's foot folds it back into the button; cards you have sent or left out (✕ beside one, or ✕ for the whole box) are not offered again on that page. **📝 Make cards from this page** in the popup (or the page's right-click menu) reads the page again on demand. It lists the cards it can make, in that small box in the bottom right corner, one card under another (menus, headers and footers are left out, and so are headings and lines in Vietnamese only; text is read from paragraphs, list items and table rows, and also from plain boxes that hold only text, as sites like sentence dictionaries put one example per box):

- a phrase with its meaning (a table row such as *an important caveat | một lưu ý quan trọng*, or a list line such as *With one caveat: với một điều kiện cần lưu ý*) becomes a word card, the phrase with that meaning, as if you had saved it yourself; a phrase that is only a word you already have (*A caveat*) is left out;
- a sentence holding a word you already have becomes a card of that sentence, shown in the box as the sentence alone (the word marked in it), one entry per sentence however many of your words it holds; only real sentences count (they end with . ! or ?), so breadcrumbs (*Home > …*) and titles are left out. It goes with the word and its meaning, and its translation is made later in wikiPhidia (or taken from the page's next line when the page gives one); a sentence the lesson already has is not added twice. A phrase with its meaning shows as *phrase: meaning*.

Every part of a card in the box can be corrected before it is added: click the sentence, or the phrase or its meaning, and type (Return ends the edit); a field shows no outline until it is being edited. ✕ beside a card leaves it out (the list stays where it was); at the bottom ✕ clears the box and ↻ makes cards from the page again (the same as the popup's button) after it has grown, and what it found on a page is kept until you add it: the box shows it again, with anything new, the next time you make cards there. **Add N cards** sends them like any word you save: into the lesson named after the page, ordinary cards studied by the usual rules.

## Words from the In the Chair book

On the *In the Chair* book (phillipxnguyen.github.io/inthechair), the words, phrases and grammar patterns picked out in the book's Vietnamese explanations go straight into wikiPhidia: **Send** beside the Notes panel's Vocabulary heading sends the chosen line or the open pages, and ⋯ → Vocabulary for wikiPhidia → **Send this section** or **Send this chapter** sends the part you have open. Each becomes a Vocabulary card (the word or phrase on the front; its pinyin or hanja reading and Vietnamese meaning, and the book's sentence it comes from, on the back) in a lesson named after the chapter and language, such as *In the Chair · Ch 1 Toothache · 中文*, made the first time. Words already in wikiPhidia, or already waiting, are skipped. They wait in the extension like any saved word and go in as soon as wikiPhidia is open. Without the extension the book saves the list as a file instead.

## Words you already have

Every page marks the words that are already in wikiPhidia, the way the app does: the same green for words in the app and for words just picked up and still waiting to be sent. Point at one (or tap it on a phone) and the same small bubble shows its meaning under it, nothing else: no word, dictionaries, definitions, examples, notes or lesson name. It goes once the pointer leaves the word or the page scrolls.

The card for a new word (Shift or the green 字), 460 px wide, opens below the selection (above it when there is more room there) with everything for making the card: the word with its level, 🔊, the translate button and ✕, the meaning (the translation, which you can change), the dictionaries' names as tabs to read another dictionary's definitions (the one shown is underlined), the definitions by part of speech (click one to make it the meaning), the sentence you selected it in (click it to change it), and the dictionary's examples (up to five), each with a round ＋ that picks it up: the sentence goes to wikiPhidia as a card of its own with the word and its meaning, and the ＋ turns into a green ✓ (for a word you already have, your page sentence has its ＋ as well). Add stays at the bottom of the card however long it gets. Every part of the card is the same 16 px from the next (parts with nothing in them take no room), and while you type in the card it stays where it is as the dictionaries arrive, settling into place only when you leave the box. There is no lesson to pick on the card: the word goes with the page it came from (the default lesson can still be set once in Settings). A word you save is marked at once, everywhere it appears on the page. Turn this off in Settings if you prefer a clean page.

## Words still in the Nest

A new word you have not studied yet waits in the app's 🥚 Nest until you have read it in 50 different sentences. On every page such a word is marked in amber (with a light yellow underline) instead of green, and every sentence holding it that stays on screen for a moment is collected and sent to the app the next time it is open (the same sentence only once). While such a word is on screen, a round 🥚 bubble floats over the page: each sentence collected makes a small pixel egg pop out of the word and fly into it, and it bumps and shows +1; its number is the sentences collected on that page, a click opens the app's 🥚 Nest (bringing up the wikiPhidia tab, or opening one), as the 🥚 bubble in the app does, and it can be dragged anywhere, staying where you let go on every page. The app's Hunt buttons (Google, Google News, Tatoeba, Wikipedia, YouGlish, Baidu, Yahoo! JAPAN, Naver) open pages to read them in.

## Getting the words into wikiPhidia

The page a word was read on goes along with it: the lesson keeps it in its list of links under the link box, once, with the page's title, so you can always open the article again from the lesson. Words wait in the extension (the number on the icon) until wikiPhidia is open in a tab; then they go in by themselves, at once if the app is already open. **Open app** in the popup opens it or brings its tab forward. Each word becomes a Vocabulary card in its lesson: the word on the front; on the back the sentence it came from with the word marked in it (as on every other card), the meaning, and the article's title when the lesson has another name. Words already in the app are skipped.

## Lessons from YouTube

On any YouTube video, click the green **字 Make a lesson** button in the bottom-left corner (or **Make a lesson from this video** at the top of the popup, or right-click → **Make a wikiPhidia lesson from this video**). After a click the button spins and reads Making the lesson… until wikiPhidia has the video (however long the subtitles or the connection take), then reads ✓ Opened in wikiPhidia, and ✓ Lesson created (or ✓ Already in your lessons) once you have picked how to make it there; if something goes wrong it comes back and says why, and it never keeps spinning for more than two minutes. The extension reads the video's subtitles, opens wikiPhidia (or brings its tab forward), and the app shows its usual box: pick the subtitles to learn, then **Subtitles only**, or **With translation ▾** and where the translation comes from (the video's own Vietnamese or English subtitles, or an automatic translation). This replaces the *YouTube subtitles* bookmark; the bookmark still works where the extension is not installed. The button can be turned off in Settings.

How much of the video goes into the lesson is set once in the popup's settings, **A YouTube lesson takes**: the first 2, 5, 10, 15 or 30 minutes, or the whole video (the default). The cut falls at the end of a sentence: when the last line inside the stretch does not end one (no . ! ? 。！？ …), the lesson runs on to the line that finishes it (up to a minute more), or, if none does, stops at the last finished sentence of the minute before; subtitles with no punctuation at all are cut at the time itself.

## The popup

- **On / Off**, the small switch in the header, between the 字 ⚡ icons and Open app: Off turns the extension off on every page at once (no 字 button, no card, no Shift, no marked words, no YouTube button; the icon shows a grey *off*, and the popup's 字 logo turns grey), and On brings it all back. Words already waiting still go into wikiPhidia either way.
Each word sits in its own box, and the hint under the list in a tinted box, so the words are easy to tell apart.

- The 字 logo shows the connection to the app, like the cloud button in wikiPhidia: a small cloud with a tick in its corner once the app has been opened and connected, a crossed-out grey cloud before that. Pointing at the logo or the name shows, after a fifth of a second, how many words and lessons it knows.
- **To send**: the words waiting, with their meaning editable and ✕ to drop one.
- **Recent**: the last words sent, marked *Added* or *Already there*.
- **Settings**: the language of the meanings (*Translate into*, Vietnamese by default), the language text already in that language is translated into instead (*Reverse*, English by default; so selecting Vietnamese gives English, never Vietnamese again), the lesson new words go into (🆕 New lesson, named after each article, or one of yours), marking known words on pages, Shift, the YouTube button, how much of a video a YouTube lesson takes, and the app's address (change it if you run wikiPhidia somewhere else; local copies on `localhost`, `127.0.0.1` or a file whose path contains `wikiPhidia` connect too).

Before a word or sentence is translated, stray marks (quotation marks of every kind, brackets, asterisks, bullets, music notes) are taken out, so the translation is not thrown off by them.

## Dictionaries for the app

While the extension is installed, wikiPhidia asks it for dictionary pages a web page cannot load itself: Cambridge (English), Youdao (Chinese, with its Oxford and other example sentences), Jisho and Weblio (Japanese) and the Korean Basic Dictionary (krdict, Korean). The extension only fetches pages from those sites, only for the app, and hands the page back; the app reads the definitions, example sentences and recordings out of it. It also fetches, for the app, Tatoeba's example sentences (with their translations) and Datamuse's synonyms, antonyms and common phrases, which the app uses as more questions for the words you study.

## Privacy

Words, settings and the list of your vocabulary stay in the browser's extension storage. The only things sent anywhere are the word or sentence being translated, to Google Translate (with MyMemory as a fallback), and the words the app looks up, to the dictionaries above.

Pinyin comes from [pinyin-pro](https://github.com/zh-lx/pinyin-pro) (MIT), bundled in `vendor/`.
