# Kaltura YouTube Upload Automation

This project uses Playwright to automate uploading YouTube video links to https://cech.mediaspace.kaltura.com.

## Setup

1. Install dependencies:
   ```sh
   npm install
   ```
2. Install Playwright browsers:
   ```sh
   npx playwright install
   ```

## Usage

1. Edit `youtube_automation.ts` and add your YouTube video links to the `youtubeLinks` array.
2. Make sure you are logged in to https://cech.mediaspace.kaltura.com in your default browser.
3. Run the script:
   ```sh
   npx ts-node youtube_automation.ts
   ```
4. The script will:
   - Go to the YouTube entry add page
   - Paste each link
   - Prepend "IT3049C - " to the entry name
   - Click save
   - Repeat for all links

**Note:** The script assumes you are already logged in. If not, log in manually when prompted.
