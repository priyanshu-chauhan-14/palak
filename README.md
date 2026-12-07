# 💖 Happy Birthday, My Beloved Palak! 🎂✨

An exquisite, interactive, romantic birthday website crafted with pure love using **React 18**, **Tailwind CSS**, **HTML5 Canvas Confetti**, and the **Web Audio API**.

---

## 🌟 Instant Launch (Zero Setup Required!)

You have two simple ways to view and enjoy the website:

### 1. Direct Double-Click (Immediate Offline View)
- Double-click **`double-click-to-open.html`** in this folder.
- It will open in your default browser (Chrome, Edge, Safari, Firefox).
- All animations, sound, confetti, and interactive elements work offline!

### 2. Live React Development Server
- Double-click **`start-website.bat`**, or run:
  ```bash
  npm run dev
  ```
- Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🎁 Features Crafted With Love

1. **Dreamy Romantic Hero Section:**
   - Soft rose-gold & champagne luxury aesthetic with floating hearts & sakura petals.
   - Dynamic rotating love quotes ("You are my favorite thought every morning...").
   - **Interactive Love Counter:** Shows how many days you've celebrated your love together with an editable date picker.
   - Live name customizer (defaulted to **Palak**).

2. **Interactive 3D-Styled Birthday Cake:**
   - Multi-tiered cake with golden base and strawberry cream frosting.
   - Flickering candle flames with realistic CSS glow animations.
   - **Make a Wish & Tap to Blow:** Tap the cake to extinguish the candles with smoke puffs and trigger a multi-stage celebratory confetti explosion!
   - "Relight Candles" button so she can blow them again whenever she wants.

3. **Our Love Story Timeline:**
   - Beautiful milestones: *The Day We Met*, *First Real Date & Late Talks*, *Falling Completely in Love*, *The Eternal Promise*, *Daily Adventures*, and *Today's Celebration*.
   - Built-in **"Personalize Timeline Stories"** button so you can edit the dates, titles, and memories on the fly!

4. **Polaroid Memory Wall:**
   - Nostalgic Polaroid-style photo frames with washi tape, authentic tilt angles, and handwritten captions.
   - Click any photo to open a high-res lightbox view with a heartfelt memory note.
   - **"Replace Photo" Button:** Hover on any photo to upload your real photos of Palak from your phone or computer!

5. **Wax-Sealed Love Letter:**
   - 3D styled vintage envelope sealed with a ruby-red wax stamp.
   - Tap the seal to break it open and unfold a parchment letter written straight from the heart.
   - Includes **"Personalize Words"** button (edit live and save) and **"Copy"** button.

6. **Jar of Reasons Why I Love You:**
   - Illustrated glowing glass jar filled with 36+ deeply touching, sweet, and cute reasons.
   - Tap the jar to pull out a new love note with a pop animation and celebratory sparkles!
   - Tracks how many reasons she has discovered.

7. **Birthday Love Coupon Book:**
   - 8 redeemable romantic vouchers (e.g., *1x 30-min Massage*, *1x "You Win Every Argument" Pass*, *1x Midnight Ice Cream Drive*, *1x Chef Husband Dinner*, *1x Movie Blanket Fort Night*, *1x Shopping Wishlist Pass*, *1x Breakfast in Bed*, *1x Unlimited Hugs*).
   - Tap **"Redeem"** to stamp the coupon with `REDEEMED WITH LOVE ❤️` and a confetti shower!

8. **Ambient Romantic Music Synthesizer & MP3 Loader:**
   - Built-in Web Audio API music box synthesizer that plays a soothing, romantic Canon-in-D lullaby melody out of the box with zero external dependencies.
   - Click **"Add Her Song"** in the top navigation bar to choose any MP3 file from your computer to play Palak's favorite romantic song in the background!

9. **Infinite Hug Fireworks (Footer):**
   - Click the big "Send Palak a Big Birthday Hug!" button to fill the screen with fireworks of hearts and sparkles!

---

## 🛠️ Project Structure

```
e:\palak\
├── double-click-to-open.html    # Standalone single-file bundle (open anywhere!)
├── start-website.bat            # Quick launcher for Windows
├── package.json                 # Project dependencies & scripts
├── vite.config.js               # Vite + Singlefile configuration
├── tailwind.config.js           # Custom romantic colors & animations
├── src/
│   ├── main.jsx                 # React root entry
│   ├── App.jsx                  # Main page layout & state
│   ├── index.css                # Tailwind + custom glassmorphism styles
│   ├── utils/
│   │   └── audio.js             # Web Audio API synthesizer & custom audio manager
│   └── components/
│       ├── FloatingHearts.jsx   # Background drifting petals & hearts
│       ├── Navbar.jsx           # Glass header & music player
│       ├── Hero.jsx             # Romantic hero banner & love counter
│       ├── BirthdayCake.jsx     # Interactive blowable candles & confetti
│       ├── LoveStoryTimeline.jsx# Interactive milestones & story cards
│       ├── PolaroidGallery.jsx  # Polaroid photo wall with photo uploader
│       ├── LoveLetter.jsx       # Wax-sealed envelope & parchment letter
│       ├── LoveJar.jsx          # Interactive jar of love reasons
│       ├── LoveCoupons.jsx      # Redeemable love coupons with stamp effect
│       └── Footer.jsx           # Hug burst & name customizer
└── dist/
    └── index.html               # Compiled production bundle
```

---

## 🚀 How to Share / Host Online (Optional)

If you want to send her a live link on her phone:
1. **Free hosting on Vercel or Netlify:**
   - Drag and drop the `dist/` folder onto [Netlify Drop](https://app.netlify.com/drop) or deploy via GitHub on [Vercel](https://vercel.com).
2. **Or send via WhatsApp / AirDrop:**
   - Send `double-click-to-open.html` directly to her; it opens in any browser with full animations and sound!
