# Changelog

All notable changes to this mod are recorded here. Versions follow the mod's own
`manifest.json`, which is what the game reads, and each released version has a
matching git tag that an install pins itself to.

An entry has to matter to somebody running the mod. Documentation wording,
internal refactoring and test-only additions are not recorded here. Bug fixes
are, however small.

Anything planned, deferred or merely intended goes in `PLANNED.md` instead, and
never here: a reader who did not write the entry cannot tell an intention from a
feature, so they go looking for the feature.

Starting with this entry, an entry opens with one or more bracketed tags.
`[Visible]` marks a change a player would notice in the game or mod itself;
`[Internal]` marks one that touches only code, tooling, or a maintainer's own
workflow, with nothing for a player to see. A further tag (`[Security]`,
`[Balance]`, `[UI]`, `[Modding-API]`, `[Localization]`, `[Save-Compat]`,
`[Docs]`, `[Content]`, `[Compatibility]`, and others as they come up) names
what kind of change it is. Lists appear in this order and each is omitted
when empty for a release: Added, Changed, Removed, Fixed. Earlier entries
were not retagged.

## [Unreleased]

## [1.5.0-beta.3] - 2026-12-30

### Changed

- [Visible] [Compatibility] ModForge requires Neo Angband Core 1.23.0-beta.10 or newer.

### Fixed

- [Visible] [Compatibility] ModForge can now preview and validate draft patches to records added by installed mods. Previews group composed record data by owner pack ID and pass each group to the Mod SDK as a separate pack. Mod manifests and version numbers are not read for these previews.

## [1.5.0-beta.2] - 2026-12-29

### Added

- [Visible] [UI] **The workshop now includes the mod-making tutorials and publishing guides.** Eight tutorials walk you from changing a single value to adding a store, and the publishing guides are rewritten in plainer language. Every code example is tested against the released modding kit, and the reference in the workshop covers the new fields in mod API 2.1.

### Changed

- [Visible] [Compatibility] The mod now requires Neo Angband 1.23.0-beta.6 or later.
- [Visible] [Docs] ModForge's in-game documentation now contains the SDK 1.23.0-beta.6 references for mod API 2.8.0.

### Fixed

