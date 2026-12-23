# Iron Freight landing page

A buildless page for Iron Freight. Serve the contents of `dist/` with a static web host.

```sh
python3 -m http.server 4175 --directory dist
```

The browser CTA opens the Iron Freight Web Game in a new tab. iOS is available on the App Store (`https://apps.apple.com/ng/app/iron-freight/id6850091485`), and Android beta access uses the creator’s Firebase App Distribution invite. The site includes privacy, terms, support, and a short field guide.

On desktop macOS browsers, the page reveals a direct Download for macOS CTA in the hero and Platforms section, linking to the Apple silicon, Developer ID-signed and notarized DMG at `dist/downloads/Iron-Freight-1.0.0-23-macOS.dmg`. Other platforms keep the existing layout.

The hero is rendered from the Flutter game’s own menu locomotive. The still images are paired with seamless 8-second loops (`locomotive-loop.mp4` for desktop and `locomotive-mobile-loop.mp4` for small screens) captured from the same `MenuTrain` widget, so the train advances in place. Reduced-motion visitors and data-saver browsers keep the still image. The campaign gallery uses eight staged in-engine captures at 1920×1200, with separate 200×125 thumbnails. Its slide order and captions live in `dist/site.js`. It advances every 5 seconds, pauses while hovered, keyboard-focused or offscreen, offers a pause/play control, and stays still for reduced-motion or data-saver visitors. The official 30-second trailer uses separately framed 60 fps gameplay captures in landscape and portrait, with a shared stereo mix and English captions. The player defaults to portrait on narrow upright screens and keeps the playback position when switching formats. It stays paused until requested.

Barlow and Chakra Petch are self-hosted, with SIL Open Font Licenses beside their font files. Review the privacy disclosures if hosting, beta distribution, or data collection changes.

## Mac updates

Publish the signed, stapled DMG, both download links and `dist/updates/macos.json` together. Use an increasing integer build number across versions. Mac clients from build 22 compare that number to the installed build. Keep `isRequired` false for a dismissible notice. A required release blocks older supported builds. The file has no credentials or mobile settings.