- [Visible] [UI] **ModForge now refuses oversized ZIP files when you fork a mod.** A malicious ZIP could make a fork use unlimited memory. ModForge checks the ZIP before unpacking it and refuses one larger than 64 MiB, one that unpacks to more than 128 MiB, or one with more than 4096 files and folders, and the message tells you which limit it hit (neostryder/neo-angband-mod-forge#36).

## [1.5.0-beta.1] - 2026-11-05

### Changed

- [Visible] [UI] **The game's Close button moves out of the way.** It used to sit on top of the workshop's own Close and Guide buttons; it now sits in the bottom right corner. The Build a mod row also asks for less: a row in the game menu, not a rewrite of the menus.
- [Visible] [Modding-API] **The workshop now writes `manifest.json` as a schema 2 document, and the file screen now starts a `plugin.js` for mod API 2, with a separate button for API 1.** The review screen says when a script needs a game that runs API 2. The SDK docs inside the workshop now include the API 2 reference and its migration guide.
- [Visible] [Modding-API] **ModForge now runs on mod API 2, and the way in is a Build a mod row in the Game menu instead of a tab in the corner of the screen.** The setting that turned the tab on and off keeps its identifier, so your choice carries over; its title now says Show Build a mod in the Game menu. The workshop opens on a page the game provides, which adds the game's own Close button in the top right corner. The manifest now asks for the menu and panel permissions and for the authoring library by name, and this version needs Neo Angband 1.23.0-beta.1 or newer.
- [Visible] [UI] **A greyed-out Try it in the game button or Test panel now tells you when ModForge is missing a permission.** Only the copy of ModForge installed from its own repository may load a mod for one session, and the game asks about that and about the debug commands separately. A copy loaded from a folder or a zip, or one whose permission you turned down, used to say the game had no such feature. The note under Forge and install no longer says the game cannot install mods; the workshop saves the finished mod as a file, and you add it with Import a zip.

### Removed

- [Internal] [Modding-API] **The workshop's screens no longer receive the game's engine or its content tables, which none of them used.** Everything the workshop reads from a running game now comes through one file.
- [Internal] **Removed this repo's own Discord release announcer.** Its workflow, script and test are gone. The releases site at releases.rpgm.tools now posts each new release to the Neo Angband announcements forum.

## [1.4.2] - 2026-09-26

### Changed

- [Visible] [UI] **The workshop's own text reads more plainly.** Tooltips, error messages, the tour and the in-game README are rewritten for clarity, with every fact kept; the tests that quote them changed with them.
- [Visible] [Docs] **The README's opening now says in one paragraph what ModForge needs from the game and what it reads from your session.** The unfinished-work section, the terms and the AI usage policy are reworded too.

## [1.4.1] - 2026-09-20

### Fixed

- [Visible] [UI] **A click on a row's own action button no longer also fires the row.** Deleting an unfinished mod from the list, for one, no longer reopens the draft just deleted (#170).

## [1.4.0] - 2026-09-11

### Fixed

- [Visible] [Modding-API] **Toggling "Show the workshop tab," "Remember work in progress," or "Let me test what I built, in the game" mid-run now correctly prompts a reload instead of silently doing nothing** (neostryder/neo-angband#186).

## [1.3.0] - 2026-09-06

### Added

- [Visible] [UI] **A mod that already exists can be forked into a draft of your
  own.** A new card on the mod list starts a mod from one installed in this game,
  from a mod folder picked off disk, or from a mod saved as a zip. A fork owns
  its content outright rather than shipping a patch against somebody else's: the
  records become the fork's own, so the mod it came from does not have to be
  installed for the fork to work. It takes an id of its own before it can be
  taken, keeps the source's licence, name and description, blanks the author,
  writes a local repository address rather than inheriting one that would point
  the update check at somebody else's releases, and records what it was forked
  from in the manifest it ships. Everything the fork could not carry is listed
  under the card that took it: a licence that is not readable, a record two mods
  both adjust, an original's version of a record another mod had changed. A mod
  at a repository address is not one of the ways in, and the card says why and
  what to do instead.
- [Visible] [UI] **The workshop reads a zip as well as writing one.** A mod saved
  as a zip, whether this workshop wrote it or another tool did, opens into a fork.

### Changed

- [Visible] [UI] **An id a mod in this game already uses is refused when naming a
  mod.** Two mods with one id install over each other rather than side by side,
  which was previously only caught against unfinished work in the workshop.

## [1.2.0] - 2026-08-29

### Added

- **Search looks across every file in the mod, not just the one open.** A
  "Search every file" button on the file list, and Ctrl-Shift-F from inside the
  editor, open a search screen that finds every occurrence of a word or a name
  across every text file the mod would write - the file, the line and a snippet
  for each - and a result opens straight into that file's editor at the line it
  is on.
- **A diff view compares a file's unsaved edits against what the mod would save
  over them.** "See the changes" on the file editor's toolbar renders a
  line-by-line, unified-diff-style reading of what pressing Save would actually
  change, with a few lines of context kept around each edit and a long
  unchanged run collapsed rather than scrolled past.

## [1.1.0] - 2026-08-26

### Added

- **The real Neo Angband SDK docs are readable inside ModForge.** A build-time
  sync embeds the complete front-door overview, tutorial index and seven-tutorial
  beginner path, together with the complete requirements, authoring, plugin and
  compatibility references. The reader uses the workshop's line-numbered Markdown
  view with find, while leaving the larger engine lifecycle, design, reach and
  region-input records out of the shipped plugin.
- **The documentation has real doors.** The title screen, title bar, Guide cards,
  About screen and `Start a plugin.js` flow now open the relevant tutorial or API
  reference instead of naming a path that cannot be opened in the game.

### Changed

- **The workshop is laid out to one type scale, one gutter and one reading
  measure.** Nine named sizes replace seventeen ad hoc ones, the titlebar,
  breadcrumb, banner, content and status bar all indent by the same amount so the
  window has a single left edge, and a screen that is one column stops at a
  reading width instead of stretching a text box or a picker across the whole
  display. Two colour tokens were also re-measured: the faintest ink now reads
  between 4.8 and 6.3 against the surfaces it sits on rather than 3.0 to 3.7, and
  the hairline that draws every card is visible instead of nearly invisible.

- **A card is built in one place.** The guide screen and the mod list each
  hand-rolled the same section, head and body markup, so a card was three slightly
  different things depending on which screen it was on. Empty states also settle
  on two glyphs with two meanings - nothing here yet, and nothing found - rather
  than three glyphs with two meanings.
- **Every empty state says what happened and offers the way on from it.** An
  unmatched filter offers to clear itself, a mod list with nothing in it offers to
  name one, a mod with no changes offers the content-kind picker, a screen reached
  with no mod open offers the mod list, a record part with nothing in it offers
  the level above, and the Test panel's browser offers to forge the mod so that
  what it adds turns up in the list. The one action that already existed no longer
  needs a negative margin to sit inside the panel it belongs to.
- **A control that is off says why on the control.** Each card of Test-panel
  commands carries the reason it is dead, which is one of two reasons with two
  different next actions, rather than leaving the reader to scroll back to the
  paragraph at the top. Delete on the file screen says which files it can and
  cannot take.

### Fixed

- **The workshop no longer claims it cannot start code, carry assets, or round-trip
  sections.** Its Guide and supporting copy now say what it actually does: create a
  working `plugin.js` entry template, keep imported binary bytes, and model sections
  through the draft and review. The file-model comment now matches that behavior.

- **Two cards that could not be opened can be opened.** The Test panel's "What
  you know" shipped collapsed and had nothing wired to unfold it, so "Learn every
  item" and "Learn every creature" could never reach the screen at all, and
  "Before anything works" folds itself once the session has been spent and could
  not be re-read afterwards.
- **A file that has stopped existing no longer dead-ends the editor.** Opening a
  file that was then deleted elsewhere left every control off and the previous
  text on screen; it now says so and offers the file list.
- **The banner no longer swallows the empty half of a short screen.** The frame
  declared four grid rows for five children, so the leftover height went to the
  compatibility banner rather than to the content, and an install with the banner
  hidden opened the same gap above every screen.
- **The launch screen and the exit screen are set in the workshop's own
  typeface.** Both sit beside the workshop's frame rather than inside it, so they
  had been inheriting the game page's monospace face, size and ink.
- **The record editor's side columns behave like side columns.** They were
  missing the classes that give every other screen's rail and aside their edge,
  their ground and their own scroll box, so the peer table ran off the side of
  the window rather than scrolling inside its pane. The review screen's aside had
  the same gap.
- **A card head that cannot fold anything no longer looks like a button.** Cards
  built without anything to toggle - the manifest, what a mod contains, the
  derived values - carried a caret and lit up under the mouse, then did nothing
  when pressed.
- **A quiet button looks like a button.** "Retune many" and "Start from nothing
  instead" had no border at all beside two bordered controls, so both read as
  captions rather than as offers.
- **Disabled fields look disabled.** Only buttons were dimmed, so the Test
  panel's number boxes looked live while refusing every keystroke.
- **The file editor shows where the caret is.** It suppresses its own outline
  because the text it holds is transparent, which left it the one control in the
  workshop with no keyboard focus state; the frame around it now takes the ring.
- **Bulk retuning now finds numeric fields nested inside record objects.** Item
  qualities expose their live `alloc.common`, `info.cost`, and `info.rating`
  fields instead of ending at "Nothing to retune here". Array positions remain
  excluded because the same index need not represent the same row across records.
- **The in-app README now has a backed, high-contrast card.** The launch panel
  and the persistent About screen use the workshop's existing surface, edge and
  ink tokens instead of placing prose directly over the dark scrim.
- **The retune flow now links directly back to the content-kind picker.** Its
  breadcrumb no longer forces a trip through mod details to switch kinds, and a
  genuinely empty retune offers the same next action with useful alternatives.
- **The workshop now consumes the SDK's `field/vocabulary` advisory rule.** The
  SDK checker runs over the composed draft beside the install-time pack checker,
  replacing the workshop's duplicate local implementation.

## 1.0.0 - 2026-08-26

### Added

- **A launch screen, an exit screen, and an in-app README (neo-angband#126).**
  Entering ModForge previously dropped straight into the workshop's mod list
  with no transition, and exiting simply closed the shell with no
  acknowledgement. Both now get a native HTML5 screen - shadow-DOM overlays
  matching the pattern already used elsewhere in the shell - and the exit
  screen's README summary is reachable without leaving the tool.
- **A sections seam (neo-angband#47).** A record file's `sections` block
  reached the emitted folder exactly as written, but the draft model had no
  way to represent a section: the composer never saw it, and the review
  screen's verdict did not cover it. A section now gets a manifest entry and
  its content is grouped under it, so the composer and review screen model
  it the same way they model other content types. Additive SDK work with no
  change to the plugin ABI.

## 0.1.6

### Added

- **Emitted files can now carry real binary content.** `EmittedFile.contents`
  (and the project builder's emit path, the file editor, and the persisted
  draft cache) accept `Uint8Array` alongside the existing string content, so
  a PNG, a font or a sound can actually be built rather than holding whatever
  text was typed into a `.png`-named file. The file editor shows a byte-count
  panel with a "load from disk" control for a binary file instead of feeding
  raw bytes into the text editor. Existing string-based emits are unaffected.

## 0.1.5

### Fixed

- **Enabling ModForge permanently marked a save non-scoring, even when nothing
  it did touched gameplay.** The manifest declared `affectsGameplay: true` for
  the mod itself, so the save-scoring ratchet flipped the moment the mod was
  turned on - before the workshop tab was ever opened, before a draft was
  built, and even with the in-game test panel left at its default (off). A mod
  ModForge actually builds still declares `affectsGameplay: true` on itself,
  correctly, since a shipped content mod is exactly the kind of change the
  ratchet exists to catch; the workshop tool that builds it is not that change
  by merely existing on the mod list.

## 0.1.4

Rebuilt the committed `plugin.js` to match its current source. Added a
Terms of Use and a shared Code of Conduct alongside the existing LICENSE
policy, and a README screenshot of the workshop.

## 0.1.3

### Fixed

- **A player-authored patch path could pollute `Object.prototype`.** A dotted
  field-op path such as `__proto__.polluted` walked the demonstration patch
  composer's ordinary property lookup, which resolves an inherited
  `Object.prototype` property the same as an own one. The path segments
  `__proto__`, `prototype`, and `constructor` are now rejected outright, and
  the raw record-file parser requires an operation's `path` to be a string
  before it reaches that composer.
- **The development preview server's path containment used a string prefix.**
  `file.startsWith(ROOT)` accepts a prefix-matching sibling directory (a
  request for a repository named `neo-angband-mod-forge-secret`, for
  example), not only a path actually inside the repository. Containment is
  now checked with a path-aware `relative()` comparison, and a malformed
  percent-encoded request path now returns 400 instead of throwing.

Added a repository-specific `SECURITY.md` alongside the core policy, covering
the boundaries this repository owns: draft persistence, path validation, ZIP
construction, DOM rendering, session-test refusal, and the preview server.

## 0.1.2

### Fixed

- **The README no longer says there is no release yet.** It named an install
  address and pointed at this changelog instead, now that 0.1.0 and 0.1.1 are
  both actually out.

## 0.1.1

### Fixed

- **A key or pointer button still held when the workshop closes no longer risks
  a stray move.** The overlay's capture-phase listeners already stopped the game
  hearing any keystroke while the workshop was open; what they could not do is
  tell the game a key was released once the workshop stopped listening for it.
  The overlay now tracks what it has seen go down without a matching release,
  and dispatches an honest keyup or mouseup for it the moment it discovers an
  already-repeating key or gives up ownership of one - on acquiring input and on
  releasing it. `docs/ENGINE_SEAMS.md` records what this narrows and what it
  does not: the browser's own hardware auto-repeat is still not something a mod
  can reach.

## 0.1.0

The first version. Nothing here has been released, so there is nothing to compare
it against; what follows is what it does.

### Added

- **A workshop for making mods, opened from a tab in the corner of the screen.**
  It runs as a real interface in the page the game already occupies, takes the
  keyboard while it is open, and gives it back when it closes. Nothing it does
  touches the game until a mod is installed.
- **New records, in any of the record files the game composes one at a time.**
  Based on something that already exists: the new record inherits the shape and the
  scale of its nearest comparable and none of its powers, so a new orc arrives with
  the orc's hit points and no attacks until the author says otherwise.
- **Adjustments to records the base game or another mod owns.** The mod ships the
  difference rather than the record, so two mods adjusting different fields of one
  record both work.
- **One numeric adjustment across a filtered set of records at once**, with a
  preview of what it does before it is applied. Each record gets its own entry, so
  another mod's unrelated change to any of them still composes.
- **Removal of a record, offered last, in the dangerous colour, with the reference
  spelled out.**
- **The evidence behind every number.** Each suggested value carries the sentence
  saying where it came from, and an evidence table beside the editor shows the
  comparable records with the focused field highlighted.
- **Checks as the author types**, separated into errors, warnings and advice, with
  a pane that never empties while a newer answer is being computed. Clicking a
  finding goes to the field it is about.
- **The manifest paperwork written from what the author actually did:** the
  dependency on a pack whose record is being adjusted, written at the moment that
  record is chosen; the load-order group, from whether the mod adds or only
  adjusts; an engine range that is a minimum rather than a pin, and which the
  workshop refuses to write in a form that would exclude the build it is running
  on; and a repository address that is obviously the author's own rather than a
  plausible URL belonging to somebody else.
- **Gestures that emit the composable op rather than the outcome.** Nudging a
  number writes "three more than whatever this is". Ticking a flag writes "add this
  flag". Adding a row to a table writes "append this". All three coexist with
  another mod doing the same thing to the same record; writing the outcome would
  not, and the review screen says which of an author's changes are which.
- **A JSON box on every container**, parsed on commit, so no shape in any record
  file is unreachable.
- **Undo and redo**, over every change to a mod, from the title bar or from
  `Ctrl+Z`.
- **The finished mod as a file**, always, whether or not the game offers a way to
  install one in place. The file is a zip the mod manager's own `Import a zip`
  accepts, and it is the only copy of the work that exists outside the browser.
- **Try it in the game**, one button, from every screen a mod is open on. It forges
  the mod, loads it for the rest of the session without adding it to the player's
  mods, and reloads the game so it takes effect - composing content always needs a
  reload. The pack composes exactly as an installed one does and is forgotten when
  the game is closed, so the build, look, change loop leaves nothing behind in the
  library. The button says the half that "just for this session" hides: this is the
  real mod and not a preview, so the character who plays it keeps whatever it does
  to them, and next launch, with the pack gone, the game treats anything it added as
  belonging to something that is not installed. The review screen is still there,
  with the errors and the files and the manifest, and looking first is no longer
  compulsory in order to try something.
- **A Test panel that arranges the game around the thing you just made.** Testing
  one record means arranging everything around it: a monster written for dungeon
  level forty says nothing on level one, and an item balanced for a hundred hit
  points says nothing to a character with nine. So the panel carries the game's own
  debug set - go to a depth, gain experience, set gold and stats, acquire items,
  summon, banish, teleport, map the level, light it, learn every item and creature -
  rather than a spawn button with extras.

  Its browser lists everything the running game has, with the author's own content
  at the top and marked with the pack that added it. That ordering is read off each
  record's own provenance, so the workshop keeps no list of what the base game
  contains, which is a list that would be wrong the first time the game added a
  monster. It is not limited to the mod's own content: the filter turns off, because
  the record an author is modelling theirs on is the thing they most often want to
  test against.

  **Not one control on it works until the panel has stopped this session being
  saved**, which is one button and cannot be undone. The character on disk keeps
  whatever their last save left and nothing after that is ever written, so testing
  can never spoil a character somebody is keeping - and a session tested in is a
  session thrown away. The panel names the character and says all of it before the
  button that spends it. Off by default, and the setting's own description says the
  same thing.
- **The mod as its own text files, editable, for authors who outgrow the screens.**
  Reached with `Edit the files directly` from a mod's page. It lists every file the
  folder ships and opens any of them in an editor with line numbers, syntax
  colouring for JSON and JavaScript, bracket matching, Tab and Shift-Tab to indent
  and outdent, find, a line and column readout, and a save chord.

  **Brackets and quotes close themselves**, under four rules that are the whole
  difference between the feature and a nuisance. A pair appears only where a closer
  could go, so typing `(` in front of a word inserts one character. Typing a closer
  that is already there steps over it. Backspace or Delete between an empty pair
  takes both. A selection is wrapped rather than replaced. Enter inside an empty
  pair opens the block with the closer on its own line, so the auto-indent and the
  auto-close do not fight. JSON pairs the one quote it has; Markdown and plain text
  pair nothing, because prose is full of brackets that never close.

  **It is the same mod, printed, and not a second copy of it.** A monster added on
  the record screen is in `monster.json` there; a number changed there is what the
  record screen shows next time. Saving a file parses the text back into the same
  document every other screen edits, through the same undo. A file that has moved
  in the mod since it was opened is not written over silently: the save is refused
  and the choice between keeping what is in the editor and starting again from what
  the mod says is offered as two buttons.

  **Three things are only possible this way.** A hand-written `plugin.js`, which
  needs no build step and makes this the first version that can produce a mod that
  runs code - the manifest grows the `plugin` facet and the `modApi` number from the
  same condition that notices the file, because either alone is a mod that installs
  and does nothing. A manifest key no screen offers, `capabilities` and `rules`
  among them, kept exactly as typed through every later save. And a record file
  grouped into sections, or anything else a record file can carry.

  **A record file is checked against the same constraints the record screens
  enforce**, as it is typed, with the finding on the line that caused it. The text
  is parsed through the same code a save goes through, composed on top of the game
  and handed to the engine's own record checker, so a value of the wrong type for a
  known field, a field name spelled wrong, a reference to something nothing defines
  and a record that will never be generated are all named here and not only at
  review time. A finding whose record cannot be identified beyond doubt is shown
  without a line rather than pointed at a guess.

  One rule is the workshop's own and is labelled so: a value outside the closed set
  the game's own records use for that field. The engine's checker will not say this,
  deliberately, because a mod coining a new value is doing something legal - so it
  is a hint, its rule id is namespaced `workshop/`, and the pane says the game will
  not repeat it. It catches the one mistake nothing else can see, which is a
  perfectly good string of the right type in a field that exists, spelled wrong.

  **What it does not claim.** A JSON file is checked by the same parser the game
  uses, so a clean answer is a real one. Where this game cannot lend the workshop
  its own record checker, a row at the top of the pane says so and cannot be
  dismissed, and the rows below it come from the workshop's smaller stand-in. A
  clean file is not a clean mod, so the pane also counts what the same check found
  elsewhere. A script is checked for quotes, comments and brackets, and the pane
  says in as many words that this is not a syntax check and that code passing it can
  still be wrong. Anything in a record file the workshop cannot model is written
  through unread, and both the file editor and the review screen name the file and
  the keys and say the verdict does not cover them.
- **A guide covering the four things people usually make**, each card naming the
  game's own written tutorial for the same idea, plus a card for everything the
  workshop cannot reach and where to read about it.
- **A parchment treatment**, for anybody who prefers ink on paper to lamplight on
  stone.

### Known limitations, stated here because they change what the mod is

- **The numbers are a demonstration.** Two of the engine seams this needs do not
  exist, so the records the workshop draws its evidence from are its own fixture of a
  few dozen invented entries rather than the game's own content. Every suggestion,
  every evidence table and every usage share is therefore about the fixture. A banner
  says so and cannot be dismissed, and the validator returns a note on every call
  saying that its checks are the workshop's own small set and not the game's.
  `docs/ENGINE_SEAMS.md` specifies every seam; `PLANNED.md` records what each one
  blocks.
- **A mod that ships a script cannot be tried for a session.** That door takes
  content only: it refuses an archive holding a script of any kind at any depth,
  and one whose manifest asks for a capability. So the moment a mod grows either,
  the one-button loop is off, with the reason on the button, and the route is the
  file and the mod manager's own import. That is the right boundary rather than a
  gap - a mod that runs code should arrive through the door that asks the player
  first - and nothing is requested to change it.
- **A finished mod is either tried for the session or saved as a file and added
  through the mod manager.** There is deliberately no way for a mod to put another
  mod into the library for keeps: that would be an elevated permission bought for a
  convenience the one-button session loop already provides, and permanence is exactly
  the part a player should visit the mod manager for. `PLANNED.md` records the
  argument.
- **What is temporary about trying a mod is the mod, not what it does.** The
  archive is forgotten; a character it changed stays changed, and the values seen at
  save time can differ next launch because a pack's adjustments live in the
  composition rather than in the save. The lifetime is also a convention rather than
  a boundary: a browser that restores a closed window restores the staged mod with
  it, which is why the game lists it, marks it, and offers a way to drop it.
- **Unfinished work can be lost.** Drafts live in this install's own settings,
  whose write path catches a quota error and logs it rather than failing. Every
  write is read back and a failure is reported at the moment it happens, and the
  workshop caps what it will try to store, but the file is the only save point it
  will promise.
- **The tab is absent on a few of the game's screens**, and back on the next frame.
- **The workshop writes content, not code, and text, not pictures.** A new monster
  with no tile falls back to its letter.
